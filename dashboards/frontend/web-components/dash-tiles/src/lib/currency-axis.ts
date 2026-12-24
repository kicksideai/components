// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import type { ChartData } from './chart.ts'
import type { EChartsData, EChartsKind } from './echarts.ts'
import { largest, smallest } from './extent.ts'
import { browserLocale } from './format.ts'
import type { NumericCell } from './frame.ts'
import { axisNumberFormat, readNumberStyle } from './number-style.ts'
import type { NumberStyle } from './number-style.ts'

/** The space between a label and the plot, in px. */
const LABEL_GAP = 8
const STEPS = [1, 2, 2.5, 5, 10]

/** The decimals at which a text has every digit of a round step. Every browser takes so many. */
const ALL_DECIMALS = 20

export interface Scale { min: number, max: number, step: number }

function ticksOf({ min, max, step }: Scale): number[] {
  return Array.from({ length: Math.round((max - min) / step) + 1 }, (_, i) => Number(((Math.round(min / step) + i) * step).toPrecision(12)))
}

/** Does this format write every tick in full? Then no two lines have the same label. The language decides too: "1.25L" is "125K". */
function writesAll(format: Intl.NumberFormatOptions, ticks: readonly number[], locale: string | undefined): boolean {
  const [shown, full] = [format.maximumFractionDigits, ALL_DECIMALS].map(most => new Intl.NumberFormat(locale, { ...format, minimumFractionDigits: 0, maximumFractionDigits: most }))
  return ticks.every(tick => shown!.format(tick) === full!.format(tick))
}

/**
 * The finished labels of a value axis. Each label has the decimals that its step needs, also when the author asks for fewer:
 * a line at 2.5 never reads "$3". An amount in full shows its cents: "$2.50".
 */
export function axisTexts(scale: Scale, values: Array<NumericCell | null>, raw: NumberStyle, locale?: string): string[] {
  const style = readNumberStyle(raw)
  const { minimumFractionDigits: _min, maximumFractionDigits: _max, ...base } = axisNumberFormat(values, raw) ?? {}
  const ticks = ticksOf(scale)
  let digits = 0
  while (digits < ALL_DECIMALS && !writesAll({ ...base, maximumFractionDigits: digits }, ticks, locale))
    digits++
  const cents = style.decimals === null && digits > 0 && base.style === 'currency' && base.notation !== 'compact'
  const most = Math.max(digits, style.decimals ?? 0, cents ? 2 : 0)
  const numbers = new Intl.NumberFormat(locale, { ...base, minimumFractionDigits: cents ? most : style.decimals ?? 0, maximumFractionDigits: most })
  return ticks.map(tick => numbers.format(tick))
}

/** The formats of the labels that the ECharts element writes itself. It has one decimal for both, and takes no function. */
const ELEMENT_FORMATS: Record<string, Intl.NumberFormatOptions> = {
  compact: { notation: 'compact', maximumFractionDigits: 1 },
  percent: { style: 'percent', maximumFractionDigits: 1 },
}

/** Can the element write every label of these steps? `axis` is the value axis of an ECharts option. */
export function writesSteps(axis: { axisLabel?: unknown }, locale = browserLocale()): (scale: Scale) => boolean {
  const format = ELEMENT_FORMATS[(axis.axisLabel as { formatter?: { $format?: string } } | undefined)?.formatter?.$format ?? '']
  return scale => !format || writesAll(format, ticksOf(scale), locale)
}

/** Round steps that hold the values and zero, or null when all values are zero. `fits` refuses steps that the labels cannot show. */
export function niceScale(low: number, high: number, parts: number, fits: (scale: Scale) => boolean = () => true): Scale | null {
  const bottom = Math.min(0, low)
  const top = Math.max(0, high)
  const raw = (top - bottom) / parts
  if (!Number.isFinite(raw) || raw <= 0)
    return null
  const power = 10 ** Math.floor(Math.log10(raw))
  const scales = [1, 10, 100].flatMap(more => STEPS.map(size => size * more * power)).filter(step => step >= raw * (1 - 1e-9))
    .map(step => ({ min: Math.floor(bottom / step + 1e-9) * step || 0, max: Math.ceil(top / step - 1e-9) * step || 0, step }))
  return scales.find(fits) ?? scales[0] ?? null
}

function extent(data: EChartsData, kind: EChartsKind): [number, number] {
  let low = 0
  let high = 0
  const stacked = kind === 'stacked_bar' || kind === 'stacked_area'
  for (const row of data.chart.labels.keys()) {
    const values = data.chart.datasets.map(dataset => dataset.data[row] ?? 0)
    const sum = (sign: number) => values.filter(value => value * sign > 0).reduce((total, value) => total + value, 0)
    low = Math.min(low, stacked ? sum(-1) : smallest(values))
    high = Math.max(high, stacked ? sum(1) : largest(values))
  }
  return [low, high]
}

type Axis = Record<string, unknown> & { axisLabel?: Record<string, unknown>, splitNumber?: number }

