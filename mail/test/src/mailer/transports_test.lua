-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local contract = require("contract")
local funcs = require("funcs")
local registry = require("registry")
local security = require("security")
local api_fixtures = require("api_fixtures")
local test = require("test")
local config = require("config")

local CONTRACT = "kickside.mail:transport"
local ADMITTED = "app.mail_harness:admitted"
local REFUSED = "app.mail_harness:refused"
local LATE = "app.mail_harness:late"
local LATE_POLICY = "app.mail_harness:late_open"

local function call_without_group()
    local actor = assert(security.new_actor("mail-harness-transport-caller"))
    local policy = assert(security.policy("app.mail_harness:transport_probe_call"))
    local scope = assert(security.new_scope({policy}))
    local executor = assert(funcs.new():with_actor(actor):with_scope(scope))
    return executor:call("app.mail_harness:transport_probe", ADMITTED)
end

local function probe(id: string)
    local definition, err = contract.get(CONTRACT)
    if err then return nil, err end
    local _, open_err = definition:open(id)
    if open_err then return nil, open_err end
    return true, nil
end

local function invoke(operation, message, group, additional_policy)
    local groups = {"app:user", group or "app.mail_api:driver_only"}
    local actor = assert(security.new_actor("mail-harness-transport-caller", {security_groups = groups}))
    local scope = api_fixtures.role_scope(groups):with(assert(security.policy("app.mail_harness:caller")))
    if additional_policy then scope = scope:with(assert(security.policy(additional_policy))) end
    local executor = assert(funcs.new():with_actor(actor):with_scope(scope))
    return executor:call("app.mail_harness:probe", {operation = operation, message = message})
end

local function catalog()
    local current = assert(invoke("delivery_status"))
    local catalog = {}
    for _, status in ipairs(current.transports) do catalog[status.id] = status end
    return catalog
end

local function implementations()
    local ids = {}
    for _, id in ipairs(assert(contract.find_implementations(CONTRACT))) do ids[id] = true end
    return ids
end

local function apply(add: {registry.Entry}?, remove: {string}?)
    local changes = assert(registry.snapshot()):changes()
    for _, entry in ipairs(add or {}) do changes:create(entry) end
    if remove then changes:delete(remove) end
    local _, err = changes:apply()
    assert(not err, tostring(err))
end

local function admission(id: string): registry.Entry
    return {id = LATE_POLICY, kind = "security.policy", meta = {private = true}, data = {
        groups = {"kickside.mail.security:transports"},
        policy = {resources = {id}, actions = {"contract.open"}, effect = "allow"},
    }}
end

local function change_driver(value)
    local groups = {"app.mail_harness:settings_editor"}
    local actor = assert(security.new_actor("mail-harness:transport-admin", {security_groups = groups}))
    local scope = api_fixtures.role_scope(groups)
    local executor = assert(funcs.new():with_actor(actor):with_scope(scope))
    return assert(executor:call("app.mail_harness:probe", {
        operation = value and "set" or "unset", key = "driver", value = value,
    }))
end

