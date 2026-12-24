-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Neutral table creation and full-replace row loading over KickSide's standard
-- kickside.data:definable and kickside.data:loadable contracts. Discovers any
-- compatible data store dynamically at runtime without naming a specific module.

local contract = require("contract")
local security = require("security")
local uuid = require("uuid")

type Map = { [string]: any }

local MAX_ROWS = 2000
local MAX_CSV_BYTES = 2 * 1024 * 1024

local TYPE_TO_COERCE: { [string]: string } = {
    text = "string",
    string = "string",
    number = "number",
    integer = "integer",
    boolean = "boolean",
    date = "date",
    datetime = "datetime",
}

local function fail(code: string, message: string, details: Map?): Map
    local err_obj: Map = { code = code, message = message }
    if type(details) == "table" then err_obj.details = details end
    return { success = false, error = err_obj }
end

local function trim(s: string): string
    return (s:gsub("^%s+", ""):gsub("%s+$", ""))
end

local function slugify(text: string): string
    local s = text:lower():gsub("[^a-z0-9]+", "_"):gsub("^_+", ""):gsub("_+$", "")
    if s == "" then s = "table" end
    if not s:match("^[a-z]") then s = "t_" .. s end
    if #s > 40 then s = s:sub(1, 40):gsub("_+$", "") end
    return s
end

