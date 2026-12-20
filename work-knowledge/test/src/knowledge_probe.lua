-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Reads the plugin's knowledge bases as their owner so tests can observe
-- indexing and cleanup without widening any caller's access.
local contract = require("contract")
local security = require("security")
local sql = require("sql")

type Map = { [string]: unknown }

local function run(input: { op: string, name: string? }): (unknown, error?)
    local definition = assert(contract.get("kickside.knowledge:knowledge_bases"))
    local bases = assert(definition:with_actor(security.actor()):with_scope(security.scope()):open())
    if input.op == "list" then
        local listed, err = bases:list({})
        if err then return nil, err end
        local names: { string } = {}
        for _, entry in ipairs((listed or {}) :: { Map }) do
            local meta = (entry.meta or {}) :: Map
            local name = entry.name or meta.name or meta.title
            if type(name) == "string" and name:sub(1, 15) == "work-knowledge:" then names[#names + 1] = name end
        end
        return names, nil
    end
    if input.op == "documents" then
        local found, err = bases:find({ name = input.name })
        if err or not found then return nil, err end
        local db = assert(sql.get("app:db"))
        local rows = assert(db:query("SELECT item_id, content FROM app_kb_doc WHERE kb_id = $1 ORDER BY item_id",
            { (found :: Map).component_id }))
        db:release()
        return rows, nil
    end
    return nil, errors.new({ kind = errors.INVALID, message = "unknown probe" })
end

return { run = run }
