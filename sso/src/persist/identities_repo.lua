-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Persistence for app_user_identities: the link between a provider identity
-- (provider + subject) and a local app_users account. One account may have many
-- identities; (provider, subject) is unique.

local sql = require("sql")
local uuid = require("uuid")
local time = require("time")
local errors = require("errors")
local consts = require("sso_consts")

type IdentityRow = {
    id: string,
    provider: string,
    subject: string,
    user_id: string,
    email: string?,
    email_verified: boolean,
    created_at: string?,
    last_login_at: string?,
}

type CreateIdentityInput = {
    provider: string,
    subject: unknown,
    user_id: string,
    email: string?,
    email_verified: boolean?,
}

local M = {}

local function get_db(): (unknown?, error?)
    local db_id, id_err = consts.resolve_db_id()
    if id_err or not db_id then
        return nil, id_err or consts.new_error(errors.UNAVAILABLE, "Failed to connect to database", "DB_CONNECTION_FAILED")
    end
    local db, err = sql.get(db_id)
    if err or not db then
        return nil, consts.wrap_error(err, errors.UNAVAILABLE, "Failed to connect to database", "DB_CONNECTION_FAILED")
    end
    return db, nil
end

-- Booleans round-trip as 0/1 on SQLite and as native booleans on Postgres.
local function to_bool(v: unknown): boolean
    return v == true or v == 1 or v == "1" or v == "t" or v == "true"
end

-- Wall-clock timestamps are stored as RFC3339 UTC strings in TEXT columns,
-- identical on SQLite and Postgres (see migrations 01/02).
local function now_value(): string
    return time.now():utc():format_rfc3339()
end

local function map_row(row: { [string]: unknown }?): IdentityRow?
    if not row then return nil end
    row.email_verified = to_bool(row.email_verified)
    return row :: IdentityRow
end

-- find_by_subject returns the identity for (provider, subject), or nil.
function M.find_by_subject(provider: unknown, subject: unknown): (IdentityRow?, error?)
    if type(provider) ~= "string" or provider == "" or subject == nil or tostring(subject) == "" then
        return nil, consts.new_error(errors.INVALID, "provider and subject are required", "IDENTITY_KEY_REQUIRED")
    end

    local raw_db, err = get_db()
    if err or not raw_db then return nil, err end
    local db = raw_db :: { release: (self: unknown) -> () }

    local query = sql.builder.select("id", "provider", "subject", "user_id", "email", "email_verified", "created_at", "last_login_at")
        :from(consts.TABLE)
        :where("provider = ? AND subject = ?", provider, tostring(subject))

    local rows, qerr = query:run_with(db):query()
    db:release()

    if qerr then
        return nil, consts.wrap_error(qerr, errors.INTERNAL, "Database operation failed", "DB_OPERATION_FAILED")
    end
    local list = rows :: { { [string]: unknown } }
    if #list == 0 then
        return nil, nil
    end
    return map_row(list[1]), nil
end