-- RFC 4180 CSV parser returning array of rows (each an array of field strings).
local function parse_csv(raw: string): ({ { string } }?, string?)
    if #raw > MAX_CSV_BYTES then
        return nil, "CSV exceeds maximum size of 2 MiB"
    end
    local rows: { { string } } = {}
    local row: { string } = {}
    local field_parts: { string } = {}
    local i = 1
    local len = #raw
    local in_quotes = false

    local function push_field()
        row[#row + 1] = table.concat(field_parts)
        field_parts = {}
    end

    local function push_row()
        push_field()
        if #row == 1 and row[1] == "" then
            row = {}
            return
        end
        rows[#rows + 1] = row
        row = {}
    end

    while i <= len do
        local ch = raw:sub(i, i)
        if in_quotes then
            if ch == '"' then
                if i < len and raw:sub(i + 1, i + 1) == '"' then
                    field_parts[#field_parts + 1] = '"'
                    i = i + 2
                else
                    in_quotes = false
                    i = i + 1
                end
            else
                field_parts[#field_parts + 1] = ch
                i = i + 1
            end
        else
            if ch == '"' and #field_parts == 0 then
                in_quotes = true
                i = i + 1
            elseif ch == "," then
                push_field()
                i = i + 1
            elseif ch == "\r" then
                push_row()
                if i < len and raw:sub(i + 1, i + 1) == "\n" then i = i + 2 else i = i + 1 end
            elseif ch == "\n" then
                push_row()
                i = i + 1
            else
                field_parts[#field_parts + 1] = ch
                i = i + 1
            end
        end
    end
    if in_quotes then
        return nil, "unterminated quoted field in rows_csv"
    end
    if #field_parts > 0 or #row > 0 then
        push_row()
    end
    return rows, nil
end

local function coerce_cell(raw: string, col_type: string): (any?, string?)
    local s = trim(raw)
    if s == "" then return nil, nil end
    if col_type == "string" then
        return raw, nil
    elseif col_type == "number" then
        local n = tonumber(s)
        if not n or n ~= n or n == math.huge or n == -math.huge then
            return nil, "expected a number, got '" .. s .. "'"
        end
        return n, nil
    elseif col_type == "integer" then
        local n = tonumber(s)
        if not n or n ~= n or n == math.huge or n == -math.huge or n % 1 ~= 0 then
            return nil, "expected an integer, got '" .. s .. "'"
        end
        return math.floor(n), nil
    elseif col_type == "boolean" then
        local lo = s:lower()
        if lo == "true" or lo == "1" or lo == "yes" then return true, nil end
        if lo == "false" or lo == "0" or lo == "no" then return false, nil end
        return nil, "expected boolean, got '" .. s .. "'"
    elseif col_type == "date" then
        if not s:match("^%d%d%d%d%-%d%d%-%d%d$") then
            return nil, "expected date YYYY-MM-DD, got '" .. s .. "'"
        end
        return s, nil
    elseif col_type == "datetime" then
        local norm = s:gsub("Z$", "")
        if not norm:match("^%d%d%d%d%-%d%d%-%d%dT%d%d:%d%d:%d%d$") then
            return nil, "expected datetime YYYY-MM-DDTHH:MM:SS, got '" .. s .. "'"
        end
        return norm, nil
    end
    return raw, nil
end

local function pick_receiver_type(receiver_types: { Map }, coerce_target: string): string?
    for _, t in ipairs(receiver_types) do
        if t.bulk_writable ~= false and t.coerces_to == coerce_target and type(t.name) == "string" then
            return t.name :: string
        end
    end
    if coerce_target == "integer" then
        return pick_receiver_type(receiver_types, "number")
    end
    return nil
end

local function default_connectors(): Map
    local function open_contract(contract_id: string, binding_id: string?): (any?, any?)
        local def, err = contract.get(contract_id)
        if err or not def then return nil, err end
        local actor = security.actor()
        local scope = security.scope()
        local scoped: any = def
        if actor then scoped = scoped:with_actor(actor) end
        if scope then scoped = scoped:with_scope(scope) end
        if type(binding_id) == "string" and binding_id ~= "" then
            return scoped:open(binding_id)
        end
        return scoped:open()
    end

    return {
        find_implementations = function(contract_id: string): { string }
            local list, err = contract.find_implementations(contract_id)
            if err or type(list) ~= "table" then return {} end
            return list :: { string }
        end,
        open = open_contract,
        new_id = function(): string return uuid.v4() end,
    }
end

local function new(connectors: Map?): Map
    local c = connectors or default_connectors()

    local function discover_pair(): (string?, string?, string?)
        local definables: { string } = c.find_implementations("kickside.data:definable")
        local loadables: { string } = c.find_implementations("kickside.data:loadable")
        local readables: { string } = c.find_implementations("kickside.data:readable")
        if #definables == 0 or #loadables == 0 then
            return nil, nil, nil
        end
        local function ns_of(id: string): string
            return (id:match("^([^:]+):") or "")
        end
        for _, def_id in ipairs(definables) do
            local dns = ns_of(def_id)
            for _, load_id in ipairs(loadables) do
                if ns_of(load_id) == dns then
                    local read_id: string? = nil
                    for _, rid in ipairs(readables) do
                        if ns_of(rid) == dns then read_id = rid; break end
                    end
                    return def_id, load_id, read_id or readables[1]
                end
            end
        end
        return definables[1], loadables[1], readables[1]
    end

    local function call_method(inst: any, method: string, input: Map): (Map?, Map?)
        local ok, res, err = pcall(function() return inst[method](inst, input) end)
        if not ok then
            return nil, { code = "provider_unavailable", message = tostring(res) }
        end
        if err then
            return nil, { code = "provider_unavailable", message = tostring(err) }
        end
        if type(res) ~= "table" then
            return nil, { code = "provider_error", message = method .. " returned no response" }
        end
        if (res :: Map).success ~= true then
            local e = type((res :: Map).error) == "table" and ((res :: Map).error :: Map)
                or { code = "provider_error", message = method .. " failed" }
            return nil, e
        end
        return res :: Map, nil
    end

    local function handler(args: any): Map
        if type(args) ~= "table" then
            return fail("invalid_request", "StoreRows arguments must be an object")
        end
        local req = args :: Map
        if type(req.rows_csv) ~= "string" or trim(req.rows_csv :: string) == "" then
            return fail("invalid_request", "rows_csv is required and must be non-empty")
        end

        local parsed, csv_err = parse_csv(req.rows_csv :: string)
        if csv_err or not parsed then
            return fail("invalid_request", csv_err or "invalid rows_csv")
        end
        if #parsed < 2 then
            return fail("invalid_request", "rows_csv must contain a header row and at least one data row")
        end
        local data_count = #parsed - 1
        if data_count > MAX_ROWS then
            return fail("row_limit_exceeded",
                "rows_csv has " .. tostring(data_count) .. " rows, which exceeds the maximum of " .. tostring(MAX_ROWS) .. " rows; do not split the sheet")
        end

        local def_id, load_id, read_id = discover_pair()
        if not def_id or not load_id then
            return fail(
                "no_writable_store",
                "No writable data store implementing kickside.data:definable and kickside.data:loadable is installed in this workspace."
            )
        end

        local existing_target: string? = nil
        local requested_reader: string? = nil
        if type(req.target) == "string" and req.target ~= "" then
            existing_target = req.target :: string
        elseif type(req.target) == "table" then
            local t = req.target :: Map
            if type(t.target) == "string" and t.target ~= "" then existing_target = t.target :: string end
            if type(t.reader) == "string" and t.reader ~= "" then requested_reader = t.reader :: string end
        end

        local def_inst, def_err = c.open("kickside.data:definable", def_id)
        if def_err or not def_inst then
            return fail("provider_unavailable", "could not open definable store: " .. tostring(def_err or def_id))
        end
        local load_inst, load_err = c.open("kickside.data:loadable", load_id)
        if load_err or not load_inst then
            return fail("provider_unavailable", "could not open loadable store: " .. tostring(load_err or load_id))
        end

        local types_res, types_err = call_method(def_inst, "types", {})
        if types_err or not types_res then
            return fail(tostring(types_err and types_err.code or "provider_unavailable"),
                tostring(types_err and types_err.message or "could not read store column types"))
        end
        local receiver_types = type(types_res.types) == "table" and (types_res.types :: { Map }) or {}

        local headers = parsed[1]
        local target_id = existing_target
        local component_id: string? = nil

        if not target_id then
            if type(req.title) ~= "string" or trim(req.title :: string) == "" then
                return fail("invalid_request", "title is required when creating a new table")
            end
            if type(req.columns) ~= "table" or #(req.columns :: { any }) == 0 then
                return fail("invalid_request", "columns is required when creating a new table")
            end
            local def_cols: { Map } = {}
            local seen_names: { [string]: boolean } = {}
            for i, raw_col in ipairs(req.columns :: { any }) do
                if type(raw_col) ~= "table" then
                    return fail("invalid_request", "columns[" .. tostring(i) .. "] must be an object")
                end
                local col = raw_col :: Map
                local col_title = type(col.title) == "string" and trim(col.title :: string) or ""
                if col_title == "" then
                    return fail("invalid_request", "columns[" .. tostring(i) .. "].title is required")
                end
                local col_name = type(col.name) == "string" and trim(col.name :: string) ~= ""
                    and trim(col.name :: string) or slugify(col_title)
                if seen_names[col_name] then
                    col_name = col_name .. "_" .. tostring(i)
                end
                seen_names[col_name] = true
                local raw_type = type(col.type) == "string" and (col.type :: string):lower() or "text"
                local coerce = TYPE_TO_COERCE[raw_type]
                if not coerce then
                    return fail("invalid_request", "unsupported column type: " .. raw_type)
                end
                local mapped = pick_receiver_type(receiver_types, coerce)
                if not mapped then
                    return fail("unsupported_type", "writable store does not support column type: " .. raw_type)
                end
                def_cols[#def_cols + 1] = {
                    name = col_name,
                    type = mapped,
                    nullable = col.required ~= true,
                    label = col_title,
                }
            end

            local code = slugify(req.title :: string)
            local def_res, derr = call_method(def_inst, "define", {
                code = code,
                title = trim(req.title :: string),
                columns = def_cols,
            })
            if derr or not def_res then
                if derr and derr.code == "conflict" then
                    local list_res = select(1, call_method(load_inst, "list", { query = trim(req.title :: string) }))
                    local found_existing: string? = nil
                    if list_res and type(list_res.targets) == "table" then
                        for _, t in ipairs(list_res.targets :: { Map }) do
                            if t.title == trim(req.title :: string) or tostring(t.id or ""):match(":" .. code .. "$") then
                                found_existing = tostring(t.id)
                                break
                            end
                        end
                    end
                    return fail("table_exists", "a table with that title already exists", found_existing and {
                        target = { reader = requested_reader or read_id or load_id, target = found_existing },
                    } or nil)
                end
                return fail(tostring(derr and derr.code or "provider_error"),
                    tostring(derr and derr.message or "could not define table"),
                    derr and type(derr.details) == "table" and (derr.details :: Map) or nil)
            end
            target_id = tostring(def_res.target or "")
            component_id = type(def_res.component_id) == "string" and (def_res.component_id :: string) or nil
        elseif type(req.columns) == "table" and #(req.columns :: { any }) > 0 then
            local add_cols: { Map } = {}
            for _, raw_col in ipairs(req.columns :: { any }) do
                if type(raw_col) == "table" then
                    local col = raw_col :: Map
                    local col_title = type(col.title) == "string" and trim(col.title :: string) or ""
                    local col_name = type(col.name) == "string" and trim(col.name :: string) ~= ""
                        and trim(col.name :: string) or slugify(col_title)
                    local raw_type = type(col.type) == "string" and (col.type :: string):lower() or "text"
                    local coerce = TYPE_TO_COERCE[raw_type] or "string"
                    local mapped = pick_receiver_type(receiver_types, coerce)
                    if mapped and col_name ~= "" then
                        add_cols[#add_cols + 1] = {
                            name = col_name,
                            type = mapped,
                            nullable = true,
                            label = col_title ~= "" and col_title or col_name,
                        }
                    end
                end
            end
            if #add_cols > 0 then
                local _, alter_err = call_method(def_inst, "define", {
                    target = target_id,
                    columns = add_cols,
                })
                if alter_err then
                    return fail(tostring(alter_err.code or "provider_error"), tostring(alter_err.message or "could not alter table"))
                end
            end
        end

        if not target_id or target_id == "" then
            return fail("provider_error", "store did not return a target id")
        end

        local desc_res, desc_err = call_method(load_inst, "describe", { target = target_id })
        if desc_err or not desc_res then
            return fail(tostring(desc_err and desc_err.code or "not_found"),
                tostring(desc_err and desc_err.message or "target could not be described"))
        end
        local desc_cols = type(desc_res.columns) == "table" and (desc_res.columns :: { Map }) or {}
        local cols_version = tostring(desc_res.columns_version or "")
        local limits = type(desc_res.limits) == "table" and (desc_res.limits :: Map) or {}
        local max_batch = math.max(1, math.floor(tonumber(limits.max_batch_rows) or 500))

        local by_exact: { [string]: Map } = {}
        local by_slug: { [string]: Map } = {}
        for _, col in ipairs(desc_cols) do
            local name = tostring(col.name or "")
            if name ~= "" then
                by_exact[name:lower()] = col
                by_slug[slugify(name)] = col
            end
        end
        local title_to_col: { [string]: Map } = {}
        if type(req.columns) == "table" then
            for _, raw_col in ipairs(req.columns :: { any }) do
                if type(raw_col) == "table" then
                    local rc = raw_col :: Map
                    local t = type(rc.title) == "string" and trim(rc.title :: string):lower() or ""
                    local slug = type(rc.name) == "string" and trim(rc.name :: string) ~= ""
                        and slugify(rc.name :: string) or slugify(t)
                    local matched = by_exact[slug] or by_slug[slug]
                    if t ~= "" and matched then title_to_col[t] = matched end
                end
            end
        end

        local header_cols: { Map? } = {}
        local matched_count = 0
        for hi, h in ipairs(headers) do
            local clean_h = trim(h)
            local lo = clean_h:lower()
            local col = by_exact[lo] or title_to_col[lo] or by_slug[slugify(clean_h)]
            header_cols[hi] = col
            if col then matched_count = matched_count + 1 end
        end
        if matched_count == 0 then
            return fail("invalid_request", "no CSV headers match the columns of target " .. target_id)
        end

        local typed_rows: { Map } = {}
        for ri = 2, #parsed do
            local raw_row = parsed[ri]
            local record: Map = {}
            for hi = 1, #headers do
                local col = header_cols[hi]
                if col then
                    local raw_val = raw_row[hi] or ""
                    local coerced, cerr = coerce_cell(raw_val, tostring(col.type or "string"))
                    if cerr then
                        return fail("invalid_request",
                            "row " .. tostring(ri - 1) .. ", column '" .. tostring(col.name) .. "': " .. cerr)
                    end
                    if coerced ~= nil then
                        record[tostring(col.name)] = coerced
                    elseif col.nullable == false then
                        return fail("invalid_request",
                            "row " .. tostring(ri - 1) .. ", column '" .. tostring(col.name) .. "' is required")
                    end
                end
            end
            typed_rows[#typed_rows + 1] = record
        end

        local begin_res, begin_err = call_method(load_inst, "begin", {
            run = { run_id = c.new_id(), source = { kind = "dashboards_store_rows" } },
            targets = { { target = target_id, columns_version = cols_version } },
        })
        if begin_err or not begin_res or type(begin_res.load_id) ~= "string" then
            return fail(tostring(begin_err and begin_err.code or "provider_error"),
                tostring(begin_err and begin_err.message or "could not begin load"))
        end
        local load_id_str = begin_res.load_id :: string

        local batches = 0
        local idx = 1
        while idx <= #typed_rows do
            local batch: { Map } = {}
            local stop = math.min(#typed_rows, idx + max_batch - 1)
            for k = idx, stop do batch[#batch + 1] = typed_rows[k] end
            batches = batches + 1
            local _, app_err = call_method(load_inst, "append", {
                load_id = load_id_str,
                target = target_id,
                batch_index = batches,
                rows = batch,
            })
            if app_err then
                call_method(load_inst, "discard", { load_id = load_id_str })
                return fail(tostring(app_err.code or "provider_error"), tostring(app_err.message or "append failed"))
            end
            idx = stop + 1
        end

        local commit_target: Map = {
            target = target_id,
            batches = batches,
            replace_scope = { all = true },
        }
        if req.allow_shrink == true then commit_target.allow_shrink = true end
        local _, commit_err = call_method(load_inst, "commit", {
            load_id = load_id_str,
            targets = { commit_target },
        })
        if commit_err then
            call_method(load_inst, "discard", { load_id = load_id_str })
            return fail(tostring(commit_err.code or "provider_error"),
                tostring(commit_err.message or "commit failed"),
                type(commit_err.details) == "table" and (commit_err.details :: Map) or nil)
        end

        local out_cols: { Map } = {}
        for i, col in ipairs(desc_cols) do
            out_cols[i] = {
                name = col.name,
                type = col.type,
                nullable = col.nullable == true,
            }
        end

        return {
            success = true,
            target = {
                reader = requested_reader or read_id or load_id,
                target = target_id,
            },
            component_id = component_id,
            columns = out_cols,
            row_count = #typed_rows,
        }
    end

    return { handler = handler }
end

local default = new(nil)
default.new = new
return default
