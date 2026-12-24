-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Page access (access-host): the one place that asks who may create, view, edit and remove a page.
-- A host binds its own rules to the contract kickside.dashboards:page_access through the requirement
-- page_access_binding. The default binding keeps the static permissions of a plain Wippy app.
--
--   access.can(action, page_id, opts) -> boolean
--       action is create, view, edit or remove. page_id may be nil for a create check with no id yet.
--       Any failure (unknown binding, call error, answer of the wrong shape) is logged without page details
--       and answers false: the helper fails closed. A missing page answers false for view, edit and remove
--       when a host binding is set. The default binding does not read the page, so it is asked also then:
--       a plain app keeps its answers (a later step finds that the page is missing).
--   access.hides() -> boolean
--       True when a host binding is set. A refused caller then gets the answer for a missing page. The
--       default binding keeps the refusal that a plain app always gave.
--       Under a host binding edit and remove are also false when the binding does not allow view for the same page.
--       A failed read of the page answers false for every action, create included.
--   access.snapshot(page_id, opts) -> { page_id, entry_id, created_by, creation_id, created_at, revision } | nil, err
--       Reads a published page. opts.build_id also reads the staged row of that build. No row is nil with no
--       error text. A read that fails is nil with an error text.
--   access.published(pages) -> list of warning texts
--       Tells the host about committed pages: tables { page_id, revision } (a plain page id is also accepted and
--       is then not checked against a revision). The host only gets a page whose stored revision equals the
--       committed one. A page that changed or vanished is left out with one warning, as is a failed read.
--       An error of the hook is one warning. It never fails a publication.
--
-- The default binding runs in place (access_default.lua is both its function entries and a library), because a
-- plain app must not need the right to open contracts. A host binding runs through contract.open.
-- The binding runs in the security context of the caller: security.actor() inside it is the caller. Never
-- call this library from the page service or from the broker identity.
local registry = require("registry")
local contract = require("contract")
local module_call = require("module_call")
local logger = require("logger")
local database = require("database")
local page_identity = require("page_identity")
local default_binding = require("access_default")

local M = {}

M.CONTRACT = "kickside.dashboards:page_access"
M.DEFAULT_BINDING = "kickside.dashboards:page_access_default"
M.CONFIG = "kickside.dashboards:page_access_config"

local ACTIONS = { create = true, view = true, edit = true, remove = true }
local MAX_WARNINGS = 10
local MAX_WARNING = 300

-- True when a registry error says that the caller may not read the entry.
local function refused_read(err)
    if err == nil then return false end
    local ok, kind = pcall(function() return err:kind() end)
    kind = ok and type(kind) == "string" and string.lower(kind) or ""
    local text = string.lower(tostring(err))
    return kind:find("permission", 1, true) ~= nil or kind:find("denied", 1, true) ~= nil
        or text:find("permission", 1, true) ~= nil or text:find("denied", 1, true) ~= nil
end

M._warned_refused_read = false

local function fallback_binding(err)
    if not refused_read(err) then return nil end
    if not M._warned_refused_read then
        M._warned_refused_read = true
        logger:warn("dashboards: this caller cannot read kickside.dashboards:page_access_config, so the default page access applies; "
            .. "a host binding needs this read for every user and agent scope")
    end
    return M.DEFAULT_BINDING
end

-- The configured binding id, or nil when the configuration is not usable: a read that fails, a missing entry
-- or a value that is not text. Callers deny on nil. An entry with an unset or empty value is the default.
-- One case keeps the default: a caller that has no right to read the registry at all (no sign-in, or a scope
-- that cannot read it) gets the static permissions of a plain app, as it always did. A host that uses a host
-- binding gives its users the right to read this one entry (see "Rights that a host binding needs").
-- The read of the configuration entry as the caller. A field, like snapshot, so a test can replace it.
function M.read_config()
    return registry.get(M.CONFIG)
end

function M.binding_id()
    local ok, entry, err = pcall(M.read_config)
    if not ok then
        return fallback_binding(entry)
    end
    if type(entry) ~= "table" then
        return fallback_binding(err)
    end
    local value = type(entry.meta) == "table" and entry.meta.page_access_binding or nil
    if value == nil or value == "" then return M.DEFAULT_BINDING end
    if type(value) ~= "string" then return nil end
    return value
end

function M.hides()
    return M.binding_id() ~= M.DEFAULT_BINDING
end

local function number(value)
    local n = tonumber(value)
    return n
end

function M.snapshot(page_id, opts)
    if not page_identity.is_page_id(page_id) then return nil end
    local db, derr = database.get()
    if derr or not db then return nil, "Database unavailable" end
    local build_id = type(opts) == "table" and type(opts.build_id) == "string" and opts.build_id or nil
    local rows, qerr
    local columns = "SELECT page_id, created_by, creation_id, created_at, revision FROM dash_pages WHERE page_id = ? AND "
    if build_id then
        rows, qerr = db:query(columns .. "(published = 1 OR build_id = ?)", { page_id, build_id })
    else
        rows, qerr = db:query(columns .. "published = 1", { page_id })
    end
    db:release()
    if qerr then return nil, "Cannot read the page" end
    local row = rows and rows[1]
    if not row then return nil end
    return M.page_snapshot(page_id, row)
end

function M.page_snapshot(page_id, row)
    local function text(value)
        return type(value) == "string" and value ~= "" and value or nil
    end
    return {
        page_id = page_id,
        entry_id = page_identity.entry_id(page_id),
        created_by = text(row.created_by),
        creation_id = text(row.creation_id),
        created_at = number(row.created_at),
        revision = number(row.revision) or 0,
    }
