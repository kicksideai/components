<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import { seriesColor } from '../lib/chart-palette'
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { loadByTagName } from '@wippy-fe/proxy'
import { TileRoot } from '@kickside/dashboards-tile-helper'
import { useDashTile } from '../use-dash-tile'
import { DRAWN_TONES, categoryColor, densePlotMinimum, hasToneByBar, readChartFields } from '../lib/chart'
import { createEarlierSeries, quietTone } from '../lib/compare'
import { joinPage } from '../lib/page-colors'
import { COMPARED_KINDS, DEFAULT_ECHARTS_PALETTE, applyEChartsTheme, buildEChartsData, buildEChartsOptions, buildRingData, buildRingOptions, colorBars, drawOpenPeriod, echartsSelection, endsOpen, labelOpenPeriod, quietSeries, readEChartsKind, validateECharts } from '../lib/echarts'
import type { EChartsClick } from '../lib/echarts'
import { useOpenLabel } from '../use-open-label'
import { useThemeColors } from '../use-theme-colors'
import ChartDataTable from './chart-data-table.vue'
import ChartViewport from './chart-viewport.vue'
import RingTotal from './ring-total.vue'
import { columnLabel } from '../lib/frame'
import { findOpenPeriod } from '../lib/open-period'
import { barValues, echartsBarValues } from '../lib/bar-values'
import { echartsPairChanges, pairChanges } from '../lib/pair-change'
import { browserLocale } from '../lib/format'
import { severityTones } from '../lib/severity'
import { readText } from '../lib/text'
import { currencyAxis } from '../lib/currency-axis'
import { echartsCategoryAxis, measureLabel, planCategoryAxis, VALUE_AXIS } from '../lib/category-axis'

const tile = useDashTile({ main: validateECharts, context: data => readText(data, 'text').error }, ['context'])
const contextText = computed(() => {
  const data = tile.data('context')
  return data === null ? null : readText(data, 'text').text
})
const root = ref<HTMLElement | null>(null)
const colors = useThemeColors(root, DEFAULT_ECHARTS_PALETTE)

const themeStyle = computed(() => colors.value ? {
  '--p-text-color': colors.value.text,
  '--p-text-muted-color': colors.value.muted,
  '--p-content-border-color': colors.value.grid,
  '--p-content-background': colors.value.surface,
} : undefined)
const seriesOrder = new Set<string>()
const earlierSeries = createEarlierSeries()
/** The names of the earlier series that this chart ever drew. They take no palette slot, also while a filter hides them. */
const earlierNames = new Set<string>()
const plotter = ref<'loading' | 'registered' | 'ready' | 'render-error' | 'failed'>('loading')
async function loadPlotter() {
  plotter.value = 'loading'
  try {
    await loadByTagName('wippy-echarts')
    plotter.value = 'registered'
  }
  catch {
    plotter.value = 'failed'
  }
}
onMounted(loadPlotter)
watch(() => tile.config.value.requestId, (requestId) => {
  if (requestId && plotter.value === 'failed')
    void loadPlotter()
})

// A missing host dependency must report an error instead of leaving an apparently ready blank tile.
watch([plotter, () => tile.inputs.value.main?.status], ([state, inputStatus]) => {
  if (state === 'render-error')
    return
  tile.setLocal(state !== 'ready' && state !== 'failed' && (!inputStatus || ['loading', 'computing', 'ready'].includes(inputStatus))
    ? { status: 'loading' }
    : state === 'failed'
      ? { status: 'error', error: { code: 'plotter_unavailable', message: 'The host could not load wippy-echarts.' } }
      : null)
}, { immediate: true })

