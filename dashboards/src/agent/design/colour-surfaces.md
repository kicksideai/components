<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
Use the host theme's colours and surfaces to show meaning, grouping and emphasis, in light and dark.

1. [G] Never invent a palette. Use the theme, the declared surfaces and the tone names. Character comes from emphasis and dominance, not from new hues. This holds for a tile's parts too: colour them with theme tokens.

2. [G] One status has one colour on the whole page. Table chips, chart segments and series use the same tone names, with the strong tone colour. Status always has text too, never colour alone.

3. [G] Status tones (`good`, `warning`, `bad`) are only for state. Never use them for ordinary categories.

4. [G] One accent. When one series is the story, give it the first series colour and let the others step back. A single-series chart has one colour.

5. [G] Series count: 1 to 3 series read by colour alone; 4 to 6 need a legend (direct labels where the tile offers them); more than 6, fold the tail into "Other", use a table, or split the chart.

6. [G] One page has one surface. Give every tile the same surface, `card` by default: the lead figure, charts, tables, strips and notes. A strip is a card when the others are cards. The check warns `mixed_surfaces`. Show importance with size, place and `emphasis`.

7. [G] Never put a frame inside a frame, and never use the same heavy treatment on every tile.

8. [G] Text contrast is at least 4.5:1 (3:1 for large text) on the real surface, in both themes. The review measures it on the captures, and a text below the limit is a hard finding (`low_contrast`). Measure it; do not guess from a skill's example values.

9. [G] Do not rely on theme paint. `emphasis` and glow look different on each host, and a plain host may draw nothing for them. Check the capture in both themes.

10. [G] Page CSS only through the documented `--dash-*` hooks, the frame selectors and the parts that a tile declares (`<tag>::part(name)`; after `::part()` only a pseudo-class or a pseudo-element may follow it, and a structural one such as `:first-child` or `:nth-child()` does not work), scoped to the page, without `!important` or images. Use it for a reasoned look that tiles cannot give, and name the reason in the answer.

11. [G] Style a part only with `--p-*` and `--dash-*` tokens, never with computed values such as a hex, `rgb()` or `hsl()` colour or a colour mix. Tokens follow the theme; a fixed value breaks one theme. Text takes `--p-text-color`, `--p-text-muted-color`, or `--p-primary-contrast-color` on the primary fill, never a numbered shade such as `--p-success-800`: a shade keeps one value in both themes, so the text fails contrast (rule 8) in one of them, and the check warns `css_text_fixed_shade`. Check the dark theme with a capture before you finish.

12. [G] Inherit first. The host theme leads. Without page CSS the board already uses the host theme's fonts, colours, surfaces and card look, so keep that look and add page CSS only as rule 10 allows. Change the accent, the series colours or the card look only when the user asks or you have a clear reason, name the reason in the answer, and take the new colour from the theme tokens below (rule 1). Fonts always stay the host's (typography rule 1). When the user asks for a colour by name, set the closest theme token on a `--dash-*` hook (rule 11), for example `[data-tile-name="hero"] { --dash-chart-accent: var(--p-success-color) }` for "make the hero chart green". A status token on a series that shows no status can read as a state (rule 3), so say that in the answer. When the user names an exact colour such as `#1E8E3E`, put it only in a `--dash-*` property value, for example `--dash-chart-accent: #1E8E3E`, never in a `::part` rule (rule 11), and check its contrast in the light and dark theme with a capture.

## Theme tokens

- Text uses `--p-text-color` for main text and `--p-text-muted-color` for secondary text.
- Surfaces use `--p-content-background` for fills, `--p-content-hover-background` for hover fills, `--p-content-border-color` for borders and `--p-content-border-radius` for corners.
- A primary fill uses `--p-primary-color`, with `--p-primary-contrast-color` for its text. Use `--p-primary-hover-color` for hover and `--p-primary-active-color` for active states.
- `--p-success-color`, `--p-info-color`, `--p-warn-color`, `--p-danger-color`, `--p-help-color` and `--p-accent-color` are for marks without text: a dot, a border, a bar. Put no text on these fills, and do not use them as a text colour. In the light theme, their contrast to white is only 2.1 to 4.0, and the matching `-contrast-color` token is as low as 1.4 on its fill in the dark theme of some hosts.
- Keep the colours of the change badge and the status chips as the tiles draw them: they are readable in both themes. For another badge, use `--p-text-color` on `--p-content-hover-background`, with a border in the status colour and the state in words. This pair has a contrast of 9 or more in both themes of the default theme and of Kickside.
- Use shade anchors `--p-primary-50` to `--p-primary-950` and the same ranges for status and accent only when you need a fixed shade. Use semantic tokens for text, surfaces and borders so they switch with light and dark. Numbered `--p-surface-*` tokens keep the same shade.
- Board hooks are the `--dash-*` custom properties that DashboardCatalogue lists under surface. Chart series use `--dash-chart-1` to `--dash-chart-8`. They follow the theme order: primary, accent, info, success, warn, help, primary active and accent active.

## Sources

- wippy-fe-compliance (not recorded). ideas only, no copied text
- dataviz (not recorded). ideas only, no copied text
- better-ui (MIT, Jakub Krehel). ideas only, no copied text
- beauty-audit (MIT, Jakub Krehel, as recorded for colour checks). ideas only, no copied text
