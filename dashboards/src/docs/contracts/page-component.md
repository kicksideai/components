<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
# Dashboard page component

Version 1 of this contract. It ships with kickside/dashboards 0.1.0.

Mount `dashboard-page-view` to show a dashboard in the host document.

```html
<dashboard-page-view page-id="usage_growth" sub-path="/emea" host-header></dashboard-page-view>
```

- `page-id` is required. Changing it loads the new page and ends the old capture subscription.
- `sub-path` is optional. It supplies path parameters. A final `~inspect-<width>` segment or an `inspect_width` query parameter opens inspect mode. The component strips the inspect request before it passes the path to the board. When the viewer exits inspect mode, the component updates its `sub-path` attribute. The board's `inspect-exit` event remains available to the host.
- The query parameter `lease` with a UUID value is reserved. A page opener adds it to the address of a page that it opens for polish. The component reads it from `sub-path`, from the Host route and from the address of the document. It removes it from the path that the board gets. Such a page answers only the picture requests of its lease and shows no overlay.
- `host-css` is optional and defaults to empty. Use it to style the board for the host. Attribute changes update the mounted board.
- `host-header` defaults to false. Set it to hide the board title, the eyebrow above it, the subtitle, and the refresh button. Page controls and badges remain visible.

Start host CSS selectors with `.board`. Use `::part()` to reach exported parts inside tiles. The host owns the CSS text, and the core applies it without validation.

The board applies host CSS first and page CSS second in one style element. A page rule of equal weight wins. Captures use the same CSS as the mounted board. The standalone app receives only page CSS.

Listen for `page-state` before connecting the element to receive the initial state. The event bubbles and crosses shadow boundaries. Its `detail` contains `{ pageId, state, title, subtitle }`. States are `loading`, `pending`, `unavailable`, `broken`, `error`, and `ready`. `broken` means that the page names a part that is no longer installed (the props answer 500 with the code `page_broken`), so it must be built again. Missing pages and denied requests both report `unavailable`. Title and subtitle are strings from the compiled page props. The subtitle retains any parameter placeholders. Missing text and states without props use empty strings. A successful inspect reload publishes the current text again.

With `host-header`, listen for `dashboard-status` to show the state of the data under the title. The event bubbles and crosses shadow boundaries. The first one comes when the board starts, so add the listener before you connect the element. The next ones come when a value changes, at most one each second, with the last values. Its `detail` contains `{ updated_at, live, failed }`:

- `updated_at` is the time at which the page last got its data, as an ISO 8601 text in UTC. The content tile with the oldest read counts. A tile whose source gives an own data time (`data_as_of_basis: source`) counts with the time of its last good read or renewal, so an old file does not make the page look old. The value is `null` while no tile shows data, or when a tile shows data without a time.
- `live` is `true` when messages arrive on the subscription of every tile that has one. A tile without a subscription does not count. The value is `false` when no tile has a subscription.
- `failed` is the number of content tiles that could not read: an error, no answer in time, or a tile that could not load. A tile that tries again counts until it has an answer. A tile with no data and a denied tile do not count.

Header controls do not count for any of the three values. When you remove `host-header` and set it again, the event comes again. The copy of the board that a capture draws sends no event to the host.

```js
pageView.addEventListener('dashboard-status', ({ detail }) => {
  const time = detail.updated_at ? new Date(detail.updated_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : 'unknown'
  status.textContent = `${detail.live ? 'Live · ' : ''}updated ${time}`
})
```

Send `dash-refresh-request` to the element to run the board refresh.

```js
pageView.dispatchEvent(new Event('dash-refresh-request'))
```
