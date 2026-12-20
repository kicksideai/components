-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local sql = require("sql")
local security = require("security")
local funcs = require("funcs")
local uuid = require("uuid")
local time = require("time")
local process = require("process")
local json = require("json")
local component = require("component")

type Map = { [string]: unknown }
type Session = { id: string, call: (string, Map?, string?) -> (Map?, error?) }
type Board = { id: string, session: Session }
local M = {}
M.Map = Map
M.Session = Session
M.Board = Board
M.PACK = "kickside.work.pack.cicd:pack"
local owned: { Board } = {}

function M.detail(err: error?): string
    return err and (tostring(err) .. " " .. json.encode(err:details() or {})) or "no error"
end

-- Sessions carry the same composed scopes as installed members and administrators.
function M.session(role: string): Session
    local id = uuid.v4()
    local groups: { string } = {}
    if role ~= "outsider" then groups[1] = "kickside.security.groups:members" end
    if role == "admin" then groups[#groups + 1] = "app.security:work_admin" end
    local db = assert(sql.get("app:db"))
    assert(db:execute([[INSERT INTO app_users (user_id, email, full_name, password_hash, status)
        VALUES ($1, $2, 'Pack member', 'test-only', 'active')]], { id, id .. "@work.test" }))
    for _, group in ipairs(groups) do
        assert(db:execute("INSERT INTO app_user_groups (user_id, group_id) VALUES ($1, $2)", { id, group }))
    end
    db:release()
    local actor = security.new_actor(id, { user_id = id, status = "active", security_groups = groups })
    local scope = role == "outsider" and assert(security.new_scope({}))
        or assert(security.named_scope(role == "admin" and "app.security:work_admin" or "kickside.security.groups:members"))
    local executor = funcs.new():with_actor(actor):with_scope(scope:with(assert(security.policy("app:caller_only"))))
    return { id = id, call = function(op: string, request: Map?, board_id: string?): (Map?, error?)
        local result, err = executor:call("app:work_call", { op = op, request = request or {}, board_id = board_id })
        return result :: Map?, err
    end }
end

function M.call(session: Session, op: string, request: Map?, board_id: string?): Map
    local result, err = session.call(op, request, board_id)
    assert(result and not err, op .. ": " .. M.detail(err))
    return result
end

function M.board(pack: boolean?, starter: boolean?): Board
    local session = M.session("admin")
    local created = M.call(session, "create", { idempotency_key = uuid.v4(), title = "Pack board",
        pack = pack and M.PACK or nil, starter = starter })
    local board: Board = { id = created.board_id :: string, session = session }
    owned[#owned + 1] = board
    return board
end

function M.wait_for(what: string, check: () -> boolean)
    for _ = 1, 300 do
        if check() then return end
        time.sleep("100ms")
    end
    error("timed out waiting for " .. what, 0)
end

-- Sessions resolve the members group through the security scope projection, which registers after boot.
function M.security_ready()
    M.wait_for("the security scope projection service", function(): boolean
        return process.registry.lookup("kickside.security.service:scope_projection.service") ~= nil
    end)
end

local function deleted(id: string)
    M.wait_for("component teardown", function(): boolean
        local db = assert(sql.get("app:db"))
        local rows = assert(db:query("SELECT component_id FROM kickside_components WHERE component_id = $1", { id }))
        db:release()
        return #rows == 0
    end)
end

function M.cleanup()
    for _, board in ipairs(owned) do
        local views = M.call(board.session, "list_view", { board_id = board.id }).views :: { Map }
        for _, view in ipairs(views) do
            M.call(board.session, "delete_view", { view_id = view.view_id })
            deleted(view.view_id :: string)
        end
        local children = assert(component.list_system({ parent_id = board.id, limit = 100 }))
        for _, child in ipairs(children) do
            M.call(board.session, "delete", {}, child.component_id)
            deleted(child.component_id)
        end
        M.call(board.session, "delete", {}, board.id)
        deleted(board.id)
    end
    owned = {}
end

function M.op(board: Board, op: Map): Map
    local result = M.call(board.session, "apply", { ops = { op } }, board.id)
    local outcome = (result.outcomes :: { Map })[1]
    assert(outcome.status == "applied", json.encode(outcome))
    return outcome
end

function M.item(board: Board, id: string): Map
    return M.call(board.session, "get", { item = { id = id } }, board.id).item :: Map
end

function M.transition(board: Board, item: string, transition: string): Map
    return M.op(board, { op = "transition", item = item, transition = transition })
end

function M.events(board: Board, kind: string): { Map }
    local events = M.call(board.session, "events", {}, board.id).events :: { Map }
    local out: { Map } = {}
    for _, event in ipairs(events) do
        if event.type == "kickside.work.events:" .. kind then
            out[#out + 1] = (type(event.body) == "string" and json.decode(event.body :: string) or event.body) :: Map
        end
    end
    return out
end

return M
