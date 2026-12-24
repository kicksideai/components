<!-- SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0 -->
<script setup lang="ts">
import { seriesColor } from '../lib/chart-palette'
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { loadByTagName } from '@wippy-fe/proxy'
import { TileRoot } from '@kickside/dashboards-tile-helper'
import { useDashTile } from '../use-dash-tile'
import { useOpenLabel } from '../use-open-label'
import { useThemeColors } from '../use-theme-colors'
import { createEarlierSeries } from '../lib/compare'
import { joinPage } from '../lib/page-colors'
import ChartDataTable from './chart-data-table.vue'
import ChartViewport from './chart-viewport.vue'
import RingTotal from './ring-total.vue'
import { chartCategoryAxis, measureLabel, planCategoryAxis, VALUE_AXIS } from '../lib/category-axis'
import { axisTexts, chartCurrencyAxis, plotScale } from '../lib/currency-axis'
import { browserLocale } from '../lib/format'
import { columnLabel } from '../lib/frame'
import { numberGroup } from '../lib/number-style'
import { chartOpenLabel, chartPlotArea, placeOpenLabel } from '../lib/open-label'
import { findOpenPeriod } from '../lib/open-period'
import { barValues, chartBarValues } from '../lib/bar-values'
import { chartPairChanges, pairChanges } from '../lib/pair-change'
import { orderCategories, severityTones } from '../lib/severity'
import {
  buildChartData,
  buildChartOptions,
  chartTotal,
  createColorSlots,
  DEFAULT_CHART_PALETTE,
  DRAWN_TONES,
  chartLabel,
  exactValue,
  hasToneByBar,
  isRoundKind,
  plotData,
  readChartFields,
  readChartKind,
  seriesName,
  xValue,
  validateChart,
} from '../lib/chart'

// The helper reads the data, follows slow results and reports render-state. This tile builds the
// Chart.js data, hands it to <wippy-chartjs> and turns a click on a data element into `select`.
// A frame without the mapped fields, or an unsupported `options.kind`, becomes an error before `ready`.
const tile = useDashTile({ main: validateChart })

const root = ref<HTMLElement | null>(null)
const colors = useThemeColors(root)

const earlierSeries = createEarlierSeries()

// <wippy-chartjs> comes from the hub module wippy-swiss/chartjs.
const plotter = ref<'loading' | 'ready' | 'failed'>('loading')
onMounted(async () => {
  try {
    await loadByTagName('wippy-chartjs')
    plotter.value = 'ready'
  }
  catch {
    plotter.value = 'failed'
  }
})

const kind = computed(() => readChartKind(tile.options.value).kind)

/** The kinds that draw one slice for each category. */
const slices = computed(() => ['pie', 'doughnut', 'polarArea'].includes(kind.value))

const mapped = computed(() => {
  const data = tile.data('main')
  const fields = readChartFields(tile.fields.value)
  return data === null ? null : buildChartData(orderCategories(data, fields.x, tile.options.value.order, slices.value || kind.value === 'bar'), fields, data)
})

const chart = computed(() => mapped.value?.chart ?? null)

/** The tones of the author. Bars that are severities get one by default, and slices when the author tones any of them. */
const tones = computed(() => chart.value && hasToneByBar(chart.value) && (kind.value === 'bar' || (slices.value && tile.options.value.tones))
  ? severityTones(tile.data('main'), readChartFields(tile.fields.value).x, tile.options.value.tones) : tile.options.value.tones)

const label = computed(() => {
  const value = tile.options.value.label
  return typeof value === 'string' && value !== '' ? value : 'Chart'
})

// Known limit: Chart.js draws and labels a point from the plotted number, so its tooltips show a decimal as the
// float that was plotted (12345678901234567890 shows as 12345678901234567000). The text alternative and the
// emitted event keep the exact cell. Chart options travel as JSON, so a tooltip callback cannot be set.
const earlier = computed(() => earlierSeries(chart.value?.datasets ?? [], tile.options.value.compare))

