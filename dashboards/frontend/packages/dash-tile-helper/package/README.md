<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
# @kickside/dashboards-tile-helper

Shared helper of the dashboard tiles of `kickside/dashboards` (protocol `tile`).
It reads the tile's data, follows slow results, reacts to live signals, runs actions and reports `render-state`.
A tile only renders.

The package is TypeScript source with `vue` and `@wippy-fe/proxy` as peers. A tile package lists both as Rollup externals and compiles the helper with its own toolchain.

## Get it

The module `kickside/dashboards` ships this folder as a build-time artifact (`kickside.dashboards:tile_helper_fs`, format `node-package`). A consumer materializes it from a `kickside/dashboards` `.wapp` into its own `.wippy` folder:

```
wippy artifacts materialize <dashboards.wapp> kickside.dashboards:tile_helper_fs --root <tile package>/.wippy
```

That writes `.wippy/npm/@kickside/dashboards-tile-helper`. The tile package's `package.json` lists it as a workspace and a dependency:

```json
"dependencies": { "@kickside/dashboards-tile-helper": "*" },
"workspaces": ["./.wippy/npm/@*/*"]
```

The `.wapp` is the one `wippy install` puts in `.wippy/vendor/wippy/`, or one packed from a local checkout with `make pack` in the `kickside/dashboards` repository. Inside that repository, the built-in tiles link this folder directly (`file:../../packages/dash-tile-helper/package`).

## Write a tile

1. Add `src/<tag>.ts` to the tile package: a `WippyVueElement` subclass with `propsSchema: tilePropsSchema` and one
   `define(import.meta.url, ...)`. Add the entry to `build.lib.entry` in `vite.config.ts`.
2. In the root component call the composable (in `dash-tiles` it is `useDashTile()`, which passes `useProps()` and `useEvents()`).
3. Draw from `tile.data('main')` (null until the input can be drawn). Read field names with `tile.fieldName('x')`.
4. Pass `validate` when a ready value can still be unusable: `useDashTile({ main: (data, config) => TileError | null })`.
5. For actions call `await tile.runAction('name', { ...tileArgs }, { confirmMessage: 'Question?' })`. When the action declares `confirm: true`, the helper asks the Host first (`host.confirm()` of `@wippy-fe/proxy`). Put `<TileConfirm :request="confirmRequest" @answer="answerConfirm" />` in the template (`const { confirmRequest, answerConfirm } = tile`) as the fallback dialog for a runtime that has no `host.confirm`.
   For a declared event call `tile.emitTileEvent('change', { value })`.
6. Render `<TileRoot>` as the outermost element of the tile. It is the size container (`container: tile / inline-size`, full size, no padding), so tile CSS can use `@container tile (min-width: 640px) { ... }`. Put padding on elements inside it. Content taller than the tile scrolls in `TileRoot`.
7. Declare a `view.component` entry with a `tile` claim for the tile in your module's registry (tile contract section 2).

## useTile

`useTile(options)` is the one composable of a tile. It owns the tile protocol: it waits for `request-id`, reads the data sources, follows slow results, reacts to live signals and streams, runs actions and reports `render-state`. A new `request-id` is a new configuration of the same controller: it reconciles the inputs one by one, and an input whose point and arguments did not change keeps its data and its request in flight. Unmounting stops everything.

Options:

- `props`: the props of the element, `useProps()` of `@wippy-fe/webcomponent-vue`.
- `emit`: the event emitter, `useEvents()` of the same package.
- `validate`: a check for each input, `{ main: (data, config) => TileError | null }`. A ready value that fails a check shows as `error` from the start, so a tile never reports `ready` for data it cannot draw.
- `optionalInputs`: the inputs whose claim says `required: false`.
- `deps`: replaces parts of the network layer (HTTP, topic subscription, `confirm`, `uuid`, visibility). Unit tests use it.

What it returns:

