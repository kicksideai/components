-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Reads the one JSON object from the text of a model answer that was asked for JSON without a structured output
-- mode. It takes the text between the first "{" and the last "}", so a code fence or a short sentence around the
-- object does not matter. Returns the object, or nil and a reason.
local json = require("json")

local M = {}

function M.extract(text)
    if type(text) ~= "string" then return nil, "the answer is not text" end
    local first = text:find("{", 1, true)
    local last
    for position in text:gmatch("()}") do last = position end
    if not first or not last or last < first then return nil, "the answer holds no JSON object" end
    local value, err = json.decode(text:sub(first, last))
    if err or type(value) ~= "table" then return nil, "the answer is not valid JSON" end
    return value
end

return M