// Names that come from the data (series values, slice labels) have one colour on the whole page. A chart with one name or
// with measures keeps its own slots in the order in which it first drew them.
const ownSlot = createColorSlots()
const pageVersion = ref(0)
const page = joinPage(() => root.value, () => { pageVersion.value++ })
const seen = new Set<string>()
const named = computed(() => {
  const keys = new Map<string, string>()
  for (const label of slices.value ? chart.value?.labels ?? [] : []) {
    seen.add(label)
    keys.set(`slice:${label}`, label)
  }
  for (const dataset of slices.value ? [] : chart.value?.datasets ?? []) {
    // An earlier period follows the colour of the present one and takes no name.
    if (dataset.category !== undefined && dataset.label === dataset.category && !earlier.value.has(dataset.key)) {
      seen.add(dataset.label)
      keys.set(`dataset:${dataset.key}`, dataset.label)
    }
  }
  return { names: [...seen], keys }
})
watch(() => named.value.names, names => page.names(names), { flush: 'sync', immediate: true })
onMounted(() => page.names(named.value.names))
onBeforeUnmount(() => page.leave())
const colorSlot = (key: string) => {
  // Reading the version makes the colours follow a change of the page map.
  void pageVersion.value
  const name = named.value.keys.get(key)
  return (name === undefined ? undefined : page.slot(name)) ?? ownSlot(key)
}
const open = computed(() => chart.value && (kind.value === 'bar' || kind.value === 'line') ? findOpenPeriod(chart.value, tile.options.value, earlier.value, { locale: browserLocale() }) : null)
const plotted = computed(() => chart.value && colors.value ? plotData(chart.value, kind.value, colors.value, colorSlot, tones.value, earlier.value, open.value) : null)
const dataAttr = computed(() => plotted.value ? JSON.stringify(plotted.value) : '')
const showValues = computed(() => tile.options.value.size === 'values')
const unit = computed(() => typeof tile.options.value.unit === 'string' ? tile.options.value.unit : '')
const total = computed(() => chart.value ? chartTotal(chart.value.datasets[0]?.exact ?? []) : null)
const writeReading = computed(() => numberGroup((chart.value?.datasets[0]?.exact ?? []).filter(value => value !== null), tile.options.value, browserLocale()))
const reading = (value: number | string | null) => value === null ? { text: 'No value' } : writeReading.value(value)
const legend = computed(() => {
  if (!chart.value || !plotted.value || !colors.value)
    return []
  if (slices.value) {
    const palette = plotted.value.datasets[0]?.backgroundColor as string[]
    const values = chart.value.datasets[0]?.exact ?? []
    return chart.value.labels.map((name, i) => ({ name, color: palette?.[i], value: values[i] ?? null, dashed: false }))
  }
  return chart.value.datasets.length > 1 || isRoundKind(kind.value)
    ? chart.value.datasets.map((dataset, i) => ({ name: dataset.label, color: String([plotted.value?.datasets[i]?.[kind.value === 'bar' ? 'backgroundColor' : 'borderColor'] ?? ''].flat()[0]), value: null, dashed: plotted.value?.datasets[i]?.borderDash !== undefined })) : []
})
const plot = ref({ width: 0, height: 0 })
const names = computed(() => chart.value && !mapped.value?.timeAxis && ['bar', 'line'].includes(kind.value)
  ? planCategoryAxis(chart.value.labels, { ...plot.value, bars: kind.value === 'bar', measure: measureLabel(colors.value?.fontFamily) }) : null)
const plotMinimum = computed(() => names.value ? names.value.minWidth
  : ['bar', 'line'].includes(kind.value) && (chart.value?.labels.length ?? 0) > 30 ? 500 : 0)
const style = computed(() => ({ values: chart.value?.datasets.flatMap(dataset => dataset.exact) ?? [], style: tile.options.value }))
/** A line that ends before a hollow point: the fixed value axis, and the size of the plot between the axes. */
const openLine = computed(() => {
  if (!chart.value || !open.value || !colors.value || kind.value !== 'line' || plot.value.width === 0)
    return null
  const values = chart.value.datasets.map(dataset => dataset.data)
  const scale = plotScale(values, plot.value.height)
  const measure = measureLabel(colors.value.fontFamily)
  const size = { width: Math.max(plot.value.width, plotMinimum.value), height: plot.value.height }
  return scale && { values, scale, measure, area: chartPlotArea(size, { plan: names.value, labels: plotted.value?.labels ?? [], texts: axisTexts(scale, style.value.values, style.value.style, browserLocale()), measure }) }
})
const { label: openLabel, inLegend: openInLegend } = useOpenLabel(() => {
  if (!chart.value || !open.value || !openLine.value)
    return null
  const { values, scale, area, measure } = openLine.value
  const { index, keys, text } = open.value
  const count = chart.value.labels.length
  return placeOpenLabel(text, {
    index, values, scale, area, open: chart.value.datasets.flatMap(({ key }, i) => keys.has(key) ? [i] : []),
    xs: chart.value.labels.map((_, i) => names.value ? (i + 0.5) / count : i / Math.max(1, count - 1)),
  }, measure)
}, () => openLine.value && JSON.stringify([openLine.value.values, plot.value.width]))
/** The key of the open period: the bar that is not over, or the point whose text has no place in the plot. */
const openKey = computed(() => {
  if (!open.value || !(kind.value === 'bar' || openInLegend.value))
    return null
  const [only, ...more] = [...open.value.keys]
  const line = plotted.value?.datasets[chart.value?.datasets.findIndex(({ key }) => key === only) ?? -1]?.borderColor
  return { text: open.value.text, color: more.length ? undefined : Array.isArray(line) ? String(line[open.value.index]) : line as string | undefined }
})
/** The change of each pair of bars that lie down. */
const changes = computed(() => chart.value && names.value?.mode === 'bars' ? pairChanges(chart.value, earlier.value, tile.options.value, open.value) : null)
const changeColors = computed(() => ({ quiet: colors.value?.muted ?? '', bad: colors.value?.badText || colors.value?.muted || '', surface: colors.value?.surface ?? '' }))
/** The room of the value texts of bars. The names of lying bars have 3 px on both sides and a tick of 8 px. */
const barRoom = computed(() => {
  const lying = names.value?.mode === 'bars'
  return { width: Math.max(plot.value.width, plotMinimum.value), height: plot.value.height, lying, left: lying ? (names.value?.labelWidth ?? 0) + 14 : VALUE_AXIS, measure: measureLabel(colors.value?.fontFamily), locale: browserLocale() }
})
const values = computed(() => chart.value && kind.value === 'bar' && plot.value.width > 0 ? barValues(chart.value, tile.options.value, barRoom.value) : null)
const optionsAttr = computed(() => {
  if (!chart.value || !colors.value)
    return ''
  const base = chartCategoryAxis(buildChartOptions(kind.value, chart.value.datasets.length, colors.value, tile.sizeClass.value, style.value), names.value)
  const labelled = chartOpenLabel(base, openLabel.value, openLine.value?.scale ?? null, openLine.value?.area.width ?? 0, colors.value.surface)
  const option = changes.value ? chartPairChanges(labelled, chart.value, changes.value, plot.value.width, barRoom.value.left, changeColors.value, barRoom.value.measure)
    : chartBarValues(labelled, chart.value, values.value, barRoom.value, changeColors.value)
  const finished = chartCurrencyAxis(option, chart.value, tile.options.value, plot.value, browserLocale())
  return JSON.stringify({ ...finished, plugins: { ...(option.plugins as object), legend: { display: false } } })
})

