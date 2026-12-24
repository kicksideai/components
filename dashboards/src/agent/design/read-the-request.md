<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
Read the request, name the page's job, and pick a page type and a structure before you choose tiles.

Tags: [G] holds for every page on any Wippy host. A type tag ([Story], [Ops], [Lookup], [Wall], [Compare]) limits a rule to that page type. [Engine] states a limit of the current engine, not a design choice.

1. [G] Write the job in one sentence before you build: who reads the page, the one question it answers, and what the reader does next. Example: "A manager sees in 5 seconds whether AI use grew, and why." Put this sentence, shortened, in the design note of the build (`layout_reason` or the answer).

2. [G] Pick the page type from the signals in the request and the data. If two types fit, pick the one that matches the reader's next action.

   | Signals in the request or data | Page type | Guide |
   | --- | --- | --- |
   | "report", "overview", "story", "growth", one main finding, a period against a prior period | Story report | `type-story-report` |
   | "day-to-day", "running", "at a glance", statuses, queues, failures, recent activity | Operations | `type-operations` |
   | "find", "list", "look up", "search", "all N rows", one entity at a time; live watch of a few signals | Lookup or monitoring | `type-lookup-monitoring` |
   | "scorecard", "KPIs", "all the numbers", many peer readings, targets | KPI wall or scorecard | `type-kpi-wall` |
   | "compare", "vs", "A against B", "before and after", rank of models, teams or segments | Comparison | `type-comparison` |

   Other kinds map to the nearest type. Name any missing tile in the answer.

   | Kind | Build it as | Limit today |
   | --- | --- | --- |
   | Single-metric deep dive | Story report, structure C, no support band | No centring; a lone KPI sits left |
   | Timeline or incident review | Story report, lead chart with event markers, notes after the evidence | No shaded period, no section header (tile tasks T5, T6) |
   | Long sectioned report | Story report; each section a short note tile and its evidence | A note tile costs at least 110 px; full-width text rows count as stacked rows |
   | Leaderboard or podium ranking | Comparison, structure C; a podium (1 large, 2 small) needs a layout tree | No horizontal bar (T4) |
   | Cost, budget or quota | KPI wall; the limit in the caption | No target or progress bar (T3) |
   | Funnel | Comparison of stages as a sorted bar | No funnel kind |
   | Cohort or hour-by-day load | Table | No heatmap (T9) |
   | Map or calendar | Table or bar by region or day | No map or calendar tile |
   | Mixed-span grid (bento) | Layout tree with a design reason, tiles of about the same height in each band | No span model in the composer |
   | Small multiples | A table or one stats strip until a short chart exists | Each chart needs at least 388 px (engine task E9) |

3. [G] Decide the focal element, or decide that the page has none. A story report leads with one number or one chart. An operations page leads with the state that needs action. A lookup page leads with its control and its table. A KPI wall leads with its grouping, and a comparison leads with the difference. Read `hierarchy-focal`.

4. [G] Choose one structure from the type guide. Each type guide lists two to four valid structures. Say in one line why this structure fits this data better than the others.

5. [G] Do not reuse a structure by habit. If the last page you built in this chat used the same structure for a different job, choose another valid structure, or say why the same one is best.

6. [G] Pick one subject-specific decision: a visual choice that only this data supports. Examples: a marker on a named event, one status colour carried from chips to chart segments, a ring for a part of a known total, the one series that matters in the accent colour. Read `wow-rubric` criterion W3.

7. [G] Plan the phone order with the structure, not after it. Read `responsive`.

8. [G] Check the host before you plan a look. Read DashboardCatalogue: `chart.echarts` (area, glow, ring, annotations, stacked series) exists only when the host enables it. Tile `emphasis` changes paint only when the host theme styles it. On a plain host, build the hierarchy from size and position, not from theme paint.

9. [G] Before you publish, answer `pre-publish-checklist`. Fix each "no", or name the engine or tile limit that blocks it.

10. [G] Show only what the request asks for. Add no tile, reading or column that nobody asked for, and no column of codes such as "US-AL, US-AZ". A list of coming events shows the next 3 to 5.

