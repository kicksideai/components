-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local base64 = require("base64")
local component = require("component")
local database = require("database")
local faults = require("faults")
local http_client = require("http_client")
local jobs = require("jobs")
local job_wait = require("job_wait")
local json = require("json")
local scoped = require("scoped")
local test = require("test")
local uuid = require("uuid")

type Map = { [string]: unknown }

local PNG = assert(base64.decode("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jk9sAAAAASUVORK5CYII="))
local LARGE_PNG = PNG .. string.rep("\0", 1024)
local AVIF_MIF1 = "\0\0\0\24ftypmif1\0\0\0\0mif1avif"
local AVIF_MSF1 = "\0\0\0\24ftypmsf1\0\0\0\0msf1avis"
local UTF16LE_TEXT = "\xff\xfeH\0e\0l\0l\0o\0"
local UTF16LE_HTML = "\xff\xfe<\0h\0t\0m\0l\0>\0"
local VALID_MP3 = "\xff\xfb\x90\0" .. string.rep("\0", 16)
local SVG = '<svg xmlns="http://www.w3.org/2000/svg"><script>alert(1)</script></svg>'
local HTML = '<!doctype html><html><body><script>alert(1)</script></body></html>'

local function header_of(headers: { [string]: string }?, name: string): string?
    if not headers then return nil end
    local target = name:lower()
    for k, v in pairs(headers) do
        if k:lower() == target then return v end
    end
    return nil
end

