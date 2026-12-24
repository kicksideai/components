-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- The decisions of one iteration of a polish run (Phase 3 Wave 2.0, T222; spec FR-030 to FR-040, FR-050).
--
-- polish_round (round.lua) calls step() once per iteration of the run's cycle. step() holds every rule and
-- reads the world only through `env`, so a test can give it a fake round result:
--   env.cancelled()  -> true when the run was stopped
--   env.nodes()      -> list of { status, tokens } of the run's polisher nodes, or nil + error
--   env.snapshot()   -> { title, revision, spec } of the page now, or nil + error
--   env.now()        -> whole seconds
-- step(state, last_result, env) changes `state` and answers one of
--   { action = "end", state = "done" | "paused" | "stopped", reason = <pause reason>, question = <text> }
--   { action = "launch", round = n, base_revision = r, input = <the input of the round's agent node> }
--
-- A round ends in one of these ways: the bar is met (done), a limit is reached (rounds, minutes, tokens),
-- the round asks the owner (needs_owner), the capture needs an open browser (no_open_browser), the page
-- changed under the run (revision_conflict), the app restarted during a round (restart), or the round
-- gave no usable answer (round_failed). Two consecutive rounds without fewer hard findings pause the run.
local registry = require("registry")
local logger = require("logger")
local time = require("time")

local M = {}

M.FIT_CONSENT_QUESTION = "May I publish the fitted page with its existing actions or artifact tiles?"

-- A continuation carries one answer from its claimed predecessor.
function M.take_consent(state, revision, kind)
    local answer = state.pending_consent
    if not answer or answer.confirmed ~= true or answer.base_revision ~= revision or answer.kind ~= kind then return nil end
    state.pending_consent = nil
    state.log[state.round].consent = answer
    return answer
end

local MIN_SCORES_ENTRY = "kickside.dashboards:polish_min_scores"

-- The default quality bar: the default of the requirement polish_min_scores in src/_index.yaml, the one place that
-- holds it. When the entry cannot be read, the bar is 100, so a run never ends on a bar that nobody set.
function M.default_min_scores()
    local ok, entry = pcall(registry.get, MIN_SCORES_ENTRY)
    local default = ok and type(entry) == "table" and type(entry.data) == "table" and entry.data.default or nil
    local function score(value)
        return type(value) == "number" and value >= 0 and value <= 100 and value or 100
    end
    default = type(default) == "table" and default or {}
    return { beauty = score(default.beauty), task_fit = score(default.task_fit), impact = score(default.impact) }
end

local MODE_ENTRY = "kickside.dashboards:polish_mode"
local MODES = { off = true, on_request = true, auto = true }

-- The host setting polish_mode: off, on_request or auto. Without a value, the default of the requirement polish_mode
-- in src/_index.yaml applies, the one place that holds it. Any other value turns polish off and logs a warning, so a
-- mistyped "Off" or "disabled" never starts runs. When the setting cannot be read, the mode is off as well.
function M.polish_mode()
    local function read(id)
        local ok, entry = pcall(registry.get, id)
        return ok and type(entry) == "table" and entry or nil
    end
    local settings = read("kickside.dashboards:agent_settings")
    local value
    if settings and type(settings.meta) == "table" then value = settings.meta.polish_mode end
    if value ~= nil then
        if type(value) == "string" and MODES[value] then return value end
        logger:warn("dashboards: unknown polish_mode setting; polish runs are off",
            { value = tostring(value):sub(1, 60), allowed = "off, on_request, auto" })
        return "off"
    end
    local requirement = read(MODE_ENTRY)
    local default = requirement and type(requirement.data) == "table" and requirement.data.default or nil
    if type(default) == "string" and MODES[default] then return default end
    return "off"
end

M.ROUND_STATUSES = { ok = true, needs_owner = true, no_open_browser = true, capture_dropped = true, revision_conflict = true }

-- A node in one of these states is not running any more.
local FINISHED = { completed = true, failed = true, cancelled = true, terminated = true, skipped = true }

local MAX_NOTES = 500
local MAX_FINDINGS = 30
local MAX_UPSIDE = 3
local SCORE_GAIN = 3

local function whole(value)
    return type(value) == "number" and value >= 0 and value == math.floor(value) and value < math.huge
end

local function text(value, limit)
    if type(value) ~= "string" then return nil end
    if #value > limit then return value:sub(1, limit) end
    return value
end

local function ensure_used(state)
    local used = type(state.used) == "table" and state.used or {}
    used.rounds = used.rounds or 0
    used.active_seconds = used.active_seconds or 0
    used.tokens = used.tokens or 0
    used.tokens_unknown_calls = used.tokens_unknown_calls or 0
    state.used = used
    state.log = type(state.log) == "table" and state.log or {}
    return used
end

-- The faults of the rubric list that limit the impact of a review, or nil when the review has no such list.
local function fault_count(review)
    return type(review) == "table" and type(review.faults) == "table" and #review.faults or nil
end

local function hard_count(review)
    if type(review) ~= "table" or type(review.findings) ~= "table"
        or not (type(review.beauty) == "number" and review.beauty >= 0 and review.beauty <= 100)
        or not (type(review.task_fit) == "number" and review.task_fit >= 0 and review.task_fit <= 100) then
        return nil
    end
    if type(review.counts) == "table" and type(review.counts.hard) == "number" then return review.counts.hard end
    local hard = 0
    for _, finding in ipairs(review.findings) do
        if type(finding) == "table" and finding.severity == "hard" then hard = hard + 1 end
    end
    return hard
end

-- The measured texts of a review that are hard to read. A version with fewer of them is always the better one.
local function contrast_count(review)
    if type(review) == "table" and type(review.counts) == "table" and type(review.counts.contrast) == "number" then
        return review.counts.contrast
    end
    local count = 0
    for _, finding in ipairs(type(review) == "table" and type(review.findings) == "table" and review.findings or {}) do
        if type(finding) == "table" and finding.severity == "hard" and finding.rule == "low_contrast" then count = count + 1 end
    end
    return count
end

local COMPOSE_HAND_WRITTEN = "Replace this hand-written layout with compose_layout. Choose bands or story_rail by page kind, assign roles from the current tiles, and pair each KPI with its own time series so the total precedes its trend on phones. For a bands review that asks for totals together before trends, put those totals in side and their trends in analysis."

local function needs_composition(spec, review)
    if type(spec) ~= "table" or spec.composition then return false end
    for _, finding in ipairs(review and review.findings or {}) do
        local rule = tostring(finding.rule or ""):lower()
        local words = (rule .. " " .. tostring(finding.kind or "") .. " " .. tostring(finding.message or "")
            .. " " .. tostring(finding.evidence or "") .. " " .. tostring(finding.fix or "")):lower():gsub("_", " ")
        if words:find("phone order", 1, true) or words:find("stacked rows", 1, true)
            or words:find("lone numbers", 1, true) then
            return true
        end
    end
    return false
end

local BOLD_MOVES = table.concat({
    'For one main finding named by the data or request, use one KPI with size = "hero", hero_size from 96 to 112, a label, and an eyebrow for the period, baseline details, and a one-line live claim (options.claim with fields.previous) only when it gives a fact that the change and the baseline do not give. Keep the headline number out of text tiles.',
    'Use compose_layout with story_rail when the page has one main finding and notes, or bands for a finding without notes. For lookup, operations and monitoring, use bands and no hero.',
    "In bands, pair each total with its own time series as [kpi_id, chart_id] in an analysis row. A KPI with the input trend shows a small line: use it for the lead card, not in place of that chart.",
    'In every table, use options.column_formats with format = "date" and style = "compact" for every date column, such as start day. Use format = "datetime" and style = "compact" for every timestamp column, such as last message time.',
    'For lookup, operations and monitoring, make the main table easy to scan. Use table column_formats with format = "status" and tones. Show counts per status in a stats strip or KPI details. Keep varying status values in the table.',
    'Give totals a real prior comparison or pair them with a time chart when the source provides history. Group small totals in one stats strip if they share one data point. Use bands with side to put totals from separate points beside a table or chart. Move a constant table column into the heading or subtitle.',
    'Give the headline page one chart with emphasis = "hero". For volume over time, use an area chart with glow = true. Annotate named events only.',
    "In story_rail and bands, fold a bare support KPI into a sibling's details or the stats strip when it shares the data binding. Use set_tile, then remove_tile and update the layout in the same change. For a separate binding, keep the KPI and add a real comparison or detail if available.",
    'Support KPIs carry 2 to 4 details each (a prior value, a rate or unit cost, a share) and use the card surface. Show each headline figure once: the hero carries its baselines as details, with no text tile that repeats them. Put a ring, doughnut or extra chart beside a chart in an analysis row, because a story_rail support band holds 2 to 3 tiles. Give every tile of the page the same surface. Keep notes at the bottom of the story rail on desktop and at the end on phones.',
    'On a page with a composition, change its structure with compose_layout and its roles, not with a hand-written set_layout, so the rail, the lead chart row, the strip and the notes keep their places.',
}, " ")

local GROWTH_LIMIT = 1.10
local CUT_TEXT = "review-method: measured finding, cut text"
local CUT_OR_HIDDEN = {
    [CUT_TEXT] = true,
    ["review-method: measured finding, hidden content"] = true,
}

-- The cut and hidden findings of a review by identity (tile and kind), as a set.
local function cut_or_hidden_set(review)
    local set, tables = {}, {}
    for _, panels in pairs(type(review) == "table" and review.panels or {}) do
        for _, panel in ipairs(panels) do
            if panel.visible_rows_px then tables[panel.tile] = true end
        end
    end
    for _, finding in ipairs(type(review) == "table" and type(review.findings) == "table" and review.findings or {}) do
        if type(finding) == "table" and finding.severity == "hard" and CUT_OR_HIDDEN[finding.rule]
            and not (finding.rule == "review-method: measured finding, hidden content" and tables[finding.tile]) then
            set[tostring(finding.tile) .. "|" .. finding.rule] = true
        end
    end
    return set
end

-- True when the round fixed a cut or hidden finding net: it removed more of the earlier findings (by tile and
-- kind) than it added new ones. Fixing clipping on one tile and adding it on another fixes nothing.
local function fixed_cut_or_hidden(before, review)
    local was, now = cut_or_hidden_set(before), cut_or_hidden_set(review)
    local removed, added = 0, 0
    for key in pairs(was) do
        if not now[key] then removed = removed + 1 end
    end
    for key in pairs(now) do
        if not was[key] then added = added + 1 end
    end
    return removed > added
end

-- Credit only the height added to a band, and count overlapping growth once.
local function explained_height(state, review, key)
    if not state.start_tile_ids then return 0 end
    local start, start_bands = {}, {}
    for _, panel in ipairs(state.start_panels and state.start_panels[key] or {}) do
        start[panel.tile] = panel
        if panel.top_px then
            start_bands[panel.top_px] = math.max(start_bands[panel.top_px] or 0, panel.slot_px or panel.frame_px)
        end
    end
    local panels = review.panels and review.panels[key] or {}
    local previous_band_heights = {}
    for _, panel in ipairs(panels) do
        local previous = start[panel.tile]
        if panel.top_px and previous and previous.top_px then
            previous_band_heights[panel.top_px] = math.max(
                previous_band_heights[panel.top_px] or 0, start_bands[previous.top_px])
        end
    end
    local spans = {}
    for _, panel in ipairs(panels) do
        local previous = start[panel.tile]
        local extra = 0
        if not state.start_tile_ids[panel.tile] then
            extra = (panel.slot_px or panel.frame_px) - (previous_band_heights[panel.top_px] or 0)
        elseif previous and previous.visible_rows_px and panel.visible_rows_px then
            extra = math.min(panel.visible_rows_px - previous.visible_rows_px, panel.frame_px - previous.frame_px)
        end
        if panel.top_px and extra > 0 then
            local bottom = panel.top_px + (panel.slot_px or panel.frame_px)
            spans[#spans + 1] = { top = bottom - extra, bottom = bottom }
        end
    end
    table.sort(spans, function(a, b) return a.top < b.top end)
    local height, bottom = 0, 0
    for _, span in ipairs(spans) do
        height = height + math.max(0, span.bottom - math.max(bottom, span.top))
        bottom = math.max(bottom, span.bottom)
    end
    return height
end

local function height_growth(state, review, before)
    local start = state.start_heights
    if type(start) ~= "table" or type(review.heights) ~= "table" or review.revision == state.start_revision then return end
    if fixed_cut_or_hidden(before, review) then return end
    local places = {}
    for _, width in ipairs(state.widths or {}) do
        local key = tostring(width)
        local was, now = start[key], review.heights[key]
        local explained = explained_height(state, review, key)
        if type(was) == "number" and type(now) == "number" and was > 0 and now - explained > was * GROWTH_LIMIT then
            places[#places + 1] = ("%d px wide: %d px tall, %d px at revision %s (+%d%%)"):format(
                width, now, was, tostring(state.start_revision), math.floor((now / was - 1) * 100 + 0.5))
            places[#places] = places[#places] .. (" with %d px unexplained"):format(now - was - explained)
        end
    end
    if #places == 0 then return end
    review.findings = type(review.findings) == "table" and review.findings or {}
    review.findings[#review.findings + 1] = {
        severity = "hard", rule = "height_growth",
        evidence = "Unexplained board growth exceeds 10% of the start height: " .. table.concat(places, "; ") .. ".",
        fix = "Use fit_panels to remove empty space or set_layout to restore the height of existing panels that gained no content. Fit the notes within the rail.",
    }
end

local function list_has(list, value)
    for _, item in ipairs(type(list) == "table" and list or {}) do
        if item == value then return true end
    end
    return false
end

-- The review as the next round and the status view need it: scores, findings, and what it covered.
local function compact_review(review)
    local findings = {}
    local given = type(review.findings) == "table" and review.findings or {}
    -- When nothing is cut (30 findings or fewer), the findings keep their order. When the review
    -- has more than 30, every hard finding stays before any soft one, and each group keeps its order.
    local passes = #given > MAX_FINDINGS and { true, false } or { "all" }
    for _, hard in ipairs(passes) do
        for _, finding in ipairs(given) do
            if #findings >= MAX_FINDINGS then break end
            if type(finding) == "table" and (hard == "all" or (finding.severity == "hard") == hard) then
                findings[#findings + 1] = {
                    tile = finding.tile, severity = finding.severity, evidence = text(finding.evidence, 300),
                    rule = text(finding.rule, 120), fix = text(finding.fix, 300),
                }
            end
        end
    end
    -- The reviewer's moves keep their order. The signals keep their ids only.
    local upside, boring = {}, {}
    for _, move in ipairs(type(review.upside) == "table" and review.upside or {}) do
        if #upside >= MAX_UPSIDE then break end
        if type(move) == "table" and type(move.operation) == "string" and move.operation:find("%S")
            and type(move.reason) == "string" and move.reason:find("%S") then
            upside[#upside + 1] = { operation = move.operation, reason = move.reason }
        end
    end
    for _, signal in ipairs(type(review.boring_signals) == "table" and review.boring_signals or {}) do
        if type(signal) == "table" and type(signal.id) == "string" then boring[#boring + 1] = signal.id end
    end
    return {
        revision = review.revision, widths = review.widths, themes = review.themes,
        beauty = review.beauty, task_fit = review.task_fit, impact = review.impact, findings = type(review.findings) == "table" and findings or nil, heights = review.heights, panels = review.panels,
        upside = #upside > 0 and upside or nil, boring_signals = #boring > 0 and boring or nil,
        page_type = type(review.page_type) == "string" and review.page_type or nil, faults = review.faults,
        -- The full numbers, when the list above holds only a part of the findings.
        counts = #given > MAX_FINDINGS and { hard = hard_count(review), contrast = contrast_count(review) } or nil,
    }
end

-- How much better a review is than a base ({beauty, impact}): the beauty gain plus the impact gain. Without an
-- impact score on both sides, only beauty counts.
local function quality_gain(review, base)
    if type(review.beauty) ~= "number" then return -math.huge end
    if type(base.beauty) ~= "number" then return math.huge end
    local gain = review.beauty - base.beauty
    if type(review.impact) == "number" and type(base.impact) == "number" then gain = gain + review.impact - base.impact end
    return gain
end

-- No page took the pictures. The run goes on when a browser is there.
local CAPTURE_LOST = { no_open_browser = true, capture_dropped = true }

local function pause(state, reason, note, question)
    state.state = reason == "revision_conflict" and "superseded" or "paused"
    state.step = CAPTURE_LOST[reason] and "waiting_for_page" or nil
    state.pause_reason = reason
    state.pause_note = text(note, MAX_NOTES)
    state.question = question or state.question
    return { action = "end", state = state.state, reason = reason, question = state.question }
end

local MAX_DECLINED = 5

-- A question that nobody answered. The next rounds leave its change out and do not ask again.
local function decline(state, question)
    if not question or question == "" then return end
    state.question = question
    state.declined = type(state.declined) == "table" and state.declined or {}
    if not list_has(state.declined, question) and #state.declined < MAX_DECLINED then
        state.declined[#state.declined + 1] = question
    end
end

function M.count_captures(entry, result)
    result = result or {}
    for _, key in ipairs({ "capture_retries", "capture_lost", "capture_dropped" }) do
        if whole(result[key]) then entry[key] = (entry[key] or 0) + result[key] end
    end
end

-- A floor of the run. A score that is missing reaches no floor.
local function reaches(review, field, state)
    local value = review[field]
    local floor = (state.min_scores or {})[field] or M.default_min_scores()[field]
    return type(value) == "number" and value >= floor
end

local function scores_reach(review, state)
    return reaches(review, "beauty", state) and reaches(review, "task_fit", state) and reaches(review, "impact", state)
end

-- True when a review covers the widths and themes of the run and has no hard finding.
local function is_clean(review, state)
    for _, width in ipairs(state.widths or {}) do
        if not list_has(review.widths, width) then return false end
    end
    for _, theme in ipairs(state.themes or {}) do
        if not list_has(review.themes, theme) then return false end
    end
    return hard_count(review) == 0
end

-- The record of a reviewed revision that can be the best one of the run. `passes` says that it meets the goal of the run.
local function candidate(review, round, hard, state)
    return {
        revision = review.revision, round = round, hard = hard, beauty = review.beauty, task_fit = review.task_fit,
        impact = type(review.impact) == "number" and review.impact or nil, faults = fault_count(review),
        contrast = contrast_count(review), clean = is_clean(review, state) or nil,
        passes = (is_clean(review, state) and scores_reach(review, state)) or nil,
    }
end

-- A later review of the same revision that finds a fault in it counts: it misses a width or a theme, or it has more hard findings
-- or more texts with a low contrast. A revision that meets the goal is better than one that does not. Then fewer texts with a
-- low contrast count, then fewer hard findings, then the scores.
local function is_better(new, best)
    if not best then return true end
    if best.revision == new.revision and ((best.passes and not new.passes) or (best.clean and not new.clean)
        or (new.hard or 0) > (best.hard or 0) or (new.contrast or 0) > (best.contrast or 0)) then
        return true
    end
    if new.passes ~= best.passes then return new.passes == true end
    local pale, best_pale = new.contrast or 0, best.contrast or 0
    if pale ~= best_pale then return pale < best_pale end
    if new.hard ~= best.hard then return new.hard < best.hard end
    if new.faults and best.faults and new.faults ~= best.faults then return new.faults < best.faults end
    return quality_gain(new, best) > 0
end

local function record_round_time(state, entry, now)
    local started = state.round_started_at
    if whole(started) and now >= started then
        entry.seconds = now - (tonumber(started) or now)
        state.used.active_seconds = state.used.active_seconds + entry.seconds
    end
    state.round_started_at = nil
end

-- Adds the finished round to the run. Returns a pause reason and a note when the round cannot go on.
local function fold(state, result, now, revisions, lookup_summary)
    local entry = state.log[state.round]
    if type(entry) ~= "table" then
        entry = { round = state.round }
        state.log[state.round] = entry
    end
    record_round_time(state, entry, now)
    state.step = nil
    if type(result) ~= "table" or not M.ROUND_STATUSES[result.status] then
        entry.status = "invalid"
        return "round_failed", "The round gave no usable result."
    end
    M.count_captures(entry, result)
    entry.status = result.status
    entry.notes = text(result.notes, MAX_NOTES)
    -- The page that the round started from. Before round 1 a panel fit can publish a revision after start_revision.
    local opened = state.last_published_revision or state.start_revision
    if whole(result.published_revision) then
        local current = opened
        local revision = result.published_revision
        if revisions and revisions[revision] and revision >= current then
            entry.published_revision = revision
            state.last_published_revision = revision
        else
            entry.unconfirmed_revision = revision
        end
    end
    local review = type(result.review) == "table" and result.review or nil
    if whole(result.review_tokens) then
        entry.review_tokens = result.review_tokens
    elseif review then
        entry.review_unknown = true
    end
    local previous = state.last_review
    -- A continued run can hold the review of an older version than the one that its first round opens.
    -- A later round opens a version that no review has seen when the panels were fitted before it.
    -- Without a copy of that version the run could not return to it.
    local copies = type(state.snapshots) == "table" and state.snapshots or {}
    local opened_unseen = (not previous or previous.revision ~= opened) and type(result.start_review) == "table"
        and result.start_review.revision == opened and (state.round == 1 or copies[tostring(opened)] ~= nil)
    if opened_unseen then
        previous = result.start_review
        if state.round == 1 then state.start_hard_count = hard_count(previous) end
    end
    local previous_hard = hard_count(previous)
    if previous_hard and previous.revision == opened and (opened_unseen or (state.round == 1 and not state.best_review)) then
        local start = candidate(previous, 0, previous_hard, state)
        if is_better(start, state.best_review) then state.best_review = start end
    end
    if review then
        if state.start_heights == nil and state.round == 1 and type(result.start_review) == "table"
            and result.start_review.revision == opened and type(result.start_review.heights) == "table" then
            state.start_heights = result.start_review.heights
            state.start_tile_ids = result.start_review.tile_ids
            state.start_panels = result.start_review.panels
        end
        height_growth(state, review, previous or state.start_measurements)
        state.start_measurements = nil
        entry.review_revision = review.revision
        entry.hard = hard_count(review)
        state.last_hard_count = entry.hard
        if entry.hard then
            local beauty = review.beauty
            entry.beauty, entry.task_fit, entry.impact = beauty, review.task_fit, review.impact
            local best, best_hard, best_impact = state.best_beauty, state.best_hard_count, state.best_impact
            if best_hard == nil then
                best_hard = state.start_hard_count or previous_hard
                best = best or (previous_hard and previous.beauty)
                for i = 1, state.round - 1 do
                    local earlier = state.log[i] or {}
                    if earlier.hard then
                        best_hard = math.min(best_hard or earlier.hard, earlier.hard)
                        if type(earlier.beauty) == "number" then best = math.max(best or earlier.beauty, earlier.beauty) end
                    end
                end
            end
            if best_impact == nil then
                -- A run stored before impact counted has a best hard count and no best impact: take it from the best
                -- review, the earlier rounds and the review this round started from.
                local function note(value)
                    if type(value) == "number" then best_impact = math.max(best_impact or value, value) end
                end
                note(state.best_review and state.best_review.impact)
                for i = 1, state.round - 1 do note((state.log[i] or {}).impact) end
                note(previous_hard and previous.impact)
            end
            local beauty_improved = best and beauty >= best + SCORE_GAIN
            local impact = type(review.impact) == "number" and review.impact or nil
            local impact_improved = impact and best_impact and impact >= best_impact + SCORE_GAIN
            -- Faults hold the impact at its limit, so fewer of them count as progress.
            local faults = fault_count(review)
            local best_faults = state.best_fault_count or fault_count(previous)
            local fewer_faults = faults and best_faults and faults < best_faults
            state.best_fault_count = faults and math.min(best_faults or faults, faults) or best_faults
            if best_hard and entry.hard >= best_hard and not beauty_improved and not impact_improved and not fewer_faults then
                state.non_improving_rounds = (state.non_improving_rounds or 0) + 1
            else
                state.non_improving_rounds = 0
            end
            state.best_beauty = math.max(best or beauty, beauty)
            state.best_impact = impact and math.max(best_impact or impact, impact) or best_impact
            state.best_hard_count = math.min(best_hard or entry.hard, entry.hard)
            if whole(review.revision) and review.revision == (state.last_published_revision or state.start_revision) then
                local new = candidate(review, state.round, entry.hard, state)
                if is_better(new, state.best_review) then state.best_review = new end
            end
        end
        state.last_review = compact_review(review)
    end
    if result.status == "needs_owner" then
        local key = type(result.consent_key) == "string" and #result.consent_key == 64
            and result.consent_key:match("^[a-f0-9]+$") or nil
        local summary = key and lookup_summary and lookup_summary(key) or nil
        local question = text(result.question, 1000) or entry.notes
        -- A question without a key, from a round that started from the owner's confirmed yes for this same
        -- revision, asks what a yes cannot settle. Do not ask it again: end the run with the warnings in the note.
        local consent = entry.consent
        if not key and type(consent) == "table" and consent.confirmed == true and consent.kind == "round"
            and consent.base_revision == entry.base_revision then
            entry.repeated_question = true
            local note = entry.notes or ""
            if question and question ~= "" and question ~= note then
                note = note .. (note ~= "" and " " or "") .. "Not asked again: " .. question
            end
            return "repeated_question", note
        end
        state.consent_key, state.consent_summary = summary and key or nil, summary
        if summary then question = (question or "May I publish this change?") .. " Change to approve: " .. summary end
        -- Nobody answers inside a run, so the answer is no: the page keeps its content, the status shows the question, and
        -- the run goes on with the other work.
        decline(state, question)
        if review then return nil end
        -- A round that only asked counts as a round without progress, so that questions cannot use up the run.
        state.non_improving_rounds = (state.non_improving_rounds or 0) + 1
        return nil
    elseif result.status == "no_open_browser" or result.status == "capture_dropped" then
        return result.status, entry.notes
    elseif result.status == "revision_conflict" then
        return "revision_conflict", entry.notes
    end
    if not review then
        return "round_failed", "The round gave no design review."
    end
end

-- Tokens: the sum of the polisher nodes plus the tokens of each round's review, counted once from the log.
-- A finished node without usage and a review without a count are "unknown" calls.
local function count_tokens(state, nodes)
    local used = state.used
    local before = type(state.before) == "table" and state.before or {}
    local total, unknown = before.tokens or 0, before.unknown or 0
    for i, node in ipairs(nodes) do
        local entry = state.log[node.round or (before.rounds or 0) + i]
        if entry then entry.tokens = (whole(node.tokens) and node.tokens or 0) + (entry.review_tokens or 0) end
        if whole(node.tokens) and node.tokens > 0 then
            total = total + node.tokens
        elseif FINISHED[node.status] then
            unknown = unknown + 1
        end
    end
    for _, entry in ipairs(state.log) do
        if type(entry) == "table" then
            if whole(entry.review_tokens) then total = total + entry.review_tokens end
            if entry.review_unknown then unknown = unknown + 1 end
        end
    end
    used.tokens, used.tokens_unknown_calls = total, unknown
end

-- The last review when it covers the run's widths and themes on the revision now published and has no hard finding.
local function clean_review(state)
    local review = state.last_review
    if type(review) ~= "table" then return nil end
    local current = state.last_published_revision or state.start_revision
    return review.revision == current and is_clean(review, state) and review or nil
end

-- True when the last review meets the bar (FR-050): it covers the run's widths and themes on the revision now
-- published, has no hard finding, and beauty, task fit and impact reach the setting.
function M.bar_met(state)
    local review = clean_review(state)
    return review ~= nil and scores_reach(review, state)
end

-- Only the impact is short: the review gives an impact score below the bar, the page has no hard finding, and beauty
-- and task fit reach the bar (FR-014). The caller asks this after two flat rounds. The reviewer has no field that
-- names an engine limit; these scores are the signal.
local function needs_engine(state)
    local review = clean_review(state)
    return review ~= nil and type(review.impact) == "number" and reaches(review, "beauty", state)
        and reaches(review, "task_fit", state) and not reaches(review, "impact", state)
end

-- Only the deterministic review rules trigger fitting.
local function has_boldness_findings(review)
    for _, finding in ipairs(review and review.findings or {}) do
        if finding.severity == "hard" and (finding.rule == "weak_focal_point" or finding.rule == "stacked_rows"
            or finding.rule == "repeated_figure" or finding.rule == "height_growth" or finding.rule == "lone_numbers" or finding.rule == "bare_kpi") then
            return true
        end
    end
    return false
end

local function has_spacing_findings(review)
    for _, finding in ipairs(review and review.findings or {}) do
        if finding.severity == "hard" and (finding.rule == "hole" or finding.rule == CUT_TEXT
            or finding.rule == "review-method: measured finding, empty space") then
            return true
        end
    end
    return false
end

local function capture_pause(state, failure, stage, now)
    local entry = state.log[state.round]
    record_round_time(state, entry, now)
    -- Preparation runs before the polisher node is created and uses no model tokens.
    entry.tokens = 0
    local expected = failure == "no_open_browser" or failure == "capture_dropped" or failure == "revision_conflict"
    return pause(state, expected and failure or "round_failed", stage .. ": " .. tostring(failure))
end

local function measured_spacing(state, measurements)
    local cuts, findings, heights, panels, tile_ids = {}, {}, {}, {}, {}
    local empty = false
    for _, view in ipairs(measurements) do
        for _, tile in ipairs(view.cut_tiles or {}) do
            if not cuts[tile] then
                cuts[tile] = true
                findings[#findings + 1] = { tile = tile, severity = "hard", rule = CUT_TEXT }
            end
        end
        empty = empty or #(view.empty_tiles or {}) > 0
        local key = tostring(view.width)
        if view.width >= 1000 and view.board_px and view.board_px > (heights[key] or 0) then
            heights[key], panels[key] = view.board_px, view.panels
        end
        for _, panel in ipairs(view.panels or {}) do tile_ids[panel.tile] = true end
    end
    if #findings == 0 and not empty then return false end
    -- A pre-fit publish supersedes the revision the agent would use for its baseline review. A continued run keeps its own.
    if state.round == 1 then state.start_heights, state.start_panels, state.start_tile_ids = heights, panels, tile_ids end
    state.start_measurements = { findings = findings }
    return true
end

-- The first desktop image of a run shows the board at the width of the owner's open window. px comes from the first capture.
-- The run keeps this width to its end, so that its reviews stay comparable.
function M.use_board_width(state, px)
    if state.own_width or type(px) ~= "number" or px < 1000 or px > 1920 then return end
    state.own_width = px
    local place
    for i, width in ipairs(state.widths) do
        if width == px then return end
        if width >= 1000 and (not place or width == 1160) then place = i end
    end
    if not place then return end
    local widths = {}
    for i, width in ipairs(state.widths) do widths[i] = i == place and px or width end
    state.widths = widths
end

local PAGE_WAIT_SECONDS = 600

function M.wait_for_first_capture(state, attempt, env)
    local started = env.now()
    -- The page opener can tell that asking again helps. The wait is then longer.
    local function deadline() return started + (env.page_wait and env.page_wait() or PAGE_WAIT_SECONDS) end
    local delay = 5
    local entry = state.log[state.round]
    local result, failure
    local retrying_drop = false
    while not env.cancelled() and env.now() < deadline() do
        result, failure = attempt(math.min(20, deadline() - env.now()) * 1000)
        if failure == "capture_dropped" then
            entry.capture_dropped = (entry.capture_dropped or 0) + 1
        elseif failure == "no_open_browser" then
            entry.capture_lost = entry.capture_lost + 1
        elseif failure ~= "capture_failed" then
            break
        end
        -- The tab is there, so one more try is enough.
        if retrying_drop then break end
        local remaining = deadline() - env.now()
        if remaining <= 0 or env.cancelled() then break end
        retrying_drop = failure == "capture_dropped" or failure == "capture_failed"
        if retrying_drop and remaining <= 2 then break end
        env.sleep(retrying_drop and 2 or math.min(delay, remaining))
        delay = math.min(delay * 2, 20)
        if not env.cancelled() and env.now() < deadline() then
            entry.capture_retries = entry.capture_retries + 1
        end
    end
    entry.page_wait_seconds = env.now() - started
    state.round_started_at = state.round_started_at + entry.page_wait_seconds
    if env.cancelled() then return nil, "run_stopped" end
    return result, failure or (not result and "no_open_browser" or nil)
end

-- The first round of a workflow looks for a page before it uses a model. So does each round that needs the page of the
-- person because the page opener gave none (env.needs_page).
function M.prepare(state, decision, env)
    local first = decision.round == (state.before and state.before.rounds or 0) + 1
    if first or (env.needs_page and env.needs_page()) then
        local measurements, failure = env.capture(decision.base_revision, true)
        if failure == "run_stopped" or env.cancelled() then
            state.state, state.step = "stopped", nil
            return { action = "end", state = "stopped" }
        end
        if not measurements then
            return capture_pause(state, failure, "Capture before panel fit failed", env.now())
        end
        decision.input.panel_measurements = measurements
        -- The first captures can set the desktop width of the run.
        decision.input.widths, decision.input.board_width = state.widths, state.board_width
        if not measured_spacing(state, measurements) then
            return decision
        end
    elseif not has_spacing_findings(decision.input.last_review) then
        return decision
    end
    local revision, failure, key, summary = env.fit(decision.base_revision)
    if failure == "confirmation_required" then
        local answer = M.take_consent(state, decision.base_revision, "fit")
        if answer and key and answer.consent_key == key and answer.consent_summary == summary then
            revision, failure, key, summary = env.fit(decision.base_revision, key, summary)
        end
    end
    if not revision then
        if failure == "run_stopped" then
            state.state, state.step = "stopped", nil
            return { action = "end", state = "stopped" }
        end
        if failure == "confirmation_required" then
            local question = M.FIT_CONSENT_QUESTION
            if summary then question = question .. " Change to approve: " .. summary end
            -- Without an answer the panels keep their sizes.
            decline(state, question)
            decision.input.declined_questions = state.declined
        end
        if failure == "revision_conflict" then
            return pause(state, failure, "Panel fit failed: " .. failure)
        end
        state.log[state.round].fit_failed = failure or "round_failed"
        return decision
    end
    if revision ~= decision.base_revision then
        state.last_published_revision = revision
        state.log[state.round].published_revision = revision
        decision.input.base_revision = revision
        -- The round reviews this page first, so the run can come back to it.
        local snap = env.snapshot and (env.snapshot() or env.snapshot())
        if snap and snap.revision == revision then
            state.snapshots = type(state.snapshots) == "table" and state.snapshots or {}
            state.snapshots[tostring(revision)] = snap.spec
        end
    end
    local measurements, capture_failure = env.capture(revision)
    if env.cancelled() then
        record_round_time(state, state.log[state.round], env.now())
        state.state, state.step = "stopped", nil
        return { action = "end", state = "stopped" }
    end
    if not measurements then
        return capture_pause(state, capture_failure, "Capture after panel fit failed", env.now())
    end
    decision.input.last_review = nil
    decision.input.panel_measurements = measurements
    return decision
end

local function launch(state, snap, now)
    local recovered = (state.log[state.round] or {}).capture_recovered == true
    state.round = state.round + 1
    state.used.rounds = state.round
    state.step = "polish"
    state.round_started_at = now
    state.snapshots = type(state.snapshots) == "table" and state.snapshots or {}
    local key = tostring(snap.revision)
    if state.snapshots[key] == nil then state.snapshots[key] = snap.spec end
    state.log[state.round] = {
        round = state.round, base_revision = snap.revision, capture_retries = 0, capture_lost = 0, capture_dropped = 0,
    }
    local compose = needs_composition(snap.spec, state.last_review)
    local decision = {
        action = "launch", round = state.round, base_revision = snap.revision,
        input = {
            page_id = state.page_id, goal = state.goal, round = state.round, base_revision = snap.revision,
            widths = state.widths, themes = state.themes, board_width = state.board_width, min_scores = state.min_scores,
            bold_moves = compose and (COMPOSE_HAND_WRITTEN .. " " .. BOLD_MOVES) or BOLD_MOVES,
            bold_moves_first = compose or has_boldness_findings(state.last_review),
            last_review = state.last_review, rounds_left = state.limits.rounds - state.round,
            declined_questions = state.declined,
        },
    }
    -- After a lost capture the last review can belong to an older page. The round then reviews this page first.
    if recovered and state.last_review and state.last_review.revision ~= snap.revision then decision.input.last_review = nil end
    return decision
end

-- A cancelled cycle can have saved its child's result before the next iteration folded it.
function M.fold_stopped_review(state, result, now, revisions)
    if (state.round or 0) > 0 and state.step == "polish"
        and type(result) == "table" and M.ROUND_STATUSES[result.status] then
        ensure_used(state)
        fold(state, result, now, revisions)
    end
end

-- Finalize against the exact revision observed by the run. The publisher checks it again.
-- A run that stops below the goal leaves a good page when its final revision has no hard finding. The note says so first.
local BELOW_GOAL = { needs_engine = true, not_converging = true, rounds = true, minutes = true, tokens = true }
local SCORE_NAMES = { beauty = "Beauty", task_fit = "Task fit", impact = "Impact" }
-- A goal can be any number from 0 to 100.
local function score_text(value)
    return value == math.floor(value) and ("%d"):format(value) or ("%g"):format(value)
end
local function friendly_note(state, scores)
    if not scores or type(scores.beauty) ~= "number" or type(scores.task_fit) ~= "number" or type(scores.impact) ~= "number" then return end
    local goal, floor = state.min_scores or {}, M.default_min_scores()
    -- A done run below the goal ends on a page that is good to use. Its note names the scores that stayed below the goal.
    local below = state.state == "done" and state.below_goal
    if below then
        local names = {}
        for _, field in ipairs(below.below or {}) do
            names[#names + 1] = ("%s %d is below its goal of %s."):format(SCORE_NAMES[field] or field, scores[field] or 0,
                score_text(goal[field] or floor[field]))
        end
        state.pause_note = text(("The page is good to use. It reached beauty %d, task fit %d and impact %d, with no hard finding. %s ")
            :format(scores.beauty, scores.task_fit, scores.impact, table.concat(names, " ")) .. (state.pause_note or ""), MAX_NOTES)
        return
    end
    if not BELOW_GOAL[state.pause_reason] then return end
    state.pause_note = text(("The page is good to use. It reached beauty %d, task fit %d and impact %d, with no hard finding. The goal of the run was beauty %s, task fit %s and impact %s. ")
        :format(scores.beauty, scores.task_fit, scores.impact, score_text(goal.beauty or floor.beauty), score_text(goal.task_fit or floor.task_fit),
            score_text(goal.impact or floor.impact))
        .. (state.pause_note or ""), MAX_NOTES)
end

local LOW_CONTRAST_NOTE = "Some text of the page is still hard to read: its contrast is below the limit in every reviewed version."

function M.finalize(state, restore)
    local current = state.last_published_revision or state.start_revision
    if state.final_revision then return true end
    local best = state.best_review
    local review = state.last_review
    if best and type(best.hard) == "number" and type(best.beauty) == "number" and best.revision ~= current then
        local hard = review and review.revision == current and hard_count(review)
        local more_faults = best.faults and (fault_count(review) or 0) > best.faults
        local paler = contrast_count(review) > (best.contrast or 0)
        local worse = not hard or paler or hard > best.hard or (hard == best.hard and (more_faults or quality_gain(review, best) <= -SCORE_GAIN))
        -- A run that meets the bar keeps the revision it ends on. A run that is done on its best version returns to it.
        local returns = state.state == "done" and (best.passes or state.below_goal ~= nil) and not M.bar_met(state)
        worse = returns or (worse and not M.bar_met(state))
        if worse then
            local spec = state.snapshots and state.snapshots[tostring(best.revision)]
            if not spec then
                state.pause_note = text(("Revision %d had the best review, but the run holds no copy of it. The page stays at revision %d. ")
                    :format(best.revision, current) .. (state.pause_note or ""), MAX_NOTES)
                state.final_revision = current
                return true
            end
            local revision, failure = restore(spec, current)
            if not revision then return nil, failure or "round_failed" end
            state.restored_from = { revision = best.revision, round = best.round > 0 and best.round or nil }
            state.last_published_revision = revision
            current = revision
            state.pause_note = text(("The page is back at its best reviewed revision %d, now published as revision %d. "):format(best.revision, revision)
                .. (returns and best.passes and "This version meets the goal of the run. " or "") .. (state.pause_note or ""), MAX_NOTES)
            if best.hard == 0 then friendly_note(state, best) end
        end
    end
    if not state.restored_from and review and review.revision == current then
        if best and best.revision ~= current and not M.bar_met(state) and hard_count(review) == best.hard and (fault_count(review) or 0) == (best.faults or 0)
            and review.beauty == best.beauty and review.task_fit == best.task_fit and review.impact == best.impact then
            state.pause_note = text(("The page stays at revision %d: its review is as good as the review of revision %d, the first with this result. ")
                :format(current, best.revision) .. (state.pause_note or ""), MAX_NOTES)
        end
        if hard_count(review) == 0 then friendly_note(state, review) end
    end
    local pale = state.restored_from and (best.contrast or 0) or (review and review.revision == current and contrast_count(review) or 0)
    if pale > 0 then
        state.low_contrast_note = LOW_CONTRAST_NOTE
        state.pause_note = text(LOW_CONTRAST_NOTE .. " " .. (state.pause_note or ""), MAX_NOTES)
    end
    state.final_revision = current
    return true
end

-- The limit that is used up ("rounds", "minutes" or "tokens"), or nil.
function M.limit_reached(used, limits)
    if (used.tokens or 0) >= limits.tokens then return "tokens" end
    if (used.active_seconds or 0) >= limits.minutes * 60 then return "minutes" end
    if (used.rounds or 0) >= limits.rounds then return "rounds" end
end

-- The state of a run that goes on in a new workflow: the same goal, quality bar, rounds, time, tokens, reviews and best
-- version. `revision` is the page now. When another publish changed the page, the reviews and copies of the old page are gone.
function M.resume(previous, revision)
    local state = {}
    for key, value in pairs(previous) do state[key] = value end
    local used = {}
    for key, value in pairs(ensure_used(state)) do used[key] = value end
    local log = {}
    for i, entry in ipairs(state.log) do log[i] = entry end
    -- A round that never got a browser is no round.
    local last = log[#log]
    if CAPTURE_LOST[state.pause_reason] and last and last.round == state.round and last.status == nil then
        table.remove(log)
        state.round = state.round - 1
    end
    local tokens, unknown = used.tokens, used.tokens_unknown_calls
    for _, entry in ipairs(log) do
        if whole(entry.review_tokens) then tokens = tokens - entry.review_tokens end
        if entry.review_unknown then unknown = unknown - 1 end
    end
    used.rounds = state.round
    state.log, state.used = log, used
    local copies = {}
    for key, spec in pairs(type(state.snapshots) == "table" and state.snapshots or {}) do copies[key] = spec end
    state.snapshots = copies
    -- The reviews are in the log. These are the rounds and the model calls of the earlier workflows.
    state.before = { rounds = state.round, tokens = math.max(0, tokens), unknown = math.max(0, unknown) }
    state.state, state.step = "running", "waiting_for_page"
    state.pause_reason, state.pause_note, state.round_started_at = nil, nil, nil
    state.low_contrast_note, state.restored_from, state.below_goal = nil, nil, nil
    state.non_improving_rounds = 0
    local known = previous.final_revision or previous.last_published_revision or previous.start_revision
    state.final_revision = nil
    if revision ~= known then
        state.start_revision = revision
        state.snapshots = {}
        for _, key in ipairs({ "best_review", "best_beauty", "best_impact", "best_hard_count", "best_fault_count", "last_hard_count",
            "start_hard_count", "start_heights", "start_panels", "start_tile_ids", "start_measurements" }) do
            state[key] = nil
        end
    end
    state.last_published_revision = revision
    if state.last_review and state.last_review.revision ~= revision then state.last_review = nil end
    return state
end

-- A run that more rounds cannot improve ends as done on its best version when that version is good to use: a review at every
-- width and theme of the run, no hard finding, no text with a low contrast, and beauty and task fit at the goal. Only the impact
-- can stay below it.
local GOOD_ENOUGH = { not_converging = true, needs_engine = true }
local function good_enough(state, best)
    if not best or not best.clean or best.hard ~= 0 or type(best.impact) ~= "number" or (best.contrast or 0) > 0 or not reaches(best, "beauty", state) or not reaches(best, "task_fit", state) then
        return false
    end
    return best.revision == (state.last_published_revision or state.start_revision)
        or (state.snapshots ~= nil and state.snapshots[tostring(best.revision)] ~= nil)
end

-- The end of a run whose last page is below the goal. An earlier version that meets the goal makes it done: finalize
-- returns the page to that version. So does a best version that is good to use, with the scores below the goal in below_goal.
local function end_below_goal(state, reason, note)
    local best = state.best_review
    if best and best.passes and best.revision ~= (state.last_published_revision or state.start_revision) and state.snapshots and state.snapshots[tostring(best.revision)] then
        state.state, state.step, state.pause_reason = "done", nil, nil
        return { action = "end", state = "done" }
    end
    if GOOD_ENOUGH[reason] and good_enough(state, best) then
        local goal, floor, below = state.min_scores or {}, M.default_min_scores(), {}
        for _, field in ipairs({ "beauty", "task_fit", "impact" }) do
            if not reaches(best, field, state) then below[#below + 1] = field end
        end
        state.state, state.step, state.pause_reason = "done", nil, nil
        state.pause_note = text(note, MAX_NOTES)
        state.below_goal = {
            reason = reason, below = below,
            scores = { beauty = best.beauty, task_fit = best.task_fit, impact = best.impact },
            goal = { beauty = goal.beauty or floor.beauty, task_fit = goal.task_fit or floor.task_fit, impact = goal.impact or floor.impact },
        }
        return { action = "end", state = "done" }
    end
    return pause(state, reason, note)
end

-- A time of the database as seconds: an RFC 3339 text, or the text form of PostgreSQL ("2026-12-17 23:29:33.38+00").
function M.unix_of(value)
    if type(value) == "number" then return value end
    if type(value) ~= "string" then return nil end
    local text = value:gsub("^(%d%d%d%d%-%d%d%-%d%d) ", "%1T"):gsub("([+-]%d%d)$", "%1:00")
    if not text:find("[Zz]$") and not text:find("[+-]%d%d:%d%d$") then text = text .. "Z" end
    local ok, parsed, err = pcall(time.parse, time.RFC3339, text)
    if not ok or not parsed or err then return nil end
    return parsed:unix()
end

-- The app can stop during a round and start again later. The time between counts as no work: the round counts up to its
-- last known work before the start of the app, and from that start on. Each start of the app counts once.
local function skip_downtime(state, env)
    local started = state.round_started_at
    if not whole(started) or not env.app_started then return end
    local booted = env.app_started()
    if not whole(booted) or booted <= started or booted == state.counted_boot then return end
    state.counted_boot = booted
    local last = env.last_work and env.last_work(started, booted)
    local before = (whole(last) and last > started and last < booted) and last - started or 0
    state.round_started_at = booted - before
end

function M.step(state, last_result, env)
    local used = ensure_used(state)
    skip_downtime(state, env)
    state.round = state.round or 0
    if env.cancelled() then
        state.state, state.step = "stopped", nil
        return { action = "end", state = "stopped" }
    end
    local now = env.now()
    local nodes, nodes_err = env.nodes()
    if not nodes then return pause(state, "round_failed", "Could not read the run: " .. tostring(nodes_err)) end
    -- The rounds that this workflow made. A continued run made the others in earlier workflows.
    local rounds = state.round - (state.before and state.before.rounds or 0)
    -- A round node that is still open, or one that this run never counted, means the cycle replays an iteration
    -- after an app restart. The run ends here instead of making the round again.
    if #nodes > rounds then return pause(state, "restart", "The app restarted during round " .. (state.round + 1) .. ".") end
    for _, node in ipairs(nodes) do
        if not FINISHED[node.status] then
            return pause(state, "restart", "The app restarted during round " .. state.round .. ".")
        end
    end
    if rounds > 0 and state.step ~= nil then
        local revisions = type(last_result) == "table" and whole(last_result.published_revision)
            and env.revisions and env.revisions() or nil
        local reason, note, question = fold(state, last_result, now, revisions, env.consent_summary)
        -- A run waits for a page for 24 hours from here.
        state.waits_from = now
        count_tokens(state, nodes)
        if reason == "repeated_question" then
            state.state, state.step, state.pause_reason, state.question = "done", nil, nil, nil
            state.pause_note = text(note, MAX_NOTES)
            return { action = "end", state = "done" }
        end
        -- A round that lost a capture does not end the run while a tab still takes captures. This helps once in a row.
        local entry, before = state.log[state.round], state.log[state.round - 1]
        local time_left = used.active_seconds < state.limits.minutes * 60 and state.round < state.limits.rounds
        if CAPTURE_LOST[reason] and time_left and not (before and before.capture_recovered) and env.probe then
            -- The search for a browser is no working time.
            local works = env.probe()
            now = env.now()
            if works then
                entry.capture_recovered = true
                reason = nil
            end
        end
        -- A run without rounds, time or tokens left ends now. It has nothing to wait for.
        if CAPTURE_LOST[reason] and M.limit_reached(used, state.limits) then reason = nil end
        if reason then return pause(state, reason, note, question) end
    else
        count_tokens(state, nodes)
    end
    local snap, snap_err = env.snapshot()
    if not snap then return pause(state, "round_failed", "Could not read the page: " .. tostring(snap_err)) end
    if snap.revision ~= (state.last_published_revision or state.start_revision) then
        return pause(state, "revision_conflict", "The page is at revision " .. tostring(snap.revision)
            .. ", not at revision " .. tostring(state.last_published_revision or state.start_revision) .. ".")
    end
    if state.best_review and state.best_review.revision == snap.revision then
        state.snapshots = state.snapshots or {}
        state.snapshots[tostring(snap.revision)] = snap.spec
    end
    if state.round > 0 and M.bar_met(state) then
        state.state, state.pause_reason = "done", nil
        return { action = "end", state = "done" }
    end
    if (state.non_improving_rounds or 0) >= 2 then
        if needs_engine(state) then
            return end_below_goal(state, "needs_engine", "Beauty and task fit meet the bar but impact stays below it after two flat rounds, with no hard finding left. Two consecutive rounds gave no gain of at least 3 points in impact. The page may need an engine or tile change.")
        end
        return end_below_goal(state, "not_converging", "Two consecutive rounds had no drop below the run’s lowest hard count and no beauty or impact gain of at least 3 points over the run best.")
    end
    local limits = state.limits
    if used.tokens >= limits.tokens then return end_below_goal(state, "tokens", "The token limit is reached.") end
    if used.active_seconds >= limits.minutes * 60 then return end_below_goal(state, "minutes", "The time limit is reached.") end
    if state.round >= limits.rounds then return end_below_goal(state, "rounds", "The round limit is reached.") end
    return launch(state, snap, now)
end

-- The public note of a failed run. A failed node's own message can carry provider text (a base URL, a key setting,
-- a response body), so only fixed texts leave this function: one for an agent that could not load, else the node's
-- error code when it is a plain identifier such as AGENT_EXEC_FAILED. The caller logs the raw detail.
function M.failure_note(code)
    if code == "AGENT_LOAD_FAILED" then
        return "The polish run failed: the polisher agent could not load, which usually means the polisher model is not"
            .. " available on this host. Check the setting polisher_model."
    end
    if type(code) == "string" and #code <= 40 and code:match("^[A-Z][A-Z0-9_]*$") then
        return ("The polish run failed (error code %s). See the server log."):format(code)
    end
    return "The polish run failed."
end

return M
