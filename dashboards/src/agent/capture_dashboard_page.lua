-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local ctx = require("ctx")
local time = require("time")
local identity = require("identity")
local read_page = require("read_page")
local access = require("access")
local security = require("security")
local client = require("capture_client")
local page_store = require("page_store")
local check_layout = require("check_layout")
local browsers = require("browsers")
local records = require("records")

local M = {}
local MIN_WIDTH, MAX_WIDTH = 364, 1920
-- A measurement is a short extra step of a review or a change, so it gets less time than an image.
local MEASURE_QUEUE_MS, MEASURE_DRAW_MS = 20000, 15000
-- The longest capture: accepted, queued and drawn. A polish round can try it twice.
local CAPTURE_MS = client.ACCEPT_MS + client.QUEUE_MS + client.DRAW_MS + 5000
-- A picture of a polish round can also open a new page in the server browser and then use the page of the person.
local OPEN_MS = 120000
local RETRY = { no_open_browser = true, capture_dropped = true, capture_failed = true }
local MESSAGES = {
    wrong_page = "A polish round may capture only its own page.",
    capture_permission_required = "Ask the user for permission to take screenshots in this chat.",
    invalid_theme = "Use light or dark for theme.",
    invalid_outline = "Use true or false for outline.",
    invalid_width = "Use a whole width from 364 to 1920 px, e.g., 1440, 1160, 768 or 390.",
    no_open_browser = "Open this dashboard page in a signed-in browser and try again.",
    capture_dropped = "The open dashboard tab dropped the capture request.",
    capture_failed = "The dashboard image could not be captured.",
    image_too_large = "The dashboard image exceeds 900 KiB.",
    denied = "You do not have the right to view this dashboard page.",
}

local function failure(code)
    return { ok = false, errors = { { code = code, message = MESSAGES[code] } } }
end

local function validate(params)
    if type(params) ~= "table" or params.allow_unattended ~= true then
        return failure("capture_permission_required")
    end
    local width = params.width
    if type(width) ~= "number" or width % 1 ~= 0 or width < MIN_WIDTH or width > MAX_WIDTH then return failure("invalid_width") end
    if params.theme ~= nil and params.theme ~= "light" and params.theme ~= "dark" then
        return failure("invalid_theme")
    end
    if params.outline ~= nil and type(params.outline) ~= "boolean" then return failure("invalid_outline") end
end

function M.handler(params)
    local page_id = ctx.get("dashboard_polish_page_id")
    if page_id and (type(params) ~= "table" or params.page_id ~= page_id or params.title ~= nil) then
        return failure("wrong_page")
    end
    local invalid = validate(params)
    if invalid then return invalid end
    local first_wait_ms = ctx.get("polish_first_capture_wait_ms")
    local retry = ctx.get("dataflow_id") ~= nil and first_wait_ms == nil
    local reply, err = identity.run("kickside.dashboards.agent:capture_page_run", {
        page_id = params.page_id, title = params.title,
        width = params.width, theme = params.theme, allow_unattended = true, outline = params.outline,
        retry = retry, wait_ms = first_wait_ms, polish_record = ctx.get("dashboard_polish_record"),
    }, (retry and 2 * CAPTURE_MS or CAPTURE_MS) + (ctx.get("dashboard_polish_record") and OPEN_MS or 0))
    if not reply then return failure(err.code == "denied" and "denied" or "capture_failed") end
    if reply.result == nil then return failure("denied") end
    return reply.result
end

-- Two pages of the opener with two tries each, then the page of the person.
local PASSES = 6

-- One request to the page that serves the run, or to the open page of the user outside of a run.
local function take(request, row)
    -- The row of a run that cannot be read: nobody knows if the person allows it.
    if row == false then return nil, "no_open_browser" end
    request.polish = row and row.trigger_kind or nil
    local asked_again = {}
    local answer, code
    for pass = 1, PASSES do
        -- The row as it is now: another picture of the round can have changed the page.
        local now = row and records.get(row.id)
        -- A run that the person stopped while a request waited gets no other request.
        if pass > 1 and row and (not now or now.state ~= "running") then return answer, code end
        local target = (now or not row) and browsers.target(now) or nil
        if not target then return nil, "no_open_browser" end
        request.target = target
        -- The two messages of a tab, accepted and started, can come in either order.
        answer, code = client.capture(request, function() browsers.accepted(row, target) end)
        local outcome = code or (answer and answer.error)
        -- A page that the opener reports as loaded can still start, and a request before its start reaches nobody. When the
        -- opener says that the page is open, the page gets the request once more.
        local missed = outcome == "no_open_browser" and target ~= browsers.USER and not asked_again[target]
        if missed and browsers.works(target) then
            asked_again[target] = true
        else
            local lost = outcome == "no_open_browser"
                or ((outcome == "capture_dropped" or outcome == "capture_failed") and not browsers.works(target))
            if not lost or not browsers.lost(row, target) then return answer, code end
        end
    end
    return answer, code
end

