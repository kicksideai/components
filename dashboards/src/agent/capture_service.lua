-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- The screenshot relay of the CaptureDashboardPage tool (contracts/agent-tools.md, "Screenshots").
-- The registry holds the open requests: id -> user, page, width, revision, the waiting tool and an expiry.
-- The first answer of the owner of a request wins; a later one gets 409, an unknown, foreign or expired one 404.
-- Each request has one target: "user" (the open page of the person) or the id of a lease (a page that the page opener
-- opened). Only the page of this target may take and answer it. The registry holds the open leases; each belongs to one
-- user and one page, and its requests end with it.
-- A request with measure = true asks for the sizes only. Its answer has no image and is kept apart from the images.
local time = require("time")
local clock = require("clock")
local registry_scope = require("registry_scope")

local M = {}
local KEEP_SECONDS = 15 * 60
local USER_CAP = 8
local TOTAL_CAP = 64
local MAX_QUEUE_MS, MAX_DRAW_MS = 120000, 30000
M.USER = "user"
-- An automatic polish request that was on its way when the person said no comes within this time.
local LEFT_SECONDS = 5
local UUID = "^%x%x%x%x%x%x%x%x%-%x%x%x%x%-%x%x%x%x%-%x%x%x%x%-%x%x%x%x%x%x%x%x%x%x%x%x$"

local function valid_theme(theme)
    return theme == "light" or theme == "dark"
end

