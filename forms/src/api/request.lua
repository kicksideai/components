-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Reading a Forms request and answering it, shared by the workspace and the public endpoint.
local http = require("http")
local json = require("json")
local http_errors = require("http_errors")
local M = {}
-- Uploads accepts this many bytes for a file that a component owns.
local FILE_BYTES = 25 * 1024 * 1024
type Body = {[string]: unknown}

local function invalid(message: string): error
    return errors.new({kind = errors.INVALID, message = message, details = {code = "invalid_request"}}) :: error
end

local function single(values: unknown, key: string): string?
    local value = type(values) == "table" and (values :: Body)[key] or nil
    if type(value) == "table" then value = (value :: {unknown})[1] end
    return type(value) == "string" and value or nil
end

-- file reads the multipart form that carries one attachment.
local function file(req: http.Request): (Body?, error?)
    local form, err = req:parse_multipart()
    if err or not form then return nil, invalid("Choose a file.") end
    local sent = form.files and form.files.file
    local part = sent and sent[1]
    if not part then return nil, invalid("Choose a file.") end
    if (part:size() or 0) > FILE_BYTES then return nil, invalid("Choose a file up to 25 MiB.") end
    local stream, stream_err = part:stream()
    if stream_err or not stream then return nil, stream_err end
    local chunks, read_err = {}, nil
    while true do
        local chunk, chunk_err = stream:read(1024 * 1024)
        if chunk_err and not errors.is(chunk_err, errors.NOT_FOUND) then read_err = chunk_err; break end
        if not chunk or #chunk == 0 then break end
        chunks[#chunks + 1] = chunk
    end
    local _, close_err = stream:close()
    if read_err or close_err then return nil, read_err or close_err end
    return {action = "upload", id = single(form.values, "id"), request = single(form.values, "request"),
        revision = single(form.values, "revision"), field = single(form.values, "field"), token = single(form.values, "token"),
        label = part:name(), mime_type = part:header("Content-Type"), content = table.concat(chunks)}
end

function M.read(req: http.Request): (Body?, error?)
    local content = ((req:header("Content-Type") or ""):lower() .. ";"):match("^%s*([^;]-)%s*;")
    if content == "multipart/form-data" then return file(req) end
    if content ~= "application/json" then return nil, invalid("Expected JSON.") end
    local raw, err = req:body()
    if err or not raw then return nil, invalid("The request could not be read.") end
    local body = json.decode(raw)
    if type(body) ~= "table" or body.action == "shell" or body.action == "upload" then return nil, invalid("Invalid request.") end
    -- The size that the limit of a request applies to.
    local request = body :: Body
    request.size = #raw
    return request
end

function M.guard(res: http.Response)
    res:set_header("Cache-Control", "no-store")
    res:set_header("Referrer-Policy", "no-referrer")
    res:set_header("X-Content-Type-Options", "nosniff")
end

function M.send(res: http.Response, result: unknown?, err: error?)
    res:set_content_type(http.CONTENT.JSON)
    if err then
        local message = errors.is(err, errors.UNAVAILABLE) and "Forms are unavailable. Try again." or nil
        res:set_status((http_errors.classify(err)))
        return res:write_json(http_errors.response(err, {message = message}))
    end
    res:set_status((result :: {created: boolean?}).created and 201 or 200)
    res:write_json(result)
end

return M
