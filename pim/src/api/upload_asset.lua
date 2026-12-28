-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- POST /pim/catalogs/{id}/assets - upload or adopt a catalog-owned media asset.
local contract = require("contract")
local http = require("http")
local json = require("json")
local logger = require("logger")
local security = require("security")
local uuid = require("uuid")
local catalog_client = require("catalog_client")
local http_errors = require("http_errors")
local types = require("types")
local api_types = require("api_types")
local upload_lib = require("upload_lib")
local upload_mime = require("upload_mime")

local log = logger:named("pim.api.upload_asset")

type UploadResult = { uuid: string, mime_type: string?, size: integer?, deduped: boolean? }
type UploadStore = {
    store_file: (string, unknown, string, integer, string?) -> (UploadResult?, error?),
    delete_upload: (string) -> (unknown, error?),
}
type UploadMime = {
    get_mime_type_from_extension: (string) -> (string?, unknown?),
}
type MediaRules = { max_bytes: integer?, media_types: { string }? }

local MULTIPART_HEADROOM = 65536
local SNIFF_BYTES = 512

local PNG_SIG = string.char(0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a)
local JPEG_SIG = string.char(0xff, 0xd8, 0xff)
local TIFF_LE_SIG = string.char(0x49, 0x49, 0x2a, 0x00)
local TIFF_BE_SIG = string.char(0x4d, 0x4d, 0x00, 0x2a)
local ICO_SIG = string.char(0x00, 0x00, 0x01, 0x00)
local ZIP_SIG_1 = string.char(0x50, 0x4b, 0x03, 0x04)
local ZIP_SIG_2 = string.char(0x50, 0x4b, 0x05, 0x06)
local ZIP_SIG_3 = string.char(0x50, 0x4b, 0x07, 0x08)
local GZIP_SIG = string.char(0x1f, 0x8b, 0x08)
local EBML_SIG = string.char(0x1a, 0x45, 0xdf, 0xa3)
local UTF8_BOM = string.char(0xef, 0xbb, 0xbf)

local BMP_DIB_SIZES: { [integer]: boolean } = {
    [12] = true,
    [40] = true,
    [52] = true,
    [56] = true,
    [108] = true,
    [124] = true,
}

local SIGNATURE_EXACT: { [string]: boolean } = {
    ["image/png"] = true,
    ["image/jpeg"] = true,
    ["image/gif"] = true,
    ["image/webp"] = true,
    ["image/bmp"] = true,
    ["image/tiff"] = true,
    ["image/x-icon"] = true,
    ["image/avif"] = true,
    ["image/heic"] = true,
    ["image/heif"] = true,
    ["image/svg+xml"] = true,
    ["application/pdf"] = true,
    ["audio/wav"] = true,
    ["audio/ogg"] = true,
    ["audio/flac"] = true,
    ["audio/mpeg"] = true,
    ["video/webm"] = true,
    ["video/x-matroska"] = true,
    ["video/quicktime"] = true,
    ["application/gzip"] = true,
}

local HTML_PREFIXES: { string } = {
    "<!doctype html",
    "<html",
    "<head",
    "<script",
    "<iframe",
    "<body",
    "<style",
    "<title",
    "<div",
    "<h1",
    "<table",
}

local function respond(res: http.Response, status: number, body: api_types.Envelope)
    res:set_content_type(http.CONTENT.JSON)
    res:set_header("Cache-Control", "no-store")
    res:set_status(status)
    res:write_json(body)
end

local function reject(res: http.Response, err: error)
    respond(res, http_errors.classify(err) :: number, http_errors.response(err) :: api_types.Envelope)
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

local function canonical_mime(mime: string): string
    if mime == "image/vnd.microsoft.icon" then return "image/x-icon" end
    if mime == "image/jpg" then return "image/jpeg" end
    return mime
end

local function is_zip_container(mime: string): boolean
    return mime == "application/zip"
        or mime == "application/x-zip-compressed"
        or mime:sub(1, 45) == "application/vnd.openxmlformats-officedocument"
        or mime:sub(1, 30) == "application/vnd.oasis.opendocu"
end

local function is_mp4_container(mime: string): boolean
    return mime == "video/mp4" or mime == "audio/mp4"
