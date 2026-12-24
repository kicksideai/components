<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import { computed, nextTick, ref, useId, watch, watchEffect } from 'vue'
import { TileRoot } from '@kickside/dashboards-tile-helper'
import { useDashTile } from '../use-dash-tile'
import StatusChip from './status-chip.vue'
import { NOT_SET_LABEL, browserLocale } from '../lib/format'
import { TABLE_NARROW_WIDTH, buildTable, columnRoom, narrowColumns } from '../lib/table'

// The helper reads the data, follows slow results and reports render-state. This tile only renders.
// A listed column that the frame lacks becomes an error before `ready` is reported.
const tile = useDashTile({
  main: (data, config) => buildTable(data, config.fields.columns).error,
})

const viewport = ref<HTMLElement>()
const grid = ref<HTMLTableElement>()
const cue = ref<HTMLElement>()
const cueId = useId()
const width = ref(Infinity)
// The box scrolls sideways, or has rows that a viewer reaches only by scrolling.
const scrolls = ref(false)
const overflowsY = ref(false)
// Whether the viewer already scrolled to the last row, and to the last column.
const atBottom = ref(false)
const atRight = ref(false)

/** A part of a column of this many pixels shows no letter, so nothing tells the viewer to scroll for it. */
const HIDDEN_MIN = 8
/** The room that closer columns can save. A table that misses more scrolls sideways. */
const TIGHT_MAX = 48
/** The width at which the columns moved together, because a few pixels were missing. 0 for the normal distance. */
const tightAt = ref(0)

/** Moves the columns together, or apart in a wider tile. True when the table has to be measured again. */
function settleColumns(box: HTMLElement): boolean {
  const before = [width.value, tightAt.value]
  width.value = box.clientWidth
  const missing = box.scrollWidth - box.clientWidth
  if (tightAt.value > 0 && box.clientWidth > tightAt.value)
    tightAt.value = 0
  // Another width can change the dates and the columns, so the decision waits for them.
  else if (tightAt.value === 0 && before[0] === box.clientWidth && box.clientWidth < TABLE_NARROW_WIDTH && missing > 0 && missing <= TIGHT_MAX)
    tightAt.value = box.clientWidth
  return before[0] !== width.value || before[1] !== tightAt.value
}

function measure(box: HTMLElement) {
  if (settleColumns(box)) {
    void nextTick(() => viewport.value === box && measure(box))
    return
  }
  scrolls.value = box.scrollWidth - box.clientWidth > HIDDEN_MIN
  // The cue takes its height from the box. Rows count as hidden only when they would not fit without the cue,
  // so that the answer does not depend on whether the cue is there for another reason.
  const cueHeight = cue.value?.offsetHeight ?? 0
  overflowsY.value = box.scrollHeight > box.clientHeight + cueHeight + 1
  atEnds(box)
}

function atEnds(box: HTMLElement) {
  atBottom.value = box.scrollTop + box.clientHeight >= box.scrollHeight - 1
  atRight.value = Math.abs(box.scrollLeft) + box.clientWidth >= box.scrollWidth - HIDDEN_MIN
}

watchEffect((cleanup) => {
  const box = viewport.value
  const table = grid.value
  if (!box || !table || typeof ResizeObserver === 'undefined')
    return
  const observer = new ResizeObserver(() => measure(box))
  observer.observe(box)
  observer.observe(table)
  const onScroll = () => atEnds(box)
  box.addEventListener('scroll', onScroll, { passive: true })
  cleanup(() => {
    observer.disconnect()
    box.removeEventListener('scroll', onScroll)
  })
}, { flush: 'post' })

// One cue for both directions, so that a screen reader reads it once. It names what is still out of sight. When
// the viewer has seen it all, it turns invisible and keeps its room, so that the table does not jump.
const rowsAhead = computed(() => overflowsY.value && !atBottom.value)
const columnsAhead = computed(() => scrolls.value && !atRight.value)
const cueIdle = computed(() => !rowsAhead.value && !columnsAhead.value)
const cueText = computed(() => {
  // An idle cue keeps the text for what overflows, but nobody sees or hears it.
  const rows = cueIdle.value ? overflowsY.value : rowsAhead.value
  const columns = cueIdle.value ? scrolls.value : columnsAhead.value
  if (rows && columns)
    return 'Scroll to see more rows and columns'
  return columns ? 'Scroll horizontally to see all columns' : 'Scroll to see more rows'
})

// A narrow tile shows the columns of `options.narrow_columns`, and a button opens the others.
const showAll = ref(false)
const narrow = computed(() => narrowColumns(tile.data('main'), tile.fields.value.columns, tile.options.value.narrow_columns, width.value))
const short = computed(() => narrow.value !== null && !showAll.value)