interface ChartClick {
  label: string
  datasetLabel: string
  value: unknown
}

function onChartClick(event: Event) {
  const detail = (event as CustomEvent<ChartClick>).detail
  // The event carries the cell as it came (a decimal keeps its exact text), not the plotted float.
  const x = chart.value ? chartLabel(chart.value, kind.value, detail.label) : detail.label
  const value = chart.value ? exactValue(chart.value, x, detail.datasetLabel, detail.value) : detail.value
  tile.emitTileEvent('select', { x: chart.value ? xValue(chart.value, x) : x, series: chart.value ? seriesName(chart.value, detail.datasetLabel) : detail.datasetLabel, value })
}
</script>

<template>
  <TileRoot>
    <figure
      ref="root"
      class="dash-chart dash-chart--chartjs"
      :class="{ 'dash-chart--round': kind === 'doughnut' }"
      :data-time-chart="mapped?.timeAxis && !isRoundKind(kind) ? 'true' : 'false'"
      role="group"
      :aria-label="label"
      :tabindex="tile.selectEnabled.value ? -1 : undefined"
    >
      <span class="dash-probe dash-probe--text" />
      <span class="dash-probe dash-probe--muted" />
      <span class="dash-probe dash-probe--grid" />
      <span class="dash-probe dash-probe--surface" />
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
        v-for="(fallback, i) in DEFAULT_CHART_PALETTE"
        :key="i"
        class="dash-probe"
        :style="{ color: fallback }"
        aria-hidden="true"
      >
        <span
          class="dash-probe"
          :class="`dash-probe--series-${i + 1}`"
          :style="{
            color: seriesColor(i, fallback),
            backgroundColor: 'color-mix(in srgb, currentColor calc(clamp(0, var(--dash-chart-fill-opacity, 0.16), 1) * 100%), transparent)',
          }"
        />
      </span>
      <template v-if="chart !== null">
        <figcaption
          class="dash-chart__title"
          part="title"
        >
          {{ label }}
        </figcaption>
        <ChartViewport
          :minimum="plotMinimum"
          :minimum-height="names?.minHeight"
          :wanted-height="names?.wanted"
          :plot-class="kind === 'doughnut' ? 'dash-chart__plot--ring' : undefined"
          @measure="plot = $event"
        >
          <wippy-chartjs
            v-if="plotter === 'ready' && optionsAttr !== ''"
            class="dash-chart__canvas"
            :type.attr="kind"
            :data.attr="dataAttr"
            :options.attr="optionsAttr"
            @chart-click="onChartClick"
          />
          <RingTotal
            v-if="kind === 'doughnut'"
            :chart="chart"
            :options="tile.options.value"
          />
        </ChartViewport>
        <ul
          v-if="legend.length || openKey"
          class="dash-chart__legend"
          part="legend"
          :class="{ 'dash-chart__legend--values': showValues }"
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
            <strong
              v-if="showValues"
              :title="reading(item.value).exact"
            >{{ reading(item.value).text }}</strong>
          </li>
          <li
            v-if="openKey"
            class="dash-chart__open"
          >
            <span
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
        <p
          v-if="showValues && kind !== 'doughnut'"
          class="dash-chart__total"
          part="total"
          :title="reading(total).exact"
        >
          Total {{ reading(total).text }}{{ unit }}
        </p>
        <ChartDataTable
          :chart="chart"
          :label="label"
          :x-label="columnLabel(tile.fieldName('x'))"
          :select-fields="tile.selectFields.value"
          @select="tile.emitTileEvent('select', $event)"
        />
      </template>
    </figure>
  </TileRoot>
</template>
