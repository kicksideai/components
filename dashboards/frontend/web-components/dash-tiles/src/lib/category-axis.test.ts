// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { describe, expect, it } from 'vitest'
import { chartCategoryAxis, echartsCategoryAxis, isNameAxis, planCategoryAxis } from './category-axis'
import { buildChartOptions, type ChartColors } from './chart'
import { buildEChartsData, buildEChartsOptions } from './echarts'

const REGIONS = ['Northeast', 'Midwest', 'Southeast', 'Southwest', 'West', 'Canada', 'Mexico', 'Central America', 'Europe', 'Asia Pacific']
const measure = (text: string) => text.length * 7
const plan = (labels: string[], width: number, height = 320, bars = true) => planCategoryAxis(labels, { width, height, bars, measure })
const colors: ChartColors = { text: '#111', muted: '#666', grid: '#ddd', surface: '#fff', palette: ['#00f'], fills: ['#00f'] }

describe('a category axis shows every label', () => {
  it('keeps one line where it fits, then wraps at spaces', () => {
    expect(plan(['North', 'South'], 350)).toMatchObject({ mode: 'flat', lines: [['North'], ['South']] })
    expect(plan(['Central Europe', 'North America', 'Asia Pacific'], 350)).toMatchObject({ mode: 'wrap', lines: [['Central', 'Europe'], ['North', 'America'], ['Asia Pacific']] })
  })

  it.each([350, 570])('lays the bars down when the names do not fit %s px', (width) => {
    const result = plan(REGIONS, width)!
    expect(result.mode).toBe('bars')
    expect(result.lines.map(lines => lines.join(' '))).toEqual(REGIONS)
  })

  it('turns the names of a line, and of bars without the height for rows', () => {
    const line = plan(REGIONS, 570, 320, false)!
    expect(line.mode).toBe('turn')
    expect(line.lines).toHaveLength(REGIONS.length)
    expect(line.minWidth).toBe(0)
    const low = plan(REGIONS, 240, 200)!
    expect(low.mode).toBe('turn')
    expect(low.minWidth).toBeGreaterThan(240)
  })

  it('asks for the height that the labels and the plot need, and keeps its form at that height', () => {
    const low = plan(REGIONS, 350, 96, false)!
    expect(low.mode).toBe('turn')
    expect(low.minHeight - 32 - low.extent).toBeGreaterThanOrEqual(64)
    for (const width of [240, 350, 570]) {
      const first = plan(REGIONS, width, 96)!
      const second = plan(REGIONS, width, Math.max(96, first.minHeight))!
      const third = plan(REGIONS, width, Math.max(96, second.minHeight))!
      expect(third).toEqual(second)
    }
  })

  it('names the height at which its bars lie down, and has no wish for a line or for many names', () => {
    const low = plan(REGIONS, 350, 96)!
    expect(low).toMatchObject({ mode: 'turn', wanted: 264 })
    expect(plan(REGIONS, 350, 264)).toMatchObject({ mode: 'bars', wanted: 264 })
    expect(plan(REGIONS, 350, 96, false)).not.toHaveProperty('wanted')
    expect(plan(['North', 'South'], 350, 96)).not.toHaveProperty('wanted')
    expect(plan(Array.from({ length: 41 }, (_, i) => `Department number ${i}`), 350, 96)).not.toHaveProperty('wanted')
  })

  it('counts a repeated name once', () => {
    expect(plan(['North', 'North', 'South'], 350)!.lines).toEqual([['North'], ['South']])
  })

  it('ends a long name with an ellipsis', () => {
    const name = 'A very long department name that nobody can show in a small chart'
    expect(plan([name, 'Sales', 'Support', 'Finance'], 350)!.lines[0]![0]).toMatch(/^A very long.*…$/)
  })

  it('leaves dates and even numbers to the scale', () => {
    expect(isNameAxis(['2026-01', '2026-02', '2026-03'])).toBe(false)
    expect(isNameAxis(['2023', '2024', '2025'])).toBe(false)
    expect(isNameAxis(['2025', '2026'])).toBe(false)
    expect(isNameAxis(['101', '205', '117'])).toBe(true)
    expect(isNameAxis(REGIONS)).toBe(true)
  })
})

