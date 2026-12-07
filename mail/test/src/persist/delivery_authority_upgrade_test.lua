-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local test = require("test")
local funcs = require("funcs")
local uuid = require("uuid")
local json = require("json")
local time = require("time")
local jobs = require("jobs")
local database = require("database")
local library = require("library")
local api = require("api")
local delivery_wait = require("delivery_wait")

return {run = test.run_cases(function()
    test.describe("Mail queued delivery upgrade", function()
        test.after_each(function() api.settings("", "") end)
        test.it("sends a previously admitted message on its original job after its setup key is gone", function()
            library.await_current_live()
            local member = api.session("delivery_sender")
            local sender = assert(funcs.new():with_actor(member.actor):with_scope(member.scope))
            api.settings("app.mail_harness:capture", "mail@example.org")
            local id, ledger = uuid.v7(), uuid.v7()
            local principal = {kind = "user", id = member.id}
            local prior = {version = 2, principal = principal, authorized_by = principal,
                credential_id = uuid.v7(), captured_at = "2024-01-15T09:30:00Z"}
            local job = assert(database.with_tx(function(tx, dialect)
                assert(tx:execute([[CREATE TABLE IF NOT EXISTS kickside_mcp_credentials
                    (credential_id TEXT PRIMARY KEY,actor_id TEXT NOT NULL,whitelist_json TEXT NOT NULL)]]))
                local held = assert(jobs.enqueue_tx(tx, dialect, {
                    namespace = "mail", scope = id, key = "deliver", job_type = "kickside.mail.delivery:deliver",
                    owner_locator = {kind = "mail-message", id = id}, immutable_payload = {message_id = id},
                    parked = true, max_attempts = 1,
                }))
                local now = time.now():unix_nano() // 1000000
                assert(tx:execute([[INSERT INTO kickside_mail_message
                    (id,created_at,status,next_attempt_at,next_check_at,sender,actor_context,recipients,
                     subject,from_address,attachments,job_id,text)
                    VALUES ($1,$2,'queued',$2,$3,$4,$5,'{"to":["reader@example.org"]}',
                     'Upgraded delivery','mail@example.org','[]',$6,'Original body')]],
                    {id,now,now+3600000,member.id,assert(json.encode(prior)),held.id}))
                return held,nil
            end))
            for _, direction in ipairs({"up", "down"}) do
                local migration = assert(funcs.call("kickside.mail.migrations:02_delivery_authority",
                    {database_id="app:db",id=ledger,direction=direction}))
                test.eq(migration.status,"complete",tostring(migration.error))
            end
            test.is_true(assert(jobs.wake_job(job.id, {control=true})).woken)
            local delivered = delivery_wait.terminal(function() return library.mailer(sender,"get_message",id) end,"25s")
            test.eq(delivered.status,"sent",tostring(delivered.last_error))
            test.eq(delivered.attempts,1)
            test.eq(delivered.message_id,id)
        end)
    end)
end)}