function M.registry(now, send, publish)
    local requests, images, sizes = {}, {}, {}
    local leases, left = {}, {}
    local registry = {}
    -- The time when this relay started, which is the start of the app, or a later restart of the relay.
    registry.started_at = now()

    function registry.sweep()
        local current = now()
        for id, request in pairs(requests) do
            if current >= request.expires_at then requests[id] = nil end
        end
        for id, lease in pairs(leases) do
            if current >= lease.expires_at then registry.end_lease(id) end
        end
        for user_id, left_at in pairs(left) do
            if current >= left_at + LEFT_SECONDS then left[user_id] = nil end
        end
        for _, list in ipairs({ images, sizes }) do
            for i = #list, 1, -1 do
                if current >= list[i].captured_at + KEEP_SECONDS then table.remove(list, i) end
            end
        end
    end

    -- Ends the open requests that match and tells each waiting tool at once.
    local function refuse(match)
        for id, request in pairs(requests) do
            if match(request) then
                requests[id] = nil
                if not request.answered then
                    send(request.reply_pid, request.reply_topic, { error = "no_open_browser" })
                    -- The page stops its drawing. A page from before this message ignores it, and its answer gets 404.
                    publish(request.user_id, { request_id = id, page_id = request.page_id, target = request.target, cancelled = true })
                end
            end
        end
    end

    function registry.end_lease(id)
        leases[id] = nil
        refuse(function(request) return request.target == id end)
    end

    function registry.lease(m)
        registry.sweep()
        local lease = leases[m.lease_id]
        if m.op == "lease_open" then
            if lease then return { error = "lease_exists" } end
            leases[m.lease_id] = { user_id = m.user_id, page_id = m.page_id, expires_at = m.expires_at }
        elseif lease and lease.user_id == m.user_id and lease.page_id == m.page_id then
            registry.end_lease(m.lease_id)
        end
        return {}
    end

    -- The person changed the choice about automatic polish. After a no, the open requests of automatic runs to the own
    -- pages end at once.
    function registry.automatic(m)
        left[m.user_id] = not m.on and now() or nil
        if m.on then return {} end
        refuse(function(request)
            return request.target == M.USER and request.polish == "automatic" and request.user_id == m.user_id
        end)
        return {}
    end

    -- The person stopped the run on this page, so its open requests end at once. One run works on a page of a person.
    function registry.stopped(m)
        refuse(function(request)
            return request.polish ~= nil and request.user_id == m.user_id and request.page_id == m.page_id
        end)
        return {}
    end

    local function keep(list, request, result)
        list[#list + 1] = {
            user_id = request.user_id, page_id = request.page_id, revision = request.revision,
            width = request.width, theme = result.theme, captured_at = now(),
            mime_type = result.mime_type, image_base64 = result.image_base64, image_bytes = result.image_bytes,
            cut_tiles = result.cut_tiles, hidden_tiles = result.hidden_tiles, empty_tiles = result.empty_tiles, panel_measurements = result.panel_measurements,
            focal_px = result.focal_px, focal_tile = result.focal_tile, single_rows = result.single_rows,
            board_px = result.board_px, viewport_px = result.viewport_px, repeated_figures = result.repeated_figures, band_findings = result.band_findings,
            contrast_findings = result.contrast_findings, outline = result.outline, open_board_px = result.open_board_px,
        }
        local count = 0
        for i = #list, 1, -1 do
            if list[i].user_id == request.user_id then
                count = count + 1
                if count > USER_CAP then table.remove(list, i) end
            end
        end
        if #list > TOTAL_CAP then table.remove(list, 1) end
    end

    function registry.read(m)
        registry.sweep()
        for i = #images, 1, -1 do
            local image = images[i]
            if image.user_id == m.user_id and image.page_id == m.page_id and image.revision == m.revision
                and image.width == m.width and image.theme == m.theme then
                return image
            end
        end
    end

    function registry.measurements(m)
        registry.sweep()
        local found, seen = {}, {}
        for _, list in ipairs({ images, sizes }) do
            for i = #list, 1, -1 do
                local image = list[i]
                if image.user_id == m.user_id and image.page_id == m.page_id and image.revision == m.revision
                    and (m.width == nil or image.width == m.width) and image.panel_measurements then
                    local key = tostring(image.width) .. ":" .. (image.theme or "")
                    if not seen[key] then
                        seen[key] = true
                        found[#found + 1] = {
                            width = image.width, theme = image.theme, panel_measurements = image.panel_measurements,
                            cut_tiles = image.cut_tiles, hidden_tiles = image.hidden_tiles, empty_tiles = image.empty_tiles,
                            band_findings = image.band_findings, contrast_findings = image.contrast_findings, open_board_px = image.open_board_px,
                            no_image = list == sizes or nil,
                        }
                    end
                end
            end
        end
        return found
    end

    function registry.open(m, sender)
        registry.sweep()
        if requests[m.request_id] then return end
        local target = m.target or M.USER
        local lease = leases[target]
        if target ~= M.USER and (not lease or lease.user_id ~= m.user_id or lease.page_id ~= m.page_id) then
            send(sender, m.reply_topic, { error = "no_open_browser" })
            return
        end
        if target == M.USER and m.polish == "automatic" and left[m.user_id] then
            send(sender, m.reply_topic, { error = "no_open_browser" })
            return
        end
        requests[m.request_id] = {
            target = target, polish = m.polish,
            user_id = m.user_id, page_id = m.page_id, width = m.width,
            revision = m.revision, theme = m.theme, measure = m.measure, reply_topic = m.reply_topic,
            reply_pid = sender, expires_at = now() + m.wait_ms / 1000,
            queue_ms = m.queue_ms or MAX_QUEUE_MS, draw_ms = m.draw_ms or MAX_DRAW_MS,
        }
        local relayed = publish(m.user_id, {
            request_id = m.request_id, page_id = m.page_id,
            width = m.width, revision = m.revision, theme = m.theme, measure = m.measure, target = target,
        })
        if not relayed then
            -- The user has no open browser: the tool need not wait.
            requests[m.request_id] = nil
            send(sender, m.reply_topic, { error = "no_open_browser" })
        end
    end

    -- A tab tells that it has the request (accepted) or that the drawing starts (started). Each stage gives the request
    -- new time, and the waiting tool hears it. A tab that was open before the targets existed sends none: it is the page
    -- of the user. With two open tabs, only the first one that starts makes the drawing.
    function registry.stage(m)
        registry.sweep()
        local request = requests[m.request_id]
        if not request or request.user_id ~= m.user_id then return 404 end
        if request.answered or m.width ~= request.width or m.revision ~= request.revision then return 409 end
        if (m.target or M.USER) ~= request.target then return 409 end
        if m.stage == "accepted" and request.stage then return 200 end
        if request.stage == "started" then return 409 end
        local sent, err = send(request.reply_pid, request.reply_topic, { stage = m.stage })
        if not sent or err then
            requests[m.request_id] = nil
            return 404
        end
        request.stage = m.stage
        request.expires_at = now() + (m.stage == "started" and request.draw_ms or request.queue_ms) / 1000
        return 200
    end

    function registry.answer(m)
        registry.sweep()
        local request = requests[m.request_id]
        if not request or request.user_id ~= m.user_id then return 404 end
        if request.answered then return 409 end
        if m.width ~= request.width or m.revision ~= request.revision then return 409 end
        if (m.target or M.USER) ~= request.target then return 409 end
        if type(m.result) ~= "table" then return 400 end
        if not m.result.error and (m.result.measured == true) ~= (request.measure == true) then return 409 end
        if not m.result.error and request.theme and m.result.theme ~= request.theme then return 409 end
        local sent, err = send(request.reply_pid, request.reply_topic, m.result)
        if not sent or err then
            requests[m.request_id] = nil
            return 404
        end
        request.answered = true
        if m.result.measured then
            keep(sizes, request, m.result)
        elseif m.result.image_base64 then
            keep(images, request, m.result)
        end
        return 200
    end

    -- The page of an open request of this user, so that the endpoint can check the view right again before an
    -- answer is accepted (access-host). It tells nothing about a request of another user.
    function registry.peek(m)
        registry.sweep()
        local request = requests[m.request_id]
        if not request or request.user_id ~= m.user_id then return {} end
        return { page_id = request.page_id }
    end

    return registry
