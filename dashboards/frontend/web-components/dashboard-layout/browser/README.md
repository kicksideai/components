<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
# Browser spacing check

Use the existing host's Playwright dependency and an authenticated, ready dashboard page. Import `measureSpacing` and `assertSpacing` from `spacing-probe.cjs`, evaluate `measureSpacing` in the page, then pass the returned object to `assertSpacing`.

```js
const { measureSpacing, assertSpacing } = require('./spacing-probe.cjs')
const spacing = await page.evaluate(measureSpacing)
assertSpacing(spacing)
```

The probe enters same-origin frames and open shadow roots. It measures rendered text ranges, canvases, SVGs, images and form controls within each tile's content box, including content below the viewport. It follows the composed tree, including assigned slots, and excludes unassigned light DOM. Shadow hosts and generic containers never count as content. It excludes hidden and screen-reader-only content. A missing visible tile body counts as empty. More than 32 CSS pixels after a tile's last visible content, or between the header content and the first tile frame, fails. There are no empty-tile exemptions.

The `between` results measure each tile's bottom to the next tile below it in each occupied column, or to the layout canvas end. Normal panel spacing comes from the two frames' block margins (only the trailing margin at the canvas end). More than 32 px beyond that spacing fails. A taller neighbour does not exempt the hole below a short card. Horizontal gutters between adjacent cards do not count as empty columns, and the viewport height does not extend the canvas end.

For an intentionally shorter independent column, pass its final tile id explicitly: `assertSpacing(spacing, 32, { columnEnds: ['notes'] })`. Its measured trailing gap remains in `between`; only that gap is excluded from the assertion. Tile bottom gaps and header bands still fail normally. Do not use this option for cards that must balance within one row. The Ultraviolet desktop narrative is an independent column; its support row is balanced separately.

Run at 1920, 1440, 1366, 1280, 768 and 390 px, with light and dark themes and the model menu open and closed. Retain the returned per-tile and between-tile measurements with the normal overflow and update-geometry checks. Launch Chromium with `ignoreDefaultArgs: ['--hide-scrollbars']`. Use screenshots to inspect the plot's painted axes and the grouping of separate regions. The probe is opt-in test code and imposes no production layout constraint.

`ultraviolet.browser.test.ts` checks balanced and uneven rows, normal horizontal gutters, the canvas end, and the 32/33 px boundaries. It also covers rendered iframe and aria-hidden content, and a full-height shadow host whose visible leaves end 80 px higher. Enable it through `make.bat test-ui` with `DASHBOARDS_PLAYWRIGHT_PACKAGE` and `DASHBOARDS_DEMO_THEME` set as described in the consumer demo notes.
