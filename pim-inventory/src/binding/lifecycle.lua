-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Activation records which attachment serves the catalog and provisions the
-- attachment thread the inventory events are published on. Detach keeps the
-- rows: the attachment's deletable owns their cleanup.
local contract = require("contract")
local store = require("store")
local consts = require("consts")
local persist_types = require("persist_types")
local types = require("types")

local M = {}

type Attachment = { catalog_id: string, attachment_id: string }

function M.attached(input: Attachment): ({}?, error?)
    local _, err = store.transaction("inventory activation", function(tx: persist_types.Executor): (boolean?, error?)
        local berr = store.bind_attachment(tx, input.catalog_id, input.attachment_id)
        if berr then return nil, berr end
        return true, nil
    end)
    if err then return nil, err end
    local definition, lookup_err = contract.get(consts.THREADS_CONTRACT)
    if lookup_err or not definition then return nil, lookup_err end
    local threads, open_err = definition:open()
    if open_err or not threads then return nil, open_err end
    local _, thread_err = threads:ensure_thread({ component_id = input.attachment_id,
        impl_id = consts.ATTACHMENT, thread_class = consts.THREAD_CLASS })
    if thread_err then return nil, errors.wrap(thread_err :: error, "inventory attachment thread provisioning failed") end
    return {}, nil
end

function M.detached(): ({}?, error?)
    return {}, nil
end

return M
