-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Slow results (data point contract section 4.4): the engine's own operation tokens
-- and the rows of dash_operations. Owner: WP2 (RC1).
--
-- A point function that starts long work returns { computing = true, operation = <its token>,
-- retry_after_ms = <ms> }. The engine stores a row with its own token, bound to the viewer,
-- the page, the page's publish counter (revision), the point and the argument values, and
-- hands that token to the tile. The tile reads again with it until the work ends.
--
-- Row states:
--   running  the work has not ended; expires_at = created_at + TIMEOUT; result holds { version } when the
--            point has a version function: the version that was taken before the work started
--   done     the result is kept (result holds JSON, markers of empty cells stay as { "$null": true });
--            expires_at = finished_at + KEEP
--   failed   the end was an error the viewer sees as a code (result holds { error = { code, input?, field? } })
--   timeout  the work ran past TIMEOUT
-- Times are unix seconds from the engine clock, so a test can move them.
local json = require("json")
local hash = require("hash")
local uuid = require("uuid")
local action_log = require("action_log")

local M = {}

-- A finished result is kept this long; running work ends with timeout after TIMEOUT.
M.KEEP = 600
M.TIMEOUT = 900
-- The wait the engine suggests when a function names none, and the bounds it keeps to.
M.DEFAULT_RETRY_MS = 1000
M.MIN_RETRY_MS = 100
M.MAX_RETRY_MS = 60000

M.RUNNING = "running"
M.DONE = "done"
M.FAILED = "failed"
M.TIMED_OUT = "timeout"

function M.new_token()
    return (string.gsub(uuid.v4(), "-", ""))
end

-- Hash of the page, the point and the argument values (key order does not matter).
function M.args_hash(page_id, point, args)
    return hash.sha256(page_id .. "\n" .. point .. "\n" .. action_log.canonical(args, 1))
end

-- Reads the answer of a function that started or checked long work. Returns
-- { operation, retry_after_ms } when the value is such an answer, false when it is
-- not one, or nil plus a reason when it is one but malformed.
function M.parse_computing(value)
    if type(value) ~= "table" or value.computing ~= true then
        return false
    end
    local op = value.operation
    if type(op) ~= "string" or op == "" or #op > 256 then
        return nil, "operation must be a text of 1 to 256 characters"
    end
    local retry = value.retry_after_ms
    if retry == nil then
        retry = M.DEFAULT_RETRY_MS
    end
    if type(retry) ~= "number" or retry ~= retry then
        return nil, "retry_after_ms must be a number"
    end
    retry = math.floor(retry)
    if retry < M.MIN_RETRY_MS then
        retry = M.MIN_RETRY_MS
    elseif retry > M.MAX_RETRY_MS then
        retry = M.MAX_RETRY_MS
    end
    return { operation = op, retry_after_ms = retry }
end

-- Stores a running operation. rec: viewer, page_id, revision, point, args_hash, binding_token, version?, now.
-- Returns the token, or nil plus an error.
function M.create(db, rec)
    local token = M.new_token()
    local started = json.encode({ version = rec.version })
    local _, err = db:execute([[
        INSERT INTO dash_operations (token, viewer, page_id, revision, point, args_hash, binding_token, state, result, created_at, expires_at)
        VALUES (?, ?, ?, ?, ?, ?, ?, 'running', ?, ?, ?)
    ]], { token, rec.viewer, rec.page_id, rec.revision, rec.point, rec.args_hash, rec.binding_token,
        started, rec.now, rec.now + M.TIMEOUT })
    if err then
        return nil, err
    end
    return token
end

-- The row of a token, or nil.
function M.find(db, token)
    local rows, err = db:query([[
        SELECT token, viewer, page_id, revision, point, args_hash, binding_token, state, result, created_at, finished_at, expires_at
        FROM dash_operations WHERE token = ?
    ]], { token })
    if err then
        return nil, err
    end
    return rows and rows[1] or nil
end

-- True when the token's binding is exactly this read.
function M.bound(row, rec)
    return row.viewer == rec.viewer
        and row.page_id == rec.page_id
        and row.revision == rec.revision
        and row.point == rec.point
        and row.args_hash == rec.args_hash
end