| Member | Meaning |
|---|---|
| `status`, `hasData`, `error`, `missingInputs` | The status of the tile (`loading`, `refreshing`, `computing`, `ready`, `empty`, `denied`, `error`) and what it says. |
| `data(name)` | The value of an input that the tile may draw, else `null`. |
| `fieldName(slot)` | The data field that a tile slot maps to (the `fields` attribute). |
| `options`, `params`, `fields`, `config` | The parsed attributes. |
| `sizeClass` | `compact`, `medium` or `expanded`, set by the board from the claim's `size_classes`. |
| `stateDisplay`, `presentation` | For a tile with `draws_states: true`: how to draw each state. |
| `runAction(name, args, options)` | Calls a declared action with an idempotency key, follows a slow action, and asks for confirmation first when the action declares `confirm: true`. When the action entry of the page has `params`, the request also names the tile and the values of the page parameters. The helper takes them once, before the question, so a call sends the same values every time. |
| `emitTileEvent(name, detail)` | Emits a declared `tile-event`. |
| `refresh(input?)` | Reads one input (or all) again, as a viewer's refresh (see "Refresh"). |
| `fail(error)`, `clearFail()` | The tile reports its own failure (see "The tile's own state"). |
| `setLocal(state)` | Sets the tile's own state (`loading`, `computing`, `empty` or `error`), or `null` to end it. |
| `confirmRequest`, `answerConfirm` | The fallback dialog, for `<TileConfirm>`. |

`validate` is an option that the tile supplies. `usableData` and the controller (`createTileController`) are exported for tests; a tile uses `useTile` only.

## TileRoot

`TileRoot` is the outermost element of a tile inside its shadow root (tile contract section 5.4). It is one element named `tile` with `container-type: inline-size`, as wide and as high as the tile element, with no padding. Its width therefore equals the width that the board measures for `size-class`, and tile CSS can use `@container tile (min-width: 640px) { ... }`. Put padding on elements inside it.

Content that is taller than the tile scrolls inside `TileRoot`, in a child that holds the tile's own elements (`data-tile-scroll`), so a scrollbar never makes the container narrower and a tile never cuts content off. The styles are inline: a tile needs no stylesheet for them.

## States

The helper tracks the status of the tile (`loading`, `refreshing`, `computing`, `ready`, `empty`, `denied`, `error`) from its required inputs, and reports it as `render-state` with `has_data`. A new read while data is on screen is `refreshing`, and the data stays. An input with `required: false` in its `data-sources` entry, or one named in `optionalInputs` of `useTile`, never changes the status; when it is denied or fails, the tile reports `completeness: partial` and `missing_inputs`.

If the helper reports a data time, `data_as_of_basis` comes from the same required input as the oldest `data_as_of`. The event includes up to ten warnings from the inputs, including optional inputs. Each distinct `{ code, message }` pair appears once.

By default the board draws the status panel or mark (tile contract section 4.4). A tile whose claim has `draws_states: true` draws them itself: read `tile.status`, `tile.hasData`, `tile.error` and `tile.presentation` (`{ panel, mark }`, which already follows the `state-display` attribute), and draw a panel or a mark. `denied` always drops the data.

Known limit of the built-in chart: its tooltips show a decimal as the float that Chart.js plotted (a decimal above 2^53 loses its last digits there). The text alternative and the `select` event keep the exact cell.

## Requests

Only the newest read of an input counts: starting a read aborts the one in flight, and a response that still arrives is dropped. Every read ends with exactly one outcome (`applied`, `superseded`, `cancelled`, `deadline`), which `deps.trace` receives. A new `request-id` (new attributes) reconfigures the same controller. An input whose point, arguments and `epoch` did not change keeps its data and its request in flight, and reads nothing new; an input with new arguments keeps its data as `refreshing` and reads once.

## Refresh

A viewer can ask for a read at any time: the board has a refresh control on each tile and one for the page. The board raises the `refresh` counter in the `data-sources` entry of each input to read (`{ url, args, live?, epoch?, refresh? }`) and sets a new `request-id`. When the counter of an input is higher than before, the helper reads that input once, and the data stays on screen as `refreshing`. The counter is not part of the input's signature: it never makes a new reader. `epoch` keeps its own meaning (an action asked this input to read again).

A refresh that meets an input that is still `computing` follows the running operation: its one read carries the operation token and starts no second run. Any other refresh is a read without a token, which starts a new run. A read that the server refuses with `429 rate_limited` shows as the tile state `error` with the code `rate_limited`, and the data from before stays, marked stale.

`tile.refresh(input?)` calls the same method for code in the tile.

## The tile's own state

A tile may need a state that its data inputs cannot say. Two cases:

- The tile checks a value itself (a value from a page parameter, or a field of a record) and finds it unusable. Call `tile.fail({ code, message, field })`. The status is `error`, and `render-state` carries `error = { code, message, field }`; the board's frame shows the code and the field. End it with `tile.clearFail()`.
- An optional input (`required: false`) decides what the tile shows, but a failed optional input does not reach the tile's status by itself (it only makes the tile `partial`). The tile reads `tile.inputs.value.main` and calls `fail` with the error of that input.

