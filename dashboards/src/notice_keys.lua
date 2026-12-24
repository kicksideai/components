-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Shared validation for source metadata, subscription requests and bus payloads.
local M = {}

function M.namespace(id)
    if type(id) == "string" and #id <= 512 then
        return id:match("^([^:%c%s]+):[^:%c%s]+$")
    end
end

function M.key(value)
    if type(value) ~= "table" or not M.namespace(value.reader) or type(value.target) ~= "string" then
        return nil
    end
    local target = value.target
    if #target > 2048 or select(2, target:gsub("[^\128-\191]", "")) > 512 or target:find("%z") then
        return nil
    end
    return value.reader .. "\0" .. target
end

function M.list(values)
    if type(values) ~= "table" then
        return nil
    end
    local keys, count = {}, 0
    for i, value in pairs(values) do
        count = count + 1
        if type(i) ~= "number" or i < 1 or i > 16 or i % 1 ~= 0 or not M.key(value) then
            return nil
        end
        keys[i] = { reader = value.reader, target = value.target }
    end
    for i = 1, count do
        if not keys[i] then
            return nil
        end
    end
    return keys
end

return M