-- Ends a running row. state: done, failed or timeout. payload: the data (done) or { error = ... }.
-- Only a row that is still running changes, so two reads that see the end together agree.
-- Returns true when this call ended it.
function M.finish(db, token, state, payload, now)
    local text = "{}"
    if payload ~= nil then
        local encoded, err = json.encode(payload)
        if err or type(encoded) ~= "string" then
            return nil, err or "cannot encode the result"
        end
        text = encoded
    end
    local res, err = db:execute([[
        UPDATE dash_operations SET state = ?, result = ?, finished_at = ?, expires_at = ?
        WHERE token = ? AND state = 'running'
    ]], { state, text, now, now + M.KEEP, token })
    if err then
        return nil, err
    end
    return res.rows_affected == 1
end

-- The decoded result of a done or failed row.
function M.result(row)
    if type(row.result) ~= "string" or row.result == "" then
        return nil
    end
    local value, err = json.decode(row.result)
    if err then
        return nil
    end
    return value
end

-- The version that was taken before the work of a running row started, or nil.
function M.started_version(row)
    local started = row.state == M.RUNNING and M.result(row) or nil
    return type(started) == "table" and started.version or nil
end

-- True when no table in the value is nested deeper than the log allows. Arguments are checked with
-- it before they are hashed, so a deep value is refused as invalid_args and never raises.
M.within_depth = action_log.within_depth

-- Keeps the validated result of a read (state ready or empty) as the last good result of this
-- viewer on this point of this publication. bind: viewer, page_id, revision, point, args_hash.
-- The data is stored as JSON; an empty-cell marker stays as { "$null": true }. Rows older than
-- the keep time go. A failure here never fails the read.
function M.save_last_good(db, bind, data, now)
    local text, err = json.encode(data)
    if err or type(text) ~= "string" then
        return nil, err or "cannot encode the result"
    end
    local _, serr = db:execute([[
        INSERT INTO dash_last_good (viewer, page_id, revision, point, args_hash, result, saved_at)
        VALUES (?, ?, ?, ?, ?, ?, ?)
        ON CONFLICT (viewer, page_id, revision, point, args_hash)
        DO UPDATE SET result = excluded.result, saved_at = excluded.saved_at
    ]], { bind.viewer, bind.page_id, bind.revision, bind.point, bind.args_hash, text, now })
    if serr then
        return nil, serr
    end
    db:execute("DELETE FROM dash_last_good WHERE saved_at <= ?", { now - M.KEEP })
    return true
end

-- Returns the data and storage time for this exact read binding, or nil.
function M.last_good(db, bind, now)
    local rows, err = db:query([[
        SELECT result, saved_at FROM dash_last_good
        WHERE viewer = ? AND page_id = ? AND revision = ? AND point = ? AND args_hash = ? AND saved_at > ?
    ]], { bind.viewer, bind.page_id, bind.revision, bind.point, bind.args_hash, now - M.KEEP })
    local row = not err and rows and rows[1]
    if not row then
        return nil
    end
    local value, derr = json.decode(row.result)
    if derr then
        return nil
    end
    return value, tonumber(row.saved_at)
end

function M.drop_last_good(db, bind)
    return db:execute([[
        DELETE FROM dash_last_good
        WHERE viewer = ? AND page_id = ? AND revision = ? AND point = ? AND args_hash = ?
    ]], { bind.viewer, bind.page_id, bind.revision, bind.point, bind.args_hash })
end

-- Removes the runs of this exact read binding: the finished ones with their results, and the running ones, because a
-- read that follows one may be about to keep its result.
function M.drop_runs(db, bind)
    return db:execute([[
        DELETE FROM dash_operations
        WHERE viewer = ? AND page_id = ? AND revision = ? AND point = ? AND args_hash = ? AND state IN ('running', 'done')
    ]], { bind.viewer, bind.page_id, bind.revision, bind.point, bind.args_hash })
end

-- Removes the rows whose keep time has passed.
function M.purge(db, now)
    db:execute("DELETE FROM dash_operations WHERE expires_at <= ? AND state <> 'running'", { now })
    -- A running row is dropped a keep period after its timeout.
    db:execute("DELETE FROM dash_operations WHERE state = 'running' AND expires_at <= ?", { now - M.KEEP })
end

return M