const model = computed(() => {
  const data = tile.data('main')
  const columns = short.value ? narrow.value?.names : tile.fields.value.columns
  return data === null ? null : buildTable(data, columns, browserLocale(), tile.options.value.column_formats, width.value).table
})
/** The styles of each heading in a narrow tile. The stylesheet uses them below 480 px. */
const rooms = computed(() => {
  const table = model.value
  return table === null ? [] : table.columns.map((_, c) => {
    const room = columnRoom(table, c)
    return 'least' in room ? { '--dash-column-least': `${room.least}ch` }
      : { '--dash-column-width': '1px', ...(room.heading > 0 ? { '--dash-column-least': `${room.heading}ch` } : { '--dash-column-wrap': 'nowrap' }) }
  })
})
watch(() => model.value?.columns.map(column => column.name).join('\n'), () => {
  tightAt.value = 0
  if (viewport.value)
    measure(viewport.value)
}, { flush: 'post' })
const moreText = computed(() => {
  const hidden = narrow.value?.hidden ?? 0
  return showAll.value ? 'Show fewer columns' : `Show ${hidden} more ${hidden === 1 ? 'column' : 'columns'}`
})

const caption = computed(() => {
  const label = tile.options.value.label
  return typeof label === 'string' ? label : ''
})
</script>

<template>
  <TileRoot>
    <div
      v-if="model !== null"
      class="dash-table-frame"
    >
      <div
        ref="viewport"
        class="dash-table"
        :data-table-horizontal-scroll="scrolls ? '' : undefined"
        :data-table-scroll="overflowsY ? '' : undefined"
        role="region"
        tabindex="0"
        :aria-describedby="(scrolls || overflowsY) && !cueIdle ? cueId : undefined"
        :aria-label="caption !== '' ? caption : 'Table'"
      >
        <table
          ref="grid"
          class="dash-table__grid"
          :class="{ 'dash-table__grid--tight': tightAt > 0 }"
        >
          <caption
            v-if="caption !== '' || narrow !== null"
            class="dash-table__caption"
            part="caption"
          >
            {{ caption }}
            <button
              v-if="narrow !== null"
              type="button"
              class="dash-table__more"
              part="columns-toggle"
              :aria-expanded="showAll"
              @click="showAll = !showAll"
            >
              {{ moreText }}
            </button>
          </caption>
          <thead part="head">
            <tr>
              <th
                v-for="(column, c) in model.columns"
                :key="column.name"
                part="header-cell"
                scope="col"
                :style="rooms[c]"
                :class="{ 'dash-table__cell--numeric': column.numeric }"
              >
                {{ column.label }}
              </th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-if="model.rows.length === 0"
              part="row"
            >
              <td
                class="dash-table__none"
                part="cell"
                :colspan="Math.max(model.columns.length, 1)"
              >
                No rows
              </td>
            </tr>
            <tr
              v-for="(row, r) in model.rows"
              :key="r"
              part="row"
            >
              <td
                v-for="(cell, c) in row"
                :key="c"
                part="cell"
                :class="{
                  'dash-table__cell--numeric': cell.numeric,
                  'dash-table__cell--none': cell.isNull,
                  'dash-table__cell--line': model.columns[c].numeric || model.columns[c].status || model.columns[c].fixed,
                }"
                :data-missing="cell.isNull ? '' : undefined"
              >
                <!-- An empty cell is a quiet dash to the eye. Assistive tools hear words. -->
                <template v-if="cell.isNull && cell.text === ''">
                  <span aria-hidden="true">–</span><span class="dash-sr-only">{{ NOT_SET_LABEL }}</span>
                </template>
                <StatusChip
                  v-else-if="cell.tone"
                  :text="cell.text"
                  :tone="cell.tone"
                />
                <time
                  v-else-if="cell.compactDate"
                  class="dash-table__date"
                  :datetime="cell.text"
                  :title="cell.text"
                ><span aria-hidden="true">{{ cell.compactDate }}</span><span class="dash-sr-only">{{ cell.text }}</span></time>
                <span
                  v-else-if="cell.exact"
                  :title="cell.exact"
                >{{ cell.text }}</span>
                <template v-else>
                  {{ cell.text }}
                </template>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <p
        v-if="scrolls || overflowsY"
        :id="cueId"
        ref="cue"
        aria-hidden="true"
        class="dash-chart__scroll-cue dash-table__scroll-cue"
        :class="{ 'dash-table__scroll-cue--idle': cueIdle }"
        data-table-scroll-cue
      >
        {{ cueText }}
      </p>
    </div>
  </TileRoot>
</template>