-- The stored row of the polish run that this call belongs to. Nil outside of a run, and false when the row of the run
-- cannot be read or belongs to another person or page.
local function polish_row(params, user_id, page_id)
    local id = params.polish_record or ctx.get("dashboard_polish_record")
    if not id then return nil end
    local row = records.get(id)
    return row and row.user_id == user_id and row.page_id == page_id and row or false
end

-- Measures the layout trees of a page that no kept capture of its revision shows, and the board width that the user's
-- open window has now. The browser sends sizes and no image. Permission for screenshots was given for the kept
-- captures, so a page without one is not measured. An older tab sends no open_board_px and cannot measure.
function M.measure(params)
    local actor = security.actor()
    if not actor then return { denied = true, result = failure("denied") } end
    local read = read_page.run({ page_id = params.page_id })
    if not read.ok then
        local code = read.errors[1].code
        return { denied = code == "denied" or (access.hides() and code == "not_found"), result = read }
    end
    local page = read.page
    local captures = client.measurements(page.id, page.revision) or {}
    local open_px
    for _, capture in ipairs(captures) do
        if open_px == nil then open_px = capture.open_board_px end
    end
    local result = { ok = true, revision = page.revision, captures = captures, board_width = open_px ~= 0 and open_px or nil }
    if open_px == nil then return { result = result } end
    local stored = page_store.get(page.id)
    if not stored or stored.revision ~= page.revision then return { result = result } end
    local widths = check_layout.unmeasured_widths(stored.spec, captures, result.board_width)
    local row
    if #widths > 0 then row = polish_row(params, actor:id(), page.id) end
    for _, width in ipairs(widths) do
        local answer = take({
            user_id = actor:id(), page_id = page.id, width = width, revision = page.revision, measure = true,
            queue_ms = MEASURE_QUEUE_MS, draw_ms = MEASURE_DRAW_MS,
        }, row)
        if not answer or answer.error then break end
    end
    if #widths > 0 then result.captures = client.measurements(page.id, page.revision) or captures end
    return { result = result }
end

-- The first polish capture can shorten its first wait to fit the remaining time. Tests also shorten the other waits.
function M.run(params)
    local invalid = validate(params)
    if invalid then return { result = invalid } end
    local actor = security.actor()
    if not actor then return { denied = true, result = failure("denied") } end
    local read = read_page.run({ page_id = params.page_id, title = params.title })
    if not read.ok then
        local code = read.errors[1].code
        -- A host binding answers a refused scope as a missing page, so not_found also tries the next scope.
        return { denied = code == "denied" or ((params.title ~= nil or access.hides()) and code == "not_found"), result = read }
    end
    local page, width = read.page, params.width
    local wait_ms = client.ACCEPT_MS
    if type(params.wait_ms) == "number" and params.wait_ms >= 1 and params.wait_ms <= 20000 then
        wait_ms = math.floor(params.wait_ms)
    end
    local request = {
        user_id = actor:id(), page_id = page.id, width = width, revision = page.revision, theme = params.theme,
        wait_ms = wait_ms, queue_ms = params.queue_ms, draw_ms = params.draw_ms,
    }
    local row = polish_row(params, actor:id(), page.id)
    local answer, code = take(request, row)
    local retries, lost, dropped
    local outcome = code or (answer and answer.error)
    if outcome == "capture_dropped" then dropped = 1 end
    -- The second request goes to the end of the tab's queue, so it is drawn after the other captures of the step.
    if params.retry == true and RETRY[outcome] then
        lost = outcome == "no_open_browser" and 1 or 0
        time.sleep("2s")
        answer, code = take(request, row)
        retries = 1
        outcome = code or (answer and answer.error)
        if outcome == "no_open_browser" then lost = lost + 1 end
        if outcome == "capture_dropped" then dropped = (dropped or 0) + 1 end
    end
    if not answer or answer.error then
        local known = outcome
        local result = failure(MESSAGES[known] and known or "capture_failed")
        result.capture_retries, result.capture_lost = retries, lost
        result.capture_dropped = dropped
        return { result = result }
    end
    local result = {
        capture_retries = retries, capture_lost = lost, capture_dropped = dropped,
        ok = true, page_id = page.id, revision = page.revision, width = width, theme = answer.theme, board_width = answer.open_board_px,
        cut_tiles = answer.cut_tiles, hidden_tiles = answer.hidden_tiles, empty_tiles = answer.empty_tiles, panel_measurements = answer.panel_measurements,
        focal_px = answer.focal_px, focal_tile = answer.focal_tile, single_rows = answer.single_rows,
        board_px = answer.board_px, repeated_figures = answer.repeated_figures, band_findings = answer.band_findings,
        contrast_findings = answer.contrast_findings, image_bytes = answer.image_bytes,
        result = ("Image of %s revision %s at %d px."):format(page.id, page.revision, width),
        _images = { { type = "image", source = {
            type = "base64", mime_type = answer.mime_type, data = answer.image_base64,
        } } },
    }
    -- The outline is returned only on request. A tab that sent none, or a bad one, still gives the image.
    if params.outline == true then
        if answer.outline then result.outline = answer.outline else result.outline_unavailable = true end
    end
    return { result = result }
end

return M
