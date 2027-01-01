-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local attachment = require("attachment")
local document = require("document")

local function describe(): { [string]: unknown }
    return {
        interface_version = 1,
        title = "Work Knowledge",
        description = "Finds items by meaning and shows the items related to an open item.",
        icon = "tabler:sparkles",
        category = "Search",
        attachment = "kickside.work.knowledge:attachment",
        manifest = "kickside.work.knowledge:attachment_manifest",
        attachment_actor = "system:kickside.work.knowledge.indexer",
        placements = { {
            id = "kickside.work.knowledge:related_panel",
            kind = "panel",
            title = "Related items",
            tag = "kickside-work-knowledge-related",
            access = "read",
            order = 60,
        } },
        capabilities = {
            search_resolvers = {
                { id = "kickside.work.knowledge:semantic", title = "Semantic search", reads = document.FIELDS,
                    projection = "kickside.work.knowledge:documents" },
            },
            projections = {
                { kind = "kickside.work.knowledge:documents", input = "state", worker = "kickside.work.knowledge.command:feed", revision = 1 },
            },
        },
    }
end

local function validate_config(): boolean
    return true
end

return { describe = describe, validate_config = validate_config, attached = attachment.attached, detached = attachment.detached }