const kind = computed(() => readEChartsKind(tile.options.value).kind)
const ring = computed(() => {
  const data = tile.data('main')
  return data === null || kind.value !== 'ring' ? null : buildRingData(data, tile.fields.value, tile.options.value).data
})
const chart = computed(() => {
  const data = tile.data('main')
  return data === null || kind.value === 'ring' ? null : buildEChartsData(data, readChartFields(tile.fields.value), tile.options.value).data
})
const label = computed(() => {
  const value = tile.options.value.label
  const fields = readChartFields(tile.fields.value)
  return typeof value === 'string' && value !== '' ? value : kind.value === 'ring' ? 'Value of total' : `${fields.y.join(', ')} by ${fields.x}`
})
const textOption = (name: string) => typeof tile.options.value[name] === 'string' ? tile.options.value[name] as string : ''
const ringValueLabel = computed(() => {
  const explicit = textOption('value_label')
  const category = tile.options.value.tones ? ring.value?.category : undefined
  return category && category !== explicit ? (explicit ? `${explicit} (${category})` : category) : explicit
})
const denominator = computed(() => ring.value
  ? `${[ring.value.valueText, ringValueLabel.value].filter(Boolean).join(' ')} / ${[ring.value.totalText, textOption('total_label')].filter(Boolean).join(' ')}` : '')
watch(() => tile.options.value.compare, () => earlierNames.clear(), { flush: 'sync' })
const earlierKeys = computed(() => earlierSeries(chart.value && COMPARED_KINDS.has(kind.value) ? chart.value.chart.datasets : [], tile.options.value.compare))
const open = computed(() => chart.value && kind.value !== 'doughnut'
  ? findOpenPeriod(chart.value.chart, tile.options.value, earlierKeys.value, { grain: tile.options.value.grain, locale: browserLocale() }) : null)
/** The name of each earlier series with the name of the present one. */
const earlier = computed(() => {
  const datasets = chart.value?.chart.datasets ?? []
  const nameOf = (key: string) => datasets.find(dataset => dataset.key === key)?.label ?? ''
  const pairs = new Map([...earlierKeys.value].map(([key, present]) => [nameOf(key), nameOf(present)]))
  pairs.forEach((_, name) => earlierNames.add(name))
  return pairs
})
// Names that come from the data (series values, slice labels) have one colour on the whole page. A chart with one name or
// with measures keeps the slot of its place among its series.
const pageVersion = ref(0)
const page = joinPage(() => root.value, () => { pageVersion.value++ })
/** The slot that the page gives to a name on this chart. */
const pageSlot = (name: string) => {
  // Reading the version makes the colours follow a change of the page map.
  void pageVersion.value
  return page.slot(name)
}
const dataNames = new Set<string>()
/** The names of the data in the order in which this chart first saw them. A filter does not remove a name. */
const pageNames = computed(() => {
  // Read the series first, so that the names of earlier series are complete.
  if (chart.value && option.value && earlier.value) {
    for (const dataset of kind.value === 'doughnut' ? [] : chart.value.chart.datasets) {
      if (dataset.category !== undefined && dataset.label === dataset.category && !earlierNames.has(dataset.label))
        dataNames.add(dataset.label)
    }
    for (const label of kind.value === 'doughnut' ? chart.value.chart.labels : [])
      dataNames.add(label)
  }
  return [...dataNames]
})
/** The palette slot of each series. A series keeps its slot for the lifetime of the tile. */
const slots = computed(() => {
  // Read the series first, so that both name lists are complete.
  if (!option.value || !earlier.value)
    return new Map<string, number>()
  const strong = [...seriesOrder].filter(name => !earlierNames.has(name))
  return new Map(strong.map((name, i) => [name, pageSlot(name) ?? i]))
})
const option = computed(() => ring.value
  ? applyEChartsTheme(buildRingOptions(ring.value, ringValueLabel.value || label.value, categoryColor(tile.options.value.tones, ring.value.category ?? (ringValueLabel.value || label.value), colors.value)), colors.value)
  : chart.value ? applyEChartsTheme(buildEChartsOptions(chart.value, kind.value, seriesOrder, tile.options.value), colors.value) : null)
watch(pageNames, names => page.names(names), { flush: 'sync', immediate: true })
onMounted(() => page.names(pageNames.value))
onBeforeUnmount(() => page.leave())
const legend = computed(() => {
  if (!chart.value || !option.value || !(option.value.legend as { show?: boolean })?.show)
    return []
  const names = kind.value === 'doughnut' ? chart.value.chart.labels : [...seriesOrder]
  return names.flatMap((name, i) => kind.value !== 'doughnut' && !chart.value?.chart.datasets.some(dataset => dataset.label === name) ? []
    : [{ name, color: plotPalette.value[i % plotPalette.value.length], dashed: kind.value !== 'bar' && quietTones.value.has(name) }])
})
const plot = ref({ width: 0, height: 0 })
const names = computed(() => chart.value && !chart.value.timeAxis && kind.value !== 'doughnut'
  ? planCategoryAxis(chart.value.chart.labels, { ...plot.value, bars: kind.value === 'bar' || kind.value === 'stacked_bar', measure: measureLabel(colors.value?.fontFamily) }) : null)