end

-- Sends to the hub of the user. Returns false when the user has no hub.
local function publish(user_id, message, topic)
    local hub = registry_scope.lookup_user_hub(user_id)
    if not hub then return false end
    process.send(hub, topic or "dash:capture", message)
    return true
end

-- Seconds with a fraction. The engine clock gives whole seconds, and a test freezes it. When the engine
-- clock is far from the real time, it is frozen: use it. Otherwise use the real time.
local function precise_now()
    local base = clock.now()
    local real = time.now():unix_nano() / 1e9
    if math.abs(real - base) >= 2 then return base end
    return real
end

local function text(v) return type(v) == "string" and v ~= "" end
local function wait(v, max) return type(v) == "number" and v > 0 and v <= max end

-- Only these entries can submit a user id. Each gets it from its own authenticated actor.
local ENTRIES_BY_OP = {
    open = { ["kickside.dashboards.agent:capture_page_run"] = true, ["kickside.dashboards.agent:measure_page_run"] = true },
    answer = { ["kickside.dashboards:capture_post"] = true },
    stage = { ["kickside.dashboards:capture_post"] = true },
    peek = { ["kickside.dashboards:capture_post"] = true },
    read = { ["kickside.dashboards.agent:review_page_run"] = true },
    measurements = { ["kickside.dashboards.agent:change_page_run"] = true, ["kickside.dashboards.agent:measure_page_run"] = true },
    lease_open = {
        ["kickside.dashboards.agent:capture_page_run"] = true, ["kickside.dashboards.agent:measure_page_run"] = true,
        ["kickside.dashboards.agent:polish_round"] = true,
    },
    lease_close = {
        ["kickside.dashboards.agent:capture_page_run"] = true, ["kickside.dashboards.agent:measure_page_run"] = true,
        ["kickside.dashboards.agent:polish_round"] = true, ["kickside.dashboards.agent:stop_polish"] = true,
        ["kickside.dashboards.agent:polish_ended"] = true,
    },
    automatic = { ["kickside.dashboards:polish_page_automatic"] = true },
    polish_stopped = { ["kickside.dashboards.agent:stop_polish"] = true },
    started = { ["kickside.dashboards.agent:polish_round"] = true },
    polish_changed = {
        ["kickside.dashboards.agent:capture_page_run"] = true, ["kickside.dashboards.agent:polish_round"] = true,
        ["kickside.dashboards.agent:stop_polish"] = true, ["kickside.dashboards.agent:start_polish"] = true,
        ["kickside.dashboards.agent:resume_page_polish"] = true, ["kickside.dashboards.agent:start_page_polish"] = true,
        ["kickside.dashboards.agent:polish_ended"] = true,
        ["kickside.dashboards.agent:measure_page_run"] = true, ["kickside.dashboards:polish_page_show"] = true,
        ["kickside.dashboards:polish_page_automatic"] = true,
    },
}

