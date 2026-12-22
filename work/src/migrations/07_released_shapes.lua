-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Databases first installed by Work 0.1.55 or older hold some columns and indexes in the shape of that release. This
-- gives them the shape 01 creates today. The definitions are written out here and stay as released.
local logger = require("logger"):named("kickside.work.migrations")

local COLUMNS = {
    { table_name = "kickside_work_item", name = "moved_out", definition = "INTEGER NOT NULL DEFAULT 0" },
    { table_name = "kickside_work_plugin", name = "phase",
        definition = "TEXT NOT NULL DEFAULT 'new' CHECK (phase IN ('new','attached','detached'))" },
    { table_name = "kickside_work_plugin", name = "cleanup_blocked", definition = "INTEGER NOT NULL DEFAULT 0 CHECK (cleanup_blocked IN (0,1))" },
    { table_name = "kickside_work_plugin", name = "described_digest", definition = "TEXT NOT NULL DEFAULT ''" },
}

-- PostgreSQL types; SQLite has one integer type and compares text by its bytes.
local TYPES = {
    { table_name = "kickside_work_comment", name = "deleted", released = "integer ", current = "bigint ", definition = "bigint" },
    { table_name = "kickside_work_board", name = "board_id", released = "text ", current = "text C", definition = 'text COLLATE "C"' },
    { table_name = "kickside_work_item", name = "item_id", released = "text ", current = "text C", definition = 'text COLLATE "C"' },
}

local INDEXES = {
    { name = "kickside_work_receipt_expiry", table_name = "kickside_work_receipt",
        released = "(board_id, at, command_key)", current = "(board_id, seq, command_key)" },
    { name = "kickside_work_item_expiry", table_name = "kickside_work_item",
        released = "(board_id, life, life_at, item_id) WHERE life <> 'live'",
        current = "(board_id, life, life_at, item_id) WHERE life = 'trashed' OR life = 'purged'" },
    { name = "kickside_work_comment_deleted", table_name = "kickside_work_comment",
        released = "(board_id, edited_at, comment_id) WHERE deleted=1", current = "(board_id, deleted, comment_id) WHERE deleted>0" },
    { name = "kickside_work_plugin_active", table_name = "kickside_work_plugin",
        released = "(plugin, board_id) WHERE active = 1", current = "(board_id, plugin) WHERE active = 1" },
    { name = "kickside_work_plugin_cleanup", table_name = "kickside_work_plugin", current = "(plugin, board_id) WHERE cleanup_blocked = 1" },
}

local CATALOG = {
    sqlite = {
        columns = "SELECT name, type AS shape FROM pragma_table_info('%s')",
        index = "SELECT sql FROM sqlite_master WHERE type = 'index' AND name = '%s'",
    },
    postgres = {
        columns = "SELECT column_name AS name, data_type || ' ' || COALESCE(collation_name, '') AS shape FROM information_schema.columns "
            .. "WHERE table_schema = current_schema() AND table_name = '%s'",
        index = "SELECT indexdef AS sql FROM pg_indexes WHERE schemaname = current_schema() AND indexname = '%s'",
    },
}

local function check(value, err)
    if err then error(errors.wrap(err, "Work table shape migration failed")) end
    return value
end

-- key reduces an index statement to its columns and condition, as both databases print them.
local function key(statement)
    return (statement:match("%(.*$"):gsub("::text", ""):gsub('[%s"()]', "")):lower()
end

-- columns maps the columns of a table to their shapes; a missing table answers nil.
local function columns(db, engine, table_name)
    local out
    for _, row in ipairs(check(db:query(CATALOG[engine].columns:format(table_name)))) do
        out = out or {}
        out[row.name] = row.shape
    end
    return out
end

local function configure(engine)
    up(function(db)
        local tables, unknown = {}, {}
        for _, name in ipairs({ "kickside_work_board", "kickside_work_comment", "kickside_work_item", "kickside_work_plugin", "kickside_work_receipt" }) do
            tables[name] = columns(db, engine, name)
            if not tables[name] then unknown[#unknown + 1] = name end
        end

        -- An index leaves before its columns change, so that it is built once.
        local missing = {}
        for _, index in ipairs(INDEXES) do
            local row = check(db:query(CATALOG[engine].index:format(index.name)))[1]
            local held = row and key(row.sql)
            if held and index.released and held == key(index.released) then
                check(db:execute("DROP INDEX " .. index.name))
                held = nil
            end
            if not held and tables[index.table_name] then
                missing[#missing + 1] = index
            elseif held and held ~= key(index.current) then
                unknown[#unknown + 1] = index.name
            end
        end

        local released_plugins = tables.kickside_work_plugin and not tables.kickside_work_plugin.phase
        for _, column in ipairs(COLUMNS) do
            local held = tables[column.table_name]
            if held and not held[column.name] then
                check(db:execute("ALTER TABLE " .. column.table_name .. " ADD COLUMN " .. column.name .. " " .. column.definition))
            end
        end
        if released_plugins then
            -- A finished detach leaves no row, so an inactive row that counts as applied is a failed one and stays open.
            check(db:execute("UPDATE kickside_work_plugin SET applied_revision = 0 WHERE active = 0 AND applied_revision = revision"))
        end
        if tables.kickside_work_board and tables.kickside_work_board.snapshot_seq then
            check(db:execute("ALTER TABLE kickside_work_board DROP COLUMN snapshot_seq"))
        end

        for _, column in ipairs(engine == "postgres" and TYPES or {}) do
            local held = tables[column.table_name] and tables[column.table_name][column.name]
            if held == column.released then
                check(db:execute("ALTER TABLE " .. column.table_name .. " ALTER COLUMN " .. column.name .. " TYPE " .. column.definition))
            elseif held and held ~= column.current then
                unknown[#unknown + 1] = column.table_name .. "." .. column.name
            end
        end
        if tables.kickside_work_board and tables.kickside_work_comment then
            -- A deleted comment holds the board sequence of its deletion; 1 is the mark of Work 0.1.55 or older.
            check(db:execute([[UPDATE kickside_work_comment SET deleted = COALESCE((SELECT b.applied_seq FROM kickside_work_board b
                WHERE b.board_id = kickside_work_comment.board_id), deleted) WHERE deleted = 1]]))
        end
        for _, index in ipairs(missing) do
            check(db:execute("CREATE INDEX " .. index.name .. " ON " .. index.table_name .. " " .. index.current))
        end
        if #unknown > 0 then
            logger:warn("Work keeps the parts of its tables whose shape is not a released one", { parts = table.concat(unknown, ", ") })
        end
    end)
    -- 01 creates the tables in this shape, so a rollback keeps them.
    down(function() end)
end

return require("migration").define(function()
    migration("07 released table shapes", function()
        database("postgres", function() configure("postgres") end)
        database("sqlite", function() configure("sqlite") end)
    end)
end)
