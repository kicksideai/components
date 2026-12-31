-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- A form is a component. Its owner shares it, and every operation on it asks
-- the component module which rights the signed-in person holds.
local component = require("component")
local component_types = require("component_types")
local envelope = require("envelope")
local failure = require("failure")
local types = require("types")
local M = {KIND = "kickside.forms.binding:form", ACCESS = component.ACCESS}
local PAGE = 50
type Listed = {
    id: string, title: string, access: integer, version: integer, live: integer, responses: integer, changed: string,
    deleting_at: unknown?, deletion_job_id: unknown?, deletion_job: unknown?,
}

-- require answers with the rights the person holds, which include the wanted one.
function M.require(id: unknown, wanted: integer): (integer?, error?)
    if type(id) ~= "string" or id == "" then return nil, failure.invalid("Select a form.") end
    local held, err = component.get_context_snapshot(id, wanted, false)
    if err or not held then return nil, err end
    if held.impl_id ~= M.KIND then return nil, failure.absent() end
    return held.access_level :: integer
end

-- outcome turns the answer of the component service into a value or its native error.
local function outcome(result: unknown, err: unknown, method: string): ({[string]: unknown}?, error?)
    if err then return nil, err :: error end
    local refused = envelope.error_of(result :: component_types.ServiceEnvelope, method)
    if refused then return nil, refused end
    return result :: {[string]: unknown}
end

function M.register(id: string, title: string): error?
    local components, err = component.get_service()
    if err or not components then return err :: error? end
    local result, call_err = components:register({component_id = id, impl_id = M.KIND, meta = {title = title}})
    local _, refused = outcome(result, call_err, "register")
    return refused
end

-- delete starts the deletion and names the job that finishes it in the background.
function M.delete(id: string): (string?, error?)
    local components, err = component.get_service()
    if err or not components then return nil, err :: error? end
    local answer, call_err = components:delete({component_id = id})
    local result, refused = outcome(answer, call_err, "delete")
    if refused or not result then return nil, refused end
    return result.job_id :: string?
end

-- Public meta keeps every value as text.
local function count(value: unknown): integer
    return math.floor(tonumber(value) or 0) :: integer
end

function M.list(search: string, offset: integer): ({Listed}?, error?, boolean?)
    local components, open_err = component.get_service()
    if open_err or not components then return nil, open_err :: error? end
    local answer, call_err = components:list({filters = {impl_ids = {M.KIND}, text = search},
        pagination = {limit = PAGE, offset = offset}, ordering = {field = "updated_at", direction = "DESC"}})
    local result, err = outcome(answer, call_err, "list")
    if err or not result then return nil, err end
    local listed: {Listed} = {}
    for i, row in ipairs(result.components :: {types.Row}) do
        local meta = (row.meta or {}) :: {[string]: unknown}
        listed[i] = {id = row.component_id :: string, title = tostring(meta.title or ""), access = row.access_level :: integer,
            version = count(meta.version), live = count(meta.live_revision), responses = count(meta.response_count),
            changed = tostring(row.updated_at), deleting_at = row.deleting_at,
            deletion_job_id = row.deletion_job_id, deletion_job = row.deletion_job}
    end
    return listed, nil, result.has_more == true
end

return M