/**
 * Below this range, in units of its format, the element has steps that need two decimals, and it writes only one. The range has
 * at most five parts, so from here on a step is 0.1 or more.
 */
const ELEMENT_RANGE = 0.5

/**
 * The option with finished labels on the value axis, for example "$400K". The chart element has no format for a currency, no
 * room for long numbers in full and at most one decimal, and it takes no function. In these cases the value axis gets fixed
 * steps and hides its labels, and a second axis without a series carries the finished texts. This is the last step, because
 * bars that lie down swap the axes.
 */
export function currencyAxis(option: Record<string, unknown>, data: EChartsData, kind: EChartsKind, options: Record<string, unknown>, text: { locale?: string, measure: (text: string) => number }): Record<string, unknown> {
  const style = readNumberStyle(options)
  const name = ['xAxis', 'yAxis'].find(key => (option[key] as Axis | undefined)?.type === 'value')
  const values = name && option[name] as Axis
  const [low, high] = extent(data, kind)
  const percent = style.format === 'percent'
  const finished = percent ? high - low < ELEMENT_RANGE / 100 : style.currency !== null || options.format === 'number' || high - low < ELEMENT_RANGE
  const scale = values && finished ? niceScale(low, high, values.splitNumber ?? 4) : null
  if (!name || !values || !scale)
    return option
  const labels = axisTexts(scale, data.chart.datasets.flatMap(dataset => dataset.exact), { ...options, format: percent || options.format === 'number' ? options.format : 'compact' }, text.locale)
  const { formatter: _formatter, width: _width, overflow: _overflow, ...label } = values.axisLabel ?? {}
  const across = name === 'yAxis'
  const grid = option.grid as { left?: number } | undefined
  return {
    ...option,
    [name]: [
      { ...values, min: scale.min, max: scale.max, interval: scale.step, axisLabel: { ...label, show: false } },
      {
        type: 'category', position: across ? 'left' : 'bottom', boundaryGap: false, silent: true, data: labels,
        axisPointer: { show: false }, axisLine: { show: false }, axisTick: { show: false }, splitLine: { show: false },
        axisLabel: { ...label, hideOverlap: true },
      },
    ],
    ...(across ? { grid: { ...grid, left: Math.max(grid?.left ?? 0, Math.ceil(largest(labels.map(text.measure))) + LABEL_GAP + 4) } } : {}),
  }
}

/** Round steps for a value axis of this length: one for each 40 px of its height or 70 px of its width. */
export function plotScale(values: ReadonlyArray<ReadonlyArray<number | null>>, length: number, across = false, fits?: (scale: Scale) => boolean) {
  const known = values.flat().filter(value => value !== null)
  return niceScale(smallest(known, 0), largest(known, 0), across ? Math.max(2, Math.min(8, Math.floor(length / 70))) : Math.max(2, Math.min(10, Math.ceil(length / 40))), fits)
}

type ChartAxis = Record<string, unknown> & { min?: number, max?: number, ticks?: Record<string, unknown> }

/**
 * Chart.js options with finished labels on the value axis. Chart.js writes a zero as "0" in every format, and it gives every
 * step the same number of decimals, so a second axis carries the texts here too. The hidden axis keeps its number format,
 * because the tooltip uses it. Only an axis without a format and without fixed steps stays with Chart.js. This is the last
 * step: it keeps the steps that another step has set.
 */
export function chartCurrencyAxis(options: Record<string, unknown>, chart: ChartData, raw: Record<string, unknown>, size: { width: number, height: number }, locale?: string): Record<string, unknown> {
  const style = readNumberStyle(raw)
  const scales = options.scales as Record<string, ChartAxis> | undefined
  const name = options.indexAxis === 'y' ? 'x' : 'y'
  const axis = scales?.[name]
  const fixed = axis?.min !== undefined && axis.max !== undefined && typeof axis.ticks?.stepSize === 'number' ? { min: axis.min, max: axis.max, step: axis.ticks.stepSize } : null
  if (!scales || !axis || !(fixed || axis.ticks?.format || (style.currency !== null && style.format !== 'percent')))
    return options
  const across = name === 'x'
  const length = across ? size.width : size.height
  const scale = fixed
    ?? plotScale(chart.datasets.map(({ data }) => data), Number.isFinite(length) && length > 0 ? length : 200, across)
  if (!scale)
    return options
  const texts = axisTexts(scale, chart.datasets.flatMap(dataset => dataset.exact), raw, locale)
  const { format: _format, stepSize: _stepSize, ...ticks } = axis.ticks ?? {}
  return {
    ...options,
    scales: {
      ...scales,
      [name]: { ...axis, min: scale.min, max: scale.max, ticks: { ...axis.ticks, display: false, stepSize: scale.step } },
      values: {
        type: 'category', axis: name, position: across ? 'bottom' : 'left', offset: false, labels: across ? texts : texts.reverse(),
        grid: { display: false, drawTicks: false }, border: { display: false }, ticks: { ...ticks, autoSkip: true, maxRotation: 0 },
      },
    },
  }
}
