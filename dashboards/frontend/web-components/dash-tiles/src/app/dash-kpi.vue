<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import { computed, ref } from 'vue'
import { TileRoot, mappedField } from '@kickside/dashboards-tile-helper'
import { useDashTile } from '../use-dash-tile'
import { useFitText } from '../use-fit-text'
import { browserLocale } from '../lib/format'
import { kpiDelta, liveClaim, readKpi, readingAffix, showComparison } from '../lib/kpi'
import { DEFAULT_CHART_PALETTE } from '../lib/chart'
import { seriesColor } from '../lib/chart-palette'
import { showPair } from '../lib/number-style'
import { openBucket } from '../lib/open-period'
import { readTrend, trendEnds, trendShape, trendText } from '../lib/trend'
import { columnLabel } from '../lib/frame'
import { detailGrid } from '../lib/detail-grid'
import { stripNumbers } from '../lib/stats'
import type { StatsItem } from '../lib/stats'
import DeltaChip from './delta-chip.vue'

// The helper reads the data, follows slow results and reports render-state. This tile only renders.
// A frame without a numeric value field becomes an error before `ready` is reported.
const tile = useDashTile({
  main: (data, config) => {
    const names = [mappedField(config.fields, 'value')]
    if ('previous' in config.fields)
      names.push(mappedField(config.fields, 'previous'))
    for (const item of (config.options.details ?? []) as StatsItem[])
      names.push(item.field, ...(item.previous === undefined ? [] : [item.previous]))
    return names.map(name => readKpi(data, name).error).find(Boolean) ?? null
  },
  trend: (data, config) => readTrend(data, config.fields).error,
}, ['trend'])

const reading = computed(() => {
  const data = tile.data('main')
  return data === null ? null : readKpi(data, tile.fieldName('value'))
})

const options = computed(() => tile.options.value)
const text = (key: string) => typeof options.value[key] === 'string' ? options.value[key] as string : ''
const previousField = computed(() => 'previous' in tile.fields.value ? tile.fieldName('previous') : null)
const previous = computed(() => {
  const data = tile.data('main')
  return data === null || previousField.value === null ? null : readKpi(data, previousField.value).value
})
const delta = computed(() => kpiDelta(reading.value?.value ?? null, previous.value, options.value.good_direction ?? 'up', options.value))
const shown = computed(() => reading.value === null || reading.value.value === null ? null : showPair(reading.value.value, previous.value, options.value, browserLocale()).current)
const sign = computed(() => options.value.signed === true && reading.value !== null && reading.value.value !== null && !String(reading.value.value).startsWith('-') && /[1-9]/.test(String(reading.value.value)) ? '+' : '')
const style = computed(() => ({ ...options.value, prefix: text('prefix'), unit: text('unit'), signed: false }))
const compared = computed(() => showComparison(reading.value?.value ?? null, previous.value, style.value, browserLocale()))
const baseline = computed(() => compared.value.previous)
const claim = computed(() => liveClaim(options.value.claim, delta.value, compared.value.current.text, baseline.value.text))
const caption = computed(() => claim.value || text('caption'))
const details = computed(() => {
  const items = (options.value.details ?? []) as StatsItem[]
  const numbers = stripNumbers(tile.data('main'), items, browserLocale())
  return items.flatMap((item, i) => {
    const number = numbers[i]
    return number ? [{ label: item.label, ...number.shown, compared: item.previous !== undefined, delta: kpiDelta(number.value, number.before, item.good_direction ?? 'up', item) }] : []
  })
})
const grid = computed(() => {
  const { track, basis, size } = detailGrid(details.value.map(item => item.current.text), text('size') === 'hero')
  return { '--dash-kpi-detail-track': track, '--dash-kpi-detail-basis': basis, '--dash-kpi-detail-size': size }
})

// The trend is an extra: the number never waits for it. A first read that is still running keeps the room of the line.
const trend = computed(() => {
  const { points, measure = '' } = readTrend(tile.data('trend'), tile.fields.value)
  const open = points && options.value.open_period !== false ? openBucket(points.map(point => point.name), { locale: browserLocale() }) : null
  const ends = open !== null && open.index === (points?.length ?? 0) - 1 && points?.[open.index]?.value !== null
  const shape = points && trendShape(points, ends)
  const range = points ? trendEnds(points, browserLocale()) : []
  // The text of a period that is not over stands below the line in place of its date. In the plot it would cross the area.
  return points && shape ? { ...shape, ends, label: text('trend_label') || columnLabel(measure), range: ends ? [...range.slice(0, -1), open.text] : range, text: [trendText(points, style.value, browserLocale()), ...(ends ? [open.text] : [])].join(', ') } : null
})
const trendPending = computed(() => {
  const input = tile.inputs.value.trend
  return input !== undefined && tile.data('trend') === null && ['loading', 'computing'].includes(input.status)
})

