<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
# Page CSS contract

Version 1 of this contract. It ships with kickside/dashboards 0.1.0.

## Field

A page spec can include an optional CSS string in `style.css`.
`ReadDashboardPage` returns the stored CSS. Use the `ChangeDashboardPage`
operation `set_page` with `css` to replace it or `remove_css: true` to remove it.

## Where the rules apply

Page CSS applies inside the board's shadow root. The compiler scopes each
selector to `.board`. It joins a leading `[data-page-name="…"]` directly
to `.board` and prefixes other selectors with `.board `.

The board host uses `contain: paint` on `:host`. It clips paint at the host
boundary when a transform, negative margin or absolute position moves a board
part or tile. Top-layer pop-ups can still extend past the host.

## Selectors and custom properties

| Selector | Selects |
|---|---|
| `[data-page-name="<name>"]` | The board with the given effective page name |
| `[data-tile-name="<name>"]` | The frame with the given effective tile name |
| `[data-surface="<type>"]` | Frames with the given surface type |
| `[data-surface-base="<base>"]` | Frames with the given surface base |
| `[data-emphasis="hero"]` | Frames of emphasized tiles |

`data-page-name` and `data-tile-name` hold the effective name. Use the
`name` set by the page or tile. If it has no `name`, use its id with every
`_` replaced by `-`. For example, a tile with id `sessions_by_month` and
no name matches `[data-tile-name="sessions-by-month"]`.

The contract also permits the documented classes and elements of the board and
tile frames, combinators within the board, and pseudo-classes such as `:hover`
and `:focus-visible`. The checker accepts `@media` and `@supports` groups.
For example, a media query can test width or `prefers-color-scheme`.
Use inherited CSS custom properties (`--name: value`) to style the inside of a tile.

## Custom properties

Each tile declares the custom properties that it reads in the `css` block of
its catalogue entry (`tiles[].css.properties`, tile contract section 5.9). The
same block lists the parts of the tile. `DashboardCatalogue` with the kind
`surface` returns the names of all tile properties in `tile_style_hooks`.

Set a property on a tile frame to style one tile. Set it on the board to
style all tiles that read it.

```css
[data-tile-name="total-calls"] {
  --dash-kpi-value-color: rgb(255, 0, 0);
  --dash-kpi-value-size: 4rem;
}
```

