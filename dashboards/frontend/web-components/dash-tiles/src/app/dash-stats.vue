<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import { computed } from 'vue'
import { TileRoot } from '@kickside/dashboards-tile-helper'
import { useDashTile } from '../use-dash-tile'
import { browserLocale } from '../lib/format'
import { kpiDelta } from '../lib/kpi'
import { isNote, noteTracks, readWords, stripNumbers, validateStats } from '../lib/stats'
import type { StatsItem } from '../lib/stats'
import DeltaChip from './delta-chip.vue'
import StatusChip from './status-chip.vue'

const tile = useDashTile({ main: (data, config) => validateStats(data, (config.options.items ?? []) as StatsItem[]) })
const heading = computed(() => typeof tile.options.value.label === 'string' ? tile.options.value.label : '')
const items = computed(() => (tile.options.value.items ?? []) as StatsItem[])
const numbers = computed(() => stripNumbers(tile.data('main'), items.value, browserLocale()))
const readings = computed(() => items.value.map((item, i) => {
  const words = readWords(tile.data('main'), item)
  const { value = null, before = null, shown } = numbers.value[i] ?? {}
  return {
    label: item.label,
    missing: words === null && value === null,
    shown: words ?? shown?.current,
    exact: words ? undefined : shown?.current.exact,
    tone: words?.tone,
    words: words !== null,
    // Yes and no are readings, and a text is something to read.
    text: words !== null && !words.tone && typeof (tile.data('main') as Record<string, unknown>)[item.field] === 'string',
    note: isNote(tile.data('main'), item),
    compared: item.previous !== undefined,
    delta: kpiDelta(value, before, item.good_direction ?? 'up', item),
    previous: shown?.previous.text,
  }
}))
/** One row for each item, as in a table, for a strip beside a table or a chart. */
const list = computed(() => tile.options.value.layout === 'list')
const style = computed(() => {
  if (list.value)
    return {}
  const columns = tile.options.value.columns
  const tracks = noteTracks(readings.value.map(item => item.note), columns)
  return { ...(columns === undefined ? {} : { '--dash-stats-columns': String(columns) }), ...(tracks ? { '--dash-stats-tracks': tracks } : {}) }
})
</script>

<template>
  <TileRoot>
    <p
      v-if="heading && tile.data('main') !== null"
      class="dash-stats__title"
      part="title"
    >
      {{ heading }}
    </p>
    <dl
      v-if="tile.data('main') !== null"
      class="dash-stats"
      part="list"
      :aria-label="heading || undefined"
      :class="{ 'dash-stats--list': list, 'dash-stats--columns': !list && tile.options.value.columns !== undefined, 'dash-stats--note': '--dash-stats-tracks' in style }"
      :style="style"
    >
      <div
        v-for="(item, index) in readings"
        :key="index"
        class="dash-stats__item"
        :class="{ 'dash-stats__item--note': item.note }"
        part="item"
      >
        <dt part="label">
          {{ item.label }}
        </dt>
        <dd
          part="value"
          :class="{ 'dash-stats__text': item.words, 'dash-stats__prose': item.text }"
          :title="item.exact"
          :data-missing="item.missing ? '' : undefined"
        >
          <StatusChip
            v-if="item.tone"
            :text="item.shown?.text ?? ''"
            :tone="item.tone"
          />
          <template v-else>
            {{ item.shown?.text }}
          </template>
        </dd>
        <dd
          v-if="item.compared"
          class="dash-stats__change"
        >
          <DeltaChip
            v-if="item.delta"
            :delta="item.delta"
            :previous="item.previous"
          />
          <span
            v-else
            part="delta"
          >Change unavailable</span>
        </dd>
      </div>
    </dl>
  </TileRoot>
</template>
