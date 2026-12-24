-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local http = require("http")
local json = require("json")
local security = require("security")
local client = require("capture_client")
local access = require("access")

local MAX_IMAGE_BYTES = 900 * 1024
-- The page outline (data-model: Page outline) is at most 12 KiB as text. Its JSON in the body has the same cap,
-- because the browser counts the escaped text, so the body may grow by the same size.
local MAX_OUTLINE_BYTES = 12 * 1024
-- Leave room for the lists of measurements and the outline alongside a maximum-size image.
-- The texts with a low contrast have their own room, because each one carries a sample of the text.
local MAX_CONTRAST_BYTES = 16 * 1024
local MAX_BODY_BYTES = math.ceil(MAX_IMAGE_BYTES / 3) * 4 + 16 * 1024 + MAX_OUTLINE_BYTES + MAX_CONTRAST_BYTES
local IMAGE_PREFIXES = {
    ["image/jpeg"] = "/9j/",
    ["image/png"] = "iVBORw0KGg",
}

local HIDDEN_TARGETS = { tile = true, control = true }
local HIDDEN_REASONS = { not_displayed = true, zero_size = true, transparent = true, outside_board = true }

local function valid_tile_id(id)
    return type(id) == "string" and #id <= 64 and id:match("^[a-z][a-z0-9_]*$") ~= nil
end

-- The ids of the cut tiles: a list of at most 30 tile ids (the tile id pattern of the core, at most 64 characters).
local function tile_ids(list)
    if type(list) ~= "table" or #list > 30 then return false end
    local count = 0
    for key, id in pairs(list) do
        count = count + 1
        if type(key) ~= "number" or not valid_tile_id(id) then
            return false
        end
    end
    return count == #list
end

local function measurement_count(value, low, high)
    return type(value) == "number" and value >= low and value <= high and value % 1 == 0
end

local function hidden_findings(list)
    if type(list) ~= "table" or #list > 30 then return false end
    local count = 0
    for key, finding in pairs(list) do
        if type(key) ~= "number" or type(finding) ~= "table" or not valid_tile_id(finding.tile)
        then return false end
        local rows = finding.target == "table_rows"
        if rows then
            if finding.reason ~= "inner_scroll" or not measurement_count(finding.count, 1, 1000000)
                or (finding.scroll_cue ~= nil and finding.scroll_cue ~= true) then return false end
        elseif not HIDDEN_TARGETS[finding.target] or not HIDDEN_REASONS[finding.reason] then
            return false
        end
        for field in pairs(finding) do
            if field ~= "tile" and field ~= "target" and field ~= "reason"
                and not (rows and (field == "count" or field == "scroll_cue")) then return false end
        end
        count = count + 1
    end
    return count == #list
end

local BAND_FIELDS = {
    constant_column = { column = { 1, 1000000 } },
    columns_off_screen = { columns = true },
    table_title_count = { claimed = { 1, 9999999 }, shown = { 0, 1000000 } },
    lone_numbers = { percent = { 0, 39 }, tiles = true },
    hole = { px = { 33, 1000000 } },
    weak_focal_ratio = { hero_px = true, peer_px = true },
    repeated_sentence = { other_tile = true, value = true },
    bare_kpi = { tiles = true },
    rail_short = { rail_px = { 1, 1000000 }, analysis_px = { 1, 1000000 } },
    no_lead_chart = {},
    chart_scroll_desktop = {},
    stats_outside_strip = {},
    wrapped_figure = { value = true, narrower = true },
}

