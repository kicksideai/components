-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local funcs = require("funcs")

local NS = "kickside.dashboards.data:"

local function invalid(message)
    return nil, errors.new({
        kind = errors.INVALID,
        message = message,
        details = { code = "invalid_args" },
    })
end

local SAFE_SENTENCE = {
    invalid_query = true, host_timeout = true, host_paused = true, bad_status = true,
    not_json = true, too_large = true, no_records = true, fetches_busy = true,
}

local function source_error(err)
    local details = err and err:details()
    local code = type(details) == "table" and details.code or nil
    if not err then code = "source_error" end
    if code == "address_not_allowed" then
        return nil, errors.new({
            kind = errors.INVALID,
            message = "This address is not allowed. Use a public HTTPS address.",
            details = { code = code },
        })
    end
    -- A source can give one safe sentence with these codes. The sentence is shown, cut to 300 characters.
    -- invalid_query counts only with the kind INVALID. Every other code keeps the fixed text.
    if SAFE_SENTENCE[code] and (code ~= "invalid_query" or err:kind() == errors.INVALID) then
        local text = tostring(err:message() or "")
        if not utf8.len(text) then text = "The source failed." end
        local cut = utf8.offset(text, 301)
        if cut then text = text:sub(1, cut - 1) end
        return nil, errors.new({ kind = err:kind(), message = text, details = { code = code } })
    end
    local refused = errors.is(err, errors.PERMISSION_DENIED) or code == "denied"
    return nil, errors.new({
        kind = err and err:kind() or errors.INTERNAL,
        message = refused and "The source refused the request." or "The source failed.",
        details = { code = code },
    })
end

