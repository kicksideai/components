-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local function run(db, statements, what)
    for _, statement in ipairs(statements) do
        local _, err = db:execute(statement)
        if err then error("Failed to " .. what .. ": " .. tostring(err)) end
    end
end

-- The two tables of polish. `seconds` is the column type of a time in seconds.
local function create(seconds)
    return {
        ([[
            CREATE TABLE IF NOT EXISTS dash_polish_runs (
                id               TEXT PRIMARY KEY,
                first_run_id     TEXT,
                run_id           TEXT,
                user_id          TEXT NOT NULL,
                page_id          TEXT NOT NULL,
                creation_id      TEXT,
                trigger_kind     TEXT NOT NULL,
                first_version    INTEGER NOT NULL DEFAULT 0,
                state            TEXT NOT NULL,
                reason           TEXT,
                round            INTEGER NOT NULL DEFAULT 0,
                max_rounds       INTEGER NOT NULL DEFAULT 0,
                base_revision    %s NOT NULL,
                last_revision    %s NOT NULL,
                browser          TEXT,
                browser_name     TEXT,
                browser_reason   TEXT,
                lease_id         TEXT,
                overlay_hidden   INTEGER NOT NULL DEFAULT 0,
                version          INTEGER NOT NULL DEFAULT 1,
                active_seconds   INTEGER NOT NULL DEFAULT 0,
                round_started_at %s,
                active_at        %s NOT NULL,
                started_at       %s NOT NULL,
                updated_at       %s NOT NULL
            )
        ]]):format(seconds, seconds, seconds, seconds, seconds, seconds),
        "CREATE INDEX IF NOT EXISTS idx_dash_polish_runs_page ON dash_polish_runs (user_id, page_id, started_at)",
        "CREATE INDEX IF NOT EXISTS idx_dash_polish_runs_run ON dash_polish_runs (run_id)",
        ([[
            CREATE TABLE IF NOT EXISTS dash_polish_choices (
                user_id    TEXT PRIMARY KEY,
                automatic  INTEGER NOT NULL,
                updated_at %s NOT NULL
            )
        ]]):format(seconds),
    }
end

local DROP = { "DROP TABLE IF EXISTS dash_polish_choices", "DROP TABLE IF EXISTS dash_polish_runs" }

return require("migration").define(function()
    migration("Create the runs of polish and the choice of a person about automatic polish", function()
        -- dash_polish_runs: one row for a run and its continuations. The dataflow owns the work of the run (rounds, time,
        -- tokens, reviews, result). The row owns the browser, the lease, the hidden overlay and the trigger, and holds a
        -- copy of the state for the search. dash_polish_choices: no row means that automatic polish may use the open page.
        database("sqlite", function()
            up(function(db) run(db, create("INTEGER"), "create the polish tables") end)
            down(function(db) run(db, DROP, "drop the polish tables") end)
        end)

        database("postgres", function()
            up(function(db) run(db, create("BIGINT"), "create the polish tables") end)
            down(function(db) run(db, DROP, "drop the polish tables") end)
        end)
    end)
end)
