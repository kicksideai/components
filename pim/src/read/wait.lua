-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local failure = require("failure")
local access = require("access")
local release_repo = require("release_repo")
local clock = require("clock")
local consts = require("consts")
local evaluate = require("evaluate")
local threads = require("threads")
local products = require("products")
local product_repo = require("product_repo")
local types = require("types")
local persist_types = require("persist_types")
local read_types = require("read_types")

local M = {}


local function complete(tx: persist_types.Executor, catalog: types.CatalogState, product: types.Product, channel: string?, locale: string?): (boolean?, error?)
    local compiled = catalog.compiled
    local target = channel and compiled.channels[channel]
    if channel and not target then return nil, failure.invalid("unknown channel " .. channel) end
    if locale then
        local known = false
        for _, dimension in ipairs(compiled.dimensions) do
            if dimension.name == "locale" then known = (dimension.member_set or {})[locale] == true end
        end
        if not known then return nil, failure.invalid("unknown locale " .. locale) end
    end
    if product.is_item ~= 1 then return false, nil end
    local lineage, err = product_repo.lineage(tx, catalog.catalog_id, product)
    if err or not lineage then return nil, err end
    if target then
        local findings, channel_err = evaluate.channel(compiled, product, lineage, target, {})
        if channel_err then return nil, channel_err end
        return findings ~= nil and #findings == 0, nil
    end
    return evaluate.locale_complete(compiled, product, lineage, locale :: string)
end

local function matches(tx: persist_types.Executor, catalog: types.CatalogState, product: types.Product, predicate: types.WaitPredicate): (boolean?, error?)
    if predicate.status then return product.status == predicate.status, nil end
    if predicate.complete then return complete(tx, catalog, product, predicate.complete.channel, predicate.complete.locale) end
    local pub = predicate.publication :: { channel: string, state: string }
    local state, err = release_repo.publication_state(tx, catalog.catalog_id, product.product_id, pub.channel)
    if err then return nil, err end
    return state == pub.state, nil
end

local function check_product(ctx: read_types.Context, caller: types.Reader): (types.WaitProductMatch?, error?)
    local observed, err = access.with_snapshot(caller, function(tx: persist_types.Executor, catalog: types.CatalogState, _: string): (read_types.Observation?, error?)
        if catalog.applied_seq < ctx.cursor.seq or clock.passed(ctx.deadline) then return {}, nil end
        local product, perr = products.live_product(tx, ctx.catalog_id, ctx.product_id and { id = ctx.product_id } or ctx.request.product)
        if perr or not product then return nil, perr end
        ctx.product_id = product.product_id
        local matched, merr = matches(tx, catalog, product, ctx.request.predicate)
        if merr then return nil, merr end
        if not matched then return {}, nil end
        return { product = { product_id = product.product_id, sku = product.sku, status = product.status, version = product.version } }, nil
    end)
    if err or not observed then return nil, err end
    local seq = observed.as_of :: integer
    if seq > ctx.cursor.seq then
        ctx.cursor = { seq = seq, product_id = ctx.product_id or "", expiry_floor = ctx.cursor.expiry_floor }
    end
    return observed.product, nil
end

local function projection_unavailable(): error
    return errors.new({ kind = errors.UNAVAILABLE, message = "PIM catalog projection is unavailable",
        details = { code = "pim_wait_projection_unavailable" }, retryable = true })
end

local function follow(ctx: read_types.Context): (types.WaitProductMatch?, error?)
    local client, err = threads.open()
    if not client then return nil, err end
    local write = ctx.request.token
    local address = { thread_id = ctx.catalog_id, kind = consts.PROJECTION_KIND }
    repeat
        local caller, access_err = access.reader(ctx.catalog_id)
        if not caller then return nil, access_err end
        while write do
            local covered, cover_err = client:await_projection({
                thread_id = ctx.catalog_id, kind = consts.PROJECTION_KIND, token = write, deadline = ctx.deadline.at,
            })
            if cover_err and (cover_err:details() or {}).reason == "cursor_inactive" then return nil, projection_unavailable() end
            if cover_err or clock.passed(ctx.deadline) then return nil, cover_err end
            if covered and covered.covered then write = nil end
        end
        local observation, observe_err = client:observe_projection(address)
        if not observation then
            if errors.is(observe_err, errors.NOT_FOUND) then return nil, projection_unavailable() end
            return nil, observe_err
        end
        local product, read_err = check_product(ctx, caller)
        if product or read_err then return product, read_err end
        if clock.passed(ctx.deadline) then break end
        local _, wait_err = client:await_projection({
            thread_id = ctx.catalog_id, token = observation.token, deadline = ctx.deadline.at,
        })
        local reason = wait_err and (wait_err:details() or {}).reason
        if reason == "cursor_inactive" then return nil, projection_unavailable() end
        if wait_err and reason ~= "cursor_changed" then return nil, wait_err end
    until clock.passed(ctx.deadline)
    return nil, nil
end

function M.product(catalog_id: string, request: types.WaitProductRequest): (types.WaitProductResult?, error?)
    local deadline = clock.deadline(request.timeout_ms or types.LIMITS.wait_default_ms)
    local cursor = request.cursor or { seq = 0, product_id = "" }
    local ctx: read_types.Context = { catalog_id = catalog_id, request = request, deadline = deadline, cursor = cursor }
    local product, read_err = follow(ctx)
    if read_err then return nil, read_err end
    if product and not clock.passed(deadline) then return { status = "matched", cursor = ctx.cursor, product = product }, nil end
    return { status = "timed_out", cursor = ctx.cursor }, nil
end

return M
