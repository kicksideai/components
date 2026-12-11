-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local storage = require("storage")
local domain = require("domain")
local codec = require("codec")
local operations = require("operations")
local M = {}

function M.position(db: storage.Executor, board_id: string): (integer?, { [string]: integer }?, error?)
    local rows, err = db:query([[SELECT
        CASE WHEN COALESCE(m.applied_seq, 0) > COALESCE(b.applied_seq, 0)
            THEN m.applied_seq ELSE COALESCE(b.applied_seq, 0) END AS applied_seq,
        COALESCE(b.command_versions, m.command_versions, '{}') AS command_versions
        FROM (SELECT CAST($1 AS text) AS id) AS board
        LEFT JOIN kickside_work_board b ON b.board_id = board.id
        LEFT JOIN kickside_work_board_meta m ON m.board_id = board.id]], { board_id })
    if err then return nil, nil, err end
    if not rows or not rows[1] then return 0, {}, nil end
    local pos, pos_err = codec.need_int(rows[1], "applied_seq")
    if pos_err then return nil, nil, pos_err end
    local versions, decode_err = codec.stored(rows[1].command_versions, {} :: { [string]: integer })
    return pos, versions, decode_err
end

function M.versions(tx: storage.Executor, board_id: string, versions: { [string]: integer }): error?
    local _, err = tx:execute("UPDATE kickside_work_board SET command_versions = $1 WHERE board_id = $2",
        { codec.encode(versions), board_id })
    return err
end

function M.before_schema(db: storage.Executor, board_id: string): (integer?, error?)
    local rows, err = db:query("SELECT applied_seq FROM kickside_work_board_meta WHERE board_id = $1", { board_id })
    if err then return nil, err end
    if not rows or not rows[1] then return 0, nil end
    return codec.need_int(rows[1], "applied_seq")
end

function M.checkpoint_before_schema(tx: storage.Executor, board_id: string, seq: integer, versions: { [string]: integer }?): error?
    if versions then
        -- An empty title keeps a receipt-only row out of projected metadata reads.
        local _, err = tx:execute([[INSERT INTO kickside_work_board_meta (board_id, title, description, icon, applied_seq, command_versions)
            VALUES ($1, '', '', '', $2, $3) ON CONFLICT (board_id) DO UPDATE
            SET applied_seq = excluded.applied_seq, command_versions = excluded.command_versions]],
            { board_id, seq, codec.encode(versions) })
        return err
    end
    local _, err = tx:execute("UPDATE kickside_work_board_meta SET applied_seq = $1 WHERE board_id = $2 AND applied_seq < $1", { seq, board_id })
    return err
end

function M.get(db: storage.Executor, board_id: string, key: string, principal: string, boundary: integer): ({ receipt: domain.Receipt, seq: integer }?, error?)
    local rows, rerr = db:query("SELECT request_hash, principal, result, seq FROM kickside_work_receipt WHERE board_id = $1 AND command_key = $2 AND (seq > $3 OR "
        .. operations.PROTECTED_RECEIPT .. ")", { board_id, key, boundary })
    if rerr then return nil, rerr end
    local row = rows and rows[1]
    if not row then return nil, nil end
    if row.principal ~= principal then
        return nil, errors.new({ kind = errors.PERMISSION_DENIED, message = "command key belongs to another principal", details = { code = "idempotency_principal_mismatch" } })
    end
    local seq, seq_err = codec.need_int(row, "seq")
    if seq_err or not seq then return nil, seq_err end
    local result, result_err = codec.stored(row.result, {} :: domain.JsonObject)
    if result_err then return nil, result_err end
    local hashed, hash_err = codec.need(row, "request_hash")
    if hash_err or not hashed then return nil, hash_err end
    return { receipt = { request_hash = hashed, result = result :: domain.JsonObject }, seq = seq }, nil
end

function M.record(tx: storage.Executor, board_id: string, key: string, hashed: string, principal: string?,
    at: string?, result: domain.JsonObject, seq: integer): (unknown?, error?)
    return tx:execute("INSERT INTO kickside_work_receipt (board_id, command_key, request_hash, principal, at, result, seq) VALUES ($1, $2, $3, $4, $5, $6, $7) ON CONFLICT (board_id, command_key) DO UPDATE SET request_hash = excluded.request_hash, principal = excluded.principal, at = excluded.at, result = excluded.result, seq = excluded.seq",
        { board_id, key, hashed, principal, at, codec.encode(result), seq })
end

return M
