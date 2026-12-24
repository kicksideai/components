<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import { computed } from 'vue'
import Button from 'primevue/button'
import type { ChartData } from '../lib/chart'
import { chartTable, xValue } from '../lib/chart'
import { MISSING_LABEL, browserLocale, formatNumber } from '../lib/format'
import type { NumericCell } from '../lib/frame'

const props = defineProps<{
  chart: ChartData
  label: string
  xLabel: string
  selectFields: string[]
}>()
const emit = defineEmits<{
  select: [detail: { x: string, series: string, value: NumericCell }]
}>()
const table = computed(() => chartTable(props.chart))
const selectionMode = computed(() => props.selectFields.length === 0 ? null
  : props.selectFields.every(field => field === 'series') ? 'series'
    : props.selectFields.every(field => field === 'x') ? 'x' : 'cell')
// Grouped actions use the first observed cell, never a padded null or a plotted float.
const seriesPoints = computed(() => props.chart.datasets.map((dataset) => {
  const index = dataset.exact.findIndex(value => value !== null)
  const x = props.chart.labels[index]
  const value = dataset.exact[index]
  return x === undefined || value === null || value === undefined ? null : { x: xValue(props.chart, x), series: dataset.field ?? dataset.label, value }
}))
const rowPoints = computed(() => table.value.rows.map((row) => {
  const index = row.values.findIndex(value => value !== null)
  const dataset = props.chart.datasets[index]
  const value = row.values[index]
  return !dataset || value === null || value === undefined ? null : { x: xValue(props.chart, row.label), series: dataset.field ?? dataset.label, value }
}))
const locale = browserLocale()
const number = (value: NumericCell | null) => value === null ? MISSING_LABEL : formatNumber(value, locale)

function escape(event: KeyboardEvent) {
  const figure = (event.currentTarget as HTMLElement).closest('figure')
  figure?.focus()
}
</script>

<template>
  <div
    class="dash-chart-data dash-sr-only"
    @keydown.esc.stop.prevent="escape"
  >
    <table class="dash-chart-data__table">
      <caption>{{ label }}</caption>
      <thead>
        <tr>
          <th scope="col">
            <span>{{ xLabel }}</span>
          </th>
          <th
            v-for="(name, i) in table.head"
            :key="i"
            scope="col"
          >
            <span>{{ name }}</span>
            <Button
              v-if="selectionMode === 'series' && seriesPoints[i]"
              type="button"
              class="dash-chart-data__filter"
              size="small"
              outlined
              :label="`Filter by ${name}`"
              @click="emit('select', seriesPoints[i]!)"
            />
          </th>
        </tr>
      </thead>
      <tbody>
        <tr
          v-for="(row, i) in table.rows"
          :key="i"
        >
          <th scope="row">
            <span>{{ row.label }}</span>
            <Button
              v-if="selectionMode === 'x' && rowPoints[i]"
              type="button"
              class="dash-chart-data__filter"
              size="small"
              outlined
              :label="`Filter by ${row.label}`"
              @click="emit('select', rowPoints[i]!)"
            />
          </th>
          <td
            v-for="(value, n) in row.values"
            :key="n"
          >
            <span>{{ number(value) }}</span>
            <Button
              v-if="selectionMode === 'cell' && value !== null"
              type="button"
              class="dash-chart-data__filter"
              size="small"
              outlined
              :label="`Filter by ${row.label}${chart.datasets.length > 1 ? `, ${chart.datasets[n]!.label}` : ''}`"
              @click="emit('select', { x: xValue(chart, row.label), series: chart.datasets[n]!.field ?? chart.datasets[n]!.label, value })"
            />
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
