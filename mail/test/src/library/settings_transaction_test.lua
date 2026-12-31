-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Settings reload from the database while their cache is empty, and SQLite has one connection. An edit
-- that read them inside its transaction would wait for its own connection.
local channel = require("channel")
local funcs = require("funcs")
local store = require("store")
local time = require("time")
local uuid = require("uuid")
local database = require("database")
local fixtures = require("fixtures")
local test = require("test")

local CACHE, SNAPSHOT = "kickside.settings:cache", "snapshot-v2"

local function empty_settings_cache()
    local cache = assert(store.get(CACHE))
    if cache:has(SNAPSHOT) then assert(cache:delete(SNAPSHOT)) end
    cache:release()
end

-- answer runs one library call right after the Settings cache is emptied.
local function answer(method, input)
    local editor = fixtures.editor()
    empty_settings_cache()
    local call = assert(fixtures.async(editor, method, input))
    local limit = time.after("20s")
    local selected = channel.select({call:response():case_receive(), limit:case_receive()})
    if selected.channel == limit then error(method .. " waits for a second database connection") end
    local payload, err = call:result()
    if err then return nil, err end
    return assert(payload):data()
end

local function completes(method, input)
    local result = assert(answer(method, input))
    fixtures.await_current_live()
    return result
end

local function review(draft)
    local result = assert(fixtures.call(nil, "preview", draft))
    return assert(result.preview_id, result.errors[1] and result.errors[1].message)
end

local removed_revision

local function restore_settings()
    if not removed_revision then return end
    assert(database.with_tx(function(tx)
        return tx:execute("INSERT INTO kickside_settings_revision (id, revision) VALUES (1, $1)", {removed_revision})
    end))
    removed_revision = nil
    empty_settings_cache()
end

-- without_settings runs work while Settings cannot be read, because their revision row is missing.
-- The after_each hook restores the row when work raises an error.
local function without_settings(work)
    local revision = assert(database.with_db(function(db)
        return db:query("SELECT revision FROM kickside_settings_revision WHERE id=1")
    end))[1].revision
    assert(database.with_tx(function(tx) return tx:execute("DELETE FROM kickside_settings_revision WHERE id=1") end))
    removed_revision = revision
    local result, err = work()
    restore_settings()
    return result, err
end

return {run = test.run_cases(function()
    test.describe("Mail library while the Settings cache is empty", function()
        local owned

        test.before_each(function() owned = {} end)
        test.after_each(function()
            restore_settings()
            fixtures.remove(owned)
        end)

        local function message(name)
            owned[#owned + 1] = {kind = "message", name = name}
            local item = {kind = "message", name = name, title = name, description = "", base = "plain", subject = "Subject",
                html = "{{ block body() }}First{{ end }}", text = "{{ block body() }}First{{ end }}",
                schema = {type = "object", properties = {}}, samples = {}}
            item.preview_id = review({message = name, create = item})
            return item
        end

        local function base(name)
            owned[#owned + 1] = {kind = "base", name = name}
            local item = {kind = "base", name = name, title = name, description = "",
                html = "<main>{{ block body() }}{{ end }}</main>", text = "{{ block body() }}{{ end }}",
                schema = {type = "object", properties = {}}, samples = {}}
            item.preview_id = review({message = "notice", create = item})
            local saved = assert(fixtures.call(nil, "create", item))
            fixtures.await_live(saved.seq)
            return saved
        end

        test.it("creates, changes and restores a message", function()
            local item = message("settings-message")
            local created = completes("create", item)
            item.html, item.text = "{{ block body() }}Second{{ end }}", "{{ block body() }}Second{{ end }}"
            item.expected_revision, item.preview_id = created.revision, nil
            item.preview_id = review({message = item.name, resources = {item}})
            local changed = completes("update", item)
            test.eq(changed.html, item.html)
            local restore = {kind = "message", name = item.name, seq = created.seq, expected_revision = changed.revision}
            restore.preview_id = review({message = item.name, restore = restore})
            test.eq(completes("restore", restore).html, created.html)
        end)

        test.it("deletes an unused base", function()
            local saved = base("settings-base")
            test.is_true(completes("delete", {kind = "base", name = "settings-base", expected_revision = saved.revision}))
        end)

        test.it("answers a conflict and a finished command before a Settings failure", function()
            local saved = base("settings-conflict")
            local removal = {kind = "base", name = "settings-conflict", expected_revision = saved.revision, command_id = uuid.v4()}
            local _, conflict = without_settings(function()
                return answer("delete", {kind = "base", name = "settings-conflict", expected_revision = saved.revision + 1})
            end)
            test.eq(assert(conflict):details().code, "mail_revision_conflict")
            local refused, unreadable = without_settings(function() return answer("delete", removal) end)
            test.is_nil(refused)
            test.eq(assert(unreadable):details().code, "settings_read_failed")
            test.is_true(completes("delete", removal))
            local repeated, err = without_settings(function() return answer("delete", removal) end)
            test.is_nil(err)
            test.is_true(repeated)
        end)

        test.it("answers the Settings failure when the selected driver cannot be read", function()
            local selection, unreadable = without_settings(function()
                empty_settings_cache()
                return funcs.call("kickside.mail.read:driver_selection")
            end)
            test.is_nil(selection)
            local details = assert(unreadable):details()
            test.eq(details.code, "settings_read_failed")
            test.eq(details.key, "driver")
        end)
    end)
end)}
