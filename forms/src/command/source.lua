-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Accepted responses as a pullable source, read with the caller's right on the form.
local time = require("time")
local access = require("access")
local database = require("database")
local failure = require("failure")
local requests = require("requests")
local responses = require("responses")
local types = require("types")
local M = {}
local PAGE = 100
type DataError = {code: string, message: string, retriable: boolean, scope: string}
type Item = {item_key: string, dedup_key: string, op: string, occurred_at: string, payload: {[string]: unknown}}
type Page = {success: boolean, error: DataError?, items: {Item}?, next_cursor: {seq: integer}?, has_more: boolean?}
type Pull = {config: {[string]: unknown}?, cursor: {[string]: unknown}?, limit: integer?}

local function refuse(code: string, scope: string, message: string, retriable: boolean?): Page
    return {success = false, error = {code = code, message = message, retriable = retriable == true, scope = scope}}
end

-- The component module answers a deleted form like one the caller cannot read.
local function refusal(err: error): Page
    if errors.is(err, errors.NOT_FOUND) then return refuse("not_found", "flow", "This form does not exist any more.") end
    if errors.is(err, errors.PERMISSION_DENIED) then return refuse("permission_denied", "identity",
        "This form is deleted, or this source has no read access to it.") end
    if errors.is(err, errors.INVALID) then return refuse("invalid_config", "flow", err:message()) end
    return refuse("provider_unavailable", "provider", "Forms storage is unavailable.", true)
end

local function boundaries(config: {[string]: unknown}): (integer?, string | error)
    local after, since = 0, ""
    if config.after_seq ~= nil and config.after_seq ~= "" then
        if type(config.after_seq) ~= "string" or not config.after_seq:match("^%d+$") then
            return nil, failure.invalid("Start after must be a nonnegative response number.")
        end
        after = tonumber(config.after_seq) :: integer
    end
    if config.backfill_since ~= nil and config.backfill_since ~= "" then
        local at = type(config.backfill_since) == "string" and time.parse(time.RFC3339, config.backfill_since) or nil
        if not at then return nil, failure.invalid("Expected an RFC3339 timestamp.") end
        since = at:utc():format(time.RFC3339)
    end
    return after, since
end

local function item(form_id: string, row: types.Row): (Item?, error?)
    local fields, err = database.decode(row.answers, "response")
    if err then return nil, err end
    local id = row.id :: string
    return {item_key = id, dedup_key = id, op = "upsert", occurred_at = row.created :: string, payload = {
        form_id = form_id, revision = row.revision, submission_id = id, score = row.score, placement = row.placement, fields = fields,
        request_ref = requests.reference(row.actor_id, form_id, row.revision, row.request_id)}}
end

function M.pull(req: Pull): Page
    local config = (type(req.config) == "table" and req.config or {}) :: {[string]: unknown}
    local form_id = config.form_id
    if type(form_id) ~= "string" or form_id == "" then return refuse("invalid_config", "flow", "Select a form.") end
    if config.placement ~= nil and type(config.placement) ~= "string" then return refuse("invalid_config", "flow", "Placement must be text.") end
    local start, since = boundaries(config)
    if not start then return refusal(since :: error) end
    local _, denied = access.require(form_id, access.ACCESS.READ)
    if denied then return refusal(denied) end
    local seq = math.max(tonumber((req.cursor or {}).seq) or 0, start) :: integer
    local limit = req.limit or PAGE
    local rows, err = database.transaction(function(tx): ({types.Row}?, error?)
        return responses.after(tx, {form_id = form_id, after = seq, placement = (config.placement or "") :: string,
            since = since :: string, limit = limit + 1})
    end)
    if err or not rows then return refusal(err or failure.storage("no rows")) end
    local items: {Item} = {}
    for i, row in ipairs(rows) do
        if i > limit then break end
        local next_item = item(form_id, row)
        -- The page ends before an unreadable response, and the next pull reports it.
        if not next_item then
            if i > 1 then break end
            return refuse("provider_error", "item", "Response " .. tostring(row.seq) .. " cannot be read.")
        end
        items[i] = next_item
        seq = row.seq :: integer
    end
    return {success = true, items = items, next_cursor = {seq = seq}, has_more = #items < #rows}
end

return M