end

-- The page that the binding receives for a page that has no snapshot: only the id and the entry id.
local function bare(page_id)
    if not page_identity.is_page_id(page_id) then return nil end
    return { page_id = page_id, entry_id = page_identity.entry_id(page_id) }
end

-- Opens a host binding under the scope of host and module code (module_call): the caller's scope without the
-- core's own policies (its kept-results, scope and cache-drop rights), on every path that asks the binding or
-- calls its hook. The host's own grants stay, so the binding can make its nested calls.
local function open_binding(binding)
    local scope, scope_err = module_call.scope()
    if scope == nil then return nil, scope_err end
    if scope == false then
        local handle, oerr = contract.open(binding)
        if oerr or not handle then return nil, oerr end
        return handle
    end
    local definition, err = contract.get("kickside.dashboards:page_access")
    if definition then definition, err = definition:with_scope(scope) end
    if not definition then return nil, err end
    return definition:open(binding)
end

-- Asks the binding once, with no extra rules.
local function ask(binding, action, page)
    if binding == M.DEFAULT_BINDING then
        -- The default binding is the code of page_access_default_can, called in place. It needs no contract
        -- handle, so a plain app keeps working with a narrow user scope that cannot open contracts.
        local input = { action = action }
        if page ~= nil then input.page = page end
        local ok, answer = pcall(default_binding.can, input)
        return ok and type(answer) == "table" and answer.allowed == true
    end
    local handle, oerr = open_binding(binding)
    if not handle then
        logger:warn("dashboards: page access binding cannot be opened", { binding = binding, error = tostring(oerr) })
        return false
    end
    local input = { action = action }
    if page ~= nil then input.page = page end
    local ok, answer, cerr = pcall(function() return handle:can(input) end)
    if not ok or cerr or type(answer) ~= "table" or type(answer.allowed) ~= "boolean" then
        logger:warn("dashboards: page access binding failed", { binding = binding, action = action })
        return false
    end
    return answer.allowed
end

function M.can(action, page_id, opts)
    if not ACTIONS[action] then
        logger:warn("dashboards: page access asked for an unknown action")
        return false
    end
    local binding = M.binding_id()
    if not binding then
        logger:warn("dashboards: page access binding is not usable")
        return false
    end
    local default = binding == M.DEFAULT_BINDING
    local page
    if page_id ~= nil then
        if default then
            page = bare(page_id)
        else
            local snapshot, serr
            if action == "view" and opts and opts.read_page then
                snapshot = opts.read_page.row
            else
                snapshot, serr = M.snapshot(page_id, opts)
            end
            if serr then
                logger:warn("dashboards: page access cannot read the page", { action = action })
                return false
            end
            page = snapshot
            if page == nil and action == "create" then page = bare(page_id) end
        end
    end
    if page == nil and action ~= "create" and not default then
        return false
    end
    -- A host that lets a caller change a page that the caller may not see would show the page through the
    -- conflict and check answers. So edit and remove need view of the same page under a host binding.
    if not default and (action == "edit" or action == "remove") and not ask(binding, "view", page) then
        return false
    end
    return ask(binding, action, page)
end

local function clean(warnings)
    local out = {}
    if type(warnings) ~= "table" then return out end
    for _, warning in ipairs(warnings) do
        if type(warning) == "string" and warning ~= "" and #out < MAX_WARNINGS then
            out[#out + 1] = #warning > MAX_WARNING and (warning:sub(1, MAX_WARNING) .. "...") or warning
        end
    end
    return out
end

function M.published(pages)
    local binding = M.binding_id()
    if binding == M.DEFAULT_BINDING then return {} end
    if not binding then return { "The page access binding is not set, so the host was not told about the pages." } end
    local snapshots = {}
    local warnings = {}
    local left_out, unread = 0, 0
    for _, page in ipairs(type(pages) == "table" and pages or {}) do
        local id = type(page) == "table" and page.page_id or page
        local committed = type(page) == "table" and number(page.revision) or nil
        local snapshot, serr = M.snapshot(id)
        if serr then
            unread = unread + 1
        elseif snapshot == nil or (committed ~= nil and snapshot.revision ~= committed) then
            left_out = left_out + 1
        else
            snapshots[#snapshots + 1] = snapshot
        end
    end
    if unread > 0 then
        logger:warn("dashboards: page access cannot read pages for the hook", { count = unread })
        warnings[#warnings + 1] = "The host was not told about " .. unread .. " published page(s): the pages could not be read."
    end
    if left_out > 0 then
        logger:warn("dashboards: pages changed before the hook ran", { count = left_out })
        warnings[#warnings + 1] = "The host was not told about " .. left_out .. " published page(s): they changed again before the hook ran."
    end
    if #snapshots == 0 then return warnings end
    local handle, oerr = open_binding(binding)
    if not handle then
        logger:warn("dashboards: page access binding cannot be opened", { binding = binding, error = tostring(oerr) })
        warnings[#warnings + 1] = "The host was not told about the published pages: its access binding cannot be opened."
        return warnings
    end
    local ok, answer, cerr = pcall(function() return handle:published({ pages = snapshots }) end)
    if not ok or cerr then
        logger:warn("dashboards: page access hook failed", { binding = binding })
        warnings[#warnings + 1] = "The host hook for published pages failed. The pages stay published."
        return warnings
    end
    if type(answer) == "table" then
        for _, warning in ipairs(clean(answer.warnings)) do warnings[#warnings + 1] = warning end
    end
    return warnings
end

return M
