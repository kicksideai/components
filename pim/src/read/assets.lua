-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local access = require("access")
local base64 = require("base64")
local handles = require("handles")
local failure = require("failure")
local uuid = require("uuid")
local asset_repo = require("asset_repo")
local database = require("database")
local types = require("types")
local persist_types = require("persist_types")

local M = {}

local function asset_not_found(): error
    return errors.new({ kind = errors.NOT_FOUND, message = "catalog asset not found", details = { code = "asset_not_found" } })
end

local function open_provider(version_id: string): (types.ContentProvider?, error?)
    local instance, err = handles.open("kickside.contract:content_provider", "kickside.uploads:content_provider", { upload_id = version_id })
    if err then return nil, err end
    return instance :: types.ContentProvider, nil
end

local function content_info(version_id: string): (types.ContentInfo?, error?)
    local instance, err = open_provider(version_id)
    if err or not instance then return nil, err end
    local info, read_err = instance:get_info({ format = "raw" })
    if read_err and (errors.is(read_err, errors.NOT_FOUND) or errors.is(read_err, errors.PERMISSION_DENIED)) then
        return nil, nil
    end
    return info, read_err and failure.coded(read_err, "asset_info_unavailable") or nil
end

function M.describe(catalog_id: string, ids: { string }, db: persist_types.Executor?): ({ [string]: types.LinkTarget }?, error?)
    if not db then
        return database.with_db(function(ex) return M.describe(catalog_id, ids, ex) end)
    end
    local targets: {[string]: types.LinkTarget} = {}
    for _, id in ipairs(ids) do
        if uuid.validate(id) then
            local active, aerr = asset_repo.active(db, catalog_id, id)
            if aerr then return nil, aerr end
            if active then
                local info, read_err = content_info(id)
                if read_err then return nil, read_err end
                if info and info.source_ref.component_id == catalog_id and info.source_ref.upload_id == id
                    and type(info.checksum) == "string" and #info.checksum == 64 then
                    targets[id] = {label = info.filename, data = {upload_id = id, checksum = info.checksum,
                        content_type = info.content_type, size = info.size}}
                end
            end
        end
    end
    return targets, nil
end

function M.resolve(catalog_id: string, ids: { string }): ({ string }?, error?)
    local targets, err = M.describe(catalog_id, ids)
    if err or not targets then return nil, err end
    local found: { string } = {}
    for _, id in ipairs(ids) do
        if targets[id] then found[#found + 1] = id end
    end
    return found, nil
end

-- info verifies catalog READ, strict catalog ownership, and returns metadata
-- for one active catalog asset without loading its bytes.
function M.info(catalog_id: string, asset_id: string): (types.AssetMeta?, error?)
    local caller, access_err = access.reader(catalog_id)
    if access_err or not caller then return nil, access_err end
    if not uuid.validate(asset_id) then return nil, asset_not_found() end
    local active, aerr = database.with_db(function(db: persist_types.Executor): (boolean?, error?)
        return asset_repo.active(db, catalog_id, asset_id)
    end)
    if aerr then return nil, aerr end
    if not active then return nil, asset_not_found() end
    local info, read_err = content_info(asset_id)
    if read_err then return nil, read_err end
    if not info or info.source_ref.component_id ~= catalog_id or info.source_ref.upload_id ~= asset_id then
        return nil, asset_not_found()
    end
    return {
        asset_id = asset_id,
        filename = info.filename,
        media_type = info.content_type,
        size = info.size,
        checksum = info.checksum,
    }, nil
end

type AssetEncoding = "base64" | "raw"

-- get verifies catalog READ and strict catalog ownership, then returns metadata
-- and the requested payload encoding ("base64" by default, or "raw") for one
-- active catalog asset within the 25 MiB ceiling without double-buffering both.
function M.get(catalog_id: string, asset_id: string, options: { encoding: AssetEncoding? }?): (types.AssetContent?, error?)
    local meta, meta_err = M.info(catalog_id, asset_id)
    if meta_err or not meta then return nil, meta_err end
    local provider, open_err = open_provider(asset_id)
    if open_err or not provider then return nil, open_err end
    local data, read_err = provider:get_content({ format = "raw", max_size = types.LIMITS.asset_bytes + 1 })
    if read_err then
        if errors.is(read_err, errors.NOT_FOUND) or errors.is(read_err, errors.PERMISSION_DENIED) then
            return nil, asset_not_found()
        end
        return nil, failure.coded(read_err, "asset_content_unavailable")
    end
    if not data or not data.success or type(data.content) ~= "string" then
        if data and data.error then return nil, failure.coded(data.error, "asset_content_unavailable") end
        return nil, asset_not_found()
    end
    if not data.source_ref or data.source_ref.component_id ~= catalog_id or data.source_ref.upload_id ~= asset_id then
        return nil, asset_not_found()
    end
    local bytes: string? = data.content :: string
    local truncated = data.truncated
    data = nil
    local size = #(bytes :: string)
    if truncated or size > types.LIMITS.asset_bytes then
        return nil, errors.new({ kind = errors.INVALID, message = "catalog asset exceeds maximum size",
            details = { code = "asset_too_large" } })
    end
    local encoding = options and options.encoding or "base64"
    if encoding == "raw" then
        return {
            asset_id = meta.asset_id,
            filename = meta.filename,
            media_type = meta.media_type,
            size = size,
            checksum = meta.checksum,
            bytes = bytes,
        }, nil
    end
    local encoded = base64.encode(bytes :: string)
    bytes = nil
    return {
        asset_id = meta.asset_id,
        filename = meta.filename,
        media_type = meta.media_type,
        size = size,
        checksum = meta.checksum,
        bytes_base64 = encoded,
    }, nil
end

return M
