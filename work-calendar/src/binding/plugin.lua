-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0

local function date_field(title: string, description: string): { [string]: unknown }
    return {
        ["type"] = "string",
        title = title,
        description = description,
        pattern = "^[a-z][a-z0-9_]{0,39}$",
        ["x-choices"] = "board_date_fields",
    }
end

local function describe(): { [string]: unknown }
    return {
        interface_version = 1,
        title = "Work Calendar",
        description = "Shows items on the days they are due, so people see a month at a glance.",
        icon = "tabler:calendar-month",
        category = "Planning and tracking",
        attachment = "kickside.work.calendar:attachment",
        manifest = "kickside.work.calendar:attachment_manifest",
        config_schema = {
            ["type"] = "object",
            properties = {
                due_field = date_field("Due date", "The day an item ends. Uses Due date when left empty."),
                start_field = date_field("Start date", "The day an item starts. Leave empty to show items on their due date only."),
            },
            additionalProperties = false,
        },
        placements = { {
            id = "kickside.work.calendar:calendar_panel",
            kind = "panel",
            target = "board:calendar",
            title = "Calendar",
            tag = "kickside-work-calendar-panel",
            access = "read",
            order = 20,
        } },
        capabilities = table.create(0, 1),
    }
end

local function validate_config(config: { due_field: string?, start_field: string? }): (boolean?, error?)
    if config.start_field and config.start_field == (config.due_field or "due_date") then
        return nil, errors.new({ kind = errors.INVALID, retryable = false,
            message = "Start date and Due date need different fields", details = { code = "calendar_same_field" } })
    end
    return true, nil
end

-- The calendar reads the board's items and stores nothing of its own.
local function attached(): boolean
    return true
end

local function detached(): boolean
    return true
end

local function delete(): { success: boolean }
    return { success = true }
end

return { describe = describe, validate_config = validate_config, attached = attached, detached = detached, delete = delete }
