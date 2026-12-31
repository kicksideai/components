-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local definition = require("migration")
local ddl = {
    [[CREATE TABLE kickside_forms_catalog (
        id TEXT PRIMARY KEY, title TEXT NOT NULL, version INTEGER NOT NULL, live INTEGER NOT NULL, draft TEXT NOT NULL, changed BIGINT NOT NULL,
        seq BIGINT NOT NULL DEFAULT 0, responses BIGINT NOT NULL DEFAULT 0, withdrawn INTEGER NOT NULL DEFAULT 0
    )]],
    [[CREATE TABLE kickside_forms_revisions (
        form_id TEXT NOT NULL REFERENCES kickside_forms_catalog(id), revision INTEGER NOT NULL, body TEXT NOT NULL, created BIGINT NOT NULL,
        PRIMARY KEY(form_id,revision)
    )]],
    [[CREATE TABLE kickside_forms_invitations (
        id TEXT PRIMARY KEY, form_id TEXT NOT NULL REFERENCES kickside_forms_catalog(id), digest TEXT NOT NULL, created BIGINT NOT NULL
    )]],
    [[CREATE TABLE kickside_forms_responses (
        id TEXT PRIMARY KEY, form_id TEXT NOT NULL REFERENCES kickside_forms_catalog(id), revision INTEGER NOT NULL, seq BIGINT NOT NULL,
        request_id TEXT NOT NULL, actor_id TEXT NOT NULL, fingerprint TEXT NOT NULL, answers TEXT NOT NULL,
        placement TEXT NOT NULL, created TEXT NOT NULL, score BIGINT NOT NULL,
        UNIQUE(form_id,seq), UNIQUE(form_id,actor_id,request_id)
    )]],
    [[CREATE TABLE kickside_forms_files (
        version_id TEXT PRIMARY KEY, form_id TEXT NOT NULL REFERENCES kickside_forms_catalog(id), revision INTEGER NOT NULL,
        actor_id TEXT NOT NULL, request_id TEXT NOT NULL, field_id TEXT NOT NULL, label TEXT NOT NULL, size BIGINT NOT NULL,
        response_id TEXT NOT NULL, due BIGINT
    )]],
    [[CREATE TABLE kickside_forms_activity (
        form_id TEXT NOT NULL REFERENCES kickside_forms_catalog(id), revision INTEGER NOT NULL, event TEXT NOT NULL,
        hits BIGINT NOT NULL, PRIMARY KEY(form_id,revision,event)
    )]],
    [[CREATE INDEX kickside_forms_invitations_recent ON kickside_forms_invitations(form_id,created DESC,id)]],
    [[CREATE INDEX kickside_forms_responses_age ON kickside_forms_responses(created,id)]],
    [[CREATE INDEX kickside_forms_files_due ON kickside_forms_files(due,version_id) WHERE due IS NOT NULL]],
    [[CREATE INDEX kickside_forms_files_response ON kickside_forms_files(response_id) WHERE response_id<>'']],
    [[CREATE INDEX kickside_forms_files_form ON kickside_forms_files(form_id,version_id)]]
}
local TABLES = {"activity", "files", "responses", "invitations", "revisions", "catalog"}

local function execute(db, statement)
    local _, err = db:execute(statement)
    if err then error(err) end
end

return definition.define(function()
    migration("01 forms, revisions and responses", function()
        for _, dialect in ipairs({"sqlite", "postgres"}) do
            database(dialect, function()
                up(function(db)
                    for _, statement in ipairs(ddl) do execute(db, statement) end
                end)
                down(function(db)
                    for _, name in ipairs(TABLES) do execute(db, "DROP TABLE kickside_forms_" .. name) end
                end)
            end)
        end
    end)
end)
