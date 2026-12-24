<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
# Polish

Polish improves the layout of a page after an agent built it. A polish run takes pictures of the page, reviews them and lets a polisher agent change the page in rounds. The core module `kickside/dashboards` owns polish. This guide says what a Kickside host sets and binds for it. The [polish guide of the core](https://hub.wippy.ai/kickside/dashboards/wiki/guides/polish.md) has the rounds, the end states and all settings.

## What a host sets

The plugin sets `kickside.dashboards:page_opener_binding` by itself, so a host does not set it. A host sets these parameters on the dependency `kickside/dashboards`. They exist from version 0.1.0 of that module.

| Parameter | Default | What it sets |
| --- | --- | --- |
| `kickside.dashboards:polish_mode` | `auto` | Who starts a run: `auto`, `on_request` or `off`. |
| `kickside.dashboards:polisher_model` | `class:smart` | The model of the polisher agent. It must be able to use tools. |
| `kickside.dashboards:reviewer_model` | `smart` | The model of the reviewer. It must read images and give structured output. |

When a model setting names a model that is missing or lacks a needed ability, no run starts, and the agent reports `polish_unavailable`.

## Which browser polish uses

A round needs a browser that shows the page. It uses the first browser it finds, in this order:

1. A browser on the server, when `wippy/browser` is installed and a browser of it is on.
2. The open page of the person.
3. When there is no browser, the run waits for 24 hours for the person to open the page.

## Polish in a server browser

The plugin binds the page opener contract of the core. It uses the module `wippy/browser` (0.0.1 or later) when that module is installed, and works without it. The plugin has no switch of its own. Each run uses model tokens and sends pictures of the page to the model provider. One measured round with four pictures used about 190,000 to 250,000 tokens. A run has at most 5 rounds by default (the core setting `polish_max_rounds`).

To set it up:

1. Install `wippy/browser`. In **System → Settings → Browsers**, turn on Chromium, Firefox or WebKit, give it 2 GB of memory, and add the address of the app to the allowed pages. Lightpanda does not draw pages, so polish does not use it. To keep polish in the window of the user, keep these three browsers off, or do not install `wippy/browser`.
2. Set the environment variable `PUBLIC_API_URL` to the address of the app. The address starts with `http://` or `https://`, has a host name and an optional port, and has no path.
3. In **System → Settings**, category Dashboards, set "Server browser runs for each day".

The module needs a Kickside whose `mint_session` has `max_seconds`.

### The daily limit

- The setting "Server browser runs for each day" has the key `daily_limit` in the namespace `kickside.dashboards.server_browser`. It is a global setting.
- The value is a whole number from 1 to 100. The default is 5. The limit is for all users together.
- The count starts again at 00:00 UTC. The table `dashboard_browser_runs` keeps the count. The migration `kickside.dashboards.server_browser:runs` creates it in the database of `target_db`. It works on SQLite and PostgreSQL.
- A run counts when a browser began to open a page for it. A run that no browser began to open gives its place back.
- The next rounds of the same polish run do not count again, also after midnight.

### How it works

- The page opens with a separate sign-in of the user who started polish. This sign-in ends when the page closes, and after 10 minutes at the latest. The other windows of the user stay signed in.
- Only the user who owns the run can open its page.
- The page opens at 1440 × 900 pixels in the light theme.
- The default browser of `wippy/browser` comes first. When it cannot open the page, polish tries the next browser that is on. A wrong address or a wrong setting stops the search, because it is wrong for each browser.
- Automatic polish uses the server browser only for the first version of a page. After a change by a person, the user starts polish. Each automatic run counts toward the daily limit.
- The list "Used by" of `wippy/browser` shows the entry "Dashboard polish" with the cost text, from version 0.0.2 of that module.

### When the server browser cannot open the page

The status of polish shows a sentence that tells the user what to do. Polish then uses the window of the user.

| Code | Meaning |
| --- | --- |
| `off` | Chromium, Firefox and WebKit are all off. |
| `not_installed` | `wippy/browser` is not installed. |
| `not_ready` | No browser is ready to draw pages, or a browser is installing. |
| `not_configured` | The address of the app is not in the allowed pages, `PUBLIC_API_URL` is not a correct address, the daily limit is not a whole number from 1 to 100, or a setting of the browser module is wrong. The sentence names the wrong setting. |
| `busy` | No browser is free. |
| `daily_limit` | The runs of the day are used up. |
| `only_on_request` | Automatic polish found a page that changed after its first version. The user starts polish. |
| `failed` | Another error. |

The plugin allows members to use the four endpoints of the polish overlay of `kickside/dashboards` 0.1.0. The overlay shows on the page of the member who started the polish.

## From an agent or an MCP client

The tools `StartPolish`, `PolishStatus` and `StopPolish` are in the MCP trait. See [agent and MCP tools](agent-and-mcp.md).
