-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local sql = require("sql")
local json = require("json")
local uuid = require("uuid")
local codec = require("codec")
local storage = require("storage")
local types = require("types")

local M = {}

-- Locks the PostgreSQL row when the caller requests a write lock.
function M.get(db: storage.Executor, board_id: string, lock_dialect: string?): (types.Board?, error?)
    local suffix = ""
    if lock_dialect == sql.type.POSTGRES then suffix = " FOR UPDATE" end
    local rows, err = db:query("SELECT * FROM kickside_work_board WHERE board_id = $1" .. suffix, { board_id })
    if err then return nil, errors.wrap(err, "board read failed") end
    local row: types.Row? = rows and rows[1]
    if not row then return nil, nil end
    return codec.board(row)
end

function M.raise_floor(ex: storage.Executor, board_id: string, floor: integer): (boolean, error?)
    local result, err = ex:execute([[UPDATE kickside_work_board SET tombstone_floor_seq = $1
        WHERE board_id = $2 AND tombstone_floor_seq < $1]], { floor, board_id })
    return result ~= nil and result.rows_affected > 0, err
end

function M.many(db: storage.Executor, ids: { unknown }): ({ types.Board }?, error?, { [string]: types.BoardMeta }?)
    local boards: { types.Board } = {}
    local metadata: { [string]: types.BoardMeta } = {}
    if #ids == 0 then return boards, nil, metadata end
    local marks: { string } = {}
    for i = 1, #ids do marks[i] = "$" .. i end
    local rows, err = db:query([[SELECT b.*, m.title, m.description, m.icon, m.ui_app FROM kickside_work_board b
        LEFT JOIN kickside_work_board_meta m ON m.board_id = b.board_id AND m.title <> '' WHERE b.board_id IN (]] .. table.concat(marks, ",") .. ")", ids)
    if err then return nil, err end
    for _, row in ipairs(rows or {}) do
        local board, decode_err = codec.board(row)
        if decode_err or not board then return nil, decode_err end
        boards[#boards + 1] = board
        if row.title ~= nil then
            local meta, err = codec.object(row, { "title", "description", "icon", "ui_app" }, {}, {})
            if err then return nil, err end
            metadata[board.board_id] = meta :: types.BoardMeta
        end
    end
    return boards, nil, metadata
end

function M.get_meta(db: storage.Executor, board_id: string): (types.BoardMeta?, error?)
    local rows, err = db:query("SELECT title, description, icon, ui_app, applied_seq FROM kickside_work_board_meta WHERE board_id = $1 AND title <> ''", { board_id })
    if err then return nil, err end
    if not rows or not rows[1] then return nil, nil end
    local row, decode_err = codec.object(rows[1], { "title", "description", "icon", "ui_app" }, { "applied_seq" }, {})
    if decode_err then return nil, decode_err end
    return row :: types.BoardMeta, nil
end

function M.packs(db: storage.Executor, ids: { unknown }, pack_filter: string?): ({ storage.PackRow }?, error?)
    if #ids == 0 then return {}, nil end
    local placeholders: { string } = {}
    for i = 1, #ids do placeholders[i] = "$" .. i end
    local rows, err = db:query("SELECT board_id,pack,pack_version,pack_digest FROM kickside_work_board WHERE board_id IN (" ..
        table.concat(placeholders, ",") .. ") ORDER BY board_id", ids)
    if err then return nil, err end
    local packs = {}
    for _, row in ipairs(rows or {}) do
        local pack = codec.text(row.pack)
        if pack and (not pack_filter or pack_filter == pack) then
            local record, decode_err = codec.object(row, { "board_id", "pack_version", "pack_digest" }, {}, {})
            if decode_err or not record then return nil, decode_err end
            packs[#packs + 1] = { board_id = record.board_id :: string, pack = pack,
                version = record.pack_version :: string, digest = record.pack_digest :: string }
        end
    end
    return packs, nil
end

function M.fold_meta(tx: storage.Executor, board_id: string, event: storage.FoldEvent): (boolean?, error?)
    local body = event.body
    local _, err = tx:execute([[INSERT INTO kickside_work_board_meta (board_id, title, description, icon, ui_app, applied_seq)
        VALUES ($1, $2, $3, $4, $5, $6) ON CONFLICT (board_id) DO UPDATE SET title = excluded.title,
        description = excluded.description, icon = excluded.icon, ui_app = excluded.ui_app, applied_seq = excluded.applied_seq]],
        { board_id, body.title, body.description, body.icon, body.ui_app or "", event.seq })
    if err then return nil, err end
    return true, nil
end

-- prefixes lists the prefixes a board holds.
function M.prefixes(db: storage.Executor, board_id: string): ({ string }?, error?)
    local rows, err = db:query("SELECT prefix FROM kickside_work_prefix WHERE board_id = $1 AND claimed_seq IS NOT NULL ORDER BY prefix", { board_id })
    if err then return nil, errors.wrap(err, "prefix read failed") end
    local out: { string } = {}
    for _, r in ipairs(rows or {}) do
        local prefix, decode_err = codec.need(r, "prefix")
        if decode_err or prefix == nil then return nil, decode_err end

        out[#out + 1] = prefix
    end
    return out, nil
end

function M.checkpoint(tx: storage.Executor, board_id: string, applied_seq: integer, counter: integer, due_ms: integer): (unknown?, error?)
    return tx:execute([[UPDATE kickside_work_board SET applied_seq = $1, counter = $2,
        retention_due_ms = CASE WHEN retention_due_ms IS NULL OR retention_due_ms > $3
            THEN $3 ELSE retention_due_ms END
        WHERE board_id = $4]], { applied_seq, counter, due_ms, board_id })
end

function M.insert(tx: storage.Executor, board_id: string, prefix: string, generation: integer, compiled: string, digest: string, at: string): (unknown?, error?)
    return tx:execute([[INSERT INTO kickside_work_board (board_id, key_prefix, generation, schema_version, compiled, digest, layout, applied_seq, counter,
            tombstone_floor_seq, created_at, updated_at)
        VALUES ($1, $2, $3, 1, $4, $5, NULL, 0, 0, 0, $6, $6)]], { board_id, prefix, generation, compiled, digest, at })
end

function M.update_schema(tx: storage.Executor, board_id: string, prefix: string, generation: integer, compiled: string, digest: string, at: string): (unknown?, error?)
    return tx:execute([[UPDATE kickside_work_board SET key_prefix = $1, generation = $2, schema_version = schema_version + 1, compiled = $3, digest = $4, updated_at = $5
        WHERE board_id = $6]], { prefix, generation, compiled, digest, at, board_id })
end

function M.set_pack(tx: storage.Executor, board: types.Board): (unknown?, error?)
    return tx:execute("UPDATE kickside_work_board SET pack = $1, pack_version = $2, pack_digest = $3, pack_base = $4 WHERE board_id = $5",
        { board.pack, board.pack_version, board.pack_digest, codec.encode(board.pack_base), board.board_id })
end

function M.set_layout(tx: storage.Executor, board_id: string, layout: types.Layout): (unknown?, error?)
    return tx:execute("UPDATE kickside_work_board SET layout = $1 WHERE board_id = $2", { json.encode(layout), board_id })
end

local function prefix_taken(prefix: string): error
    return errors.new({ kind = errors.INVALID, message = "key prefix " .. prefix .. " is taken", details = { code = "key_prefix_taken" } })
end

function M.check_prefix(db: storage.Executor, prefix: string, board_id: string): (boolean?, error?)
    local rows, err = db:query("SELECT 1 FROM kickside_work_prefix WHERE prefix = $1 AND board_id <> $2", { prefix, board_id })
    if err then return nil, err end
    if rows and rows[1] then return nil, prefix_taken(prefix) end
    return true, nil
end

-- Concurrent attempts from the same board share a reservation until its schema folds.
function M.claim_prefix(db: storage.Executor, prefix: string, board_id: string, head: integer): (string?, error?)
    local rows, err = db:query([[INSERT INTO kickside_work_prefix (prefix, board_id, pending_head, pending_id, pending_count)
        VALUES ($1, $2, $3, $4, 1) ON CONFLICT (prefix) DO UPDATE SET
        pending_count = kickside_work_prefix.pending_count + CASE WHEN kickside_work_prefix.pending_id IS NULL THEN 0 ELSE 1 END,
        pending_head = CASE WHEN kickside_work_prefix.pending_head < excluded.pending_head THEN excluded.pending_head
            ELSE kickside_work_prefix.pending_head END
        WHERE kickside_work_prefix.board_id = excluded.board_id RETURNING pending_id]],
        { prefix, board_id, head, uuid.v4() })
    if err then return nil, err end
    if not rows or not rows[1] then return nil, prefix_taken(prefix) end
    return codec.text(rows[1].pending_id), nil
end

function M.cancel_prefix(tx: storage.Executor, prefix: string, board_id: string, reservation: string): (boolean?, error?)
    local _, err = tx:execute([[UPDATE kickside_work_prefix SET pending_count = pending_count - 1
        WHERE prefix = $1 AND board_id = $2 AND pending_id = $3]], { prefix, board_id, reservation })
    if err then return nil, err end
    _, err = tx:execute([[DELETE FROM kickside_work_prefix WHERE prefix = $1 AND board_id = $2
        AND pending_id = $3 AND pending_count = 0]], { prefix, board_id, reservation })
    if err then return nil, err end
    return true, nil
end

function M.confirm_prefix(tx: storage.Executor, prefix: string, board_id: string, seq: integer): (boolean?, error?)
    local result, err = tx:execute([[UPDATE kickside_work_prefix SET claimed_seq = COALESCE(claimed_seq, $1),
        pending_head = NULL, pending_id = NULL, pending_count = 0 WHERE prefix = $2 AND board_id = $3]], { seq, prefix, board_id })
    if err then return nil, err end
    if not result or result.rows_affected == 0 then return nil, codec.corrupt("schema prefix claim is missing for its board") end
    return true, nil
end

-- A committed schema fences older schema attempts. Its own claim is confirmed first.
function M.release_fenced_prefixes(tx: storage.Executor, board_id: string, seq: integer): (boolean?, error?)
    local _, err = tx:execute("DELETE FROM kickside_work_prefix WHERE board_id = $1 AND pending_head < $2", { board_id, seq })
    if err then return nil, err end
    return true, nil
end

return M
