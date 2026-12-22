-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Publishes the component class of boards whose published form is older than consts.PUBLISHED_FORM.
-- Only the class is written: it is the same for every board, so it never competes with a rename.
local board_repo = require("board_repo")
local component = require("component")
local consts = require("consts")
local database = require("database")
local storage = require("storage")
local M = {}

local function publish(board_id: string): error?
    local _, err = component.set_runtime_meta(board_id, { class = consts.BOARD_CLASS })
    -- A board without a component belongs to its own cleanup.
    if err and not errors.is(err, errors.NOT_FOUND) then return err end
    local _, mark_err = database.with_db(function(db: storage.Database)
        return board_repo.mark_published(db, board_id, consts.PUBLISHED_FORM)
    end)
    return mark_err
end

-- run publishes at most limit boards and answers whether more are waiting.
-- A board that fails stays unpublished, the others of the page go on, and the first failure is the answer.
function M.run(limit: integer): (boolean?, error?)
    local ids, err = database.with_db(function(db: storage.Database)
        return board_repo.unpublished(db, consts.PUBLISHED_FORM, limit + 1)
    end)
    if err or not ids then return nil, err end
    local failure: error? = nil
    for i = 1, math.min(#ids, limit) do
        local publish_err = publish(ids[i])
        failure = failure or publish_err
    end
    if failure then return nil, failure end
    return #ids > limit, nil
end

return M