describe('the plan in the options', () => {
  it('gives Chart.js all labels and keeps the full names for the tooltip', () => {
    const options = chartCategoryAxis(buildChartOptions('bar', 1, colors), plan(REGIONS, 350)) as any
    expect(options.indexAxis).toBe('y')
    expect(options.scales.y).toMatchObject({ display: false })
    expect(options.scales.x).toMatchObject({ beginAtZero: true })
    expect(options.scales.names).toMatchObject({ axis: 'y', labels: REGIONS, ticks: { autoSkip: false } })
    const wrapped = chartCategoryAxis(buildChartOptions('bar', 1, colors), plan(['Central Europe', 'North America', 'Asia Pacific'], 350)) as any
    expect(wrapped.indexAxis).toBeUndefined()
    expect(wrapped.scales.names.labels[0]).toEqual(['Central', 'Europe'])
  })

  it('swaps the axes of an ECharts bar chart and asks for every label', () => {
    const data = buildEChartsData(
      { fields: [{ name: 'region', type: 'string' }, { name: 'sales', type: 'number' }], rows: REGIONS.map((region, i) => [region, i]) },
      { x: 'region', y: ['sales'], series: null },
    ).data!
    const built = buildEChartsOptions(data, 'bar', new Set(), { annotations: [{ x: 'Canada', label: 'New' }] })
    const down = echartsCategoryAxis(built, plan(REGIONS, 570)) as any
    expect(down.yAxis).toMatchObject({ type: 'category', inverse: true, axisLabel: { interval: 0, hideOverlap: false } })
    expect(down.xAxis.type).toBe('value')
    const { x, y } = (built.series as any[])[0].encode
    expect(down.series[0].encode).toMatchObject({ x: y, y: x })
    expect(down.series[0].markLine.data).toEqual([{ yAxis: 'Canada', name: 'New' }])
    const turned = echartsCategoryAxis(buildEChartsOptions(data, 'line'), plan(REGIONS, 570, 320, false)) as any
    expect(turned.xAxis).toMatchObject({ boundaryGap: true, axisLabel: { interval: 0, rotate: 45 } })
    expect(turned.grid.bottom).toBeGreaterThan(48)
  })
})

describe('names of months, weekdays and other times', () => {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
  const plan = (names: string[], width: number, bars = false, height = 180) => planCategoryAxis(names, { width, height, bars, measure: text => text.length * 7 })!

  it('skips labels where they do not fit side by side, and never turns them', () => {
    expect(plan(months, 600).mode).toBe('flat')
    const narrow = plan(months, 320)
    expect(narrow).toMatchObject({ mode: 'skip', every: 2, minWidth: 0 })
    expect(narrow.lines.flat()).toEqual(['Jan', '', 'Mar', '', 'May', '', 'Jul', '', 'Sep', '', 'Nov', ''])
    expect(plan(months, 180).every).toBe(4)
    // Other names keep every label.
    expect(plan(months.map(name => `${name}el`), 320).mode).toBe('turn')
  })

  it.each([
    [['January', 'February', 'March', 'April', 'May', 'June']],
    [['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday']],
    [['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'].map(name => `${name} 2026`)],
    [['Q1 2025', 'Q2 2025', 'Q3 2025', 'Q4 2025', 'Q1 2026', 'Q2 2026']],
    [['09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00']],
    [Array.from({ length: 14 }, (_, i) => `Dec ${i + 1}`)],
    [['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5', 'Week 6']],
  ])('knows %j as times', (names) => {
    expect(plan(names, 260).mode).toBe('skip')
  })

  it('lets bars lie down first, where the plot is high enough', () => {
    expect(plan(months, 320, true, 320).mode).toBe('bars')
    expect(plan(months, 320, true, 180)).toMatchObject({ mode: 'skip', wanted: 12 * 22 + 44 })
  })

  it('travels to both chart libraries', () => {
    const narrow = plan(months, 320)
    const ticks = { color: 'M' }
    const chart = chartCategoryAxis({ scales: { x: { ticks }, y: {} } }, narrow) as { scales: Record<string, any> }
    expect(chart.scales.names).toMatchObject({ ticks: { maxRotation: 0, autoSkip: false } })
    expect(chart.scales.names.labels.slice(0, 3)).toEqual(['Jan', '', 'Mar'])
    const echarts = echartsCategoryAxis({ xAxis: { axisLabel: {} }, yAxis: {}, grid: { bottom: 28 }, series: [] }, narrow) as { xAxis: { axisLabel: object } }
    expect(echarts.xAxis.axisLabel).toMatchObject({ interval: 1, rotate: 0 })
  })
})
