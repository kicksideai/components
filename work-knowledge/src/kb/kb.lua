-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- The plugin's own identity owns each board's knowledge base. Callers verify
-- Work access before any result leaves the plugin.
local contract = require("contract")
local security = require("security")
local thread_ingest = require("thread_ingest")
local kb_search = require("kb_search")
local types = require("types")

local BASES = "kickside.knowledge:knowledge_bases"
local SOURCE = "kickside.work.knowledge"
local EMBEDDING_MODEL = "class:embed"

type Outcome = { component_id: string?, error: string? }
type Upserted = { kb: Outcome, created: boolean, error: string? }
type Bases = {
    upsert: (Bases, { name: string, description: string, embedding_model: string }) -> (Upserted?, error?),
    find: (Bases, { name: string }) -> (Outcome?, error?),
    delete: (Bases, { component_id: string }) -> (Outcome?, error?),
}
type Hit = { id: string, meta: { metadata: { work_item_id: unknown }? }? }
type Retrieval = { success: boolean, items: { Hit }?, next_offset: integer? }

local function failure(cause: unknown, message: string): error
    if type(cause) == "userdata" then return errors.wrap(cause :: error, message) end
    return errors.new({ kind = errors.UNAVAILABLE, retryable = true, message = message .. ": " .. tostring(cause),
        details = { code = "knowledge_unavailable" } })
end

local function bases(): (Bases?, error?)
    local definition, err = contract.get(BASES)
    if err or not definition then return nil, failure(err, "knowledge base registry is unavailable") end
    local client, open_err = definition:with_actor(security.actor()):with_scope(security.scope()):open()
    if open_err or not client then return nil, failure(open_err, "knowledge base registry is unavailable") end
    return client :: Bases, nil
end

local function ensure(request: types.EnsureRequest): (types.EnsureResult?, error?)
    local client, err = bases()
    if err or not client then return nil, err end
    local result, upsert_err = client:upsert({ name = request.name, description = "Semantic index of a Work board",
        embedding_model = EMBEDDING_MODEL })
    if upsert_err then return nil, failure(upsert_err, "knowledge base provisioning failed") end
    local id = result and result.kb and result.kb.component_id
    if not result or result.error or type(id) ~= "string" then
        return nil, failure(result and result.error or "no knowledge base", "knowledge base provisioning failed")
    end
    return { kb_id = id }, nil
end

local function write(request: types.WriteRequest): (boolean?, error?)
    for _, document in ipairs(request.documents) do
        local params = {
            external_id = "work:" .. document.item_id,
            external_version = string.format("%020d", document.updated_seq),
            metadata = { source = SOURCE, work_board_id = request.board_id, work_item_id = document.item_id },
        }
        local _, err
        if document.content then
            params.content, params.title, params.content_type = document.content, document.title, "text/plain"
            _, err = thread_ingest.append_content(request.kb_id, params)
        else
            _, err = thread_ingest.delete_content(request.kb_id, params)
        end
        if err then return nil, failure(err, "knowledge document write failed") end
    end
    return true, nil
end

local function query(request: types.QueryRequest): (types.QueryPage?, error?)
    local raw, err = kb_search.query(request.kb_id, { query = request.query, limit = request.limit, offset = request.offset })
    if err then return nil, failure(err, "knowledge search failed") end
    local result = raw :: Retrieval?
    if not result or result.success ~= true then return nil, failure("no result", "knowledge search failed") end
    local ids: { string } = {}
    local seen: { [string]: boolean } = {}
    for _, hit in ipairs(result.items or {}) do
        local id = hit.meta and hit.meta.metadata and hit.meta.metadata.work_item_id
        if type(id) == "string" and not seen[id] then
            seen[id] = true
            ids[#ids + 1] = id
        end
    end
    return { ids = ids, next_offset = result.next_offset }, nil
end

local function drop(request: types.DropRequest): (boolean?, error?)
    local client, err = bases()
    if err or not client then return nil, err end
    local id = request.kb_id
    if not id then
        local found, find_err = client:find({ name = request.name })
        if find_err then return nil, failure(find_err, "knowledge base lookup failed") end
        id = found and found.component_id
        if not id then return true, nil end
    end
    local result, delete_err = client:delete({ component_id = id :: string })
    if delete_err and delete_err:kind() == errors.NOT_FOUND then return true, nil end
    if delete_err then return nil, failure(delete_err, "knowledge base removal failed") end
    if result and result.error then return nil, failure(result.error, "knowledge base removal failed") end
    return true, nil
end

return { ensure = ensure, write = write, query = query, drop = drop }
