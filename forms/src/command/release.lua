-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Uploads holds the bytes of a form's files. A reference is dropped only after
-- Uploads has let go of the version, so an interrupted release continues later.
local funcs = require("funcs")
local logger = require("logger"):named("kickside.forms")
local database = require("database")
local expiry = require("expiry")
local files = require("files")
local M = {}
type File = files.File
type Failure = {file: File, error: error}

-- each releases every file it can and answers with those it cannot.
function M.each(rows: {File}): (integer, {Failure})
    local released, failures = 0, {}
    for _, file in ipairs(rows) do
        local _, err = funcs.call("kickside.uploads:reap_component_upload", {
            component_id = file.form_id, version_id = file.version_id, owner_impl = "kickside.forms.binding:form"})
        if not err then
            _, err = database.transaction(function(tx): (boolean?, error?)
                local failed = files.forget(tx, file.version_id)
                if failed then return nil, failed end
                return true
            end)
        end
        if err then failures[#failures + 1] = {file = file, error = err} else released = released + 1 end
    end
    return released, failures
end

-- now releases files whose response is gone. The retention callback finishes what fails here.
function M.now(rows: {File})
    local _, failures = M.each(rows)
    if #failures == 0 then return end
    logger:warn("Released files wait for the next retention pass", {files = #failures, error = tostring(failures[1].error)})
    expiry.wake(failures[1].file.form_id)
end

return M