const placedOption = computed(() => {
  const grid = option.value?.grid as object | undefined
  const placed = echartsCategoryAxis({ ...drawnOption.value, ...(contextText.value && grid ? { grid: { ...grid, bottom: 18 } } : {}) }, names.value)
  if (!chart.value)
    return placed
  const measure = measureLabel(colors.value?.fontFamily)
  const finished = currencyAxis(placed, chart.value, kind.value, tile.options.value, { locale: browserLocale(), measure })
  const changes = kind.value === 'bar' && names.value?.mode === 'bars' ? pairChanges(chart.value.chart, earlierKeys.value, tile.options.value, open.value) : null
  const textColors = { quiet: colors.value?.muted ?? '', bad: colors.value?.badText || colors.value?.muted || '', surface: colors.value?.surface ?? '' }
  if (changes || kind.value !== 'bar' || chart.value.timeAxis || plot.value.width <= 0)
    return echartsPairChanges(finished, chart.value.chart, changes, plot.value, textColors, measure)
  const lying = names.value?.mode === 'bars'
  const drawnGrid = finished.grid as { left?: number, right?: number } | undefined
  const room = { width: Math.max(plot.value.width, names.value?.minWidth ?? 0), height: plot.value.height, lying, left: lying ? (names.value?.labelWidth ?? 0) + 14 : Math.max(VALUE_AXIS, (Number(drawnGrid?.left) || 0) + (Number(drawnGrid?.right) || 0)), measure, locale: browserLocale() }
  return echartsBarValues(finished, chart.value.chart, barValues(chart.value.chart, tile.options.value, room), room, textColors)
})
const openLine = computed(() => chart.value !== null && plot.value.width > 0 && endsOpen(chart.value, kind.value, open.value))
const { label: labelledOption, inLegend: openInLegend } = useOpenLabel(() => {
  if (!chart.value || !openLine.value)
    return null
  const labels = chart.value.chart.labels.length
  const least = names.value?.minWidth ?? (chart.value.timeAxis || labels > 30 ? densePlotMinimum(labels, plot.value.width) : 0)
  return labelOpenPeriod(placedOption.value, chart.value, kind.value, open.value, { width: Math.max(plot.value.width, least), height: plot.value.height }, colors.value?.muted ?? '', measureLabel(colors.value?.fontFamily))
}, () => openLine.value ? JSON.stringify([chart.value?.chart.datasets.map(({ data }) => data), plot.value.width]) : null)
/** The key of the open period: the bar that is not over, or the text alone where the chart draws no mark for it. */
const openKey = computed(() => {
  if (!open.value || (chart.value && endsOpen(chart.value, kind.value, open.value) && !openInLegend.value))
    return null
  const [only, ...more] = [...open.value.keys]
  const name = chart.value?.chart.datasets.find(({ key }) => key === only)?.label ?? ''
  const marked = openInLegend.value || kind.value === 'bar' || kind.value === 'stacked_bar'
  return { text: open.value.text, marked, color: more.length ? undefined : plotPalette.value[[...seriesOrder].indexOf(name) % plotPalette.value.length] }
})
const optionsAttr = computed(() => option.value ? JSON.stringify({ ...(labelledOption.value ?? placedOption.value),
  legend: { ...(option.value.legend as object), show: false } }) : '')
