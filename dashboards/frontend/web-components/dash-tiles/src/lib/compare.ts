// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import type { ChartDataset } from './chart.ts'

/**
 * A present period and an earlier one in one chart. The present series keeps the strong colour. The earlier one gets a
 * quiet tone of the same colour, so that the eye reads the present first and the earlier period as its background.
 */

const PRESENT = new Set(['this', 'current'])
const EARLIER = new Set(['last', 'previous'])

/** The group and the measure of a dataset, as its key holds them. */
function identity(dataset: ChartDataset): [group: string | null, measure: string] {
  return JSON.parse(dataset.key) as [string | null, string]
}

function period(dataset: ChartDataset): 'present' | 'earlier' | null {
  const words = (dataset.field ?? dataset.label).toLowerCase().split(/[^\p{L}\p{N}]+/u)
  const present = words.some(word => PRESENT.has(word))
  return present === words.some(word => EARLIER.has(word)) ? null : present ? 'present' : 'earlier'
}

/** Does the name of a series say that it is the present period? */
export function isPresent(dataset: ChartDataset): boolean {
  return period(dataset) === 'present'
}

/** The present series that an earlier one belongs to: the same measure or the same group, else the first one. */
function partner(dataset: ChartDataset, others: ChartDataset[]): ChartDataset | undefined {
  const [group, measure] = identity(dataset)
  return others.find(other => identity(other)[1] === measure) ?? others.find(other => identity(other)[0] === group) ?? others[0]
}

function findEarlier(datasets: ChartDataset[], compare: unknown): Array<[earlier: string, present: string]> {
  let earlier = typeof compare === 'string' && compare !== '' ? datasets.filter(dataset => identity(dataset).includes(compare)) : []
  if (earlier.length === 0 && datasets.length === 2) {
    const periods = datasets.map(period)
    earlier = periods.includes('present') ? datasets.filter((_, i) => periods[i] === 'earlier') : []
  }
  const others = datasets.filter(dataset => !earlier.includes(dataset))
  return earlier.flatMap((dataset) => {
    const present = partner(dataset, others)
    return present ? [[dataset.key, present.key]] : []
  })
}

/**
 * The earlier series of a chart, each with the present series whose colour it follows. `options.compare` names it: a
 * measure, or a value of the series field. Without the option, two series named like "this month" and "last month", or
 * "current" and "previous", are a pair. The chart remembers the pair, so a filter that hides one changes no colour.
 */
export function createEarlierSeries(): (datasets: ChartDataset[], compare: unknown) => Map<string, string> {
  const known = new Map<string, string>()
  let option: unknown
  return (datasets, compare) => {
    if (compare !== option) {
      known.clear()
      option = compare
    }
    for (const [earlier, present] of findEarlier(datasets, compare))
      known.set(earlier, present)
    return new Map([...known].filter(([earlier]) => datasets.some(({ key }) => key === earlier)))
  }
}

type Rgb = [number, number, number]

/** A colour as the browser resolves it: `rgb()`, `color(srgb …)` or a hex text. Null for any other form. */
function readColor(text: string): Rgb | null {
  const hex = /^#([\da-f]{3}|[\da-f]{6})$/i.exec(text)?.[1]
  if (hex) {
    const digits = hex.length === 3 ? [...hex].map(digit => digit + digit) : hex.match(/../g) ?? []
    return digits.map(pair => Number.parseInt(pair, 16)) as Rgb
  }
  const [, form, body] = /^(rgba?|color)\((.*)\)$/i.exec(text) ?? []
  if (!body || (form === 'color' && !/^srgb\s/.test(body)))
    return null
  const numbers = body.replace('srgb', '').match(/-?[\d.]+(?:e-?\d+)?/g)?.slice(0, 3).map(Number) ?? []
  return numbers.length === 3 && numbers.every(Number.isFinite) ? numbers.map(value => form === 'color' ? value * 255 : value) as Rgb : null
}

function luminance(color: Rgb): number {
  const [r = 0, g = 0, b = 0] = color.map((value) => {
    const part = value / 255
    return part <= 0.04045 ? part / 12.92 : ((part + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

function ratio(one: Rgb, two: Rgb): number {
  const [a, b] = [luminance(one), luminance(two)]
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05)
}

/** The contrast of two colours (WCAG 2), or 1 when one of them has a form that this file does not read. */
export function contrast(one: string, two: string): number {
  const colors = [readColor(one), readColor(two)]
  return colors[0] && colors[1] ? ratio(colors[0], colors[1]) : 1
}

export interface QuietTone {
  /** The inside of a bar. */
  fill: string
  /** A dashed line, with more contrast than the inside of a bar. */
  line: string
  /** The edge of a bar whose inside alone is too near to the card. */
  outline?: string
}

/** A shape needs 3:1 against its ground (WCAG 2, 1.4.11). The margin takes the rounding of the mix. */
const SHAPE_CONTRAST = 3.1
/** A dashed line is thin, and its soft edges make it paler than its colour. This value gives 3.5:1 on the drawn pixels. */
const LINE_CONTRAST = 4
/** The lines of a comparison: the present period is the strong one. */
export const COMPARED_LINE = { present: 3, earlier: 2, dash: [6, 4] }
/** From here on the strong and the quiet colour are easy to tell apart. */
const STEP_CONTRAST = 1.5
const TINT = 0.3

/** The quiet tone of a series colour on the card behind it. */
export function quietTone(color: string, surface: string): QuietTone {
  const [strong, ground] = [readColor(color), readColor(surface)]
  const mixed = (share: number) => `color-mix(in srgb, ${color} ${share * 100}%, ${surface || 'transparent'})`
  if (!strong || !ground)
    return { fill: mixed(TINT), line: color, outline: color }
  const mix = (share: number) => strong.map((value, i) => Math.round(value * share + (ground[i] ?? 0) * (1 - share))) as Rgb
  const write = (value: Rgb) => `rgb(${value.join(', ')})`
  const toneWith = (least: number) => {
    let share = 0.3
    while (share < 1 && ratio(mix(share), ground) < least)
      share += 0.02
    return mix(Math.min(1, share))
  }
  const tone = toneWith(SHAPE_CONTRAST)
  const line = write(toneWith(LINE_CONTRAST))
  return ratio(tone, strong) >= STEP_CONTRAST
    ? { fill: write(tone), line }
    : { fill: write(mix(TINT)), line, outline: color }
}

/** The inside of a bar whose period is not over: the colour of its series, much lighter. */
export function openFill(color: string, surface: string): string {
  const share = 0.15
  const [strong, card] = [readColor(color), readColor(surface)]
  return strong && card
    ? `rgb(${strong.map((value, i) => Math.round(value * share + (card[i] ?? 0) * (1 - share))).join(', ')})`
    : `color-mix(in srgb, ${color} ${share * 100}%, ${surface || 'transparent'})`
}

/** The contrast of a grid line to the card: visible, and quieter than any data. */
const GRID_CONTRAST = 1.3

/** The colour of the grid lines of a plot: the quiet text colour, mixed into the card. A colour that cannot be read gives `fallback`. */
export function gridTone(muted: string, surface: string, fallback: string): string {
  const [line, card] = [readColor(muted), readColor(surface)]
  if (!line || !card)
    return fallback
  const mix = (share: number) => line.map((value, i) => Math.round(value * share + (card[i] ?? 0) * (1 - share))) as Rgb
  let share = 0.05
  while (share < 1 && ratio(mix(share), card) < GRID_CONTRAST)
    share += 0.01
  return `rgb(${mix(Math.min(1, share)).join(', ')})`
}
