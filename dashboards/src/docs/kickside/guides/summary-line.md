<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
# A summary line written by an agent

The tool `WriteSummaryLine` writes one sentence about the numbers of a page into a Storage table. A text tile shows the sentence. The agent writes it, and the code checks it before it is saved.

## Set up a page

1. Make a table for each page with a text column `line` and a datetime column `written_at`. Store one row with `written_at` set to `1970-01-01T00:00:00`. The table must have exactly one row.
2. Add a text tile that selects `line` with a limit of 1. Use the mapper `kickside.dashboards.data:first_row_to_record`.
3. Call `WriteSummaryLine` with the table in `line_target`.

An MCP client with `StoreRows` makes this table by itself. See [agent and MCP tools](agent-and-mcp.md).

## Input

| Field | Meaning |
| --- | --- |
| `page_id` | The page. |
| `tile_ids` | 1 to 6 tiles of the page, the most important first. |
| `line_target` | `reader` and `target` of the table with the line. |
| `about` | Optional, at most 200 characters. The topic and the currency. |

## What the tool does

- It reads the tiles as the caller. Each tile must have current data. The reads must end within 10 seconds.
- It takes at most 40 values from the tiles, and each tile gets a share. It also gives the writer the `label` and the `currency` options of each tile.
- The agent `kickside.dashboards.line:summary_writer` ("Data summary writer") writes the sentence. It uses the model class `fast` with temperature 0 and has no tools.
- The code checks the sentence before it saves it:
  - Each number must come from the values.
  - A currency must appear in the values or in `about`.
  - The sentence is one line of at most 200 characters, with no link, HTML or Markdown.
  - The check knows the words for the direction of a change and for large numbers in English only.
- Only a sentence that passes the check replaces the row. The tool does not replace a row that a newer call wrote.
- The whole call takes at most 50 seconds.

## Answer

A success gives `success`, `line`, `written_at` and `seconds`. An error has one of these codes:

| Code | Meaning |
| --- | --- |
| `denied` | The caller cannot read the page or replace the row. |
| `tile_failed` | A selected tile has no current data, or the reads took too long. |
| `agent_timeout` | The summary took too long. |
| `agent_failed` | The writer gave no usable sentence. |
| `line_refused` | The sentence broke a rule. `error.details.rule` names it: `one_line`, `length`, `link`, `html`, `markdown`, `currency` or `number`. |
| `newer_line_exists` | A newer call already changed the row. |

## Rights and settings

- Members can call the tool. Over MCP, the tool needs the scopes `state.read` and `state.write`.
- Each call runs a workflow with the title "Data summary". The workflow runs through the dataflow module of Kickside (`userspace.dataflow`), which the plugin does not declare.
- Members need the right to use the model. The requirement `kickside.dashboards.line:line_model_policy` defaults to a policy that the tool already has. Set it only when the model connection of the writer needs one more policy.

## Updates

The sentence does not change by itself. Call the tool again after the data changes.