-- list_by_user returns every identity linked to a user_id.
function M.list_by_user(user_id: unknown): ({ IdentityRow }?, error?)
    if type(user_id) ~= "string" or user_id == "" then
        return nil, consts.new_error(errors.INVALID, "user_id is required", "USER_ID_REQUIRED")
    end

    local raw_db, err = get_db()
    if err or not raw_db then return nil, err end
    local db = raw_db :: { release: (self: unknown) -> () }

    local query = sql.builder.select("id", "provider", "subject", "user_id", "email", "email_verified", "created_at", "last_login_at")
        :from(consts.TABLE)
        :where("user_id = ?", user_id)
        :order_by("created_at ASC")

    local rows, qerr = query:run_with(db):query()
    db:release()

    if qerr then
        return nil, consts.wrap_error(qerr, errors.INTERNAL, "Database operation failed", "DB_OPERATION_FAILED")
    end
    local list = rows :: { { [string]: unknown } }
    local out: { IdentityRow } = {}
    for i = 1, #list do
        local mapped = map_row(list[i])
        if mapped then out[#out + 1] = mapped end
    end
    return out, nil
end

-- create inserts a new identity and returns it. Relies on the UNIQUE(provider,
-- subject) constraint to reject duplicates.
function M.create(data: CreateIdentityInput?): (IdentityRow?, error?)
    if type(data) ~= "table" or type(data.provider) ~= "string" or data.provider == ""
        or data.subject == nil or type(data.user_id) ~= "string" or data.user_id == "" then
        return nil, consts.new_error(errors.INVALID, "provider, subject and user_id are required", "IDENTITY_FIELDS_REQUIRED")
    end

    local raw_db, err = get_db()
    if err or not raw_db then return nil, err end
    local db = raw_db :: { type: (self: unknown) -> string, release: (self: unknown) -> () }

    local id = uuid.v4()
    local verified = data.email_verified and true or false
    local stored_verified: boolean | integer
    if db:type() == sql.type.SQLITE then
        stored_verified = verified and 1 or 0
    else
        stored_verified = verified
    end

    local email_lower: string? = type(data.email) == "string" and (data.email :: string):lower() or nil
    local ts = now_value()
    local insert = sql.builder.insert(consts.TABLE)
        :set_map({
            id = id,
            provider = data.provider,
            subject = tostring(data.subject),
            user_id = data.user_id,
            email = email_lower,
            email_verified = stored_verified,
            created_at = ts,
            last_login_at = ts,
        })

    local _, ierr = insert:run_with(db):exec()
    db:release()

    if ierr then
        return nil, consts.wrap_error(ierr, errors.INTERNAL, "Database operation failed", "DB_OPERATION_FAILED")
    end

    return {
        id = id,
        provider = data.provider,
        subject = tostring(data.subject),
        user_id = data.user_id,
        email = email_lower,
        email_verified = verified,
    }, nil
end

-- touch_login stamps last_login_at on an identity.
function M.touch_login(id: unknown): (boolean, error?)
    if type(id) ~= "string" or id == "" then
        return false, consts.new_error(errors.INVALID, "id is required", "IDENTITY_ID_REQUIRED")
    end

    local raw_db, err = get_db()
    if err or not raw_db then return false, err end
    local db = raw_db :: { release: (self: unknown) -> () }

    local update = sql.builder.update(consts.TABLE)
        :set("last_login_at", now_value())
        :where("id = ?", id)

    local _, uerr = update:run_with(db):exec()
    db:release()

    if uerr then
        return false, consts.wrap_error(uerr, errors.INTERNAL, "Database operation failed", "DB_OPERATION_FAILED")
    end
    return true, nil
end

-- count_by_user returns how many identities a user has (for the unlink guard).
function M.count_by_user(user_id: unknown): (number, error?)
    if type(user_id) ~= "string" or user_id == "" then
        return 0, consts.new_error(errors.INVALID, "user_id is required", "USER_ID_REQUIRED")
    end

    local raw_db, err = get_db()
    if err or not raw_db then return 0, err end
    local db = raw_db :: { release: (self: unknown) -> () }

    local rows, qerr = sql.builder.select("COUNT(*) AS n")
        :from(consts.TABLE)
        :where("user_id = ?", user_id)
        :run_with(db):query()
    db:release()

    if qerr then
        return 0, consts.wrap_error(qerr, errors.INTERNAL, "Database operation failed", "DB_OPERATION_FAILED")
    end
    local list = rows :: { { n: unknown? } }
    return tonumber(list[1] and list[1].n) or 0, nil
end

-- delete_for_user_provider removes a single provider link for a user.
function M.delete_for_user_provider(user_id: unknown, provider: unknown): (boolean, error?)
    if type(user_id) ~= "string" or user_id == "" or type(provider) ~= "string" or provider == "" then
        return false, consts.new_error(errors.INVALID, "user_id and provider are required", "UNLINK_KEY_REQUIRED")
    end

    local raw_db, err = get_db()
    if err or not raw_db then return false, err end
    local db = raw_db :: { release: (self: unknown) -> () }

    local _, derr = sql.builder.delete(consts.TABLE)
        :where("user_id = ? AND provider = ?", user_id, provider)
        :run_with(db):exec()
    db:release()

    if derr then
        return false, consts.wrap_error(derr, errors.INTERNAL, "Database operation failed", "DB_OPERATION_FAILED")
    end
    return true, nil
end

-- delete_by_user removes every identity for a user (user.deleted cleanup). The FK
-- cascade also covers this, but the module deletes explicitly so the hook is
-- self-contained and order-independent.
function M.delete_by_user(user_id: unknown): (boolean, error?)
    if type(user_id) ~= "string" or user_id == "" then
        return false, consts.new_error(errors.INVALID, "user_id is required", "USER_ID_REQUIRED")
    end

    local raw_db, err = get_db()
    if err or not raw_db then return false, err end
    local db = raw_db :: { release: (self: unknown) -> () }

    local _, derr = sql.builder.delete(consts.TABLE)
        :where("user_id = ?", user_id)
        :run_with(db):exec()
    db:release()

    if derr then
        return false, consts.wrap_error(derr, errors.INTERNAL, "Database operation failed", "DB_OPERATION_FAILED")
    end
    return true, nil
end

return M
