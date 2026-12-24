-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- POST /api/v1/dashboards/pages (contracts section 3).
-- Reads the body and the Idempotency-Key header and hands them to kickside.dashboards:publish, which
-- validates the spec, checks the revision, stores the row and creates or updates the view.page entry.
-- Answers 200 with the page, 202 with { state = "applying", idempotency_key } while the page is being
-- applied, and for an error the status of the error with { error = { code, message, current_revision? } }.
local http = require("http")
local publish_lib = require("publish")

local function handler()
    local req = http.request()
    local res = http.response()
    res:set_content_type(http.CONTENT.JSON)

    local header = req:header("Idempotency-Key")
    if header == "" then
        header = nil
    end
    local result, failure = publish_lib.publish(req:body(), { idempotency_key = header })
    local err = failure or { status = 500, code = "internal", message = "Cannot publish the page" }
    if not result then
        res:set_status(err.status)
        res:write_json({
            error = { code = err.code, message = err.message, current_revision = err.current_revision,
                findings = err.findings, more_findings = err.more_findings },
            replayed = err.replayed,
        })
        return
    end

    if result.state == "applying" then
        res:set_status(http.STATUS.ACCEPTED)
    else
        res:set_status(http.STATUS.OK)
    end
    res:write_json(result)
end

return { handler = handler }