/** The option with the tone of each bar. Bars that are severities get one by default. */
const tonedOption = computed(() => {
  if (!option.value || !chart.value || !['bar', 'stacked_bar'].includes(kind.value) || !hasToneByBar(chart.value.chart))
    return option.value ?? {}
  const tones = severityTones(tile.data('main'), readChartFields(tile.fields.value).x, tile.options.value.tones)
  return colorBars(option.value, chart.value.chart.labels, name => categoryColor(tones, name, colors.value))
})
const quietTones = computed(() => {
  const base = colors.value?.palette ?? DEFAULT_ECHARTS_PALETTE
  const toned = (name: string) => chart.value?.chart.datasets.some(({ label, category }) => label === name && category !== undefined && categoryColor(tile.options.value.tones, category, colors.value))
  // Read options first so seriesOrder contains the current series.
  return new Map(!option.value ? [] : [...earlier.value].filter(([name]) => !toned(name))
    .map(([name, present]) => [name, quietTone(base[(slots.value.get(present) ?? 0) % base.length] ?? '', colors.value?.surface ?? '')]))
})
const drawnOption = computed(() => {
  const drawn = quietSeries(tonedOption.value, quietTones.value)
  const colorOf = (name: string) => plotPalette.value[[...seriesOrder].indexOf(name) % plotPalette.value.length]
  return chart.value ? drawOpenPeriod(drawn, chart.value, kind.value, open.value, colorOf, colors.value?.surface ?? '') : drawn
})
/** The tones of the author. Slices that are severities get the others when the author tones any of them. */
const sliceTones = computed(() => kind.value === 'doughnut' && tile.options.value.tones ? severityTones(tile.data('main'), readChartFields(tile.fields.value).x, tile.options.value.tones) : tile.options.value.tones)
const plotPalette = computed(() => {
  // Read options first so seriesOrder contains the current series.
  if (!option.value)
    return colors.value?.palette ?? DEFAULT_ECHARTS_PALETTE
  const base = colors.value?.palette ?? DEFAULT_ECHARTS_PALETTE
  const datasets = new Map(chart.value?.chart.datasets.map(dataset => [dataset.label, dataset.category]))
  const round = kind.value === 'doughnut'
  const labels = round ? chart.value?.chart.labels ?? [] : []
  const categories = round ? labels : [...seriesOrder].map(name => datasets.get(name))
  const names = round ? [] : [...seriesOrder]
  const plain = !tile.options.value.tones && earlier.value.size === 0 && earlierNames.size === 0
  const paged = (round ? labels : names).some(name => pageSlot(name) !== undefined)
  if ((plain && !paged) || categories.length === 0)
    return base
  const slotOf = (i: number) => round ? pageSlot(labels[i] ?? '') ?? i : slots.value.get(names[i] ?? '') ?? i
  const palette = categories.map((name, i) => (name === undefined ? undefined : categoryColor(sliceTones.value, name, colors.value))
    ?? quietTones.value.get(names[i] ?? '')?.[kind.value === 'bar' ? 'fill' : 'line']
    ?? base[slotOf(i) % base.length])
  // Series that the names do not cover keep the colours of the plain palette.
  return plain ? [...palette, ...base.slice(palette.length)] : palette
})
const paletteAttr = computed(() => JSON.stringify(plotPalette.value))

function onChartClick(event: Event) {
  if (chart.value) {
    const selected = echartsSelection(chart.value, (event as CustomEvent<EChartsClick>).detail, kind.value, seriesOrder, open.value)
    if (selected)
      tile.emitTileEvent('select', selected)
  }
}

function onChartError(event: Event) {
  plotter.value = 'render-error'
  tile.fail({ code: 'chart_error', message: (event as CustomEvent<{ message: string }>).detail.message })
}

function onChartRendered() {
  tile.clearFail()
  plotter.value = 'ready'
}
</script>