local function band_findings(list)
    if type(list) ~= "table" or #list > 30 then return false end
    local count = 0
    for key, finding in pairs(list) do
        if type(key) ~= "number" or type(finding) ~= "table" or not valid_tile_id(finding.tile) then return false end
        local fields = BAND_FIELDS[finding.rule]
        if not fields then return false end
        for name, limits in pairs(fields) do
            if name == "narrower" then
                if finding.narrower ~= nil and finding.narrower ~= true then return false end
            elseif name == "hero_px" or name == "peer_px" then
                local px = finding[name]
                if type(px) ~= "number" or not (px >= 1 and px <= 1000000) then return false end
            elseif name == "other_tile" then
                if not valid_tile_id(finding.other_tile) or finding.other_tile == finding.tile then return false end
            elseif name == "tiles" then
                local tiles = finding.tiles
                if finding.rule == "bare_kpi" and (type(tiles) ~= "table" or #tiles < 2) then return false end
                if tiles ~= nil then
                    if not tile_ids(tiles) or tiles[1] ~= finding.tile then return false end
                    local seen = {}
                    for i, id in pairs(tiles) do
                        if not measurement_count(i, 1, #tiles) or seen[id] then return false end
                        seen[id] = true
                    end
                end
            elseif name == "columns" then
                local columns = finding.columns
                if type(columns) ~= "table" or #columns == 0 then return false end
                local size = 0
                for index, column in pairs(columns) do
                    if not measurement_count(index, 1, #columns)
                        or type(column) ~= "string" or not column:find("%S") or #column > 1024 then return false end
                    size = size + 1
                end
                if size ~= #columns then return false end
            elseif name == "value" then
                local value = finding.value
                if type(value) ~= "string" or not value:find("%S") or #value > 1024 then return false end
            elseif not measurement_count(finding[name], limits[1], limits[2]) then
                return false
            end
        end
        for name in pairs(finding) do
            if name ~= "tile" and name ~= "rule" and not fields[name] then return false end
        end
        count = count + 1
    end
    return count == #list
end

local CONTRAST_FIELDS = { tile = true, part = true, text = true, ratio = true, limit = true, color = true, background = true }

local function rgb(value)
    if type(value) ~= "string" then return false end
    local r, g, b = value:match("^rgb%((%d%d?%d?), (%d%d?%d?), (%d%d?%d?)%)$")
    return r ~= nil and tonumber(r) <= 255 and tonumber(g) <= 255 and tonumber(b) <= 255
end

-- The texts whose contrast is below the limit: { tile?, part?, text, ratio, limit, color, background }. A text of the
-- page header has no tile.
local function contrast_findings(list)
    if type(list) ~= "table" or #list > 30 then return false end
    local count = 0
    for key, finding in pairs(list) do
        if type(key) ~= "number" or type(finding) ~= "table" then return false end
        if finding.tile ~= nil and not valid_tile_id(finding.tile) then return false end
        local part, text = finding.part, finding.text
        if part ~= nil and (finding.tile == nil or type(part) ~= "string" or #part > 64 or not part:match("^[%w_-]+$")) then return false end
        -- 60 characters of at most 4 bytes each.
        if type(text) ~= "string" or not text:find("%S") or #text > 240 or text:find("%c") then return false end
        local ratio, limit = finding.ratio, finding.limit
        if (limit ~= 3 and limit ~= 4.5) or type(ratio) ~= "number" or not (ratio >= 1 and ratio < limit)
            or not rgb(finding.color) or not rgb(finding.background) then return false end
        for field in pairs(finding) do
            if not CONTRAST_FIELDS[field] then return false end
        end
        count = count + 1
    end
    return count == #list
end

-- A figure that a KPI shows and another tile repeats: { figure, tile, other_tile }.
local function repeated_findings(list)
    if type(list) ~= "table" or #list > 20 then return false end
    local count = 0
    for key in pairs(list) do
        if type(key) ~= "number" then return false end
        count = count + 1
    end
    if count ~= #list then return false end
    local kept = {}
    for _, finding in ipairs(list) do
        if type(finding) == "table" and valid_tile_id(finding.tile) and valid_tile_id(finding.other_tile)
            and type(finding.figure) == "string" and #finding.figure >= 1 and #finding.figure <= 64 then
            local valid = true
            for field in pairs(finding) do
                if field ~= "tile" and field ~= "other_tile" and field ~= "figure" then valid = false end
            end
            if valid then kept[#kept + 1] = finding end
        end
    end
    return kept
end

local function empty_findings(list)
    if type(list) ~= "table" or #list > 30 then return false end
    local count = 0
    for key, finding in pairs(list) do
        if type(key) ~= "number" or type(finding) ~= "table" or not valid_tile_id(finding.tile) then
            return false
        end
        local px, share = finding.empty_px, finding.empty_share
        if type(px) ~= "number" or not (px >= 0 and px <= 1000000 and px % 1 == 0)
            or type(share) ~= "number" or not (share > 0 and share <= 1) then
            return false
        end
        for field in pairs(finding) do
            if field ~= "tile" and field ~= "empty_px" and field ~= "empty_share" then return false end
        end
        count = count + 1
    end
    return count == #list
end

-- Validate the raw measurement objects so a missing content_px differs from JSON null.
-- Wippy decodes explicit null as nil; kept Lua captures use that representation.
local px = { type = "integer", minimum = 0, maximum = 1000000 }
local CAPTURE_SCHEMA = {
    type = "object",
    properties = {
        hidden_tiles = { type = "array" },
        contrast_findings = { type = "array" },
        panel_measurements = {
            type = "array", maxItems = 30,
            items = {
                type = "object", additionalProperties = false,
                required = { "tile", "frame_px", "content_px" },
                properties = {
                    tile = { type = "string", maxLength = 64, pattern = "^[a-z][a-z0-9_]*$" },
                    frame_px = { type = "integer", minimum = 1, maximum = 1000000 },
                    content_px = { anyOf = { px, { type = "null" } } },
                    padding_px = px,
                    top_px = px,
                    slot_px = px,
                    visible_rows_px = px,
                    fit_content_px = px,
                },
            },
        },
    },
}

local DROP_SCHEMA = {
    type = "object", additionalProperties = false,
    required = { "error", "reason", "width", "revision" },
    properties = {
        error = { const = "capture_dropped" },
        reason = { enum = { "queue_full", "too_old" } },
        width = { type = "integer", minimum = 364, maximum = 3840 },
        revision = { type = "integer" },
        target = { type = "string" },
    },
}

local OUTLINE_FIELDS = { version = true, width = true, theme = true, revision = true, truncated = true, text = true }

-- The page outline of a capture, or nil. A bad shape, text over the cap, or a width, theme or revision other than the
-- capture's drops the outline only: the image is still kept, and the tool answers outline_unavailable.
local function checked_outline(outline, body)
    if type(outline) ~= "table" then return nil end
    for field in pairs(outline) do
        if not OUTLINE_FIELDS[field] then return nil end
    end
    local text = outline.text
    if outline.version ~= 1 or type(outline.truncated) ~= "boolean"
        or type(text) ~= "string" or text == "" or #text > MAX_OUTLINE_BYTES
        or text:gsub("\n", ""):find("%c") then
        return nil
    end
    if outline.theme ~= "light" and outline.theme ~= "dark" then return nil end
    -- The outline must carry the theme of the capture. A capture without a theme (an older tab) has no outline to match.
    if body.theme == nil or outline.theme ~= body.theme then return nil end
    -- The outline belongs to one capture: its revision and width must be the capture's.
    if type(outline.revision) ~= "number" or outline.revision % 1 ~= 0 or outline.revision ~= body.revision then return nil end
    if type(outline.width) ~= "number" or outline.width ~= body.width then return nil end
    return {
        version = 1, width = outline.width, theme = outline.theme, revision = outline.revision,
        truncated = outline.truncated, text = text,
    }
end

-- No outline, however it is built, may cost the image: an error while it is checked drops it like a bad one.
local function page_outline(outline, body)
    local ok, checked = pcall(checked_outline, outline, body)
    if ok then return checked end
    return nil
end

local function image(body, raw)
    if body.error == "capture_dropped" then
        if not json.validate_string(DROP_SCHEMA, raw) then return nil, 400 end
        return { error = body.error, reason = body.reason }
    end
    if body.error == "capture_failed" or body.error == "image_too_large" then
        return { error = body.error }
    end
    -- Older tabs do not report the theme.
    if body.theme ~= nil and body.theme ~= "light" and body.theme ~= "dark" then return nil, 400 end
    local data, mime_type, bytes
    -- An answer that holds only the sizes has no image (a request with measure).
    local measured = body.measured == true
    if not measured then
        data, mime_type = body.image_base64, body.mime_type
        -- Older dashboard tabs still post the PNG-only payload.
        if data == nil and mime_type == nil then
            data, mime_type = body.png_base64, "image/png"
        end
        local prefix = type(mime_type) == "string" and IMAGE_PREFIXES[mime_type]
        if not prefix or type(data) ~= "string" or #data % 4 ~= 0 or data:sub(1, #prefix) ~= prefix
            or not data:match("^[A-Za-z0-9+/]+=?=?$") then
            return nil, 400
        end
        local padding = #(data:match("=*$"))
        bytes = #data / 4 * 3 - padding
        if bytes > MAX_IMAGE_BYTES then return { error = "image_too_large" } end
    end
    if not tile_ids(body.cut_tiles) then return nil, 400 end
    -- Older dashboard tabs omit hidden_tiles.
    if body.hidden_tiles ~= nil and not hidden_findings(body.hidden_tiles) then return nil, 400 end
    if body.empty_tiles ~= nil and not empty_findings(body.empty_tiles) then return nil, 400 end
    local focal, singles = body.focal_px, body.single_rows
    if focal ~= nil and (type(focal) ~= "number" or focal < 0 or focal > 3840) then return nil, 400 end
    if singles ~= nil and (type(singles) ~= "number" or singles < 0 or singles > 200 or singles % 1 ~= 0) then return nil, 400 end
    if body.focal_tile ~= nil and not tile_ids({ body.focal_tile }) then return nil, 400 end
    local board_px = body.board_px
    if board_px ~= nil and (type(board_px) ~= "number" or board_px < 0 or board_px > 1000000 or board_px % 1 ~= 0) then return nil, 400 end
    -- The board width of the open window that answers. It is 0 when the window hides the board. Older tabs omit it.
    if body.open_board_px ~= nil and not measurement_count(body.open_board_px, 0, 1000000) then return nil, 400 end
    if body.viewport_px ~= nil and not measurement_count(body.viewport_px, 1, 1000000) then return nil, 400 end
    local repeated
    if body.repeated_figures ~= nil then
        repeated = repeated_findings(body.repeated_figures)
        if not repeated then return nil, 400 end
    end
    if body.band_findings ~= nil and not band_findings(body.band_findings) then return nil, 400 end
    if body.contrast_findings ~= nil and not contrast_findings(body.contrast_findings) then return nil, 400 end
    return {
        band_findings = body.band_findings, contrast_findings = body.contrast_findings, focal_px = focal, focal_tile = body.focal_tile, single_rows = singles,
        board_px = board_px, viewport_px = body.viewport_px, repeated_figures = repeated,
        hidden_tiles = body.hidden_tiles, empty_tiles = body.empty_tiles, theme = body.theme,
        panel_measurements = body.panel_measurements, outline = page_outline(body.outline, body),
        image_base64 = data, mime_type = mime_type, image_bytes = bytes, cut_tiles = body.cut_tiles,
        measured = measured or nil, open_board_px = body.open_board_px,
    }
end

local function answer(request_id, actor, raw)
    if not actor then return 404 end
    if type(raw) ~= "string" then return 400 end
    if #raw > MAX_BODY_BYTES then return 413 end
    local body, err = json.decode(raw)
    if err or type(body) ~= "table" or type(body.width) ~= "number"
        or type(body.revision) ~= "number" then
        return 400
    end
    -- The target that the request named. Older tabs send none.
    if body.target ~= nil and (type(body.target) ~= "string" or #body.target > 64 or not body.target:match("^[%w-]+$")) then return 400 end
    if (body.panel_measurements ~= nil or body.hidden_tiles ~= nil or body.contrast_findings ~= nil)
        and not json.validate_string(CAPTURE_SCHEMA, raw) then return 400 end
    if body.panel_measurements ~= nil then
        local seen = {}
        for _, item in ipairs(body.panel_measurements) do
            if seen[item.tile] then return 400 end
            seen[item.tile] = true
        end
    end
    local result, status
    if body.stage == nil then
        result, status = image(body, raw)
        if not result then return status end
    elseif body.stage ~= "accepted" and body.stage ~= "started" then
        return 400
    end
    -- The view right is checked again when an answer is accepted (access-host): the request was opened
    -- for a viewer, and the right may be gone since. A refusal answers as for an unknown request.
    local peek = client.call({ op = "peek", request_id = request_id, user_id = actor:id() }, 5000)
    if not peek then return 503 end
    if type(peek.page_id) ~= "string" or not access.can("view", peek.page_id) then return 404 end
    local reply = client.call({
        op = body.stage and "stage" or "answer", stage = body.stage, request_id = request_id, user_id = actor:id(),
        width = body.width, revision = body.revision, target = body.target, result = result,
    }, 5000)
    return reply and reply.status or 503
end

local function post()
    local req, res = http.request(), http.response()
    local status = answer(req:param("request_id"), security.actor(), req:body())
    res:set_content_type(http.CONTENT.JSON)
    res:set_status(status)
    if status == 200 then
        res:write('{"ok":true}')
    else
        res:write('{"ok":false}')
    end
end

return { post = post }
