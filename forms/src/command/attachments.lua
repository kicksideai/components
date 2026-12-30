-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- A respondent's file becomes a version the form owns. Uploads stores bytes for
-- a person, so the form's stored execution identity writes and hands them over.
local component = require("component")
local error_envelope = require("error_envelope")
local execution_identity = require("execution_identity")
local funcs = require("funcs")
local security = require("security")
local uploads = require("uploads")
local M = {}

type Attachment = {form_id: string, version_id: string, filename: string, mime_type: string, content: string, lease_until: string}

-- place runs in the respondent's frame. Its caller has admitted the file.
function M.place(input: Attachment): (boolean?, error?)
    local receipt, err = component.get_identity_receipt(input.form_id)
    if err or not receipt then return nil, err end
    local _, store_err = execution_identity.run_as(receipt.execution_identity, "kickside.forms.command:store_attachment", input,
        {deferred_owner = "kickside.forms.command:place_attachment", execution_root = input.form_id})
    if store_err then return nil, store_err :: error end
    return true
end

-- store runs as the form's identity, which holds WRITE on the form.
function M.store(input: Attachment): (boolean?, error?)
    local actor = security.actor()
    if not actor then
        return nil, errors.new({kind = errors.PERMISSION_DENIED, message = "Attachment storage needs an identity"})
    end
    local personal, store_err = uploads.store_file(actor:id(), input.content, input.filename, #input.content, input.mime_type)
    if store_err or not personal then return nil, store_err end
    local _, adopt_err = funcs.call("kickside.uploads:adopt_component_upload", {
        upload_id = personal.uuid, component_id = input.form_id, version_id = input.version_id,
        lease_until = input.lease_until,
    })
    local err = error_envelope.cleanup(function(): (any, error?) return uploads.delete_upload(personal.uuid) end,
        adopt_err, "delete the personal copy of an attachment")
    if err then return nil, err end
    return true, nil
end

return M