<template>
  <TileRoot>
    <figure
      ref="root"
      class="dash-chart"
      :class="{ 'dash-chart--round': kind === 'doughnut' || kind === 'ring' }"
      :data-time-chart="chart?.timeAxis && kind !== 'doughnut' ? 'true' : 'false'"
      role="group"
      :aria-label="label"
      :tabindex="tile.selectEnabled.value ? -1 : undefined"
    >
      <span
        class="dash-probe dash-probe--text"
        aria-hidden="true"
      />
      <span
        class="dash-probe dash-probe--muted"
        aria-hidden="true"
      />
      <span
        class="dash-probe dash-probe--grid"
        aria-hidden="true"
      />
      <span
        class="dash-probe dash-probe--surface"
        aria-hidden="true"
      />
      <span
        class="dash-probe dash-probe--status dash-table__status"
        data-tone="bad"
        aria-hidden="true"
      />
      <span
        v-for="tone in DRAWN_TONES"
        :key="tone"
        class="dash-probe dash-probe--tone"
        :data-tone="tone"
        aria-hidden="true"
      />
      <span
        v-for="(fallback, i) in DEFAULT_ECHARTS_PALETTE"
        :key="i"
        class="dash-probe"
        :style="{ color: fallback }"
        aria-hidden="true"
      >
        <span
          class="dash-probe"
          :class="`dash-probe--series-${i + 1}`"
          :style="{ color: seriesColor(i, fallback) }"
        />
      </span>
      <template v-if="chart !== null || ring !== null">
        <figcaption
          class="dash-chart__title"
          part="title"
        >
          {{ label }}
        </figcaption>
        <ChartViewport
          :minimum="names?.minWidth"
          :minimum-height="names?.minHeight"
          :wanted-height="names?.wanted"
          :dense-labels="chart && kind !== 'doughnut' && !names && (chart.timeAxis || chart.chart.labels.length > 30) ? chart.chart.labels.length : undefined"
          :plot-class="ring || kind === 'doughnut' ? 'dash-chart__plot--ring' : undefined"
          @measure="plot = $event"
        >
          <wippy-echarts
            v-if="plotter !== 'loading' && plotter !== 'failed' && optionsAttr !== ''"
            class="dash-chart__canvas"
            :options.attr="optionsAttr"
            :palette.attr="paletteAttr"
            :label="label"
            :style="themeStyle"
            @chart-click="onChartClick"
            @chart-error="onChartError"
            @chart-rendered="onChartRendered"
          />
          <RingTotal
            v-if="chart && kind === 'doughnut'"
            :chart="chart.chart"
            :options="tile.options.value"
          />
          <div
            v-if="ring"
            class="dash-ring__centre"
            aria-hidden="true"
          >
            <strong
              class="dash-ring__percentage"
              part="ring-value"
            >{{ ring.percentage }}</strong>
            <span
              v-if="textOption('caption')"
              class="dash-ring__caption"
              part="ring-caption"
            >{{ textOption('caption') }}</span>
          </div>
        </ChartViewport>
        <p
          v-if="contextText"
          class="dash-chart__context"
          part="context"
          data-chart-context
        >
          {{ contextText }}
        </p>
        <ul
          v-if="legend.length || openKey"
          class="dash-chart__legend"
          part="legend"
          aria-label="Chart legend"
        >
          <li
            v-for="item in legend"
            :key="item.name"
          >
            <span
              class="dash-chart__swatch"
              :class="{ 'dash-chart__swatch--dashed': item.dashed }"
              part="swatch"
              :style="{ '--dash-legend-color': item.color }"
              aria-hidden="true"
            />
            <span>{{ item.name }}</span>
          </li>
          <li
            v-if="openKey"
            class="dash-chart__open"
          >
            <span
              v-if="openKey.marked"
              class="dash-chart__swatch dash-chart__swatch--open"
              part="swatch"
              :style="{ '--dash-legend-color': openKey.color }"
              aria-hidden="true"
            />
            <span part="open-period">{{ openKey.text }}</span>
          </li>
        </ul>
        <p
          v-if="open && !openKey"
          class="dash-sr-only"
        >
          {{ open.text }}
        </p>
        <template v-if="ring">
          <p
            class="dash-ring__denominator"
            part="denominator"
            :title="`${ring.valueExact} / ${ring.totalExact}`"
          >
            {{ denominator }}
          </p>
          <div class="dash-sr-only">
            <table>
              <caption>{{ label }}</caption>
              <thead>
                <tr>
                  <th scope="col">
                    {{ ringValueLabel || 'Value' }}
                  </th>
                  <th scope="col">
                    {{ textOption('total_label') || 'Total' }}
                  </th>
                  <th scope="col">
                    Percentage
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>{{ ring.valueExact }}</td><td>{{ ring.totalExact }}</td><td>{{ ring.percentage }}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </template>
        <ChartDataTable
          v-if="chart"
          :chart="chart.chart"
          :label="label"
          :x-label="columnLabel(tile.fieldName('x'))"
          :select-fields="tile.selectFields.value"
          @select="tile.emitTileEvent('select', $event)"
        />
      </template>
    </figure>
  </TileRoot>
</template>
