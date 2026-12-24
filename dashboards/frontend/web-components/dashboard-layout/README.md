<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
# Dashboard layout

The board renders the layout, frames and header from the page spec.
See the [page CSS contract](../../../src/docs/contracts/page-css-v1.md) for
the custom properties a host can set.

## Card radius

The board uses `--dash-frame-radius` for its default card radius. The host
PrimeVue `.p-card` rule wins when its sheet loads after the board sheet.
Use a `border-radius` declaration on `.board .frame__card` in host CSS or page
CSS to set the radius for the board.

## Host header

Set the boolean `host-header` attribute on the board to supply the page title,
subtitle and refresh button from the host. The default is false. With the
attribute set, the board keeps its eyebrow, badges and header controls.

Dispatch `dash-refresh-request` directly on the board element to run the same
refresh as the board button.

```js
board.dispatchEvent(new Event('dash-refresh-request'))
```