While the tile has its own state, the helper reports it in place of the status of the inputs, with no data and no `completeness: partial`. A denied required input still wins. `tile.setLocal({ status: 'empty' })` shows the empty state (for example for a page parameter that has no value yet), and `loading` or `computing` let a tile wait for an optional input. `tile.setLocal(null)` ends the state.

`TileError` has the optional member `field`: the name of the option or the field that is wrong.

## Live data

The engine puts the initial live settings in the tile's `data-sources` entry. Each result with a `live` object replaces all current settings. The helper stops any refresh timer, version poll, signal topic or subscription that the result omits. An empty object stops them all. A result without a `live` object keeps the current settings.

The helper subscribes when the settings give a subscription URL. If the initial settings give a URL, the subscribe request serves as the first read. When the settings also give a version, the tile asks for it only while it has no subscription whose messages arrive. The server sends an `alive` message for each subscribe and renewal, so a WebSocket that delivers nothing does not stop the version poll. A failed registration retries after 1, 2, 4, 8, 16 and then 30 seconds.

A version answer of `false` or HTTP 403 stops asks for the key and starts one full read for each tile that follows that version key. The full read supplies the current mode. If the full read denies access, the tile clears its data. HTTP 429 delays the next ask by one polling interval plus up to one more interval of random delay.

The live source follows sections 5 to 8 of the real-time contract.

- It chooses a topic `dash:sub:<uuid>`, listens to it, and then sends `POST <subscribe url>` with `{ args, topic }`. The answer is a normal result plus `{ subscription, topic, renew_ms, seq }`.
- Every `renew_ms` it sends `PUT`, which is another real read. The first renewal after a subscribe, a reconnect or a failed renewal comes after a random 50 to 100 percent of `renew_ms`, so that the tiles of a page do not renew in the same second. A renewal or a signal read that is denied drops the data and shows the denied state. A signal read that is denied also ends the subscription and the listener, so a later push cannot show data again.
- A `signal` message asks for one plain read; signals within 250 ms give one read, which waits a random time of up to 500 ms more. A hidden page reads nothing for a signal, and reads once when it shows. A failed signal read retries with waits that double from 1 second to a maximum of 60 seconds. A `stream` message replaces the data, at most `max_rate_hz` times a second. A `stream_error` shows a data error and keeps the last value, marked stale.
- Messages and read results are applied in sequence order. It renews at once when the connection returns. If a renewal returns HTTP 404, it subscribes again. If a renewal returns HTTP 503 with the code `live_unavailable`, the subscription and the shown data stay, and the renewal runs again after 1 s, 2 s and then every 4 s. A third such answer in a row shows an error, and the renewals go on.
- When the tile is removed, `stop()` ends the subscription on the server. A subscribe that is still out is given 5 seconds to answer, so that its subscription can be ended too.

A tile that wants a stream declares `stream: { input, modes, max_rate_hz }` in its claim and draws from `data(name)` as always. The page can turn the stream off for one tile with `"live": { "stream": false }`; the tile then uses signals or timed refresh.

## Source check

A tile responds to the width of its own container, never to the window (tile contract sections 5.5 and 8.4). `check-tile-source` checks that a tile package's own source keeps that rule. It is a bin of this package and has no dependencies.

```
check-tile-source <dir or file>...
```

It reads `.css`, `.vue`, `.ts`, `.tsx`, `.js`, `.mjs` and `.jsx` files, skips `node_modules`, `dist`, `static`, `vendor`, `.wippy` and `.git`, ignores comments, and prints one line for each finding. It exits with 1 when it finds any. It fails on:

- an `@media` rule on width, height, aspect ratio or orientation, in a CSS file or in a `<style>` block;
- a read of `window.innerWidth`, `window.innerHeight`, `screen` or `visualViewport`, also by a key such as `window['screen']`;
- a `matchMedia` call with such a feature.

Media features that describe the user's settings stay allowed: `prefers-color-scheme`, `prefers-reduced-motion`, `pointer` and `forced-colors`. Add the check to the tile package's lint script, for example `"lint": "eslint src --ext .ts,.vue && check-tile-source src"`.

The helper never shows a zero or an old value as `ready`: HTTP 5xx, network failure and `failed` become `error`, HTTP 403 becomes `denied`.