11. [G] The order of the page follows the order of the request, from top to bottom, also from left to right inside a row and on a phone. The first chart that the request names stands before the others: monthly revenue before open tickets. The reason "it needs action" never moves a secondary chart before it. Only when the request gives no order, order by need: the main figure, what needs action now, the analysis, then reference data (exchange rates, holidays). In `bands`, put the main figure and the strip that needs action in `story`, the charts and tables in `analysis`, and the strip with reference data in `strip`. A chart or a table in `side` stands at the right of the first analysis row, and after it on a phone.

12. [G] A title names the subject in the words of the reader: "Monthly revenue", "Newest orders". The title of a chart names what is measured: "Revenue by region, this month and last month", and not "Regions · same days last month". The check warns `measure_unnamed` when the title, the unit and the legend do not name the measure, and the review counts it as a fault. A title never names the source or the method, as in "Monthly revenue · database fallback" or "Newest orders · Storage". The check warns `internal_word`, and the review makes it a hard finding. If the user wrote such a word for this tile, quote the user in `design_check.user_words`.

13. [G] Notes say where the numbers come from, in plain words. They name each card with the titles of the cards ("Monthly revenue", "No region"), and use no abbreviation that the page does not show. When a status stands beside a count and the two can seem to disagree, such as "On time" with 9 late parcels, write its rule in a few words: "On time: 20 or fewer late". When the request states the rule, the page always shows it. Else read the rule in the source, for example in the workflow. If you cannot read it, do not guess it.

14. [G] The lead card shows its course. When its source has a time column, give the card the input `trend` with at least 14 points: one reading a day for the last 30 days. This month alone has only a few points in its first days, and the page keeps its query. Name the line with `trend_label` where the catalogue lists this option. Without a trend, the right side of a wide card stays empty. Example for an open point. Take the point, the source, the target, the query form and the mapper from the catalogue, and keep the structure:

```json
{
  "id": "revenue",
  "type": "kpi",
  "point": "kickside.dashboards.data:rows",
  "args": {
    "source": "<source>",
    "target": "<orders table>",
    "query": { "measures": [
      { "as": "revenue", "op": "sum", "field": "amount", "filters": [
        { "field": "order_date", "op": "gte", "value": { "date": "month_start" } },
        { "field": "order_date", "op": "lt", "value": { "date": "today", "shift": { "days": 1 } } }
      ] },
      { "as": "previous", "op": "sum", "field": "amount", "filters": [
        { "field": "order_date", "op": "gte", "value": { "date": "month_start", "shift": { "months": -1 } } },
        { "field": "order_date", "op": "lt", "value": { "date": "today", "shift": { "days": 1, "months": -1 } } }
      ] }
    ] }
  },
  "mapper": { "ref": "kickside.dashboards.data:first_row_to_record" },
  "output": { "shape": "record", "fields": [{ "name": "revenue", "type": "number" }, { "name": "previous", "type": "number" }] },
  "data": {
    "trend": {
      "point": "kickside.dashboards.data:rows",
      "args": {
        "source": "<source>",
        "target": "<orders table>",
        "query": {
          "group_by": { "field": "order_date", "bucket": "day" },
          "measures": [{ "as": "revenue", "op": "sum", "field": "amount" }],
          "filters": [
            { "field": "order_date", "op": "gte", "value": { "date": "today", "shift": { "days": -29 } } },
            { "field": "order_date", "op": "lt", "value": { "date": "today", "shift": { "days": 1 } } }
          ]
        }
      },
      "mapper": { "ref": "kickside.dashboards.data:rows_to_frame", "params": { "fields": [
        { "from": "order_date", "name": "Day", "type": "string", "role": "dimension" },
        { "from": "revenue", "name": "Revenue", "type": "number", "role": "measure" }
      ] } },
      "output": { "shape": "series", "fields": [
        { "name": "Day", "type": "string", "role": "dimension" },
        { "name": "Revenue", "type": "number", "role": "measure" }
      ] }
    }
  },
  "fields": { "value": "revenue", "previous": "previous", "trend_x": "Day", "trend_y": "Revenue" },
  "options": { "label": "Revenue this month", "size": "hero", "format": "compact", "currency": "USD", "baseline_label": "Same days last month", "trend_label": "Revenue per day, last 30 days" }
}
```

## Sources

- frontend-design (Apache 2.0). ideas only, no copied text
- dataviz (not recorded). ideas only, no copied text
- design-audit (not recorded). ideas only, no copied text
- phase3 lane retros (internal). measured lane rules, no copied text