A property that is not set falls back to the theme tokens (`--p-*`) as the
tile draws them. The literal fallback values are in
[Reference: fallback values](#reference-fallback-values).

The text tile shows plain text when the Markdown renderer cannot load.
The Markdown renderer controls the colour and size of its own content.

Hosts can set the frame and title properties on the board element or an
ancestor. Page CSS on the board takes precedence over inherited host values.
Use `[data-page-name="<name>"]` to select the board in page CSS.
The page spec controls `--dash-frame-margin`, `--dash-frame-padding` and
`--dash-frame-footer`. The layout uses these values to size tiles.

## Reference: fallback values

The catalogue `css` block gives the purpose of each property. This table keeps
the values that a tile uses when the property is not set.

Status chip backgrounds use shade 100 in light mode and shade 950 in dark mode from the same palettes. Keep chip text at 4.5:1 contrast when you override a tone.

| Property | Styles | Fallback |
|---|---|---|
| `--dash-status-good` | Good chip text and dot | `--p-success-800` in light mode and `--p-success-400` in dark mode. |
| `--dash-status-warning` | Warning chip text and dot | `--p-warn-800` in light mode and `--p-warn-400` in dark mode. |
| `--dash-status-bad` | Bad chip text and dot | `--p-danger-800` in light mode and `--p-danger-400` in dark mode. |
| `--dash-status-neutral` | Neutral chip text and dot | `--p-surface-600` in light mode and `--p-surface-400` in dark mode. |
| `--dash-status-info` | Info chip text and dot | `--p-info-800` in light mode and `--p-info-400` in dark mode. |
| `--dash-kpi-value-color` | KPI main figure | Inherited text colour from `--p-text-color`. A missing value uses `--p-text-muted-color`. |
| `--dash-kpi-value-size` | KPI main figure size | `2rem` by default, `1.5rem` in compact or narrow tiles, `clamp(2rem, 15cqi, 3rem)` for support, and `min(36cqi, var(--dash-kpi-hero-size, 112px), var(--dash-kpi-hero-limit, 90px))` for hero. A missing value uses `1.25rem` in a default tile and `1.5rem` in compact or narrow tiles. |
| `--dash-kpi-value-weight` | KPI main figure weight | `600` for readings. Missing values use `400`, or `600` in hero. |
| `--dash-kpi-label-color` | KPI label and eyebrow | `--dash-tile-title-color`, then `--p-text-muted-color`. |
| `--dash-kpi-delta-positive-color` | KPI favourable delta text | `--p-success-800` in light mode and `--p-success-300` in dark mode. |
| `--dash-kpi-delta-negative-color` | KPI unfavourable delta text | `--p-danger-700` in light mode and `--p-danger-300` in dark mode. |
| `--dash-stats-value-color` | Stats figures | Inherited text colour from `--p-text-color`. |
| `--dash-stats-label-color` | Stats labels | `--p-text-muted-color`. |
| `--dash-text-color` | Plain text colour | `--p-text-color`. |
| `--dash-text-size` | Plain text font size, and the size of a statement (a short text under a label) | Inherited font size for plain text. A statement is 1.5 times the body size and follows the tile width. |
| `--dash-text-label-color` | Label of a text tile (`options.label`) | `--dash-tile-title-color`, then `--p-text-muted-color`. |
| `--dash-tile-title-color` | Title drawn by the tile (KPI, chart, ECharts, table and select) | Inherited text colour for charts and tables. KPI and select use `--p-text-muted-color`. |
| `--dash-frame-radius` | Core card corner radius | `0.75rem`. The host's `.p-card` radius wins when the host sheet loads later. |
| `--dash-frame-border` | Card border | `none` in light mode. In dark mode, `1px solid var(--p-content-border-color)`. The nearest Wippy theme class sets the mode. Without a theme class the board uses the system colour scheme. |
| `--dash-header-title-size` | Board title size | `1.75rem`. |
| `--dash-header-subtitle-size` | Board subtitle size | Inherited font size. |
| `--dash-tile-title-size` | Chart titles, KPI and select labels, and table captions | `0.875rem` for charts, KPIs and selects. The table caption inherits its font size. |
| `--dash-tile-title-weight` | Chart titles, KPI and select labels, and table captions | `600` for charts and table captions. KPI and select labels inherit their weight. |
| `--dash-kpi-hero-font-family` | Hero KPI main figure font | `--p-font-heading-family`. |
| `--dash-chart-accent` | First palette slot for both chart engines | `--dash-hero-accent`, followed by the slot 1 chain below. |
| `--dash-hero-accent` | First palette slot of a hero tile | `--p-primary-color` on hero frames. Set `--dash-chart-accent` to override it from page CSS. |
| `--dash-chart-1` through `--dash-chart-8` | Palette slots for both chart engines | For slot N, try `--wippy-chart-N`, then the theme token for that slot, then the engine's hex fallback. The theme order is `--p-primary-color`, `--p-accent-color`, `--p-info-color`, `--p-success-color`, `--p-warn-color`, `--p-help-color`, `--p-primary-active-color` and `--p-accent-active-color`. |
| `--dash-chart-fill-opacity` | Chart.js series fill opacity, limited to 0 through 1 | `0.16` |

Charts read theme colours again on the proxy events `@theme` and `@config`, on the DOM event `dash-page-colors`, and when classes change on the tile, its host or `<html>`. When a host changes a theme class on another wrapper or loads a theme sheet late, dispatch `dash-page-colors` on the board root. Use `document` for a tile hosted in the document and the containing shadow root for a tile hosted in a shadow tree.

To set the card radius in host CSS or page CSS, use a selector such as `.board .frame__card` with a `border-radius` declaration.

## Refused constructs

| Code | Construct |
|---|---|
| `css_import` | `@import` and `@namespace` |
| `css_external` | `@font-face`. Functions named `url`, `src`, `image`, `image-set`, `-webkit-image-set`, `cross-fade`, `-webkit-cross-fade`, `element`, `-moz-element`, `paint` or `expression`, and any function name that contains `url` or `image`. Escaped forms are also refused. |
| `css_selector_outside` | `:host`, `::slotted`, `:root`, `::backdrop` and `::view-transition*`. A selector that starts with `html`, `body`, `*`, `+` or `~`. A `+` or `~` combinator directly after a compound that matches the board by `data-page-name`. |
| `css_position_fixed` | Any `position` value outside the four keywords `static`, `relative`, `absolute` and `sticky`. The checker refuses `fixed` and all functions, including `var()` and `env()`. |
| `css_important` | `!important` in a declaration, including escapes, spaces or comments between `!` and `important`. |
| `css_syntax` | CSS the checker cannot parse and at-rules outside the supported groups, except those with a specific refusal code above. |

A refused publish leaves the stored page unchanged. Each refusal gives a
`code`, `line`, `column` and `construct` with the refused text.

## Rename notices

When `set_page` or `set_tile` changes the effective name, the publish answer
can include `rename_notices` for a caller who can view the page. Each notice
gives the `old_name` and the `places` in the resulting `style.css` that
still select it. Each place has a `line` and `column`. Update the selectors
at those places to use the new name.

## Compatibility

A spec without `style` renders as it did in version 0.0.6.
