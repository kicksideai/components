-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- The model call of the ReviewDashboardPage tool: one structured output call with image parts, through
-- wippy/llm, as the actor and scope that call this function. It is a function of its own so that a test can
-- name another function in the setting model_call of kickside.dashboards:agent_settings.
local llm = require("llm")
local logger = require("logger")
local json = require("json")
local review_json = require("review_json")

local DEADLINE_MS = 100000

local function failure(code, message)
    return { error = { code = code, message = message } }
end

local function has(card, capability)
    for _, declared in ipairs(type(card) == "table" and type(card.capabilities) == "table" and card.capabilities or {}) do
        if declared == capability then return true end
    end
    return false
end

-- request: { model = name or class, schema = JSON schema table, messages = list of messages }.
-- Answers { result, tokens, model } or { error = { code, message } }.
local function call(request)
    if type(request) ~= "table" or type(request.model) ~= "string" or request.model == ""
        or type(request.schema) ~= "table" or type(request.messages) ~= "table" then
        return failure("review_failed", "The review request is not valid.")
    end
    local card, resolve_err = llm.resolve_model(request.model)
    if not card then
        logger:warn("dashboards: the reviewer model is not available", { model = request.model, error = tostring(resolve_err) })
        return failure("no_vision_model", "The reviewer model is not available.")
    end
    if not has(card, "vision") then
        return failure("no_vision_model", "The reviewer model cannot read images.")
    end
    local options = { model = request.model, deadline_ms = DEADLINE_MS }
    local response, err
    -- A provider adapter can declare structured output and not implement it (the Codex adapter 0.1.1 has generate
    -- only, and wippy/llm then raises a runtime error). Such a provider gets the same request through generate, with
    -- the schema in the prompt. Only a raised error and a card without the capability take that way; an answer
    -- with an error (a refused request, a timeout) does not, so no call is paid for twice.
    local used_generate = not has(card, "structured_output")
    if not used_generate then
        local ok, first, second = pcall(llm.structured_output, request.schema, { messages = request.messages }, options)
        if ok then
            response, err = first, second
        else
            used_generate = true
            logger:warn("dashboards: structured output is not available for the reviewer model", { model = request.model, error = tostring(first) })
        end
    end
    if used_generate then
        -- The instruction joins the last message, so that no two user messages follow each other.
        local messages, last = {}, request.messages[#request.messages]
        for index = 1, #request.messages - 1 do messages[index] = request.messages[index] end
        local content = {}
        for index, part in ipairs(type(last) == "table" and type(last.content) == "table" and last.content or {}) do content[index] = part end
        content[#content + 1] = { type = "text", text =
            "Answer with one JSON object that matches this JSON schema, and nothing else. No code fence, no comment.\n"
            .. json.encode(request.schema) }
        messages[#messages + 1] = { role = "user", content = content }
        response, err = llm.generate({ messages = messages }, options)
        if response then
            local value, reason = review_json.extract(response.result)
            if not value then
                logger:warn("dashboards: the reviewer model did not return JSON", { model = request.model, reason = reason })
                return failure("review_invalid", "The reviewer returned an answer that is not a review.")
            end
            response.result = value
        end
    end
    if not response then
        logger:warn("dashboards: the reviewer model call failed", { model = request.model, error = tostring(err) })
        return failure("review_failed", "The reviewer model did not answer.")
    end
    local metadata = type(response.metadata) == "table" and response.metadata or {}
    local answered = metadata.model or metadata.model_id
    return {
        result = response.result,
        tokens = response.tokens,
        model = type(answered) == "string" and answered or card.name,
    }
end

return { call = call }
