-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
local component = require("component")
local database = require("database")
local board_meta = require("board_meta")
local storage = require("storage")

local M = {}

function M.publish(board_id: string): error?
    local fields, err = database.with_db(function(db: storage.Database): ({ [string]: unknown }?, error?)
        return board_meta.public_fields(db, board_id)
    end)
    if err or not fields then return err end
    local _, write_err = component.set_runtime_meta(board_id, fields)
    return write_err
end

return M