// A card never cuts its number: a number that is too long for the card gets a smaller size.
const number = ref<HTMLElement | null>(null)
const numberHeight = ref(0)
useFitText(number, () => [shown.value?.text, sign.value, text('prefix'), text('unit'), text('size'), options.value.hero_size], (el) => { numberHeight.value = el.offsetHeight })
/** The details of a wide lead card stand beside its number: below the lines of the title, at half the height of the number. */
const place = computed(() => ({
  '--dash-kpi-titles': String(['eyebrow', 'label'].filter(text).length),
  ...(typeof options.value.hero_size === 'number' ? { '--dash-kpi-hero-size': `${options.value.hero_size}px` } : {}),
  ...(numberHeight.value > 0 ? { '--dash-kpi-number': `${numberHeight.value}px` } : {}),
}))
</script>

<template>
  <TileRoot>
    <div
      v-if="reading !== null"
      class="dash-kpi"
      :class="[`dash-kpi--${text('size') || 'default'}`, { 'dash-kpi--zones': details.length || trend || trendPending }]"
      :style="place"
    >
      <!-- The small line is the label of a card that has no other one. -->
      <p
        v-if="text('eyebrow')"
        class="dash-kpi__label dash-kpi__eyebrow"
        :part="text('label') ? 'eyebrow' : 'label'"
      >
        {{ text('eyebrow') }}
      </p>
      <p
        v-if="text('label')"
        class="dash-kpi__label"
        part="label"
      >
        {{ text('label') }}
      </p>
      <p
        ref="number"
        class="dash-kpi__value"
        part="value"
        :title="shown?.exact"
        :class="{
          'dash-kpi__value--none': shown === null,
          'dash-kpi__value--affixed': shown !== null && (text('prefix') || text('unit')),
        }"
        :data-missing="shown === null ? '' : undefined"
      >
        <template v-if="shown !== null">
          <span
            v-if="sign"
            class="dash-kpi__sign"
          >{{ sign }}</span><span
            v-if="text('prefix')"
            class="dash-kpi__affix"
          >{{ readingAffix(text('prefix'), 'prefix') }}</span><span>{{ shown.text }}</span><span
            v-if="text('unit')"
            class="dash-kpi__affix"
          >{{ readingAffix(text('unit'), 'unit') }}</span>
        </template>
        <template v-else>
          No value
        </template>
      </p>
      <div
        v-if="previousField !== null"
        class="dash-kpi__comparison"
      >
        <DeltaChip
          v-if="delta"
          :delta="delta"
        />
        <span
          v-else
          class="dash-kpi__baseline"
          part="baseline"
        >Change unavailable</span>
        <p
          class="dash-kpi__baseline"
          part="baseline"
        >
          {{ text('baseline_label') || 'Previous' }}: <span :title="baseline.exact">{{ baseline.text }}</span>
        </p>
      </div>
      <p
        v-if="caption"
        class="dash-kpi__caption"
        part="caption"
        :data-claim="claim ? delta?.direction : undefined"
      >
        {{ caption }}
      </p>
      <div
        v-if="details.length || trend || trendPending"
        class="dash-kpi__side"
      >
        <div
          v-if="trend"
          class="dash-kpi__course"
        >
          <p
            class="dash-kpi__trend-label"
            part="trend-label"
          >
            {{ trend.label }}
          </p>
          <div
            class="dash-kpi__trend"
            part="trend"
            role="img"
            :aria-label="trend.text"
            :style="{ color: seriesColor(0, DEFAULT_CHART_PALETTE[0]) }"
          >
            <svg
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              aria-hidden="true"
              focusable="false"
            >
              <path
                class="dash-kpi__trend-area"
                :d="trend.area"
              />
              <path
                class="dash-kpi__trend-line"
                :d="trend.line"
              />
            </svg>
            <span
              class="dash-kpi__trend-point"
              :class="{ 'dash-kpi__trend-point--open': trend.ends }"
              :style="{ insetInlineStart: `${trend.last.x}%`, insetBlockStart: `${trend.last.y}%` }"
            />
          </div>
          <p
            class="dash-kpi__trend-range"
            part="trend-range"
          >
            <span
              v-for="(end, index) in trend.range"
              :key="index"
              :part="trend.ends && index === trend.range.length - 1 ? 'open-period' : undefined"
            >{{ end }}</span>
          </p>
        </div>
        <div
          v-else-if="trendPending"
          class="dash-kpi__course"
          aria-hidden="true"
        >
          <p class="dash-kpi__trend-label">
            {{ text('trend_label') || '\u00A0' }}
          </p>
          <div class="dash-kpi__trend" />
          <p class="dash-kpi__trend-range">
            &nbsp;
          </p>
        </div>
        <dl
          v-if="details.length"
          class="dash-kpi__details"
          part="details"
          :class="{ 'dash-kpi__details--many': details.length > 2 }"
          :style="grid"
        >
          <div
            v-for="(item, index) in details"
            :key="index"
          >
            <dt>{{ item.label }}</dt>
            <dd :title="item.current.exact">{{ item.current.text }}</dd>
            <dd
              v-if="item.compared"
              class="dash-kpi__change"
            >
              <DeltaChip
                v-if="item.delta"
                :delta="item.delta"
                :previous="item.previous.text"
              />
              <span
                v-else
                part="delta"
              >Change unavailable</span>
            </dd>
          </div>
        </dl>
      </div>
    </div>
  </TileRoot>
</template>
