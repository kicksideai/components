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

local function observe(ctx: read_types.Context, caller: types.Reader): (types.WaitProductMatch?, error?)
    local observed, err = access.with_snapshot(caller, function(tx: persist_types.Executor, catalog: types.CatalogState, _: string): (read_types.Observation?, error?)
        if catalog.applied_seq <= ctx.observed or catalog.applied_seq < ctx.floor or clock.passed(ctx.deadline) then return {}, nil end
        local product, perr = products.live_product(tx, ctx.catalog_id, ctx.product_id and { id = ctx.product_id } or ctx.request.product)
        if perr or not product then return nil, perr end
        ctx.product_id = product.product_id
        local matched, merr = matches(tx, catalog, product, ctx.request.predicate)
        if merr then return nil, merr end
        if not matched then return {}, nil end
        return { product = { product_id = product.product_id, sku = product.sku, status = product.status, version = product.version } }, nil
    end)
    if err or not observed then return nil, err end
    ctx.observed = observed.as_of :: integer
    if ctx.observed > ctx.cursor.seq then
        ctx.cursor = { seq = ctx.observed, product_id = ctx.product_id or "", expiry_floor = ctx.cursor.expiry_floor }
    end
    return observed.product, nil
end

local function projection_unavailable(): error
    return errors.new({ kind = errors.UNAVAILABLE, message = "PIM catalog projection is unavailable",
        details = { code = "pim_wait_projection_unavailable" }, retryable = true })
end

local function projection_lookup_error(err: error?, admitted: boolean): error
    -- Losing a selected cursor has the same meaning as an inactive one.
    if not err or (admitted and errors.is(err, errors.NOT_FOUND)) then return projection_unavailable() end
    return err
end

local function projection_cursor(client: types.ThreadsClient, address: types.ProjectionAddress): (types.ProjectionCursorState?, error?)
    local pair, err = client:get_projection_cursor(address)
    if err then return nil, err end
    local cursor = pair and pair.cursor
    if not cursor or cursor.status ~= "active" then return nil, projection_unavailable() end
    return cursor, nil
end

local function await_advance(client: types.ThreadsClient, ctx: read_types.Context, token: string): (boolean?, error?)
    -- Core caps one call at 30 seconds. Keep the same observation when that
    -- slice expires, so an advance between calls still satisfies the wait.
    while not clock.passed(ctx.deadline) do
        local progress, err = client:await_projection({
            thread_id = ctx.catalog_id, token = token, deadline = ctx.deadline.at,
        })
        if err then
            local details = err:details()
            if errors.is(err, errors.CONFLICT) and details
                and (details.reason == "cursor_changed" or details.reason == "cursor_inactive") then
                return nil, projection_unavailable()
            end
            return nil, err
        end
        if not progress then return nil, projection_unavailable() end
        if progress.covered then return true, nil end
    end
    return false, nil
end

local function follow(ctx: read_types.Context): (types.WaitProductMatch?, error?)
    local client, err = threads.open()
    if err or not client then return nil, err end
    local address = { thread_id = ctx.catalog_id, kind = consts.PROJECTION_KIND }
    local selected: types.ProjectionCursorState?
    while not clock.passed(ctx.deadline) do
        local caller, access_err = access.reader(ctx.catalog_id)
        if access_err or not caller then return nil, access_err end
        -- Seal the position before opening the product snapshot. The fold
        -- commits its catalog rows before Core advances the cursor.
        local position, token_err = client:observe_projection(address)
        if token_err or not position then
            if clock.passed(ctx.deadline) then return nil, nil end
            return nil, projection_lookup_error(token_err, selected ~= nil)
        end
        local first = not selected
        if first then
            -- Like the original wait, admit only an active cursor before
            -- rechecking a predicate that missed the initial snapshot.
            local cursor_err
            selected, cursor_err = projection_cursor(client, address)
            if cursor_err or not selected then return nil, cursor_err end
        end
        local before = ctx.observed
        local product, read_err = observe(ctx, caller)
        if product or read_err then return product, read_err end
        if ctx.observed == before then
            -- A renewed token resolves the address again. Keep the cursor
            -- pinned across waits even when a fold did not match the predicate.
            if not first then
                local current, cursor_err = projection_cursor(client, address)
                if cursor_err or not current then return nil, projection_lookup_error(cursor_err, true) end
                if current.id ~= selected.id or current.generation ~= selected.generation then
                    return nil, projection_unavailable()
                end
            end
            local advanced, wait_err = await_advance(client, ctx, position.token)
            if not advanced or wait_err then return nil, wait_err end
        end
    end
    return nil, nil
end

function M.product(catalog_id: string, request: types.WaitProductRequest): (types.WaitProductResult?, error?)
    local deadline = clock.deadline(request.timeout_ms or types.LIMITS.wait_default_ms)
    local caller, err = access.reader(catalog_id)
    if err or not caller then return nil, err end
    local cursor = request.cursor or { seq = 0, product_id = "" }
    local ctx: read_types.Context = { catalog_id = catalog_id, request = request, deadline = deadline, cursor = cursor,
        floor = math.max(cursor.seq, request.min_seq or 0), observed = -1 }
    local product, read_err = observe(ctx, caller)
    if not product and not read_err and not clock.passed(deadline) then product, read_err = follow(ctx) end
    if read_err then return nil, read_err end
    if product and not clock.passed(deadline) then return { status = "matched", cursor = ctx.cursor, product = product }, nil end
    return { status = "timed_out", cursor = ctx.cursor }, nil
end

return M
