-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Databases first installed by Work 0.1.70 or older hold prefix claims with a registry version and a retention
-- position for orphaned prefixes. Their claims are confirmed ones: the board projection wrote them.
local function execute(db, statement)
    local _, err = db:execute(statement)
    if err then error(errors.wrap(err, "Work prefix and retention migration failed")) end
end

local function has_column(db, engine, table_name, column_name)
    local rows, err = db:query(engine == "sqlite"
        and "SELECT name FROM pragma_table_info('" .. table_name .. "') WHERE name = '" .. column_name .. "'"
        or "SELECT column_name FROM information_schema.columns WHERE table_schema = current_schema() AND table_name = '"
            .. table_name .. "' AND column_name = '" .. column_name .. "'")
    if err then error(errors.wrap(err, "Work prefix and retention migration failed")) end
    return rows[1] ~= nil
end

local PREFIX = {
    postgres = {
        "ALTER TABLE kickside_work_prefix DROP COLUMN claim_version",
        "ALTER TABLE kickside_work_prefix ALTER COLUMN claimed_seq DROP NOT NULL",
        "ALTER TABLE kickside_work_prefix ADD COLUMN pending_head bigint",
        "ALTER TABLE kickside_work_prefix ADD CHECK ((claimed_seq IS NULL) <> (pending_head IS NULL))",
    },
    -- SQLite relaxes a NOT NULL column by rebuilding its table.
    sqlite = {
        [[CREATE TABLE kickside_work_prefix_new (
            prefix TEXT NOT NULL PRIMARY KEY,
            board_id TEXT NOT NULL,
            claimed_seq INTEGER,
            pending_head INTEGER,
            CHECK ((claimed_seq IS NULL) <> (pending_head IS NULL))) STRICT]],
        [[INSERT INTO kickside_work_prefix_new (prefix, board_id, claimed_seq)
            SELECT prefix, board_id, claimed_seq FROM kickside_work_prefix]],
        "DROP TABLE kickside_work_prefix",
        "ALTER TABLE kickside_work_prefix_new RENAME TO kickside_work_prefix",
        "CREATE INDEX kickside_work_prefix_board ON kickside_work_prefix (board_id)",
    },
}

local function configure(engine)
    up(function(db)
        if has_column(db, engine, "kickside_work_prefix", "claim_version") then
            -- A deleted board gives its prefixes back.
            execute(db, [[DELETE FROM kickside_work_prefix WHERE NOT EXISTS (
                SELECT 1 FROM kickside_work_board b WHERE b.board_id = kickside_work_prefix.board_id)]])
            for _, statement in ipairs(PREFIX[engine]) do execute(db, statement) end
        end
        if has_column(db, engine, "kickside_work_retention", "orphan_after") then
            execute(db, "ALTER TABLE kickside_work_retention DROP COLUMN orphan_after")
        end
    end)
    -- 01 creates these tables in the same shape, so a rollback keeps them.
    down(function() end)
end

return require("migration").define(function()
    migration("05 prefix and retention columns", function()
        database("postgres", function() configure("postgres") end)
        database("sqlite", function() configure("sqlite") end)
    end)
end)
