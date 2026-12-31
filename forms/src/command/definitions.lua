-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local contract = require("contract")
local failure = require("failure")
local schema = require("schema")
local types = require("types")
type Snapshot = {id: string, revision: string, definition: types.Definition}
type Provider = {resolve: (Provider, {id: string, revision: string}) -> (Snapshot?, error?)}
local M = {}

-- resolve reads one exact revision from the provider that ships the definition.
function M.resolve(input: unknown): (Snapshot?, error?)
    local ref = (type(input) == "table" and input or {}) :: {[string]: unknown}
    if type(ref.provider) ~= "string" or type(ref.id) ~= "string" or type(ref.revision) ~= "string" then
        return nil, failure.invalid("Provide a definition reference.")
    end
    local provider, err = contract.open(ref.provider)
    if err then return nil, err end
    if not provider or not contract.is(provider, "kickside.forms:definition_provider") then
        return nil, failure.denied("Provider not available.", "provider_unavailable")
    end
    local snapshot, read_err = (provider :: Provider):resolve({id = ref.id, revision = ref.revision})
    if read_err then return nil, read_err end
    if not snapshot or snapshot.id ~= ref.id or snapshot.revision ~= ref.revision then
        return nil, failure.absent("Revision unavailable.")
    end
    local invalid = schema.check(snapshot.definition)
    if invalid then return nil, failure.invalid(invalid, "invalid_definition") end
    return snapshot
end

return M
