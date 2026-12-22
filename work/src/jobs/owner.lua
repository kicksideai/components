-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local clock = require("clock")
local rows = require("rows")
local board_repo = require("board_repo")
local item_repo = require("item_repo")
local cleanup = require("cleanup")
local maintenance = require("maintenance")
local policy = require("policy")
local retention_rules = require("retention_rules")
local component = require("component")
local database = require("database")
local codec = require("codec")
local read_threads = require("read_threads")
local domain = require("domain")
local types = require("types")
local storage = require("storage")

local time = require("time")
local M = {}

-- A native slot page can remove 100 runs, its slot and the Work owner row.
local SLOT_BUDGET = 105

local function retain(db: storage.Database, client: domain.ThreadClient, board_id: string, limit: integer, after: string,
    expired: { domain.Row }, state: domain.RetentionVisit, at: string): (types.BoardPage?, error?)
    local purged, err = maintenance.purge_items(client, board_id, expired, at)
    if err or not purged then return nil, err end
    local spent, removed = #expired, purged
    while after == "" or after:sub(1, 11) == "operations:" do
        if limit - spent < SLOT_BUDGET then return { removed = removed, spent = spent, after = after }, nil end
        local cursor = after:sub(12)
        local retired, rerr, next_after = cleanup.retire_operation(db, board_id, state.cutoffs.audit, cursor)
        if rerr then return nil, rerr end
        if not next_after then
            after = ""
            break
        end
        spent = spent + SLOT_BUDGET
        if retired then removed = removed + 1 end
        after = "operations:" .. next_after
    end
    if limit - spent < SLOT_BUDGET then return { removed = removed, spent = spent, after = after }, nil end
    local pruned, perr = cleanup.prune(db, board_id, limit - spent, after, state.cutoffs, state.boundary)
    if perr or not pruned then return nil, perr end
    spent = spent + (pruned.spent or pruned.removed)
    local continuation: string? = nil
    if pruned.more then continuation = pruned.cursor or ""
    elseif spent > (pruned.examined or 0) then continuation = "" end
    return { removed = removed + pruned.removed, spent = spent, after = continuation }, nil
end

local function visit(db: storage.Database, client: domain.ThreadClient, state: domain.RetentionVisit, limit: integer,
    eligibility: storage.Eligibility, at: string): (types.BoardPage?, error?)
    local board_id = state.board_id
    if not eligibility.due and not state.after and state.boundary <= state.floor then
        return { removed = 0, spent = 0, deadline_ms = eligibility.deadline_ms }, nil
    end
    if state.boundary > state.floor then
        local _, floor_err = board_repo.raise_floor(db, board_id, state.boundary)
        if floor_err then return nil, floor_err end
    end
    local expired, trash_err = item_repo.expired_trash(db, board_id, state.cutoffs.trash, limit)
    if trash_err then return nil, trash_err end
    local page, retain_err = retain(db, client, board_id, limit, state.after or "", expired or {}, state, at)
    if retain_err or not page then return nil, retain_err end
    page.deadline_ms = eligibility.deadline_ms
    return page, nil
end

