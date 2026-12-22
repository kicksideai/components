-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- The two values of Work 0.1.55 its first migration reads.
local M = { TERMINAL = "status IN ('done', 'cancelled', 'failed')" }

function M.at(dialect: string): string
    local captured = dialect == "postgres" and "(actor_context::jsonb ->> 'captured_at')" or "json_extract(actor_context, '$.captured_at')"
    return "(substr(" .. captured .. ", 1, 19) || '.000000000Z')"
end

return M
