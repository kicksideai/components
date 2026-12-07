-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local contract = require("contract")
local db = require("db")
local json = require("json")
local repo = require("repo")
local security = require("security")
local time = require("time")
local types = require("types")
local work = require("work")

local PUBLISHED = "kickside.work.templates.events:template.published"
local CATALOG = "kickside.work.templates:catalog_projection"

type ExternalLookup = { thread_id: string, event_type: string, external_source: string, external_id: string }
type Threads = work.ThreadClient & {
    find_event_by_external: (Threads, ExternalLookup) -> ({ event: { body: string }? }?, error?),
}

local function await_coverage(threads: Threads, id: string, deadline: string, token: string?,
    min_seq: integer?): (string?, error?)
    local address = { thread_id = id, kind = CATALOG }
    local observing = token == nil
    if not token then
        local position, cursor_err = threads:get_projection_cursor(address)
        if cursor_err or not position then return nil, cursor_err end
        if (position :: { cursor: { status: string } }).cursor.status ~= "active" then
            return nil, errors.new({ kind = errors.CONFLICT, message = "projection cursor is not active" })
        end
        local observed, observe_err = threads:observe_projection({ thread_id = id, kind = CATALOG, through = "head" })
        if observe_err or not observed then return nil, observe_err end
        token = observed.token
    end
    local result, err = threads:await_projection({ thread_id = id, kind = CATALOG, token = token, deadline = deadline })
    if err then return nil, err end
    if result and result.covered then return token, nil end
    if observing and min_seq then
        -- A newer head can still be pending when the original catalog sample is covered.
        local position, cursor_err = threads:get_projection_cursor(address)
        if cursor_err or not position then return nil, cursor_err end
        if (position :: { cursor: { last_seq: integer } }).cursor.last_seq >= min_seq then
            local verified, verify_err = threads:await_projection({ thread_id = id, token = token,
                deadline = time.now():format(time.RFC3339NANO) })
            return verified and token or nil, verify_err
        end
        return nil, errors.new({ kind = errors.UNAVAILABLE, retryable = true,
            message = "projection catch-up reached the caller's deadline before the cursor reached the target sequence" })
    end
    return nil, errors.new({ kind = errors.UNAVAILABLE, retryable = true, message = "Templates catalog projection is pending",
        details = { code = "template_projection_pending" } })
end

local function published_record(threads: Threads, id: string, external_id: string): (types.Record?, error?)
    local receipt, err = threads:find_event_by_external({ thread_id = id, event_type = PUBLISHED,
        external_source = PUBLISHED, external_id = external_id })
    if err or not receipt or not receipt.event then return nil, err end
    local record, decode_err = json.decode(receipt.event.body)
    if decode_err then return nil, errors.wrap(decode_err, "Read published template version") end
    return record :: types.Record, nil
end

local function run(input: types.ThreadRequest): (unknown, error?)
    local definition, err = contract.get("kickside.core:threads")
    if err or not definition then return nil, err end
    local opened, open_err = definition:with_actor(security.actor()):with_scope(security.scope()):open()
    if open_err or not opened then return nil, open_err end
    local threads = opened :: Threads
    local id, event, record = input.attachment, input.event, input.record
    if input.boundary then
        local boundary, err = threads:prune_boundary({ thread_id = id })
        return boundary and boundary.max_pruned_seq, err
    end
    local _, ensure_err = threads:ensure_thread({ component_id = id, impl_id = "kickside.work.templates:attachment" })
    if ensure_err then return nil, ensure_err end
    if not event or not record then
        return nil, errors.new({ kind = errors.INVALID, message = "catalog event is required", details = { code = "template_fact_missing" } })
    end
    local deadline = time.now():add(5 * time.SECOND):format(time.RFC3339)
    local body: types.Fact = { template_id = record.template_id, version = record.version, schema_generation = record.schema_generation }
    local expect: { head: integer, subject: string, version: integer }?
    if event == PUBLISHED then
        local found, find_err = threads:find({ thread_id = id, subject = "catalog" })
        if find_err then return nil, find_err end
        if not found then
            return nil, errors.new({ kind = errors.NOT_FOUND, message = "Templates catalog thread is unavailable",
                details = { code = "template_catalog_unavailable" } })
        end
        local head = found :: { event_count: integer, subject_version: integer }
        local token, cover_err = await_coverage(threads, id, deadline, nil, head.event_count)
        if cover_err or not token then return nil, cover_err end
        local full, read_err = db.with_db(function(handle) return repo.full(handle, id) end)
        if read_err then return nil, read_err end
        local _, verify_err = threads:await_projection({ thread_id = id, token = token,
            deadline = time.now():format(time.RFC3339NANO) })
        if verify_err then return nil, verify_err end
        if full then
            if input.external_id then
                local previous, replay_err = published_record(threads, id, input.external_id)
                if previous or replay_err then return previous, replay_err end
            end
            return nil, errors.new({ kind = errors.CONFLICT, message = "this board retains 128 template versions",
                details = { code = "template_catalog_full" } })
        end
        -- Core reads the head and subject version separately. Guard both samples.
        expect = { head = head.event_count, subject = "catalog", version = head.subject_version }
        body = record
    end
    local appended, append_err = threads:append_events({ thread_id = id, expect = expect, events = { {
        type = event, subject = expect and expect.subject, body = body,
        external = { external_source = event, external_id = input.external_id or record.version },
    } } })
    if append_err and expect and append_err:kind() == errors.CONFLICT then
        local reason = (append_err:details() or {}).reason
        if reason == "head_mismatch" or reason == "version_mismatch" then
            return nil, errors.new({ kind = errors.CONFLICT, retryable = true, message = "Templates catalog changed during publication",
                details = { code = "template_catalog_changed" } })
        end
    end
    if append_err or not appended then return nil, append_err end
    local receipt = appended :: { duplicates: integer, max_seq: integer, token: string? }
    local covered, cover_err = await_coverage(threads, id, deadline, receipt.token, receipt.max_seq)
    if cover_err or not covered then return nil, cover_err end
    if event ~= PUBLISHED then return true, nil end
    if input.external_id and receipt.duplicates > 0 then
        local previous, replay_err = published_record(threads, id, input.external_id)
        if previous or replay_err then return previous, replay_err end
        return nil, errors.new({ kind = errors.CONFLICT, message = "Published template version is no longer retained",
            details = { code = "template_publication_receipt_unavailable" } })
    end
    return record, nil
end

return { run = run }
