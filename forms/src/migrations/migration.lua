-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local ddl = {
    [[CREATE TABLE kickside_forms_catalog (
        id TEXT PRIMARY KEY, title TEXT NOT NULL, version INTEGER NOT NULL, live INTEGER NOT NULL,
        draft TEXT NOT NULL, changed BIGINT NOT NULL, owner_id TEXT NOT NULL, seq BIGINT NOT NULL DEFAULT 0, removals INTEGER NOT NULL DEFAULT 0
    )]],
    [[CREATE TABLE kickside_forms_revisions (
        form_id TEXT NOT NULL, revision INTEGER NOT NULL, body TEXT NOT NULL, created BIGINT NOT NULL,
        PRIMARY KEY(form_id,revision)
    )]],
    [[CREATE TABLE kickside_forms_invites (
        id TEXT PRIMARY KEY, form_id TEXT NOT NULL, revision INTEGER NOT NULL, digest TEXT NOT NULL,
        expires BIGINT NOT NULL, state TEXT NOT NULL
    )]],
    [[CREATE TABLE kickside_forms_responses (
        id TEXT PRIMARY KEY, form_id TEXT NOT NULL, revision INTEGER NOT NULL, seq BIGINT NOT NULL,
        request_id TEXT NOT NULL, actor_id TEXT NOT NULL, fingerprint TEXT NOT NULL, answers TEXT NOT NULL,
        placement TEXT NOT NULL, created TEXT NOT NULL, score INTEGER, erased INTEGER NOT NULL DEFAULT 0,
        UNIQUE(form_id,seq), UNIQUE(form_id,actor_id,request_id)
    )]],
    [[CREATE TABLE kickside_forms_files (
        id TEXT PRIMARY KEY, form_id TEXT NOT NULL, revision INTEGER NOT NULL, actor_id TEXT NOT NULL,
        request_id TEXT NOT NULL, field_id TEXT NOT NULL, label TEXT NOT NULL, content TEXT NOT NULL,
        expires BIGINT NOT NULL, receipt TEXT NOT NULL DEFAULT ''
    )]],
    [[CREATE TABLE kickside_forms_activity (
        form_id TEXT NOT NULL, revision INTEGER NOT NULL, event TEXT NOT NULL,
        hits BIGINT NOT NULL DEFAULT 0, PRIMARY KEY(form_id,revision,event)
    )]],
    [[CREATE INDEX kickside_forms_by_owner ON kickside_forms_catalog(owner_id,changed DESC,id)]],
    [[CREATE INDEX kickside_forms_expiry ON kickside_forms_responses(created,id) WHERE erased=0]],
    [[CREATE INDEX kickside_forms_recent ON kickside_forms_catalog(changed DESC,id)]],
    [[CREATE INDEX kickside_forms_stage ON kickside_forms_files(form_id,request_id) WHERE receipt='']],
    [[CREATE INDEX kickside_forms_file_expiry ON kickside_forms_files(receipt,expires)]],
    [[CREATE INDEX kickside_forms_invites_by_form ON kickside_forms_invites(form_id,revision,expires DESC,id)]]
}
local function execute(db, statement)
    local _, err = db:execute(statement)
    if err then error(err) end
end
return require("migration").define(function()
    migration("01 form revisions and submissions", function()
        for _, dialect in ipairs({"sqlite","postgres"}) do
            database(dialect, function()
                up(function(db)
                    for _, statement in ipairs(ddl) do execute(db, statement) end
                end)
                down(function(db)
                    for _, name in ipairs({"activity","files","responses","invites","revisions"}) do
                        execute(db, "DROP TABLE kickside_forms_" .. name)
                    end
                    execute(db, "DROP TABLE kickside_forms_catalog")
                end)
            end)
        end
    end)
end)
