-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- POST /pim/catalogs/{id}/assets - upload or adopt a catalog-owned media asset.
local contract = require("contract")
local http = require("http")
local json = require("json")
local security = require("security")
local catalog_client = require("catalog_client")
local http_errors = require("http_errors")
local types = require("types")
local api_types = require("api_types")
local upload_lib = require("upload_lib")
local upload_mime = require("upload_mime")

type UploadResult = { uuid: string, mime_type: string?, size: integer? }
type UploadStore = {
    store_file: (string, unknown, string, integer, string?) -> (UploadResult?, error?),
    delete_upload: (string) -> (unknown, error?),
}
type UploadMime = {
    get_mime_type_from_extension: (string) -> string,
}
type MediaRules = { max_bytes: integer?, media_types: { string }? }
type PreMeta = { media_type: string?, size: integer? }

local MULTIPART_HEADROOM = 65536

local function respond(res: http.Response, status: number, body: api_types.Envelope)
    res:set_content_type(http.CONTENT.JSON)
    res:set_header("Cache-Control", "no-store")
    res:set_status(status)
    res:write_json(body)
end

local function reject(res: http.Response, err: error)
    respond(res, http_errors.classify(err), http_errors.response(err) :: api_types.Envelope)
end

local function invalid(message: string, code: string): error
    return errors.new({ kind = errors.INVALID, message = message, details = { code = code } })
end

local function normalize_mime(raw: string?): string?
    if type(raw) ~= "string" then return nil end
    local base = raw:match("^%s*([^;]+)") or ""
    base = (base:gsub("%s+$", "")):lower()
    if base:match("^[a-z0-9][a-z0-9!#$&^_.+%-]*/[a-z0-9][a-z0-9!#$&^_.+%-]*$") then
        return base
    end
    return nil
end

local function form_value(values: unknown, key: string): string?
    if type(values) ~= "table" then return nil end
    local raw = (values :: { [string]: unknown })[key]
    if type(raw) == "string" then return raw end
    if type(raw) == "table" then
        local first = (raw :: { unknown })[1]
        if type(first) == "string" then return first end
    end
    return nil
end

local function media_allowed(mime: string, patterns: { string }): boolean
    local wildcard = mime:match("^[^/]+/")
    for _, pattern in ipairs(patterns) do
        if pattern == mime or (wildcard and pattern == wildcard .. "*") then return true end
    end
    return false
end

local function attribute_rules(schema: types.SchemaView, code: string?): (MediaRules?, error?)
    if not code or code == "" then return nil, nil end
    local attr = schema.attributes[code]
    if not attr then
        return nil, invalid("unknown attribute " .. code, "unknown_attribute")
    end
    if attr.form ~= "ref" or attr.config.target ~= "asset" then
        return nil, invalid(code .. " is not an asset attribute", "invalid_asset_attribute")
    end
    return { max_bytes = attr.config.max_bytes, media_types = attr.config.media_types }, nil
end

local function check_media(size: integer, media_type: string?, rules: MediaRules?): error?
    local max_bytes = types.LIMITS.asset_bytes
    if rules and rules.max_bytes and rules.max_bytes < max_bytes then
        max_bytes = rules.max_bytes
    end
    if size < 1 then return invalid("file must not be empty", "empty_file") end
    if size > max_bytes then return invalid("asset exceeds maximum allowed size", "asset_too_large") end
    if media_type and rules and rules.media_types and #rules.media_types > 0 then
        if not media_allowed(media_type, rules.media_types) then
            return invalid("media type is not allowed for this attribute", "asset_media_type")
        end
    end
    return nil
end

local function inspect_upload(upload_id: string): (types.ContentInfo?, error?)
    local def, def_err = contract.get("kickside.contract:content_provider")
    if def_err or not def then
        return nil, def_err or errors.new({ kind = errors.UNAVAILABLE, message = "content provider contract unavailable" })
    end
    local provider, open_err = def:open("kickside.uploads:content_provider", { upload_id = upload_id })
    if open_err or not provider then
        return nil, open_err or errors.new({ kind = errors.UNAVAILABLE, message = "upload content provider unavailable" })
    end
    return (provider :: types.ContentProvider):get_info({ format = "raw" })
end

local function cleanup_stored(upload_id: string)
    local uploader = upload_lib :: UploadStore
    local _ = uploader.delete_upload(upload_id)
end

local function adopt_and_respond(res: http.Response, catalog: types.Catalog, catalog_id: string,
    upload_id: string, rules: MediaRules?, cleanup_upload: boolean?, pre_meta: PreMeta?)
    local pre_media_type: string
    local pre_size: integer
    if pre_meta then
        pre_media_type = normalize_mime(pre_meta.media_type) or "application/octet-stream"
        pre_size = math.tointeger(pre_meta.size or 0) or 0
    else
        local info, info_err = inspect_upload(upload_id)
        if info_err or not info then
            if cleanup_upload then cleanup_stored(upload_id) end
            return reject(res, info_err or errors.new({ kind = errors.NOT_FOUND, message = "upload not found",
                details = { code = "upload_not_found" } }))
        end
        pre_media_type = normalize_mime(info.content_type) or "application/octet-stream"
        pre_size = math.tointeger(info.size or 0) or 0
    end
    local pre_err = check_media(pre_size, pre_media_type, rules)
    if pre_err then
        if cleanup_upload then cleanup_stored(upload_id) end
        return reject(res, pre_err)
    end
    local adopted, adopt_err = catalog:adopt_asset({ catalog_id = catalog_id, upload_id = upload_id })
    if adopt_err or not adopted then
        if cleanup_upload then cleanup_stored(upload_id) end
        return reject(res, adopt_err or errors.new({ kind = errors.INTERNAL, message = "asset adoption returned no result" }))
    end
    local asset_id = adopted.asset.ref[2]
    local meta, meta_err = catalog:get_asset({ catalog_id = catalog_id, asset_id = asset_id, meta_only = true })
    if meta_err or not meta then
        return reject(res, meta_err or errors.new({ kind = errors.INTERNAL, message = "adopted asset metadata unavailable" }))
    end
    local media_type = normalize_mime(meta.media_type) or "application/octet-stream"
    respond(res, http.STATUS.OK, {
        success = true,
        data = {
            asset_id = meta.asset_id,
            filename = meta.filename,
            media_type = media_type,
            size = meta.size,
            asset = adopted.asset,
            token = adopted.token,
        },
    })
