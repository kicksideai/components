-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Inventory tables: locations, stock sums, reservations, the movement ledger
-- and retention progress. A movement carries the
-- balances it left behind and its publication stamp; the inventory service
-- publishes every unstamped movement on the catalog thread after each command.

local function run(db, statements)
    for _, statement in ipairs(statements) do
        local _, err = db:execute(statement)
        if err then error(errors.wrap(err, "inventory migration statement failed")) end
    end
end

local POSTGRES = {
    [[CREATE TABLE kickside_pim_inventory_location (
        catalog_id text NOT NULL,
        location_id text NOT NULL,
        code text NOT NULL,
        title text NOT NULL,
        active integer NOT NULL,
        created_at text NOT NULL,
        updated_at text NOT NULL,
        PRIMARY KEY (catalog_id, location_id))]],
    [[CREATE UNIQUE INDEX kickside_pim_inventory_location_code ON kickside_pim_inventory_location (catalog_id, code)]],
    [[CREATE TABLE kickside_pim_inventory_stock (
        catalog_id text NOT NULL,
        product_id text NOT NULL,
        location_id text NOT NULL,
        on_hand bigint NOT NULL,
        reserved bigint NOT NULL,
        available bigint NOT NULL,
        updated_at text NOT NULL,
        PRIMARY KEY (catalog_id, product_id, location_id))]],
    [[CREATE TABLE kickside_pim_inventory_reservation (
        catalog_id text NOT NULL,
        reservation_id text NOT NULL,
        key text NOT NULL,
        product_id text NOT NULL,
        location_id text NOT NULL,
        qty bigint NOT NULL,
        state text NOT NULL,
        expires_at text NOT NULL,
        ttl_seconds bigint NOT NULL,
        actor text NOT NULL,
        created_at text NOT NULL,
        updated_at text NOT NULL,
        PRIMARY KEY (catalog_id, reservation_id))]],
    [[CREATE UNIQUE INDEX kickside_pim_inventory_reservation_key ON kickside_pim_inventory_reservation (catalog_id, key)]],
    [[CREATE INDEX kickside_pim_inventory_reservation_row ON kickside_pim_inventory_reservation (catalog_id, product_id, location_id, state, expires_at)]],
    [[CREATE INDEX kickside_pim_inventory_reservation_deadline ON kickside_pim_inventory_reservation (expires_at) WHERE state = 'held']],
    [[CREATE INDEX kickside_pim_inventory_reservation_state ON kickside_pim_inventory_reservation (catalog_id, state, expires_at)]],
    [[CREATE INDEX kickside_pim_inventory_reservation_history ON kickside_pim_inventory_reservation (catalog_id, updated_at, reservation_id) WHERE state <> 'held']],
    [[CREATE TABLE kickside_pim_inventory_movement (
        catalog_id text NOT NULL,
        movement_id text NOT NULL,
        key text,
        product_id text NOT NULL,
        location_id text NOT NULL,
        kind text NOT NULL,
        delta_on_hand bigint NOT NULL,
        delta_reserved bigint NOT NULL,
        on_hand bigint NOT NULL,
        reserved bigint NOT NULL,
        product_available bigint NOT NULL,
        low_point bigint,
        reservation_id text,
        note text,
        actor text NOT NULL,
        at text NOT NULL,
        published_at text,
        PRIMARY KEY (catalog_id, movement_id))]],
    [[CREATE UNIQUE INDEX kickside_pim_inventory_movement_key ON kickside_pim_inventory_movement (catalog_id, key) WHERE key IS NOT NULL]],
    [[CREATE INDEX kickside_pim_inventory_movement_row ON kickside_pim_inventory_movement (catalog_id, product_id, location_id, movement_id)]],
    [[CREATE INDEX kickside_pim_inventory_movement_unpublished ON kickside_pim_inventory_movement (catalog_id, at, movement_id) WHERE published_at IS NULL]],
    [[CREATE INDEX kickside_pim_inventory_movement_history ON kickside_pim_inventory_movement (catalog_id, published_at, movement_id) WHERE published_at IS NOT NULL]],
    [[CREATE INDEX kickside_pim_inventory_movement_reservation ON kickside_pim_inventory_movement (catalog_id, reservation_id)]],
    [[CREATE TABLE kickside_pim_inventory_attachment (
        catalog_id text NOT NULL PRIMARY KEY,
        attachment_id text NOT NULL UNIQUE)]],
    [[CREATE TABLE kickside_pim_inventory_retention (
        owner_id text NOT NULL PRIMARY KEY,
        catalog_after text NOT NULL,
        deadline_ms bigint)]],
    [[INSERT INTO kickside_pim_inventory_retention (owner_id,catalog_after) VALUES ('inventory','')]],
}

local SQLITE = {}
for _, statement in ipairs(POSTGRES) do
    local s = statement:gsub(" text", " TEXT"):gsub(" bigint", " INTEGER"):gsub(" integer", " INTEGER")
    if s:find("^CREATE TABLE") then s = s .. " STRICT" end
    SQLITE[#SQLITE + 1] = s
end

local DROP = {
    "DROP TABLE kickside_pim_inventory_retention",
    "DROP TABLE kickside_pim_inventory_attachment",
    "DROP TABLE kickside_pim_inventory_movement",
    "DROP TABLE kickside_pim_inventory_reservation",
    "DROP TABLE kickside_pim_inventory_stock",
    "DROP TABLE kickside_pim_inventory_location",
}

return require("migration").define(function()
    migration("01 inventory", function()
        database("postgres", function()
            up(function(db) return run(db, POSTGRES) end)
            down(function(db) return run(db, DROP) end)
        end)
        database("sqlite", function()
            up(function(db) return run(db, SQLITE) end)
            down(function(db) return run(db, DROP) end)
        end)
    end)
end)
