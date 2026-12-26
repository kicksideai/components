-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Runs an extractor on an upload from the Test tab. A failed run answers with
-- the canonical error envelope; its details carry the run id and step trace so
-- the page can show where it stopped.
local http = require("http")
local client = require("client")
local http_errors = require("http_errors")

local function run()
    local res = http.response()
    res:set_content_type(http.CONTENT.JSON)
    local dto, err = http.request():body_json()
    if err or type(dto) ~= "table" then
        local invalid = errors.new({ kind = errors.INVALID, message = "Request must be a JSON object" })
        res:set_status(http_errors.for_error(invalid))
        return res:write_json(http_errors.response(invalid))
    end
    local result, run_err = client.run({ extractor_id = http.request():param("id"), upload_id = dto.upload_id, pages = dto.pages, caller = "ui" })
    if run_err then
        local status = http_errors.for_error(run_err)
        local body = http_errors.response(run_err)
        if status >= 500 and type(run_err) == "userdata" then
            local raw_details = (run_err :: any):details()
            if type(raw_details) == "table" and type(raw_details.run_id) == "string" and type(raw_details.trace) == "table" then
                body.error = tostring((run_err :: any):message() or body.error)
                body.details = { run_id = raw_details.run_id, trace = raw_details.trace }
            end
        end
        res:set_status(status)
        return res:write_json(body)
    end
    res:set_status(200)
    res:write_json(result)
end

return { run = run }
