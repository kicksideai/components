-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- GET /pim/catalogs/{id}/assets/{asset_id} - serve one catalog-owned asset or its metadata.
local base64 = require("base64")
local http = require("http")
local security = require("security")
local catalog_client = require("catalog_client")
local http_errors = require("http_errors")
local api_types = require("api_types")

local SAFE_INLINE_IMAGES: { [string]: boolean } = {
    ["image/png"] = true,
    ["image/jpeg"] = true,
    ["image/webp"] = true,
    ["image/gif"] = true,
    ["image/avif"] = true,
}

local function reject(res: http.Response, err: error)
    res:set_content_type(http.CONTENT.JSON)
    res:set_header("Cache-Control", "no-store")
    res:set_status(http_errors.classify(err))
    res:write_json(http_errors.response(err) :: api_types.Envelope)
end

local function normalize_mime(raw: string?): string
    if type(raw) ~= "string" then return "application/octet-stream" end
    local base = raw:match("^%s*([^;]+)") or ""
    base = (base:gsub("%s+$", "")):lower()
    if base:match("^[a-z0-9][a-z0-9!#$&^_.+%-]*/[a-z0-9][a-z0-9!#$&^_.+%-]*$") then
        return base
    end
    return "application/octet-stream"
end

local function safe_filename(raw: string?): string
    if type(raw) ~= "string" then return "asset" end
    local name = raw:match("([^/\\]+)$") or raw
    name = name:gsub("[%c\"\\/;]", "_"):gsub("^%s+", ""):gsub("%s+$", "")
    if #name > 180 then name = name:sub(1, 180) end
    if name == "" or name == "." or name == ".." then return "asset" end
    return name
end

local function handler()
    local res, req = http.response(), http.request()
    if not res or not req then return end
    if not security.actor() then
        res:set_content_type(http.CONTENT.JSON)
        res:set_header("Cache-Control", "no-store")
        res:set_status(http.STATUS.UNAUTHORIZED)
        res:write_json({ success = false, error = "Authentication required" })
        return
    end
    local catalog_id = tostring(req:param("id") or "")
    local asset_id = tostring(req:param("asset_id") or "")
    local meta_only = req:query("meta") == "true" or req:query("meta") == "1"
    local catalog, open_err = catalog_client.open()
    if open_err or not catalog then
        return reject(res, open_err or errors.new({ kind = errors.UNAVAILABLE, message = "catalog service unavailable" }))
    end
    local asset, err = catalog:get_asset({ catalog_id = catalog_id, asset_id = asset_id, meta_only = meta_only })
    if err or not asset then
        return reject(res, err or errors.new({ kind = errors.NOT_FOUND, message = "catalog asset not found" }))
    end
    local media_type = normalize_mime(asset.media_type)
    if meta_only then
        res:set_content_type(http.CONTENT.JSON)
        res:set_header("Cache-Control", "private, no-store")
        res:set_status(http.STATUS.OK)
        res:write_json({
            success = true,
            data = {
                asset_id = asset.asset_id,
                filename = asset.filename,
                media_type = media_type,
                size = asset.size,
            },
        })
        return
    end
    local filename = safe_filename(asset.filename)
    local encoded: string? = asset.bytes_base64
    asset = nil
    if type(encoded) ~= "string" then
        return reject(res, errors.new({ kind = errors.INTERNAL, message = "catalog asset bytes unavailable" }))
    end
    local bytes, decode_err = base64.decode(encoded :: string)
    encoded = nil
    if decode_err or type(bytes) ~= "string" then
        return reject(res, errors.new({ kind = errors.INTERNAL, message = "failed to decode catalog asset bytes" }))
    end
    local disposition = SAFE_INLINE_IMAGES[media_type] and "inline" or "attachment"
    res:set_header("X-Content-Type-Options", "nosniff")
    res:set_header("Cache-Control", "private, no-store")
    res:set_header("Content-Security-Policy", "default-src 'none'; sandbox")
    res:set_header("Content-Disposition", disposition .. '; filename="' .. filename .. '"')
    res:set_content_type(media_type)
    res:set_status(http.STATUS.OK)
    res:write(bytes)
end

return { handler = handler }