local function define_tests()
    test.describe("Driver endpoint URLs", function()
        local endpoints = "app.mail_harness:endpoints"

        test.it("accepts HTTPS origins, exact delivery URLs, and policy prefixes", function()
            test.eq("https://example.org:443", assert(config.endpoint(endpoints, "origin")))
            test.eq("https://example.org/v3/mail/send", assert(config.endpoint(endpoints, "exact", "exact")))
            test.eq("https://example.org/v3", assert(config.endpoint(endpoints, "prefix", "prefix")))
        end)

        test.it("rejects insecure or ambiguous URLs and mixed modes", function()
            for _, region in ipairs({"local_http", "other_http", "traversal", "userinfo", "malformed_port", "prefix", "missing"}) do
                local value, err = config.endpoint(endpoints, region, "exact")
                test.is_nil(value)
                test.eq(errors.INVALID, assert(err):kind())
                test.eq("provider_endpoint_invalid", err:details().code)
            end
            local value, err = config.endpoint(endpoints, "local_http")
            test.is_nil(value)
            test.eq("provider_endpoint_invalid", assert(err):details().code)
        end)

        test.it("reports an invalid send endpoint as a readiness refusal with the same code", function()
            local _, err = config.endpoint(endpoints, "local_http", "exact")
            local state, status_err = config.status_error(assert(err))
            test.is_nil(status_err)
            test.is_false(assert(state).ready)
            test.eq("provider_endpoint_invalid", state.code)
            test.eq(err:message(), state.reason)
        end)
    end)

    test.describe("Transport catalog", function()
        test.it("lists admitted binding IDs with status display data", function()
            local status = assert(catalog()[ADMITTED], "admitted binding missing from Mail catalog")
            test.eq("First", status.title)
            test.eq("lucide:mail", status.icon)
            test.eq("First test transport.", status.description)
            test.eq("app.mail_harness.first", status.settings_ns)
            test.is_true(status.ready)
            test.is_false(status.idempotent)
        end)

        test.it("keeps admitted status and ignores foreign descriptor claims", function()
            local own_id = "app.mail_harness:second_descriptor"
            local foreign_id = "app:foreign_descriptor"
            local binding = "app.mail_harness:second"
            local namespace = "app.mail_harness.second"
            local function descriptor(id, editor)
                return {id = id, kind = "registry.entry", meta = {type = "kickside.mail.driver"},
                    data = {settings_ns = namespace, ui_component = editor}}
            end
            local function second(result)
                for _, status in ipairs(result.transports) do
                    if status.id == binding then return status end
                end
            end
            local read_policy = "app.mail_harness:descriptor_probe"
            apply({
                descriptor(foreign_id, "foreign-editor"),
                {id = read_policy, kind = "security.policy", meta = {private = true}, data = {
                    policy = {resources = {own_id, foreign_id}, actions = {"registry.get", "registry.find"}, effect = "allow"},
                }},
            })
            local foreign, foreign_err = invoke("delivery_status", nil, nil, read_policy)
            apply({descriptor(own_id, "own-editor")})
            local owned, owned_err = invoke("delivery_status", nil, nil, read_policy)
            apply(nil, {foreign_id, own_id, read_policy})

            test.is_nil(foreign_err)
            local foreign_status = assert(second(foreign))
            test.eq(namespace, foreign_status.settings_ns)
            test.is_nil(foreign_status.ui_component)
            test.is_nil(owned_err)
            local owned_status = assert(second(owned))
            test.eq(namespace, owned_status.settings_ns)
            test.eq("own-editor", owned_status.ui_component)
        end)

        test.it("diagnoses duplicate and mismatched descriptors in the admitted package", function()
            local first = "app.mail_harness:second_descriptor"
            local duplicate = "app.mail_harness:duplicate_descriptor"
            local mismatch = "app.mail_mismatch:descriptor"
            local binding = "app.mail_mismatch:binding"
            local policy = "app.mail_harness:descriptor_probe"
            local namespace = "app.mail_harness.second"
            local function descriptor(id, settings_ns)
                return {id = id, kind = "registry.entry", meta = {type = "kickside.mail.driver"},
                    data = {settings_ns = settings_ns, ui_component = " "}}
            end
            apply({
                descriptor(first, namespace), descriptor(duplicate, namespace),
                {id = policy, kind = "security.policy", meta = {private = true}, data = {
                    policy = {resources = {first, duplicate, mismatch}, actions = {"registry.get", "registry.find"}, effect = "allow"},
                }},
            })
            local result, conflict = invoke("delivery_status", nil, nil, policy)
            apply(nil, {duplicate})
            local valid, valid_err = invoke("delivery_status", nil, nil, policy)
            apply({descriptor(mismatch, namespace), admission(binding),
                {id = binding, kind = "contract.binding", meta = {}, data = {contracts = {{contract = CONTRACT,
                    methods = {send = "app.mail_harness:send_second", status = "app.mail_harness:status_second"},
                }}}}})
            local invalid, invalid_err = invoke("delivery_status", nil, nil, policy)
            apply(nil, {first, mismatch, binding, LATE_POLICY, policy})

            test.is_nil(result)
            test.eq(errors.CONFLICT, assert(conflict):kind())
            test.eq(namespace, conflict:details().settings_ns)
            test.is_nil(valid_err)
            for _, status in ipairs(valid.transports) do
                if status.settings_ns == namespace then test.is_nil(status.ui_component) end
            end
            test.is_nil(invalid)
            test.eq(errors.INVALID, assert(invalid_err):kind())
            test.eq("driver_settings_mismatch", invalid_err:details().code)
            test.eq(mismatch, invalid_err:details().descriptor)
        end)

        test.it("ignores a metadata-only driver descriptor", function()
            local id = "app.mail_harness:metadata_only_descriptor"
            local policy = "app.mail_harness:metadata_only_probe"
            apply({
                {id = id, kind = "registry.entry", meta = {type = "kickside.mail.driver"}},
                {id = policy, kind = "security.policy", meta = {private = true}, data = {
                    policy = {resources = {id}, actions = {"registry.get", "registry.find"}, effect = "allow"},
                }},
            })
            local result, err = invoke("delivery_status", nil, nil, policy)
            apply(nil, {id, policy})

            test.is_nil(err)
            local settings_by_id = {}
            for _, status in ipairs(result.transports) do settings_by_id[status.id] = status.settings_ns end
            test.eq("app.mail_harness.first", settings_by_id[ADMITTED])
            test.eq("app.mail_harness.second", settings_by_id["app.mail_harness:second"])
        end)

        test.it("discovers refused bindings but excludes them from Mail status", function()
            test.is_true(implementations()[REFUSED])
            local found = catalog()
            test.not_nil(found[ADMITTED])
            test.is_nil(found[REFUSED])
        end)

        test.it("ignores a refused sibling's descriptor until its binding is admitted", function()
            local id = "app.mail_harness:refused_descriptor"
            local policy = "app.mail_harness:refused_discovery"
            local namespace = "app.mail_harness.refused"
            apply({
                {id = id, kind = "registry.entry", meta = {type = "kickside.mail.driver"},
                    data = {settings_ns = namespace, ui_component = "refused-editor"}},
                {id = policy, kind = "security.policy", meta = {private = true}, data = {
                    policy = {resources = {id}, actions = {"registry.get", "registry.find"}, effect = "allow"},
                }},
            })
            local before, before_err = invoke("delivery_status", nil, nil, policy)
            apply({admission(REFUSED)})
            local after, after_err = invoke("delivery_status", nil, nil, policy)
            apply(nil, {id, policy, LATE_POLICY})

            test.is_nil(before_err)
            test.is_nil(after_err)
            local function by_id(result)
                local found = {}
                for _, status in ipairs(result.transports) do found[status.id] = status end
                return found
            end
            local refused = by_id(before)
            test.eq("app.mail_harness.first", refused[ADMITTED].settings_ns)
            test.is_nil(refused[ADMITTED].ui_component)
            test.is_nil(refused[REFUSED])
            local admitted = by_id(after)
            test.eq(namespace, admitted[REFUSED].settings_ns)
            test.eq("refused-editor", admitted[REFUSED].ui_component)
        end)

        test.it("does not grant admission to a frame without the transports group", function()
            local opened, err = call_without_group()
            test.is_nil(opened)
            test.eq(errors.PERMISSION_DENIED, err:kind())
        end)

        test.it("reports the stored driver revision so a settings write can check it", function()
            local selected = change_driver(ADMITTED)
            local current = invoke("delivery_status")
            local cleared = change_driver()
            local unset = invoke("delivery_status")
            test.is_true(selected.success, selected.error :: string?)
            test.is_true(selected.revision > 0)
            test.eq(selected.revision, current.driver_revision)
            test.is_true(cleared.success, cleared.error :: string?)
            test.eq(0, unset.driver_revision)
        end)

        test.it("rejects a refused ID in the driver setting", function()
            assert(change_driver(ADMITTED).success)
            local before = assert(invoke("delivery_status"))
            -- Settings validation returns a message and leaves the key revision intact.
            local result = change_driver(REFUSED)
            test.is_false(result.success)
            local after = assert(invoke("delivery_status"))
            test.eq(ADMITTED, after.driver.id)
            test.eq(before.driver_revision, after.driver_revision)
            assert(change_driver().success)
        end)

        test.it("accepts the empty default to clear the driver selection", function()
            assert(change_driver(ADMITTED).success)
            local cleared = change_driver("")
            local status = invoke("delivery_status")
            assert(change_driver().success)
            test.is_true(cleared.success, cleared.error :: string?)
            test.is_false(status.ready)
        end)

        test.it("refuses sends after an active binding loses admission", function()
            apply({admission(REFUSED)})
            local selected = change_driver(REFUSED)
            apply(nil, {LATE_POLICY})
            local sent, err
            if selected.success then
                sent, err = invoke("send", {to = {"reader@example.org"}, subject = "Transport admission", text = "Ready"}, "app:mail_senders")
                assert(change_driver().success)
            end
            test.is_true(selected.success, selected.error :: string?)
            test.is_nil(sent)
            test.eq(errors.INVALID, err:kind())
            test.eq("driver_not_admitted", err:details().code)
        end)

        test.it("includes a late binding without restart and removes it from Mail status on revocation", function()
            test.is_nil(implementations()[LATE])
            apply({{id = LATE, kind = "contract.binding", meta = {}, data = {contracts = {{contract = CONTRACT,
                methods = {send = "app.mail_harness:send_first", status = "app.mail_harness:status_first"},
            }}}}, admission(LATE)})
            local admitted = catalog()[LATE]
            apply(nil, {LATE_POLICY})
            local revoked = catalog()[LATE]
            local installed = implementations()[LATE]
            apply(nil, {LATE})
            test.not_nil(admitted)
            test.is_nil(revoked)
            test.is_true(installed)
        end)
    end)
end

return {probe = probe, run = test.run_cases(define_tests)}