local function multipart_body(boundary: string, filename: string, mime: string, bytes: string, extra: { [string]: string }?): string
    local parts: { string } = {}
    for k, v in pairs(extra or {}) do
        parts[#parts + 1] = "--" .. boundary .. '\r\nContent-Disposition: form-data; name="' .. k .. '"\r\n\r\n' .. v .. "\r\n"
    end
    parts[#parts + 1] = "--" .. boundary .. '\r\nContent-Disposition: form-data; name="file"; filename="' .. filename .. '"'
        .. "\r\nContent-Type: " .. mime .. "\r\n\r\n" .. bytes .. "\r\n--" .. boundary .. "--\r\n"
    return table.concat(parts)
end

local function post_multipart(session: scoped.Session?, path: string, filename: string, mime: string, bytes: string, extra: { [string]: string }?)
    local boundary = "pim-asset-" .. uuid.v4()
    local headers: { [string]: string } = { ["Content-Type"] = "multipart/form-data; boundary=" .. boundary }
    if session then headers.Authorization = "Bearer " .. session.token end
    return assert(http_client.request("POST", scoped.base_url() .. path, {
        body = multipart_body(boundary, filename, mime, bytes, extra),
        headers = headers,
    }))
end

local function get_raw(session: scoped.Session?, path: string)
    local headers: { [string]: string } = {}
    if session then headers.Authorization = "Bearer " .. session.token end
    return assert(http_client.request("GET", scoped.base_url() .. path, { headers = headers }))
end

local function upload_personal(session: scoped.Session, filename: string, mime: string, bytes: string): string
    local boundary = "pim-personal-" .. uuid.v4()
    local res = assert(http_client.request("POST", scoped.api_url() .. "/uploads", {
        body = multipart_body(boundary, filename, mime, bytes),
        headers = {
            Authorization = "Bearer " .. session.token,
            ["Content-Type"] = "multipart/form-data; boundary=" .. boundary,
        },
    }))
    test.is_true(res.status_code >= 200 and res.status_code < 300, res.body)
    local id = (assert(json.decode(res.body)) :: { uuid: string }).uuid
    local queued = assert(jobs.list_owner_jobs({ kind = "user", id = session.id },
        { job_type = "kickside.uploads.service:process_job_proc" }, 1))
    local job = job_wait.settled(assert(queued[1]).id, 10)
    test.eq(job.status, "done", tostring(job.last_error))
    return id
end

local function catalog_asset_count(catalog_id: string): integer
    local rows = assert(database.with_db(function(db)
        return db:query("SELECT COUNT(*) AS n FROM kickside_pim_asset WHERE catalog_id = $1", { catalog_id })
    end))
    return math.tointeger(tonumber(assert(rows[1]).n)) or 0
end

local function owner_upload_count(actor_id: string): integer
    local rows = assert(database.with_db(function(db)
        return db:query("SELECT COUNT(*) AS n FROM kickside_uploads WHERE actor_id = $1", { actor_id })
    end))
    return math.tointeger(tonumber(assert(rows[1]).n)) or 0
end

local function define()
    test.describe("catalog asset HTTP endpoints", function()
        test.it("uploads multipart assets, adopts personal uploads, enforces ACLs and cross-catalog isolation, and serves safe headers", function()
            local owner = scoped.admin()
            local reader = scoped.member()
            local other_owner = scoped.admin()
            local cat_a = scoped.catalog(owner, true)
            local cat_b = scoped.catalog(owner, true)
            local foreign = scoped.catalog(other_owner, true)

            -- Configure an image asset attribute with media_types and max_bytes on cat_a.
            local schema_res = owner.invoke(cat_a.id, "apply_schema", {
                declaration = {
                    aspects = {
                        {
                            namespace = "media",
                            attributes = {
                                { code = "photo", type = "kickside.pim.types:asset", config = { media_types = { "image/*" }, max_bytes = 2048 } },
                                { code = "doc", type = "kickside.pim.types:asset" },
                            },
                        },
                    },
                },
            })
            test.eq(schema_res.status, 200, json.encode(schema_res.body))

            -- Grant READ-only access on cat_a to reader.
            local _, grant_err = cat_a.call("grant", { subject_id = reader.id, mask = component.ACCESS.READ })
            test.is_nil(grant_err)

            -- Unauthenticated callers are refused with 401 on both POST and GET.
            local unauth_post = post_multipart(nil, "/" .. cat_a.id .. "/assets", "pixel.png", "image/png", PNG)
            test.eq(unauth_post.status_code, 401)
            local unauth_get = get_raw(nil, "/" .. cat_a.id .. "/assets/" .. uuid.v4())
            test.eq(unauth_get.status_code, 401)

            -- READ-only member is refused WRITE on POST (403).
            local reader_post = post_multipart(reader, "/" .. cat_a.id .. "/assets", "pixel.png", "image/png", PNG)
            test.eq(reader_post.status_code, 403, reader_post.body)

            -- Direct multipart upload of a raster image (>512 bytes so magic-byte peek + stream read are both exercised) succeeds.
            local uploaded = post_multipart(owner, "/" .. cat_a.id .. "/assets", "pixel.png", "image/png", LARGE_PNG, { attribute = "media.photo" })
            test.eq(uploaded.status_code, 200, uploaded.body)
            local png_data = (assert(json.decode(uploaded.body)) :: { success: boolean, data: Map }).data
            local png_id = png_data.asset_id :: string
            test.is_true(uuid.validate(png_id))
            test.eq(png_data.filename, "pixel.png")
            test.eq(png_data.media_type, "image/png")
            test.eq(png_data.size, #LARGE_PNG)

            -- Attribute media_types and max_bytes validation rejects non-image and oversized uploads.
            local bad_type = post_multipart(owner, "/" .. cat_a.id .. "/assets", "notes.txt", "text/plain", "hello", { attribute = "media.photo" })
            test.eq(bad_type.status_code, 400, bad_type.body)
            test.eq((assert(json.decode(bad_type.body)) :: { details: Map }).details.code, "asset_media_type")
            local too_big = post_multipart(owner, "/" .. cat_a.id .. "/assets", "big.png", "image/png", PNG .. string.rep("x", 2100), { attribute = "media.photo" })
            test.eq(too_big.status_code, 400, too_big.body)
            test.eq((assert(json.decode(too_big.body)) :: { details: Map }).details.code, "asset_too_large")

            -- Authorized READ-only member can fetch both ?meta=true and raw bytes directly over HTTP.
            local meta_res = get_raw(reader, "/" .. cat_a.id .. "/assets/" .. png_id .. "?meta=true")
            test.eq(meta_res.status_code, 200, meta_res.body)
            local meta_body = (assert(json.decode(meta_res.body)) :: { success: boolean, data: Map }).data
            test.eq(meta_body.asset_id, png_id)
            test.eq(meta_body.filename, "pixel.png")
            test.eq(meta_body.media_type, "image/png")
            test.eq(meta_body.size, #LARGE_PNG)

            local png_res = get_raw(reader, "/" .. cat_a.id .. "/assets/" .. png_id)
            test.eq(png_res.status_code, 200)
            test.eq(png_res.body, LARGE_PNG)
            test.eq(header_of(png_res.headers, "Content-Type"), "image/png")
            test.eq(header_of(png_res.headers, "X-Content-Type-Options"), "nosniff")
            test.is_true((header_of(png_res.headers, "Content-Disposition") or ""):find("^inline;") ~= nil,
                tostring(header_of(png_res.headers, "Content-Disposition")))

            -- Lua contract path catalog:get_asset still serves metadata and base64 bytes for contract callers.
            local contract_meta, meta_call_err = reader.call("get_asset", { asset_id = png_id, meta_only = true }, cat_a.id)
            test.is_nil(meta_call_err, tostring(meta_call_err))
            test.eq((contract_meta :: Map).asset_id, png_id)
            test.is_nil((contract_meta :: Map).bytes_base64)
            local contract_full, full_call_err = reader.call("get_asset", { asset_id = png_id }, cat_a.id)
            test.is_nil(full_call_err, tostring(full_call_err))
            test.eq(assert(base64.decode((contract_full :: Map).bytes_base64 :: string)), LARGE_PNG)

            -- Strict cross-catalog isolation: same owner cannot read cat_a's asset through cat_b!
            local cross_owner = get_raw(owner, "/" .. cat_b.id .. "/assets/" .. png_id)
            test.eq(cross_owner.status_code, 404, cross_owner.body)
            local cross_meta = get_raw(owner, "/" .. cat_b.id .. "/assets/" .. png_id .. "?meta=true")
            test.eq(cross_meta.status_code, 404, cross_meta.body)

            -- Unrelated user without READ on cat_a is refused (403/404).
            local outsider_get = get_raw(other_owner, "/" .. cat_a.id .. "/assets/" .. png_id)
            test.is_true(outsider_get.status_code == 403 or outsider_get.status_code == 404, tostring(outsider_get.status_code))
            local foreign_cross = get_raw(other_owner, "/" .. foreign.id .. "/assets/" .. png_id)
            test.eq(foreign_cross.status_code, 404)

            -- SVG and HTML uploads MUST be served with Content-Disposition: attachment + nosniff (zero stored XSS!).
            local svg_up = post_multipart(owner, "/" .. cat_a.id .. "/assets", "icon.svg", "image/svg+xml", SVG)
            test.eq(svg_up.status_code, 200, svg_up.body)
            local svg_id = (assert(json.decode(svg_up.body)) :: { data: Map }).data.asset_id :: string
            local svg_res = get_raw(reader, "/" .. cat_a.id .. "/assets/" .. svg_id)
            test.eq(svg_res.status_code, 200)
            test.eq(svg_res.body, SVG)
            test.eq(header_of(svg_res.headers, "X-Content-Type-Options"), "nosniff")
            test.is_true((header_of(svg_res.headers, "Content-Disposition") or ""):find("^attachment;") ~= nil,
                "SVG must be served as attachment: " .. tostring(header_of(svg_res.headers, "Content-Disposition")))

            local html_up = post_multipart(owner, "/" .. cat_a.id .. "/assets", "page.html", "text/html", HTML)
            test.eq(html_up.status_code, 200, html_up.body)
            local html_id = (assert(json.decode(html_up.body)) :: { data: Map }).data.asset_id :: string
            local html_res = get_raw(reader, "/" .. cat_a.id .. "/assets/" .. html_id)
            test.eq(html_res.status_code, 200)
            test.eq(header_of(html_res.headers, "X-Content-Type-Options"), "nosniff")
            test.is_true((header_of(html_res.headers, "Content-Disposition") or ""):find("^attachment;") ~= nil,
                "HTML must be served as attachment: " .. tostring(header_of(html_res.headers, "Content-Disposition")))

            -- JSON upload adoption flow: upload to /uploads then adopt via POST /pim/catalogs/{id}/assets.
            local personal_id = upload_personal(owner, "manual.txt", "text/plain", "Manual contents")
            local adopted = owner.http("POST", "/" .. cat_a.id .. "/assets", { upload_id = personal_id })
            test.eq(adopted.status, 200, json.encode(adopted.body))
            local adopted_data = adopted.body.data :: Map
            local adopted_id = adopted_data.asset_id :: string
            test.is_true(uuid.validate(adopted_id) and adopted_id ~= personal_id)
            test.eq(adopted_data.filename, "manual.txt")
            test.eq(adopted_data.media_type, "text/plain")
            test.eq(adopted_data.size, #"Manual contents")
            local adopted_get = get_raw(reader, "/" .. cat_a.id .. "/assets/" .. adopted_id)
            test.eq(adopted_get.status_code, 200)
            test.eq(adopted_get.body, "Manual contents")
            test.is_true((header_of(adopted_get.headers, "Content-Disposition") or ""):find("^attachment;") ~= nil)
        end)

        test.it("validates magic bytes, attribute types, ownership ordering, and temporary upload cleanup", function()
            local owner = scoped.admin()
            local other_owner = scoped.admin()
            local cat_multi = scoped.catalog(owner, true)
            local cat_json = scoped.catalog(owner, true)
            local cat_cleanup = scoped.catalog(owner, true)
            local foreign = scoped.catalog(other_owner, true)

            local media_schema = {
                declaration = {
                    aspects = {
                        {
                            namespace = "media",
                            attributes = {
                                { code = "photo", type = "kickside.pim.types:asset", config = { media_types = { "image/*" }, max_bytes = 256 } },
                                { code = "avif", type = "kickside.pim.types:asset", config = { media_types = { "image/avif" }, max_bytes = 256 } },
                                { code = "audio", type = "kickside.pim.types:asset", config = { media_types = { "audio/mpeg" }, max_bytes = 256 } },
                                { code = "text", type = "kickside.pim.types:asset", config = { media_types = { "text/plain" }, max_bytes = 256 } },
                                { code = "doc", type = "kickside.pim.types:asset" },
                            },
                        },
                    },
                },
            }
            test.eq(owner.invoke(cat_multi.id, "apply_schema", media_schema).status, 200)
            test.eq(owner.invoke(cat_json.id, "apply_schema", media_schema).status, 200)
            test.eq(owner.invoke(cat_cleanup.id, "apply_schema", media_schema).status, 200)
            test.eq(other_owner.invoke(foreign.id, "apply_schema", media_schema).status, 200)

            test.eq(catalog_asset_count(cat_multi.id), 0)
            test.eq(catalog_asset_count(cat_json.id), 0)
            test.eq(catalog_asset_count(cat_cleanup.id), 0)
            local initial_uploads = owner_upload_count(owner.id)

            -- Spoofed multipart application/octet-stream with disallowed .txt extension:
            local spoofed_txt = post_multipart(owner, "/" .. cat_multi.id .. "/assets", "notes.txt", "application/octet-stream", "not an image", { attribute = "media.photo" })
            test.eq(spoofed_txt.status_code, 400, spoofed_txt.body)
            test.eq((assert(json.decode(spoofed_txt.body)) :: { details: Map }).details.code, "asset_media_type")
            test.eq(catalog_asset_count(cat_multi.id), 0)
            test.eq(owner_upload_count(owner.id), initial_uploads)

            -- Spoofed multipart application/octet-stream with unknown binary extension:
            local spoofed_bin = post_multipart(owner, "/" .. cat_multi.id .. "/assets", "payload.bin", "application/octet-stream", "\0\1\2\3", { attribute = "media.photo" })
            test.eq(spoofed_bin.status_code, 400, spoofed_bin.body)
            test.eq((assert(json.decode(spoofed_bin.body)) :: { details: Map }).details.code, "asset_media_type")
            test.eq(catalog_asset_count(cat_multi.id), 0)
            test.eq(owner_upload_count(owner.id), initial_uploads)

            -- Spoofed evil.png carrying HTML bytes with image/png OR application/octet-stream is rejected by magic-byte sniffing:
            for _, mime in ipairs({ "image/png", "application/octet-stream" }) do
                local spoofed_html = post_multipart(owner, "/" .. cat_multi.id .. "/assets", "evil.png", mime, HTML, { attribute = "media.photo" })
                test.eq(spoofed_html.status_code, 400, mime .. ": " .. spoofed_html.body)
                test.eq((assert(json.decode(spoofed_html.body)) :: { details: Map }).details.code, "asset_media_type")
            end
            -- Spoofed evil.png carrying plain text / JS bytes or SVG bytes disguised as image/png is also rejected:
            local spoofed_js = post_multipart(owner, "/" .. cat_multi.id .. "/assets", "evil.png", "image/png", "alert(1)", { attribute = "media.photo" })
            test.eq(spoofed_js.status_code, 400, spoofed_js.body)
            test.eq((assert(json.decode(spoofed_js.body)) :: { details: Map }).details.code, "asset_media_type")
            local spoofed_svg = post_multipart(owner, "/" .. cat_multi.id .. "/assets", "evil.png", "image/png", SVG, { attribute = "media.photo" })
            test.eq(spoofed_svg.status_code, 400, spoofed_svg.body)
            test.eq((assert(json.decode(spoofed_svg.body)) :: { details: Map }).details.code, "asset_media_type")
            test.eq(catalog_asset_count(cat_multi.id), 0)
            test.eq(owner_upload_count(owner.id), initial_uploads)

            -- Generic application/octet-stream with valid PNG bytes succeeds, resolves to image/png,
            -- and cleans up its temporary personal staging upload (0 orphaned personal uploads).
            local allowed_octet = post_multipart(owner, "/" .. cat_multi.id .. "/assets", "pixel.png", "application/octet-stream", PNG, { attribute = "media.photo" })
            test.eq(allowed_octet.status_code, 200, allowed_octet.body)
            local allowed_data = (assert(json.decode(allowed_octet.body)) :: { data: Map }).data
            test.eq(allowed_data.media_type, "image/png")
            test.eq(catalog_asset_count(cat_multi.id), 1)
            test.eq(owner_upload_count(owner.id), initial_uploads)

            -- ISO BMFF AVIF files using mif1/msf1 major brands with avif/avis compatible brands are accepted as image/avif.
            for _, avif_case in ipairs({
                { name = "still.avif", bytes = AVIF_MIF1 },
                { name = "seq.avif", bytes = AVIF_MSF1 },
            }) do
                local avif_res = post_multipart(owner, "/" .. cat_multi.id .. "/assets", avif_case.name, "image/avif", avif_case.bytes, { attribute = "media.avif" })
                test.eq(avif_res.status_code, 200, avif_case.name .. ": " .. avif_res.body)
                local avif_data = (assert(json.decode(avif_res.body)) :: { data: Map }).data
                test.eq(avif_data.media_type, "image/avif")
            end
            test.eq(catalog_asset_count(cat_multi.id), 3)
            test.eq(owner_upload_count(owner.id), initial_uploads)

            -- UTF-16LE BOM (0xFF 0xFE) and 0xFF 0xFF are NOT misidentified as audio/mpeg:
            -- accepted when uploaded as text/plain, rejected when disguised as audio/mpeg.
            local utf16_txt = post_multipart(owner, "/" .. cat_multi.id .. "/assets", "utf16.txt", "text/plain", UTF16LE_TEXT, { attribute = "media.text" })
            test.eq(utf16_txt.status_code, 200, utf16_txt.body)
            test.eq(catalog_asset_count(cat_multi.id), 4)
            for _, spoof_audio in ipairs({ UTF16LE_TEXT, UTF16LE_HTML, "\xff\xff\x90\0" }) do
                local bad_mp3 = post_multipart(owner, "/" .. cat_multi.id .. "/assets", "evil.mp3", "audio/mpeg", spoof_audio, { attribute = "media.audio" })
                test.eq(bad_mp3.status_code, 400, bad_mp3.body)
                test.eq((assert(json.decode(bad_mp3.body)) :: { details: Map }).details.code, "asset_media_type")
            end
            test.eq(catalog_asset_count(cat_multi.id), 4)
            local valid_mp3 = post_multipart(owner, "/" .. cat_multi.id .. "/assets", "clip.mp3", "audio/mpeg", VALID_MP3, { attribute = "media.audio" })
            test.eq(valid_mp3.status_code, 200, valid_mp3.body)
            test.eq(catalog_asset_count(cat_multi.id), 5)
            test.eq(owner_upload_count(owner.id), initial_uploads)

            -- Failure after store_file exercises cleanup_stored: temporary upload is deleted and 0 catalog assets remain.
            faults.arm(cat_cleanup.id, "append")
            local failed_adopt = post_multipart(owner, "/" .. cat_cleanup.id .. "/assets", "pixel.png", "image/png", PNG, { attribute = "media.photo" })
            test.eq(failed_adopt.status_code, 503, failed_adopt.body)
            test.eq(owner_upload_count(owner.id), initial_uploads)
            test.eq(catalog_asset_count(cat_cleanup.id), 0)

            -- JSON { upload_id, attribute } with non-string attribute returns 400 instead of silently bypassing rules.
            local bad_personal_id = upload_personal(owner, "manual.txt", "text/plain", "Manual text")
            for _, bad_attr in ipairs({ 123 :: unknown, true :: unknown, { "media.photo" } :: unknown }) do
                local bad_attr_res = owner.http("POST", "/" .. cat_json.id .. "/assets", {
                    upload_id = bad_personal_id,
                    attribute = bad_attr,
                })
                test.eq(bad_attr_res.status, 400, json.encode(bad_attr_res.body))
                test.eq((bad_attr_res.body.details :: Map).code, "invalid_asset_attribute")
            end
            test.eq(catalog_asset_count(cat_json.id), 0)

            -- JSON { upload_id, attribute } with disallowed MIME type is rejected with 400 and adopts 0 assets.
            local bad_json_type = owner.http("POST", "/" .. cat_json.id .. "/assets", { upload_id = bad_personal_id, attribute = "media.photo" })
            test.eq(bad_json_type.status, 400, json.encode(bad_json_type.body))
            test.eq((bad_json_type.body.details :: Map).code, "asset_media_type")
            test.eq(catalog_asset_count(cat_json.id), 0)

            -- JSON { upload_id, attribute } with HTML bytes disguised as image/png is rejected with 400 and adopts 0 assets.
            local spoofed_personal_id = upload_personal(owner, "evil.png", "image/png", HTML)
            local bad_json_spoof = owner.http("POST", "/" .. cat_json.id .. "/assets", { upload_id = spoofed_personal_id, attribute = "media.photo" })
            test.eq(bad_json_spoof.status, 400, json.encode(bad_json_spoof.body))
            test.eq((bad_json_spoof.body.details :: Map).code, "asset_media_type")
            test.eq(catalog_asset_count(cat_json.id), 0)

            -- Cross-user ownership ordering:
            -- 1) Another user without READ on owner's personal upload is refused with 403 (never 400 asset_media_type).
            local cross_personal = other_owner.http("POST", "/" .. foreign.id .. "/assets", { upload_id = bad_personal_id, attribute = "media.photo" })
            test.eq(cross_personal.status, 403, json.encode(cross_personal.body))
            test.eq(catalog_asset_count(foreign.id), 0)
            -- 2) Another user WITH READ on cat_json cannot probe a component-owned text/plain asset via attribute rules:
            --    returns 403 asset_adoption_denied (NOT 400 asset_media_type) and adopts 0 assets.
            local adopted_doc = owner.http("POST", "/" .. cat_json.id .. "/assets", { upload_id = bad_personal_id, attribute = "media.doc" })
            test.eq(adopted_doc.status, 200, json.encode(adopted_doc.body))
            local cat_doc_id = (adopted_doc.body.data :: Map).asset_id :: string
            local _, grant_err = cat_json.call("grant", { subject_id = other_owner.id, mask = component.ACCESS.READ })
            test.is_nil(grant_err)
            local probe_component = other_owner.http("POST", "/" .. foreign.id .. "/assets", { upload_id = cat_doc_id, attribute = "media.photo" })
            test.eq(probe_component.status, 403, json.encode(probe_component.body))
            test.eq((probe_component.body.details :: Map).code, "asset_adoption_denied")
            test.eq(catalog_asset_count(foreign.id), 0)

            -- JSON { upload_id, attribute } with oversized image is rejected with 400 and adopts 0 assets.
            local big_personal_id = upload_personal(owner, "big.png", "image/png", PNG .. string.rep("x", 300))
            local bad_json_size = owner.http("POST", "/" .. cat_json.id .. "/assets", { upload_id = big_personal_id, attribute = "media.photo" })
            test.eq(bad_json_size.status, 400, json.encode(bad_json_size.body))
            test.eq((bad_json_size.body.details :: Map).code, "asset_too_large")
            test.eq(catalog_asset_count(cat_json.id), 1)

            -- JSON { upload_id, attribute } with allowed image within size ceiling succeeds and adopts 1 asset.
            local ok_personal_id = upload_personal(owner, "ok.png", "image/png", PNG)
            local ok_json = owner.http("POST", "/" .. cat_json.id .. "/assets", { upload_id = ok_personal_id, attribute = "media.photo" })
            test.eq(ok_json.status, 200, json.encode(ok_json.body))
            test.eq(catalog_asset_count(cat_json.id), 2)
        end)
    end)
end

return { run = test.run_cases(define) }
