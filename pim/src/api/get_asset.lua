-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- GET /pim/catalogs/{id}/assets/{asset_id} - serve one catalog-owned asset or its metadata.
local contract = require("contract")
local http = require("http")
local security = require("security")
local catalog_client = require("catalog_client")
local http_errors = require("http_errors")
local api_types = require("api_types")
local types = require("types")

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
    res:set_status(http_errors.classify(err) :: number)
    res:write_json(http_errors.response(err) :: api_types.Envelope)
end

local function asset_not_found(): error
    return errors.new({ kind = errors.NOT_FOUND, message = "catalog asset not found", details = { code = "asset_not_found" } })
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

local function read_raw_bytes(catalog_id: string, asset_id: string): (string?, error?)
    local def, def_err = contract.get("kickside.contract:content_provider")
    if def_err or not def then
        return nil, def_err or errors.new({ kind = errors.UNAVAILABLE, message = "content provider contract unavailable",
            details = { code = "asset_content_unavailable" } })
    end
    local provider, open_err = def:open("kickside.uploads:content_provider", { upload_id = asset_id })
    if open_err or not provider then
        return nil, open_err or errors.new({ kind = errors.UNAVAILABLE, message = "asset content provider unavailable",
            details = { code = "asset_content_unavailable" } })
    end
    local data, read_err = (provider :: types.ContentProvider):get_content({
        format = "raw",
        max_size = types.LIMITS.asset_bytes + 1,
    })
    if read_err then
        if errors.is(read_err, errors.NOT_FOUND) or errors.is(read_err, errors.PERMISSION_DENIED) then
            return nil, asset_not_found()
        end
        return nil, errors.new({ kind = read_err:kind(), message = read_err:message(), retryable = read_err:retryable(),
            cause = read_err, details = { code = "asset_content_unavailable" } })
    end
    if not data or not data.success or type(data.content) ~= "string" then
        if data and data.error then
            local err = data.error
            return nil, errors.new({ kind = err:kind(), message = err:message(), retryable = err:retryable(),
                cause = err, details = { code = "asset_content_unavailable" } })
        end
        return nil, asset_not_found()
    end
    if not data.source_ref or data.source_ref.component_id ~= catalog_id or data.source_ref.upload_id ~= asset_id then
        return nil, asset_not_found()
    end
    local bytes = data.content :: string
    if data.truncated or #bytes > types.LIMITS.asset_bytes then
        return nil, errors.new({ kind = errors.INVALID, message = "catalog asset exceeds maximum size",
            details = { code = "asset_too_large" } })
    end
    return bytes, nil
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
    local catalog_id = tostring(req:param("id") or ""):match("^%s*(.-)%s*$") or ""
    if catalog_id == "" then
        return reject(res, errors.new({ kind = errors.INVALID, message = "catalog_id required",
            details = { code = "invalid_request" } }))
    end
    local asset_id = tostring(req:param("asset_id") or "")
    local meta_only = req:query("meta") == "true" or req:query("meta") == "1"
    local catalog, open_err = catalog_client.open()
    if open_err or not catalog then
        return reject(res, open_err or errors.new({ kind = errors.UNAVAILABLE, message = "catalog service unavailable" }))
    end
    -- Always verify catalog READ access and active catalog ownership via the catalog contract first.
    local asset, err = catalog:get_asset({ catalog_id = catalog_id, asset_id = asset_id, meta_only = true })
    if err or not asset then
        return reject(res, err or asset_not_found())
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
    if asset.size > types.LIMITS.asset_bytes then
        return reject(res, errors.new({ kind = errors.INVALID, message = "catalog asset exceeds maximum size",
            details = { code = "asset_too_large" } }))
    end
    -- Serve raw bytes directly from the content provider without base64 encode/RPC/decode round-trip.
    local bytes, read_err = read_raw_bytes(catalog_id, asset.asset_id)
    if read_err or not bytes then
        return reject(res, read_err or asset_not_found())
    end
    local filename = safe_filename(asset.filename)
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
