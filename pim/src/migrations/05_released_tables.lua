-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Brings the tables created by PIM 0.1.29 to 0.2.0 to those 01_catalog creates today.
local sql = require("sql")
local logger = require("logger")

local TABLES = {
    asset = "adopting asset_id catalog_id due_at reaping",
    attribute_usage = "attribute_id catalog_id key_violations order_violations products",
    catalog = "applied_seq assets_reap_version catalog_id checks_rescan_after compiled created_at digest generation item_count"
        .. " item_table layout_digest pending_columns plugin_after plugin_state plugins_version product_count rebuild_after"
        .. " rebuild_job rebuild_seq rebuild_storage retention_after term_labels_version terms_version tombstone_floor_seq"
        .. " trashed_count updated_at",
    change = "actor after at attribute_id before catalog_id ctx kind n origin seq source subject",
    generation = "actor applied_at applied_seq catalog_id class compiled declaration digest generation",
    import_map = "catalog_id new_id old_id refs sku",
    import_work = "batch catalog_id completed_at done expires_at position request_id",
    merge = "catalog_id created_at from_code identity into_code requested_by source trace_context vocabulary",
    product = "axis_key catalog_id check_due_seq checks created_seq document family is_item level model_release_version parent_id"
        .. " product_id release_id release_version root_id sku source_seq state state_at status updated_seq version",
    proposal = "base catalog_id created_at created_by decided_at decided_by generation items origin proposal_id result source status version",
    publication = "catalog_id channel product_id release_id seq state updated_at",
    publication_floor = "catalog_id channel product_id seq",
    receipt = "catalog_id event_count expires_at first_seq marker noop request_hash result",
    ref = "attribute_id catalog_id ctx kind path product_id target",
    release = "catalog_id channels created_at generation hash product_id release_id seq snapshot version",
    release_job = "after_product catalog_id channels completed_at created_at identity job_id lineage model_id request_id root status"
        .. " trace_context version",
    retention = "catalog_id deadline_ms inclusive owner_id pending product_after",
    schema_work = "catalog_id seq",
    term = "catalog_id code labels parent retired retired_at updated_seq vocabulary",
    unique_value = "attribute_id catalog_id product_id value_key",
}
-- Tables of releases before 0.1.29.
local RETIRED = { "cleanup", "cleanup_attempt", "creation" }

local VERSIONS = "catalog.assets_reap_version catalog.plugins_version catalog.term_labels_version catalog.terms_version"
    .. " product.model_release_version product.release_version proposal.version"
local LINEAGE = "release_job.lineage"

local function check(err: error?, what: string)
    if err then error(errors.wrap(err, "PIM table upgrade: " .. what)) end
end

local function execute(db: sql.DB, statement: string)
    local _, err = db:execute(statement)
    check(err, "write")
end

local function columns(db: sql.DB, dialect: string, name: string): { [string]: boolean }
    local rows, err = db:query(dialect == "postgres"
        and "SELECT column_name AS name FROM information_schema.columns WHERE table_schema = current_schema() AND table_name = $1"
        or "SELECT name FROM pragma_table_info($1)", { name })
    check(err, "read columns")
    local out: { [string]: boolean } = {}
    for _, row in ipairs(rows or {}) do out[tostring(row.name)] = true end
    return out
end

-- missing names the absent columns, or nil when the tables hold anything else that today's do not.
local function missing(db: sql.DB, dialect: string): string?
    for _, name in ipairs(RETIRED) do
        if next(columns(db, dialect, "kickside_pim_" .. name)) then return nil end
    end
    local out: { string } = {}
    for name, expected in pairs(TABLES) do
        local found = columns(db, dialect, "kickside_pim_" .. name)
        if not next(found) then return nil end
        for column in expected:gmatch("%S+") do
            if not found[column] then out[#out + 1] = name .. "." .. column end
            found[column] = nil
        end
        if next(found) then return nil end
    end
    table.sort(out)
    return table.concat(out, " ")
end

local function lineage(db: sql.DB)
    execute(db, "ALTER TABLE kickside_pim_release_job ADD COLUMN lineage TEXT NOT NULL DEFAULT '{}'")
    execute(db, "DROP INDEX kickside_pim_release_job_abandoned")
    execute(db, [[CREATE INDEX kickside_pim_release_job_abandoned ON kickside_pim_release_job(catalog_id,created_at,request_id)
        WHERE status IN ('failed', 'cancelled', 'stale')]])
end

-- incomplete answers whether change history has expired. The schema event that opens a catalog has seq 1 and expires first.
local function incomplete(db: sql.DB): boolean
    local rows, err = db:query([[SELECT 1 AS found FROM kickside_pim_catalog c WHERE NOT EXISTS
        (SELECT 1 FROM kickside_pim_change h WHERE h.catalog_id = c.catalog_id AND h.seq = 1) LIMIT 1]], {})
    check(err, "read history")
    return rows ~= nil and #rows > 0
end

-- Change history has one row for each release, withdrawal and model release request that the product row reflects.
-- 0.1.29 to 0.1.32 write no event under the catalog and proposal subjects, so their existing rows start at 0.
local function versions(db: sql.DB, dialect: string)
    local integer = dialect == "sqlite" and "INTEGER" or "BIGINT"
    local function add(name: string, column: string, default: integer)
        execute(db, "ALTER TABLE kickside_pim_" .. name .. " ADD COLUMN " .. column .. " " .. integer .. " NOT NULL DEFAULT " .. default)
    end
    local function count(column: string, kinds: string)
        execute(db, "UPDATE kickside_pim_product AS p SET " .. column .. " = (SELECT COUNT(*) FROM kickside_pim_change h"
            .. " WHERE h.catalog_id = p.catalog_id AND h.subject = 'p:' || p.product_id AND h.kind IN (" .. kinds .. "))")
    end
    for _, column in ipairs({ "plugins_version", "assets_reap_version", "terms_version", "term_labels_version" }) do
        add("catalog", column, 0)
    end
    add("product", "release_version", 0)
    add("product", "model_release_version", 0)
    add("proposal", "version", 1)
    count("release_version", "'released', 'withdrawn'")
    count("model_release_version", "'release_requested'")
    execute(db, "UPDATE kickside_pim_proposal SET version = 0")
end

local function upgrade(db: sql.DB, dialect: string)
    local absent = missing(db, dialect)
    if absent == "" then return end
    local needs_versions = absent == VERSIONS or absent == VERSIONS .. " " .. LINEAGE
    local needs_lineage = absent == LINEAGE or absent == VERSIONS .. " " .. LINEAGE
    if not (needs_versions or needs_lineage) then
        logger:warn("PIM cannot use the catalog tables of this database and leaves them unchanged. They match no published release"
            .. " from 0.1.29 on. Keep the database and contact KickSide support for an upgrade of these tables.")
        return
    end
    if needs_versions and incomplete(db) then
        logger:warn("PIM cannot upgrade the catalog tables that 0.1.29 to 0.1.32 created and leaves them unchanged. Change history"
            .. " that counts the releases of each product has already expired. Keep the database and contact KickSide support"
            .. " for an upgrade of these tables.")
        return
    end
    if needs_lineage then lineage(db) end
    if needs_versions then versions(db, dialect) end
end

return require("migration").define(function()
    migration("05 released tables", function()
        for _, dialect in ipairs({ "postgres", "sqlite" }) do
            database(dialect, function()
                up(function(db: sql.DB) upgrade(db, dialect) end)
                -- 01_catalog owns these columns on a new database.
                down(function() end)
            end)
        end
    end)
end)