local function first(items, limit)
    local result = {}
    for i = 1, math.min(#items, limit) do
        result[i] = items[i]
    end
    return result
end

local function matches(text, query)
    return type(text) == "string" and text:lower():find(query, 1, true) ~= nil
end

local MISSING = "Do not say that a target does not exist. Call ListDataSources once more. If targets are still missing, tell the user."

-- The readers behind a source that gave no targets, as two texts: those that failed and those that the user may not use.
-- A reader without a correct id counts, and its text is not shown.
local function missing_readers(unavailable)
    local names, more = { failed = {}, denied = {} }, { failed = 0, denied = 0 }
    for _, item in ipairs(type(unavailable) == "table" and unavailable or {}) do
        local kind = type(item) == "table" and item.error == "denied" and "denied" or "failed"
        local reader = type(item) == "table" and item.reader
        if #names[kind] < 10 and type(reader) == "string" and #reader <= 200 and reader:find("^[%w_.%-]+:[%w_.%-]+$") then
            names[kind][#names[kind] + 1] = reader
        else
            more[kind] = more[kind] + 1
        end
    end
    local function text(kind)
        local shown, count = table.concat(names[kind], ", "), more[kind]
        if count == 0 then return shown ~= "" and shown or nil end
        return shown ~= "" and shown .. " and " .. count .. " more" or count .. " without a name"
    end
    return text("failed"), text("denied")
end

local function list(input)
    if input ~= nil and type(input) ~= "table" then return invalid("Expected an object") end
    local query = input and input.query
    if query ~= nil and type(query) ~= "string" then return invalid("Expected a text query") end

    local call = funcs.new()
    local entries, err = call:call(NS .. "source_lookup", {})
    if err then return nil, err end
    local filter = query and query:lower()
    local sources = {}
    for _, entry in ipairs(entries) do
        local meta = entry.meta
        local source_match = not filter or matches(meta.title, filter)
            or matches(meta.description, filter) or matches(entry.id, filter)
        local source = {
            id = entry.id,
            title = meta.title,
            description = meta.description,
            target_schema = meta.target_schema,
            query_schema = meta.query_schema,
            changes = meta.changes,
            max_rows = meta.max_rows,
        }
        if meta.list then
            local result, list_err = call:call(meta.list, { query = query })
            if list_err then
                -- Never expose a source's error text.
                local details = list_err:details()
                local refused = errors.is(list_err, errors.PERMISSION_DENIED)
                    or (type(details) == "table" and details.code == "denied")
                source.targets = {}
                source.targets_error = refused and "denied" or "failed"
                if not refused then
                    source.targets_note = "The source did not answer, so its targets are missing. " .. MISSING
                end
            elseif type(result) == "table" and type(result.targets) == "table" then
                -- The targets that match come first, so that the limit of 50 does not hide them.
                local found, others = {}, {}
                for _, target in ipairs(result.targets) do
                    if not filter or (type(target) == "table" and (matches(target.title, filter)
                        or matches(target.description, filter) or matches(target.id, filter))) then
                        found[#found + 1] = target
                    elseif source_match then
                        others[#others + 1] = target
                    end
                end
                for _, target in ipairs(others) do found[#found + 1] = target end
                source.targets = {}
                for i = 1, math.min(#found, 50) do source.targets[i] = found[i] end
                local notes = {}
                if #found > 50 then
                    notes[1] = "Showing the first 50 targets. There are more: search with query."
                end
                local failed, denied = missing_readers(result.unavailable)
                if failed or denied then source.targets_error = "partial" end
                if failed then
                    notes[#notes + 1] = "These readers did not answer, so their targets are missing: " .. failed .. ". " .. MISSING
                end
                if denied then
                    notes[#notes + 1] = "The user has no access to these readers: " .. denied .. "."
                end
                if #notes > 0 then source.targets_note = table.concat(notes, " ") end
            else
                source.targets = {}
                source.targets_note = "Targets are unavailable."
            end
        else
            source.targets_note = entry.id == NS .. "http" and "the user gives the address"
                or "the user gives the target"
        end
        -- A source that did not answer stays, also when it does not match: the target that the user wants can be there.
        if source_match or source.targets_error == "failed" or source.targets_error == "partial"
            or (source.targets and #source.targets > 0) then
            sources[#sources + 1] = source
        end
    end
    return { sources = sources }
end

local function notice_readers(keys)
    if type(keys) ~= "table" then return nil end
    local readers, count = {}, 0
    for i, key in pairs(keys) do
        if type(i) ~= "number" or i < 1 or i > 16 or i % 1 ~= 0
            or type(key) ~= "table" or type(key.reader) ~= "string" or type(key.target) ~= "string"
            or #key.target > 2048 or select(2, key.target:gsub("[^\128-\191]", "")) > 512
            or key.target:find("%z") then
            return nil
        end
        readers[i] = key.reader
        count = count + 1
    end
    for i = 1, count do
        if not readers[i] then return nil end
    end
    if count > 0 then return readers end
end

local function effective_changes(call, meta, described)
    local declared = meta.changes
    local changes = {}
    for key, value in pairs(described or declared or {}) do
        if key ~= "by" and key ~= "notices" then changes[key] = value end
    end
    changes.mode = (described and described.by) or (declared and declared.by) or "none"
    if changes.mode == "refresh" and changes.min_refresh_ms == nil and declared then
        changes.min_refresh_ms = declared.min_refresh_ms
    end
    if changes.mode ~= "version" and changes.mode ~= "signal" then return changes end

    if changes.mode == "signal" then
        changes.mode = meta.version and "version" or "none"
    end
    local notices = described and described.notices
    local readers = notice_readers(notices)
    if not readers then return changes end
    local result, err = call:call(NS .. "notice_lookup", { readers = readers })
    if err then return nil, err end
    if not result.enabled then return changes end
    for _, reader in ipairs(readers) do
        if not result.found[reader] then return changes end
    end
    changes.mode = "signal"
    changes.notices = notices
    return changes
end

local function sample_rows(sample)
    if not sample then return {} end
    if sample.rows ~= nil then
        return { ["$meta"] = sample["$meta"], rows = first(sample.rows, 20) }
    end
    return first(sample, 20)
end

local function describe(input)
    if type(input) ~= "table" or type(input.source) ~= "string" or input.source == ""
        or input.target == nil then
        return invalid("Expected a source and target")
    end

    local call = funcs.new()
    local entry, err = call:call(NS .. "source_lookup", { id = input.source })
    if err then return nil, err end
    if not entry or not entry.meta.describe then return invalid("Unknown source") end

    local result, describe_err = call:call(entry.meta.describe, { target = input.target, query = input.query })
    if describe_err or type(result) ~= "table" then return source_error(describe_err) end
    local changes, changes_err = effective_changes(call, entry.meta, result.changes)
    if changes_err then return nil, changes_err end
    return {
        source = entry.id,
        columns = result.columns,
        warnings = result.warnings,
        changes = changes,
        sample = sample_rows(result.sample),
    }
end

return { list = list, describe = describe }
