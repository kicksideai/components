-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local contract = require("contract")
local fault = require("fault")
local store = require("store")
type Map = { [string]: unknown }
type Client = { append_events: (Client, Map) -> (unknown, error?) }
type Definition = {
    with_actor: (Definition, unknown) -> (Definition?, error?),
    with_scope: (Definition, unknown) -> (Definition?, error?),
    open: (Definition) -> (Client?, error?),
}
local function proxy(definition: Definition): Definition
    return {
        with_actor = function(_self, actor): (Definition?, error?)
            local bound, err = definition:with_actor(actor)
            if err or not bound then return nil, err end
            return proxy(bound), nil
        end,
        with_scope = function(_self, scope): (Definition?, error?)
            local bound, err = definition:with_scope(scope)
            if err or not bound then return nil, err end
            return proxy(bound), nil
        end,
        open = function(): (Client?, error?)
            local client, err = definition:open()
            if err or not client then return nil, err end
            return { append_events = function(_self, request: Map): (unknown, error?)
                -- Events go to the inventory attachment thread; the fault names its catalog.
                local catalog_id, lookup_err = store.read(function(db) return store.attachment_catalog(db, request.thread_id :: string) end)
                if lookup_err then return nil, lookup_err end
                local refusal = fault.refusal(catalog_id or "", "append")
                if refusal then return nil, refusal end
                return client:append_events(request)
            end }, nil
        end,
    }
end
local M = {}
function M.get(id: string): (Definition?, error?)
    local definition, err = contract.get(id)
    if err or not definition then return nil, err end
    return proxy(definition :: Definition), nil
end
return M
