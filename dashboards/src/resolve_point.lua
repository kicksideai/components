-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Runs mapper_call.resolve (a point's source and its mapper) as a function of its own, so the read
-- can put a deadline on it as on a func point. The caller's identity carries over through funcs.
-- Owner: WP2 (RC1).
--   input: { decl, page_entry, args, context }
--   returns { data, err = { code, message, field? }, info }
-- field is the name of the field of a format_mismatch; it is a field name, safe to show the viewer.
local mapper_call = require("mapper_call")

local function resolve(input)
    local data, err, info = mapper_call.resolve(input.decl, input.page_entry, input.args, input.context)
    local out = { data = data, info = info }
    if err ~= nil then
        if type(err) == "table" then
            out.err = { code = err.code, message = err.message, field = err.field }
        else
            out.err = { code = "mapping_failed", message = tostring(err) }
        end
    end
    return out
end

return { resolve = resolve }
