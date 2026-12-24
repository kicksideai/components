-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- The page worker serializes cache operations only. The caller runs the select.
local uuid = require("uuid")
local time = require("time")
local store = require("store")
local security = require("security")
local memory = require("read_memory")

-- How long a page is kept, in seconds, counted from the reservation that its select made.
local LIFETIME = 5

local function using(id, fn, request)
    local cache = store.get(id)
    if not cache then return nil end
    local ok, result = pcall(fn, cache, request)
    cache:release()
    if ok then return result end
end

local function get(cache, key)
    local value, err = cache:get(key)
    if err and err:kind() == errors.NOT_FOUND then return nil end
    return value, err
end

local function page(cache, request)
    if request.drop then
        -- A drop asks that the page is not cached. A page that is not cached (never read, already dropped or
        -- expired) meets that: the store answers false with no error, and that is a success too.
        local _, err = cache:delete(request.id)
        return err == nil or err:kind() == errors.NOT_FOUND
    end
    local value, err = get(cache, request.id)
    if err then return nil end
    -- Whole seconds left of a reservation, which was made before its select.
    local function left_of(reservation)
        return math.floor(LIFETIME - (time.now():unix_nano() - (reservation.reserved_at or 0)) / 1e9)
    end
    if request.fill then
        if not value or not value.generation or value.generation ~= request.generation then return false end
        -- A fill keeps the deadline of its reservation: a page is never kept longer than 5 s after the select
        -- began. A fill with less than 1 s left is not kept.
        local left = left_of(value)
        if left < 1 then return false end
        return cache:set(request.id, { page = request.fill }, left)
    end
    -- A page, or a reservation with time left for a fill: the caller uses it. A reservation with less than 1 s
    -- left is replaced, so that a select that starts now can still fill.
    if value and (value.generation == nil or left_of(value) >= 1) then return value end
    -- A short-lived reservation carries no page or negative result. Every
    -- caller still selects. Delete, expiry and eviction all cancel old fills.
    local generation = assert(uuid.v4())
    if cache:set(request.id, { generation = generation, reserved_at = time.now():unix_nano() }, LIFETIME) then
        return { generation = generation }
    end
end

local function pages(request)
    local action = request.drop and "dashboards.page_drop" or "dashboards.kept"
    if not security.can(action, "kickside.dashboards:read_pages") then return nil end
    return using("kickside.dashboards:page_cache", page, request)
end

local function take(cache, request)
    local key = #request.viewer .. ":" .. request.viewer .. request.page
    local bucket, err = get(cache, key)
    if err then return nil end
    local tokens, now = memory.READ_BURST, request.now
    if bucket then
        -- Calls can reach the worker out of order across a second boundary.
        now = math.max(now, bucket.at)
        tokens = math.min(tokens, bucket.tokens + (now - bucket.at) * memory.READ_RATE)
    end
    if tokens < 1 then return { refused = true } end
    -- Expire idle viewers well after a full refill. Refusals never debit the bucket.
    if cache:set(key, { tokens = tokens - 1, at = now }, 3600) then
        return { refused = false }
    end
end

local function limit(request)
    if not security.can("dashboards.kept", "kickside.dashboards:read_limit") then return nil end
    return using("kickside.dashboards:read_buckets", take, request)
end

return { pages = pages, limit = limit }
