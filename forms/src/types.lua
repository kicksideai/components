-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
-- Shapes shared by the store, the commands and the endpoints.
type Condition = {field: string, equals: string | boolean}
type Field = {
    id: string, type: string, label: string, help: string?, required: boolean?, options: {string}?,
    when: Condition?, points: {integer}?, max: integer?, wide: boolean?, control: string?,
}
type Section = {id: string, title: string, fields: {Field}, repeated: boolean?, when: Condition?}
type Outcome = {minimum: integer, message: string}
type Definition = {
    title: string, description: string?, layout: string?, theme: string?, template: string?, sections: {Section},
    audience: string?, resume: boolean?, insights: boolean?, outcomes: {Outcome}?, placement: string?,
    frame: string?, submit: string?, thanks: string?,
}
type Value = string | boolean | {string}
type AnswerRow = {id: string, values: {[string]: Value}}
type Answers = {[string]: {AnswerRow}}
type Issue = {section: string?, rowId: string?, field: string?, message: string}
type FileAnswer = {id: string, section: string, rowId: string, field: string}

type Row = {[string]: unknown}
type Config = {db_id: string, origin: string?, retention_days: integer}

type FormRow = {
    id: string, title: string, version: integer, live: integer, seq: integer, responses: integer, changed: integer, draft: string,
    -- The version of the last withdrawal. Earlier revisions take no new answers.
    withdrawn: integer,
}
-- What the public component meta of a form shows.
type Summary = {title: string, status: string, version: integer, live_revision: integer, response_count: integer}

-- The person or visitor behind a request. A visitor has no actor and names the page origin.
type Respondent = {actor: string?, origin: string?}
type Reference = {provider: string?, id: string, revision: string}
type Command = {[string]: unknown}

return {}