end

local function has_media_restriction(rules: MediaRules?): boolean
    return rules ~= nil and rules.media_types ~= nil and #(rules.media_types :: { string }) > 0
end

local function has_tag_boundary(text: string, pos: integer): boolean
    if pos > #text then return true end
    local ch = text:sub(pos, pos)
    return ch == " " or ch == "\t" or ch == "\r" or ch == "\n" or ch == ">" or ch == "/"
end

local function sniff_iso_bmff(bytes: string): string
    local function specific_brand_mime(brand: string): string?
        if brand == "avif" or brand == "avis" then return "image/avif" end
        if brand == "heic" or brand == "heix" or brand == "hevc" or brand == "hevx" then
            return "image/heic"
        end
        if brand == "heif" then return "image/heif" end
        if brand == "qt  " then return "video/quicktime" end
        if brand == "M4A " then return "audio/mp4" end
        return nil
    end
    local function generic_brand_mime(brand: string): string?
        if brand == "mif1" then return "image/heic" end
        if brand == "msf1" then return "image/heif" end
        return nil
    end

    local major = bytes:sub(9, 12)
    local specific = specific_brand_mime(major)
    if specific then return specific end
    local fallback = generic_brand_mime(major)

    local limit = math.min(#bytes, 64)
    local b1, b2, b3, b4 = bytes:byte(1), bytes:byte(2), bytes:byte(3), bytes:byte(4)
    if b1 and b2 and b3 and b4 then
        local box_size = b1 * 16777216 + b2 * 65536 + b3 * 256 + b4
        if box_size >= 16 and box_size < limit then limit = box_size end
    end
    local pos = 17
    while pos + 3 <= limit do
        local brand = bytes:sub(pos, pos + 3)
        specific = specific_brand_mime(brand)
        if specific then return specific end
        if not fallback then fallback = generic_brand_mime(brand) end
        pos = pos + 4
    end
    return fallback or "video/mp4"
end

local function is_mpeg_audio_frame(bytes: string): boolean
    if #bytes < 4 then return false end
    local b1, b2, b3 = bytes:byte(1), bytes:byte(2), bytes:byte(3)
    if not b1 or not b2 or not b3 then return false end
    if b1 ~= 0xff or (b2 & 0xe0) ~= 0xe0 then return false end
    -- Exclude UTF-16LE BOM (0xFF 0xFE) and all-ones padding (0xFF 0xFF).
    if b2 == 0xfe or b2 == 0xff then return false end
    local version = (b2 >> 3) & 0x03
    local layer = (b2 >> 1) & 0x03
    local bitrate = (b3 >> 4) & 0x0f
    local sample_rate = (b3 >> 2) & 0x03
    return version ~= 1 and layer ~= 0 and bitrate ~= 0 and bitrate ~= 15 and sample_rate ~= 3
end

local function sniff_text_markup(bytes: string): string?
    local text = bytes
    if text:sub(1, 3) == UTF8_BOM then text = text:sub(4) end
    local lower = text:lower()
    local pos = 1
    local function skip_ws()
        local _, ws_end = lower:find("^[ \t\r\n]+", pos)
        if ws_end then pos = ws_end + 1 end
    end
    skip_ws()
    if pos > #lower then return nil end

    local saw_xml = false
    for _ = 1, 8 do
        if lower:sub(pos, pos + 13) == "<!doctype html" and has_tag_boundary(lower, pos + 14) then
            return "text/html"
        end
        if lower:sub(pos, pos + 4) == "<?xml" then
            saw_xml = true
            local _, pi_end = lower:find("?>", pos + 5, true)
            if not pi_end then return "application/xml" end
            pos = pi_end + 1
            skip_ws()
        elseif lower:sub(pos, pos + 3) == "<!--" then
            local _, comment_end = lower:find("-->", pos + 4, true)
            if not comment_end then break end
            pos = comment_end + 1
            skip_ws()
        elseif lower:sub(pos, pos + 8) == "<!doctype" then
            local _, doc_end = lower:find(">", pos + 9, true)
            if not doc_end then break end
            pos = doc_end + 1
            skip_ws()
        else
            break
        end
    end

    if lower:sub(pos, pos + 3) == "<svg" and has_tag_boundary(lower, pos + 4) then
        return "image/svg+xml"
    end
    for _, prefix in ipairs(HTML_PREFIXES) do
        local end_pos = pos + #prefix - 1
        if lower:sub(pos, end_pos) == prefix and has_tag_boundary(lower, end_pos + 1) then
            return "text/html"
        end
    end
    if saw_xml then return "application/xml" end
    return nil
end

local function sniff_mime(bytes: string): string?
    local n = #bytes
    if n == 0 then return nil end
    if n >= 8 and bytes:sub(1, 8) == PNG_SIG then return "image/png" end
    if n >= 3 and bytes:sub(1, 3) == JPEG_SIG then return "image/jpeg" end
    if n >= 6 and (bytes:sub(1, 6) == "GIF87a" or bytes:sub(1, 6) == "GIF89a") then return "image/gif" end
    if n >= 12 and bytes:sub(1, 4) == "RIFF" then
        local tag = bytes:sub(9, 12)
        if tag == "WEBP" then return "image/webp" end
        if tag == "WAVE" then return "audio/wav" end
    end
    if n >= 18 and bytes:sub(1, 2) == "BM" then
        local b1, b2, b3, b4 = bytes:byte(15), bytes:byte(16), bytes:byte(17), bytes:byte(18)
        if b1 and b2 and b3 and b4 then
            local dib_size = b1 + b2 * 256 + b3 * 65536 + b4 * 16777216
            if BMP_DIB_SIZES[dib_size] then return "image/bmp" end
        end
    end
    if n >= 4 then
        local head4 = bytes:sub(1, 4)
        if head4 == TIFF_LE_SIG or head4 == TIFF_BE_SIG then return "image/tiff" end
        if head4 == ICO_SIG then return "image/x-icon" end
        if head4 == ZIP_SIG_1 or head4 == ZIP_SIG_2 or head4 == ZIP_SIG_3 then return "application/zip" end
        if head4 == EBML_SIG then
            return bytes:find("webm", 1, true) and "video/webm" or "video/x-matroska"
        end
        if head4 == "OggS" then return "audio/ogg" end
        if head4 == "fLaC" then return "audio/flac" end
    end
    if n >= 12 and bytes:sub(5, 8) == "ftyp" then return sniff_iso_bmff(bytes) end
    if n >= 5 and bytes:sub(1, 5) == "%PDF-" then return "application/pdf" end
    if n >= 3 and bytes:sub(1, 3) == GZIP_SIG then return "application/gzip" end
    if (n >= 3 and bytes:sub(1, 3) == "ID3") or is_mpeg_audio_frame(bytes) then
        return "audio/mpeg"
    end
    return sniff_text_markup(bytes)
end

local function form_value(values: unknown, key: string): (string?, error?)
    if type(values) ~= "table" then return nil, nil end
    local raw = (values :: { [string]: unknown })[key]
    if raw == nil then return nil, nil end
    if type(raw) == "string" then return raw, nil end
    if type(raw) == "table" then
        local list = raw :: { unknown }
        if #list == 0 then return nil, nil end
        if #list > 1 or type(list[1]) ~= "string" then
            return nil, invalid(key .. " must be a single string", "invalid_asset_attribute")
        end
        return list[1] :: string, nil
    end
    return nil, invalid(key .. " must be a string", "invalid_asset_attribute")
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
    if media_type and has_media_restriction(rules) then
        if not media_allowed(media_type, (rules :: MediaRules).media_types :: { string }) then
            return invalid("media type is not allowed for this attribute", "asset_media_type")
        end
    end
    return nil
end

local function check_content_bytes(prefix: string, effective_mime: string, rules: MediaRules?): error?
    if not has_media_restriction(rules) then return nil end
    local patterns = (rules :: MediaRules).media_types :: { string }
    local expected = canonical_mime(effective_mime)
    local sniffed = sniff_mime(prefix)
    if sniffed then
        local actual = canonical_mime(sniffed)
        local zip_ok = actual == "application/zip" and is_zip_container(expected) and media_allowed(effective_mime, patterns)
        local mp4_ok = is_mp4_container(actual) and is_mp4_container(expected) and media_allowed(effective_mime, patterns)
        if not zip_ok and not mp4_ok and not media_allowed(sniffed, patterns) and not media_allowed(actual, patterns) then
            return invalid("file content does not match allowed media types", "asset_media_type")
        end
        if SIGNATURE_EXACT[expected] and actual ~= expected then
            return invalid("file content does not match declared media type", "asset_media_type")
        end
        return nil
    end
    if SIGNATURE_EXACT[expected] or is_zip_container(expected) or is_mp4_container(expected)
        or expected:sub(1, 6) == "image/" then
        return invalid("file content does not match declared media type", "asset_media_type")
    end
    return nil
end

local function open_upload_provider(upload_id: string): (types.ContentProvider?, error?)
    local def, def_err = contract.get("kickside.contract:content_provider")
    if def_err or not def then
        return nil, def_err or errors.new({ kind = errors.UNAVAILABLE, message = "content provider contract unavailable" })
    end
    local provider, open_err = def:open("kickside.uploads:content_provider", { upload_id = upload_id })
    if open_err or not provider then
        return nil, open_err or errors.new({ kind = errors.UNAVAILABLE, message = "upload content provider unavailable" })
    end
    return provider :: types.ContentProvider, nil
end

local function cleanup_stored(upload_id: string)
    local uploader = upload_lib :: UploadStore
    local _, del_err = uploader.delete_upload(upload_id)
    if del_err and not errors.is(del_err, errors.NOT_FOUND) then
        log:warn("failed to delete temporary upload", { upload_id = upload_id, error = tostring(del_err) })
    end
end

local function peek_part_prefix(file_part: http.MultipartFile): (string?, error?)
    local stream, stream_err = file_part:stream()
    if stream_err or not stream then
        return nil, stream_err or errors.new({ kind = errors.INTERNAL, message = "failed to read upload stream" })
    end
    local prefix, read_err = stream:read(SNIFF_BYTES)
    local _, close_err = stream:close()
    if read_err and not errors.is(read_err, errors.NOT_FOUND) then
        return nil, read_err
    end
    if close_err then return nil, close_err end
    return type(prefix) == "string" and prefix or "", nil
end

local function adopt_and_respond(res: http.Response, catalog: types.Catalog, catalog_id: string,
    upload_id: string, rules: MediaRules?, cleanup_upload: boolean?)
    local adopted, adopt_err = catalog:adopt_asset({ catalog_id = catalog_id, upload_id = upload_id })
    if cleanup_upload then cleanup_stored(upload_id) end
    if adopt_err or not adopted then
        return reject(res, adopt_err or errors.new({ kind = errors.INTERNAL, message = "asset adoption returned no result" }))
    end
    local asset_id = adopted.asset.ref[2]
    local meta, meta_err = catalog:get_asset({ catalog_id = catalog_id, asset_id = asset_id, meta_only = true })
    if meta_err or not meta then
        return reject(res, meta_err or errors.new({ kind = errors.INTERNAL, message = "adopted asset metadata unavailable" }))
    end
    local media_type = normalize_mime(meta.media_type) or "application/octet-stream"
    local post_err = check_media(meta.size, media_type, rules)
    if post_err then return reject(res, post_err) end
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
    local catalog_id = tostring(req:param("id") or ""):match("^%s*(.-)%s*$") or ""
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
        if files and files.attribute then
            return reject(res, invalid("attribute must be a string", "invalid_asset_attribute"))
        end
        local file_list = files and files.file or nil
        local file_part = file_list and file_list[1] or nil
        if not file_part then
            return reject(res, invalid("missing 'file' field in multipart upload", "file_required"))
        end
        local attribute_code, attr_err = form_value(form.values, "attribute")
        if attr_err then return reject(res, attr_err) end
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
        -- before writing any blob so disallowed files are rejected with zero side effects.
        local effective_mime = declared_mime
        if effective_mime == "application/octet-stream" then
            local ext_mime, mime_err = (upload_mime :: UploadMime).get_mime_type_from_extension(filename)
            if mime_err then
                if type(mime_err) == "userdata" then
                    return reject(res, mime_err :: error)
                end
                return reject(res, errors.new({
                    kind = errors.UNAVAILABLE,
                    message = "failed to resolve file media type: " .. tostring(mime_err),
                    details = { code = "media_type_resolution_failed" },
                }))
            end
            effective_mime = normalize_mime(ext_mime) or "application/octet-stream"
        end
        local pre_err = check_media(file_size, effective_mime, rules)
        if pre_err then return reject(res, pre_err) end

        if has_media_restriction(rules) then
            local prefix, peek_err = peek_part_prefix(file_part)
            if peek_err or not prefix then
                return reject(res, peek_err or errors.new({ kind = errors.INTERNAL, message = "failed to inspect upload bytes" }))
            end
            local content_err = check_content_bytes(prefix, effective_mime, rules)
            if content_err then return reject(res, content_err) end
        end

        local stream, stream_err = file_part:stream()
        if stream_err or not stream then
            return reject(res, stream_err or errors.new({ kind = errors.INTERNAL, message = "failed to read upload stream" }))
        end
        local uploader = upload_lib :: UploadStore
        local stored, store_err = uploader.store_file(actor:id(), stream, filename, file_size, declared_mime)
        if store_err or not stored or type(stored.uuid) ~= "string" then
            return reject(res, store_err or errors.new({ kind = errors.INTERNAL, message = "failed to store upload" }))
        end
        local cleanup_upload = stored.deduped ~= true
        local stored_mime = normalize_mime(stored.mime_type) or effective_mime
        local stored_size = math.tointeger(stored.size or file_size) or file_size
        local stored_err = check_media(stored_size, stored_mime, rules)
        if stored_err then
            if cleanup_upload then cleanup_stored(stored.uuid) end
            return reject(res, stored_err)
        end
        return adopt_and_respond(res, catalog, catalog_id, stored.uuid, rules, cleanup_upload)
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
    if not uuid.validate(upload_id) then
        return reject(res, invalid("upload_id must be a valid UUID", "invalid_upload_id"))
    end
    local attribute_code: string? = nil
    if body.attribute ~= nil then
        if type(body.attribute) ~= "string" then
            return reject(res, invalid("attribute must be a string", "invalid_asset_attribute"))
        end
        attribute_code = body.attribute :: string
    end
    local rules, rules_err = attribute_rules(schema, attribute_code)
    if rules_err then return reject(res, rules_err) end

    local provider, provider_err = open_upload_provider(upload_id)
    if provider_err or not provider then
        return reject(res, provider_err or errors.new({ kind = errors.UNAVAILABLE, message = "upload content provider unavailable" }))
    end
    local info, info_err = provider:get_info({ format = "raw" })
    if info_err or not info then
        return reject(res, info_err or errors.new({ kind = errors.NOT_FOUND, message = "upload not found",
            details = { code = "upload_not_found" } }))
    end
    -- Component-owned uploads cannot be adopted by users; reject before checking attribute
    -- rules so callers with READ on another component's asset cannot probe its MIME/size.
    -- (get_info already enforces READ access on the uploader's uploads component; personal
    -- upload actor_id ownership is additionally enforced inside adopt_component_upload.)
    if info.source_ref and info.source_ref.component_id ~= nil then
        return reject(res, errors.new({
            kind = errors.PERMISSION_DENIED,
            message = "only the uploading actor may adopt an upload",
            details = { code = "asset_adoption_denied" },
        }))
    end
    local pre_media_type = normalize_mime(info.content_type) or "application/octet-stream"
    local pre_size = math.tointeger(info.size or 0) or 0
    local pre_err = check_media(pre_size, pre_media_type, rules)
    if pre_err then return reject(res, pre_err) end
    if has_media_restriction(rules) then
        local sample, sample_err = provider:get_content({ format = "raw", max_size = SNIFF_BYTES })
        if sample_err or not sample or not sample.success or type(sample.content) ~= "string" then
            return reject(res, sample_err or (sample and sample.error)
                or errors.new({ kind = errors.UNAVAILABLE, message = "upload content unavailable",
                    details = { code = "asset_content_unavailable" } }))
        end
        local content_err = check_content_bytes(sample.content :: string, pre_media_type, rules)
        if content_err then return reject(res, content_err) end
    end
    return adopt_and_respond(res, catalog, catalog_id, upload_id, rules, false)
end

return { handler = handler }
