-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Database handle types shared by persistence and its callers.
local sql = require("sql")

type Database = sql.DB
type Transaction = sql.Transaction
type Executor = Database | Transaction

return {
    Database = Database,
    Transaction = Transaction,
    Executor = Executor,
}
