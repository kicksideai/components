-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Uploads holds the bytes of a form's files. A reference is dropped only after
-- Uploads has let go of the version, so an interrupted release continues later.
local funcs = require("funcs")
local logger = require("logger"):named("kickside.forms")
local database = require("database")
local files = require("files")
local M = {}
type File = files.File

function M.each(rows: {File}): (integer, error?)
    local done, first_err = 0, nil
    for _, file in ipairs(rows) do
        local _, err = funcs.call("kickside.uploads:reap_component_upload", {
            component_id = file.form_id, version_id = file.version_id, owner_impl = "kickside.forms.binding:form"})
        if not err then
            local _, forget_err = database.transaction(function(tx): (boolean?, error?)
                local failed = files.forget(tx, file.version_id)
                if failed then return nil, failed end
                return true
            end)
            err = forget_err
        end
        if err then first_err = first_err or err else done = done + 1 end
    end
    return done, first_err
end

-- now releases files whose response is gone. The retention callback finishes what fails here.
function M.now(rows: {File})
    local _, err = M.each(rows)
    if err then logger:warn("Released files wait for the next retention pass", {error = tostring(err)}) end
end

return M