-- Boards that are being deleted get no state: their teardown removes the rows.
local function prepare(db: storage.Database, client: domain.ThreadClient, base: types.SweepPolicy, ids: { string },
    selected: { [string]: domain.Row }, snapshot: domain.Deadline, cached: { [integer]: string }): (types.PreparedBoards?, error?)
    local components, list_err = component.list_system({ component_ids = ids, include = { meta = false }, limit = #ids })
    if list_err then return nil, list_err end
    local deleting: { [string]: boolean } = {}
    for _, entry in ipairs(components or {}) do deleting[entry.component_id] = entry.deleting_at ~= nil end
    local visits: { domain.RetentionVisit } = {}
    local states: { [string]: domain.RetentionVisit } = {}
    for _, id in ipairs(ids) do
        if not deleting[id] then
            local boundary, boundary_err = client:prune_boundary({ thread_id = id })
            if not boundary then return nil, boundary_err end
            local row = selected[id]
            local compiled, config_err = codec.compiled(row.compiled)
            if config_err or not compiled then return nil, config_err end
            local effective, policy_err = policy.effective(base.policy :: domain.JsonObject, compiled.policy_overrides)
            if policy_err or not effective then return nil, policy_err end
            local state, state_err = retention_rules.prepare(id, row.tombstone_floor_seq :: integer,
                boundary.max_pruned_seq, codec.text(row.retention_after), effective, snapshot, cached)
            if state_err or not state then return nil, state_err end
            visits[#visits + 1], states[id] = state, state
        end
    end
    if #visits == 0 then return { states = states, eligibility = {} }, nil end
    local eligibility, read_err = rows.eligibility(db, db:type(), visits)
    if read_err or not eligibility then return nil, read_err end
    return { states = states, eligibility = eligibility }, nil
end

-- sweep serves the selected boards in order until the batch is spent. It prepares as many boards as the
-- rest of the batch can serve and doubles that number while the boards have nothing to retire.
function M.sweep(db: storage.Database, base: types.SweepPolicy, now: time.Time): types.Result
    local snapshot = clock.deadline(0, now)
    local now_ms = snapshot.ns // 1000000
    local client, cerr = read_threads.open()
    if cerr or not client then return { success = false, error = cerr } end
    local deleted, left = 0, base.retention_batch
    local position, poserr = rows.position(db)
    if poserr or not position then return { success = false, error = poserr } end
    if position.board_scan == "pending" and position.pending_page_budget == 0 then position.board_scan = "all" end
    local scanning = position.board_scan == "all"
    if scanning and not position.board_through then
        local bound, bound_err = rows.end_key(db)
        if bound_err then return { success = false, error = bound_err } end
        position.board_through = bound
    end
    local board_limit = math.min(left, base.cleanup_batch)
    local ready_limit = scanning and math.max(1, board_limit // 2) or board_limit
    local ready, ready_err = rows.ready(db, now_ms, ready_limit)
    if ready_err or not ready then return { success = false, error = ready_err } end
    local directory: { domain.Row } = {}
    if scanning and position.board_through then
        local available, read_err = rows.boards(db, position, board_limit + 1)
        if read_err or not available then return { success = false, error = read_err } end
        directory = available
    end

    local ids: { string } = {}
    local selected: { [string]: domain.Row } = {}
    local function add(page: { domain.Row }, limit: integer)
        for i = 1, math.min(#page, limit) do
            local row = page[i]
            local id = row.board_id :: string
            if not selected[id] and #ids < board_limit then
                ids[#ids + 1] = id
                selected[id] = row
            end
        end
    end
    -- A ready board goes first. If that consumed the board/mutation
    -- allowance without moving discovery, its next callback leads with discovery.
    local discovery_first = position.discovery_turn == 1
    if discovery_first then add(directory, math.max(1, board_limit - ready_limit)) end
    add(ready, ready_limit)
    add(directory, board_limit)

    local checkpoints: { storage.Checkpoint } = {}
    local served: { [string]: boolean } = {}
    local visit_err: error? = nil
    local cached: { [integer]: string } = {}
    local at, size = 1, left // SLOT_BUDGET
    while at <= #ids and left >= SLOT_BUDGET and not visit_err do
        local page_ids: { string } = {}
        for i = at, math.min(at + size - 1, #ids) do page_ids[#page_ids + 1] = ids[i] end
        local prepared, prepare_err = prepare(db, client, base, page_ids, selected, snapshot, cached)
        if prepare_err or not prepared then visit_err = prepare_err; break end
        local before = left
        for _, id in ipairs(page_ids) do
            if left < SLOT_BUDGET then break end
            local state = prepared.states[id]
            local row = selected[id]
            local page: types.BoardPage = { removed = 0, spent = 0 }
            if state then
                local collected, rerr = visit(db, client, state, left, prepared.eligibility[id] :: storage.Eligibility, snapshot.at)
                if rerr or not collected then visit_err = rerr; break end
                page = collected
            end
            local due = page.deadline_ms
            if page.after then
                due = due and math.min(due, now_ms) or now_ms
            end
            if codec.text(row.retention_after) ~= page.after or codec.int(row.retention_due_ms) ~= due then
                checkpoints[#checkpoints + 1] = { board_id = id, applied_seq = row.applied_seq :: integer, after = page.after, due_ms = due }
            end
            deleted, left = deleted + page.removed, left - page.spent
            served[id] = true
        end
        at = at + #page_ids
        size = left == before and size * 2 or left // SLOT_BUDGET
    end

    local advanced = 0
    for _, row in ipairs(directory) do
        local id = row.board_id :: string
        if not served[id] then break end
        position.board_after, position.inclusive = id, 0
        advanced = advanced + 1
    end
    local discovery_more = scanning and advanced < #directory
    if scanning then
        if advanced > 0 then position.pending_page_budget = position.pending_page_budget + 1 end
        position.discovery_turn = not discovery_first and discovery_more
            and ((advanced == 0 and #ready > 0) or left < SLOT_BUDGET) and 1 or 0
        if not discovery_more then
            position.board_after, position.inclusive, position.board_through = "", 0, nil
            position.board_scan = "pending"
        end
    else
        position.pending_page_budget = math.max(0, position.pending_page_budget - 1)
    end
    local deadline, save_err = database.with_tx(function(tx)
        return rows.advance(tx, position, checkpoints, not discovery_more, now_ms)
    end, db)
    if save_err then return { success = false, error = save_err } end
    local due_now = deadline ~= nil and deadline <= now_ms
    return { success = visit_err == nil, error = visit_err, deleted = deleted,
        needs_continue = discovery_more or due_now, deadline_ms = deadline }
end
return M
