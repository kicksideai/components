-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Checks that the Hub README and wiki of kickside/dashboards exist, have content,
-- have valid relative links, and contain no banned machine paths or legacy module references.
local test = require("test")
local registry = require("registry")

local function definition()
    local entry = assert(registry.get("kickside.dashboards:definition"))
    return entry.data or {}
end

local function folder(key)
    return key:match("^(.*/)[^/]*$") or ""
end

local function resolve(key, link)
    local parts = {}
    for part in (folder(key) .. link):gmatch("[^/]+") do
        if part == ".." then
            if #parts == 0 then return nil end
            parts[#parts] = nil
        elseif part ~= "." then
            parts[#parts + 1] = part
        end
    end
    return table.concat(parts, "/")
end

local function define_tests()
    test.describe("the README and the wiki of kickside/dashboards", function()
        test.it("are present on the definition entry with non-empty content", function()
            local data = definition()
            test.is_string(data.readme)
            test.contains(data.readme, "# Dashboards")
            test.is_table(data.wiki)
            local count = 0
            for key, text in pairs(data.wiki) do
                count = count + 1
                test.is_string(text, key .. " is not text")
                test.ok(#text > 200, key .. " has too little content: " .. #text)
                test.is_nil(key:find("-v1", 1, true), key .. " must not use -v1 suffix")
                test.is_nil(key:find("_v1", 1, true), key .. " must not use _v1 suffix")
            end
            test.ok(count >= 15, "expected at least 15 wiki pages, got " .. tostring(count))
        end)

        test.it("have valid internal wiki links", function()
            local data = definition()
            for key, text in pairs(data.wiki) do
                local cleaned = text:gsub("```.-```", ""):gsub("`[^`\n]+`", "")
                for link in cleaned:gmatch("%]%(([^%)]+)%)") do
                    local target = link:match("^([^#]*)")
                    if target ~= "" and not target:find("^https?://") and not target:find("^/") then
                        local resolved = resolve(key, target)
                        test.not_nil(resolved, key .. " has a link that leaves the wiki: " .. link)
                        if not target:find("^schemas/") then
                            test.not_nil(data.wiki[resolved], key .. " links to missing page " .. tostring(resolved))
                        end
                    end
                end
            end
        end)

        test.it("hold no machine paths, draft labels, or legacy module references", function()
            local data = definition()
            local pages = { README = data.readme }
            for key, text in pairs(data.wiki) do pages[key] = text end
            local banned = { "/Users/", "/home/", "C:\\", "C:/", "localhost", "127.0.0.1",
                "Status: draft", "Co-Authored-By", "Generated with",
                "spiralscout.storage", "wippy.dashboards", "kickside.dashboards_plugin" }
            for name, text in pairs(pages) do
                for _, word in ipairs(banned) do
                    test.is_nil(text:find(word, 1, true), name .. " holds " .. word)
                end
            end
        end)
    end)
end

local run_cases = test.run_cases(define_tests)
return { run = function(options) return run_cases(options) end }
