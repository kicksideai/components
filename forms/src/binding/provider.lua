-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local registry = require("registry")
local security = require("security")
local answering = require("answering")
local editing = require("editing")
local failure = require("failure")
local source = require("source")
local types = require("types")
local M = {}
type Named = {id: string, revision: string}
type Resolution = {
    action: string?, form: {receipt: string?}?,
    item: {item_id: string?, metadata: {form_id: string?, request_id: string?, revision: unknown}?}?,
}

function M.packaged(ref: Named): (unknown?, error?)
    if not security.can("access", "kickside.forms:admin.endpoint") then return nil, failure.denied("Reading form templates needs access to Forms.") end
    local entry, err = registry.get(ref.id)
    if err and not errors.is(err, errors.NOT_FOUND) then return nil, err end
    if not entry or entry.meta.type ~= "kickside.forms:form" or entry.meta.revision ~= ref.revision then
        return nil, failure.absent("Unknown form revision.")
    end
    return {id = ref.id, revision = ref.revision, definition = entry.data.definition}
end

function M.stored(ref: types.Reference): (unknown?, error?)
    return editing.stored(ref)
end

function M.pull(req: source.Pull): source.Page
    return source.pull(req)
end

-- validate_receipt lets Inbox close a request only for its accepted answer.
function M.validate_receipt(input: Resolution): (unknown?, error?)
    local actor, item = security.actor(), input.item or {}
    local meta = item.metadata or {}
    if actor and input.action == "submitted" then
        local accepted, err = answering.accepted(actor:id(), meta.form_id, meta.request_id or item.item_id, meta.revision,
            input.form and input.form.receipt)
        if err then return nil, err end
        if accepted then return {ok = true} end
    end
    return {refusal = {code = "submission_required", message = "Complete this form before closing the request."}}
end

return M