end

local function handler()
    local res, req = http.response(), http.request({ max_body = types.LIMITS.asset_bytes + MULTIPART_HEADROOM })
    if not res or not req then return end
    local actor = security.actor()
    if not actor then
        res:set_content_type(http.CONTENT.JSON)
        res:set_header("Cache-Control", "no-store")
        res:set_status(http.STATUS.UNAUTHORIZED)
        res:write_json({ success = false, error = "Authentication required" })
        return
    end
    local catalog_id = tostring(req:param("id") or "")
    if catalog_id == "" then return reject(res, invalid("catalog_id required", "invalid_request")) end
    local catalog, open_err = catalog_client.open()
    if open_err or not catalog then
        return reject(res, open_err or errors.new({ kind = errors.UNAVAILABLE, message = "catalog service unavailable" }))
    end
    local schema, schema_err = catalog:get_schema({ catalog_id = catalog_id })
    if schema_err or not schema then
        return reject(res, schema_err or errors.new({ kind = errors.PERMISSION_DENIED, message = "catalog access denied" }))
    end
    if not schema.access or not schema.access.write then
        return reject(res, errors.new({ kind = errors.PERMISSION_DENIED, message = "catalog write access required",
            details = { code = "catalog_access_denied" } }))
    end

    if req:is_content_type(http.CONTENT.MULTIPART) then
        local form, parse_err = req:parse_multipart(types.LIMITS.asset_bytes + MULTIPART_HEADROOM)
        if parse_err or not form then
            return reject(res, invalid("failed to parse multipart upload", "invalid_multipart_upload"))
        end
        local files = form.files
        local file_list = files and files.file or nil
        local file_part = file_list and file_list[1] or nil
        if not file_part then
            return reject(res, invalid("missing 'file' field in multipart upload", "file_required"))
        end
        local attribute_code = form_value(form.values, "attribute")
        local rules, rules_err = attribute_rules(schema, attribute_code)
        if rules_err then return reject(res, rules_err) end

        local filename = file_part:name() or "file"
        local raw_mime = file_part:header("Content-Type") or "application/octet-stream"
        local declared_mime = normalize_mime(raw_mime)
        if not declared_mime then
            return reject(res, invalid("invalid file media type", "asset_media_type"))
        end
        local file_size = math.tointeger(file_part:size() or 0) or 0
        -- Resolve generic application/octet-stream through uploads' extension classifier
        -- before writing any blob so spoofed disallowed files are rejected with zero side effects.
        local effective_mime = declared_mime
        if effective_mime == "application/octet-stream" then
            effective_mime = normalize_mime((upload_mime :: UploadMime).get_mime_type_from_extension(filename))
                or "application/octet-stream"
        end
        local pre_err = check_media(file_size, effective_mime, rules)
        if pre_err then return reject(res, pre_err) end

        local stream, stream_err = file_part:stream()
        if stream_err or not stream then
            return reject(res, stream_err or errors.new({ kind = errors.INTERNAL, message = "failed to read upload stream" }))
        end
        local uploader = upload_lib :: UploadStore
        local stored, store_err = uploader.store_file(actor:id(), stream, filename, file_size, declared_mime)
        if store_err or not stored or type(stored.uuid) ~= "string" then
            return reject(res, store_err or errors.new({ kind = errors.INTERNAL, message = "failed to store upload" }))
        end
        return adopt_and_respond(res, catalog, catalog_id, stored.uuid, rules, true, {
            media_type = stored.mime_type or effective_mime,
            size = stored.size or file_size,
        })
    end

    local raw, read_err = req:body()
    if read_err then return reject(res, read_err) end
    local text = raw or ""
    if #text > types.LIMITS.request_bytes then
        return reject(res, invalid("request body too large", "request_budget_exceeded"))
    end
    local decoded, dec_err = json.decode(text)
    if dec_err or type(decoded) ~= "table" or (decoded :: { unknown })[1] ~= nil then
        return reject(res, invalid("request body must be a JSON object or multipart/form-data", "invalid_json_body"))
    end
    local body = decoded :: types.JsonObject
    local upload_id = body.upload_id
    if type(upload_id) ~= "string" or upload_id == "" then
        return reject(res, invalid("upload_id is required", "upload_id_required"))
    end
    local attribute_code = type(body.attribute) == "string" and body.attribute or nil
    local rules, rules_err = attribute_rules(schema, attribute_code)
    if rules_err then return reject(res, rules_err) end
    return adopt_and_respond(res, catalog, catalog_id, upload_id, rules)
end

return { handler = handler }