function M.handle(registry, msg, send)
    local m = msg:payload():data()
    if type(m) ~= "table" or not text(m.reply_topic) then return end
    local expected = ENTRIES_BY_OP[m.op]
    if not expected then return end
    local sender = msg:from()
    -- Wippy assigns this PID to the calling Lua entry. The payload cannot set it.
    local entry = type(sender) == "string" and sender:match("^{[^@|{}]+@([^#|{}]+)#lua%.%d+|0x%x+}$")
    if not entry or not expected[entry] then
        send(sender, m.reply_topic, { error = "denied", status = 403 })
        return
    end
    local lease = m.op == "lease_open" or m.op == "lease_close"
    if lease or m.op == "automatic" or m.op == "polish_changed" or m.op == "polish_stopped" then
        local valid = text(m.user_id) and (m.op == "automatic" or text(m.page_id))
            and (not lease or text(m.lease_id))
            and (m.op ~= "lease_open" or (type(m.expires_at) == "number" and m.lease_id:match(UUID)))
        if not valid then
            send(sender, m.reply_topic, { error = "capture_failed" })
        elseif m.op == "automatic" then
            send(sender, m.reply_topic, registry.automatic(m))
        elseif m.op == "polish_stopped" then
            send(sender, m.reply_topic, registry.stopped(m))
        elseif m.op == "polish_changed" then
            -- The open pages of the person read their run again. The message holds no data of the run.
            publish(m.user_id, { page_id = m.page_id }, "dash:polish")
            send(sender, m.reply_topic, {})
        else
            send(sender, m.reply_topic, registry.lease(m))
        end
        return
    end
    if m.op == "started" then
        send(sender, m.reply_topic, { started_at = registry.started_at })
        return
    end
    if m.op == "peek" then
        if text(m.request_id) and text(m.user_id) then send(sender, m.reply_topic, registry.peek(m)) end
        return
    end
    if m.op ~= "read" and m.op ~= "measurements" and not text(m.request_id) then return end
    if m.op == "measurements" then
        if text(m.user_id) and text(m.page_id) and type(m.revision) == "number"
            and (m.width == nil or type(m.width) == "number") then
            send(sender, m.reply_topic, { captures = registry.measurements(m) })
        end
        return
    end
    if not text(m.user_id) or type(m.width) ~= "number" or type(m.revision) ~= "number" then
        if m.op == "answer" or m.op == "stage" or m.op == "open" or m.op == "read" then send(sender, m.reply_topic, { error = "capture_failed", status = 400 }) end
        return
    end
    if m.op == "read" and text(m.page_id) and valid_theme(m.theme) then
        send(sender, m.reply_topic, { image = registry.read(m) })
    elseif m.op == "open" and text(m.page_id) and (m.theme == nil or valid_theme(m.theme)) and wait(m.wait_ms, 20000)
        and (m.queue_ms == nil or wait(m.queue_ms, MAX_QUEUE_MS)) and (m.draw_ms == nil or wait(m.draw_ms, MAX_DRAW_MS))
        and (m.measure == nil or m.measure == true) and (m.target == nil or text(m.target)) then
        registry.open(m, sender)
    elseif m.op == "open" or m.op == "read" then
        send(sender, m.reply_topic, { error = "capture_failed" })
    elseif m.op == "stage" and (m.stage == "accepted" or m.stage == "started") then
        send(sender, m.reply_topic, { status = registry.stage(m) })
    elseif m.op == "answer" then
        send(sender, m.reply_topic, { status = registry.answer(m) })
    end
end

function M.main()
    local events = process.events()
    local claimed, stop_reason, err = registry_scope.claim_singleton("kickside.dashboards.capture", events)
    if not claimed then
        if stop_reason then return true end
        return nil, err
    end
    local registry = M.registry(precise_now, process.send, publish)
    local inbox = process.inbox()
    local tick = time.after("1s")
    while true do
        local picked = channel.select({ inbox:case_receive(), events:case_receive(), tick:case_receive() })
        if picked.channel == events then
            if not picked.value or picked.value.kind == process.event.CANCEL then
                registry_scope.release_singleton("kickside.dashboards.capture")
                return true
            end
        elseif picked.channel == tick then
            pcall(registry.sweep)
            tick = time.after("1s")
        else
            if not picked.ok then
                registry_scope.release_singleton("kickside.dashboards.capture")
                return true
            end
            -- A bad message never stops the relay.
            pcall(M.handle, registry, picked.value, process.send)
        end
    end
end

return M
