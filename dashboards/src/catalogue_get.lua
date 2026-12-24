-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- GET /api/v1/dashboards/catalogue (discovery contract section 3).
-- Any signed-in user may read the catalogue (the router authenticates the caller).
-- ?kind=tiles,points returns only those parts; ?q=text keeps the entries whose title or
-- description contain the text. Owner: WP3 (RC1).
local http = require("http")
local logger = require("logger")
local catalogue = require("catalogue")
local frame = require("frame")

local function handler()
    local req = http.request()
    local res = http.response()
    res:set_content_type(http.CONTENT.JSON)

    local doc, err = catalogue.document({ kind = req:query("kind"), q = req:query("q") })
    if not doc then
        res:set_status(http.STATUS.BAD_REQUEST)
        res:write_json({ error = { code = "invalid_kind", message = tostring(err) } })
        return
    end
    -- The frame writer, as the read path uses: an empty cell in an example is JSON null, not a marker object.
    local text, eerr = frame.encode(doc)
    if eerr or type(text) ~= "string" then
        logger:error("dashboards: catalogue cannot be encoded", { error = tostring(eerr) })
        res:set_status(http.STATUS.INTERNAL_ERROR)
        res:write('{"error":{"code":"internal","message":"The catalogue cannot be encoded"}}')
        return
    end
    res:set_status(http.STATUS.OK)
    res:write(text)
end

return { handler = handler }
