-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- A deterministic harness engine behind the real knowledge control plane: it
-- folds content events into a table and ranks documents by query word matches.
local sql = require("sql")
local ctx = require("ctx")
local json = require("json")
local component = require("component")

type Map = { [string]: unknown }
type Event = { type: string, body: unknown }
type Body = { content: string?, metadata: { work_item_id: string?, external_version: string? }? }
local M = {}

local function db(): sql.DB
    local handle = assert(sql.get("app:db"))
    assert(handle:execute([[CREATE TABLE IF NOT EXISTS app_kb_store (component_id TEXT PRIMARY KEY, config TEXT NOT NULL)]]))
    assert(handle:execute([[CREATE TABLE IF NOT EXISTS app_kb_doc (kb_id TEXT NOT NULL, item_id TEXT NOT NULL,
        version TEXT NOT NULL, content TEXT NOT NULL, metadata TEXT NOT NULL, PRIMARY KEY (kb_id, item_id))]]))
    return handle
end

function M.create_store(input: Map): Map
    local handle = db()
    assert(handle:execute("INSERT INTO app_kb_store (component_id, config) VALUES ($1, $2) ON CONFLICT (component_id) DO NOTHING",
        { input.component_id, json.encode(input.config or {}) }))
    handle:release()
    return { success = true, store_id = input.component_id }
end

function M.get_store(input: Map): (Map?, error?)
    local handle = db()
    local rows = assert(handle:query("SELECT config FROM app_kb_store WHERE component_id = $1", { input.component_id }))
    handle:release()
    if not rows[1] then return nil, errors.new({ kind = errors.NOT_FOUND, message = "store absent" }) end
    return { success = true, component_id = input.component_id, kb_type = "work_test", config = json.decode(rows[1].config :: string) }, nil
end

function M.update_config(input: Map): Map
    local handle = db()
    assert(handle:execute("UPDATE app_kb_store SET config = $1 WHERE component_id = $2", { json.encode(input.config), input.component_id }))
    handle:release()
    return { success = true }
end

function M.delete_store(input: Map): Map
    local handle = db()
    assert(handle:execute("DELETE FROM app_kb_doc WHERE kb_id = $1", { input.component_id }))
    assert(handle:execute("DELETE FROM app_kb_store WHERE component_id = $1", { input.component_id }))
    handle:release()
    return { success = true }
end

function M.delete(): Map
    return M.delete_store({ component_id = ctx.get("component_id") })
end

function M.fold(input: { thread_id: string, range: { to_seq: integer }, events: { Event } }): Map
    local handle = db()
    for _, event in ipairs(input.events) do
        local raw = event.body
        if type(raw) == "string" then raw = json.decode(raw) end
        local body = raw :: Body
        local metadata = body.metadata or {}
        local item, version = metadata.work_item_id, metadata.external_version
        if item and version and event.type == "kickside.knowledge.events:content.upserted" then
            assert(handle:execute([[INSERT INTO app_kb_doc (kb_id, item_id, version, content, metadata) VALUES ($1, $2, $3, $4, $5)
                ON CONFLICT (kb_id, item_id) DO UPDATE SET version = excluded.version, content = excluded.content,
                metadata = excluded.metadata WHERE app_kb_doc.version <= excluded.version]],
                { input.thread_id, item, version, body.content or "", json.encode(metadata) }))
        elseif item and version and event.type == "kickside.knowledge.events:content.deleted" then
            assert(handle:execute("DELETE FROM app_kb_doc WHERE kb_id = $1 AND item_id = $2 AND version <= $3",
                { input.thread_id, item, version }))
        end
    end
    handle:release()
    return { body = {}, last_seq = input.range.to_seq }
end

-- Ranks documents by the number of distinct query words they contain.
function M.query(input: { query: string, limit: integer?, offset: integer? }): (Map?, error?)
    local id = ctx.get("component_id") :: string
    local _, err = component.validate_access(id, component.ACCESS.READ)
    if err then return nil, err end
    local words: { string } = {}
    for word in input.query:lower():gmatch("%w+") do words[#words + 1] = word end
    local handle = db()
    local rows = assert(handle:query("SELECT item_id, content, metadata FROM app_kb_doc WHERE kb_id = $1 ORDER BY item_id", { id }))
    handle:release()
    type Scored = { score: integer, row: Map }
    local scored: { Scored } = {}
    for _, row in ipairs(rows) do
        local content = (row.content :: string):lower()
        local score = 0
        for _, word in ipairs(words) do
            if content:find(word, 1, true) then score = score + 1 end
        end
        if score > 0 then scored[#scored + 1] = { score = score, row = row } end
    end
    table.sort(scored, function(a: Scored, b: Scored): boolean
        if a.score ~= b.score then return a.score > b.score end
        return (a.row.item_id :: string) < (b.row.item_id :: string)
    end)
    local offset, limit = input.offset or 0, input.limit or 100
    local items: { Map } = {}
    for i = offset + 1, math.min(#scored, offset + limit) do
        local row = scored[i].row
        items[#items + 1] = { id = row.item_id, content = row.content,
            meta = { similarity = scored[i].score / math.max(#words, 1), metadata = json.decode(row.metadata :: string) } }
    end
    local result: Map = { success = true, items = items, count = #items }
    if offset + limit < #scored then result.next_offset = offset + limit end
    return result, nil
end

return M
