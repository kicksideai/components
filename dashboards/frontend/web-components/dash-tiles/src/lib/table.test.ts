// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { describe, expect, it } from 'vitest'
import { columnLabel } from './frame.ts'
import { buildTable, columnRoom } from './table.ts'

const byModel = {
  schema: 'kickside.dashboard_frame',
  fields: [
    { name: 'model_id', type: 'string', nullable: false },
    { name: 'calls', type: 'number', nullable: false },
    { name: 'tokens', type: 'number', nullable: false },
  ],
  rows: [['claude-sonnet-4-6', 17, 534297], ['claude-haiku-4-5', 21, 15838]],
}

describe('columnLabel', () => {
  it('replaces underscores and capitalises', () => {
    expect(columnLabel('model_id')).toBe('Model id')
    expect(columnLabel('tokens')).toBe('Tokens')
    expect(columnLabel('_')).toBe('_')
  })
})

describe('buildTable', () => {
  it('shows every field when columns is absent', () => {
    const { table, error } = buildTable(byModel, undefined, 'en')
    expect(error).toBeNull()
    expect(table?.columns).toEqual([
      { name: 'model_id', label: 'Model id', numeric: false },
      { name: 'calls', label: 'Calls', numeric: true },
      { name: 'tokens', label: 'Tokens', numeric: true },
    ])
    expect(table?.rows).toHaveLength(2)
  })

  it('formats numbers by locale and marks them numeric', () => {
    const { table } = buildTable(byModel, undefined, 'en')
    expect(table?.rows[0]).toEqual([
      { text: 'claude-sonnet-4-6', numeric: false, isNull: false },
      { text: '17', numeric: true, isNull: false },
      { text: '534,297', numeric: true, isNull: false },
    ])
  })

  it('shows only the listed columns, in the listed order', () => {
    const { table } = buildTable(byModel, ['tokens', 'model_id'], 'en')
    expect(table?.columns.map(c => c.name)).toEqual(['tokens', 'model_id'])
    expect(table?.rows[1]?.map(c => c.text)).toEqual(['15,838', 'claude-haiku-4-5'])
  })

  it('marks an empty cell, never as 0 and never with words, and names what the first column misses', () => {
    const data = { fields: [{ name: 'a', type: 'number' }, { name: 'b', type: 'string' }], rows: [[null, null], [0, 'x']] }
    const { table } = buildTable(data, undefined, 'en')
    expect(table?.rows[0]).toEqual([
      { text: '', numeric: true, isNull: true },
      { text: '', numeric: false, isNull: true },
    ])
    expect(table?.rows[1]?.[0]?.text).toBe('0')
    const roles = { fields: [{ name: 'year', type: 'number', role: 'dimension' }, { name: 'note', type: 'string', role: 'measure' }, { name: 'region', type: 'string', role: 'dimension' }], rows: [[null, null, '']] }
    expect(buildTable(roles, undefined, 'en').table?.rows[0]?.map(cell => [cell.text, cell.isNull])).toEqual([['No year', true], ['', true], ['', true]])
    expect(buildTable(roles, ['region', 'year'], 'en').table?.rows[0]?.map(cell => cell.text)).toEqual(['No region', ''])
  })

  it('shows true and false as Yes and No, and takes their tones by either name', () => {
    const data = { fields: [{ name: 'paid', type: 'boolean' }, { name: 'late', type: 'boolean' }], rows: [[true, false]] }
    expect(buildTable(data, undefined, 'en').table?.rows[0]?.map(cell => cell.text)).toEqual(['Yes', 'No'])
    const formats = { paid: { format: 'status', tones: { true: 'good' } }, late: { format: 'status', tones: { No: 'neutral', Yes: 'bad' } } }
    expect(buildTable(data, undefined, 'en', formats).table?.rows[0]).toMatchObject([{ text: 'Yes', tone: 'good' }, { text: 'No', tone: 'neutral' }])
  })

  const numbers = (values: unknown[], type = 'number') =>
    buildTable({ fields: [{ name: 'n', type }], rows: values.map(value => [value]) }, undefined, 'en').table?.rows.map(row => row[0]?.text)

  it('shows one column of numbers with equal decimals, at most two', () => {
    expect(numbers([314, 38.5, 1321.3])).toEqual(['314.0', '38.5', '1,321.3'])
    expect(numbers([1321.3 / 7, -2, null, 'n/a'])).toEqual(['188.76', '-2.00', '', 'n/a'])
    expect(numbers([314, 38])).toEqual(['314', '38'])
    expect(numbers([1e21, 0.5])).toEqual(['1,000,000,000,000,000,000,000.0', '0.5'])
  })

  it('never shows a small number as zero', () => {
    expect(numbers([12.345, 0.0004, -0.0004, 0])).toEqual(['12.35', '<0.01', '>-0.01', '0.00'])
    expect(numbers([0.00042, 0.0131])).toEqual(['<0.001', '0.013'])
    expect(numbers([0.0000042, 0])).toEqual(['0.0000042', '0.0000000'])
  })

  it('keeps the exact text of a number that it rounds', () => {
    const { table } = buildTable({ fields: [{ name: 'n', type: 'number' }], rows: [[1.2345], [2]] }, undefined, 'en')
    expect(table?.rows.map(row => row[0])).toEqual([
      { text: '1.23', numeric: true, isNull: false, exact: '1.2345' }, { text: '2.00', numeric: true, isNull: false },
    ])
  })

  it('follows the number style of a column', () => {
    const data = { fields: [{ name: 'revenue', type: 'decimal' }, { name: 'share', type: 'number' }], rows: [['2876912.40', 0.458], ['7384', 0.5], [null, 0.0312]] }
    const formats = { revenue: { format: 'compact', currency: 'USD' }, share: { format: 'percent' } }
    const { table } = buildTable(data, undefined, 'en-US', formats)
    expect(table?.rows.map(row => row.map(cell => cell.text))).toEqual([['$2.9M', '45.8%'], ['$7K', '50.0%'], ['', '3.1%']])
    expect(table?.rows[0][0].exact).toBe('$2,876,912.40')
  })

  it('shows a clock time without a zone as it is, with T or a space, with or without seconds', () => {
    const data = { fields: [{ name: 'ordered_at', type: 'string' }], rows: [['2026-12-15T15:42:11'], ['2026-12-15 09:05'], ['2026-12-14T23:59:59.250']] }
    const { table } = buildTable(data, undefined, 'en-US', { ordered_at: { format: 'datetime', style: 'compact' } })
    expect(table?.rows.map(row => row[0].compactDate)).toEqual(['Dec 15 15:42', 'Dec 15 09:05', 'Dec 14 23:59'])
  })

  it('keeps decimal strings exact and leaves non-numbers in a number column as text', () => {
    const data = { fields: [{ name: 'a', type: 'decimal' }], rows: [['1234.50'], ['n/a']] }
    const { table } = buildTable(data, undefined, 'en')
    expect(table?.rows.map(r => r[0]?.text)).toEqual(['1,234.50', 'n/a'])
  })

  it('shows a timestamp as it came and every digit of a decimal, with the offset of the data', () => {
    const data = { fields: [{ name: 't', type: 'time' }, { name: 'd', type: 'decimal' }], rows: [['2026-11-19T12:00:00+01:00', '12345678901234567890'], ['2026-11-19T12:00:00-05:30', '-0.10']] }
    const { table } = buildTable(data, undefined, 'en')
    expect(table?.rows.map(r => r.map(c => c.text))).toEqual([['2026-11-19T12:00:00+01:00', '12,345,678,901,234,567,890.00'], ['2026-11-19T12:00:00-05:30', '-0.10']])
  })

  it('reports a listed column that the frame lacks', () => {
    expect(buildTable(byModel, ['nope'], 'en').error).toMatchObject({ code: 'format_mismatch', field: 'nope' })
  })

  it('reports data that is not a frame', () => {
    expect(buildTable({ rows: 3 }, undefined, 'en').error?.code).toBe('format_mismatch')
  })

  it('keeps a frame with no rows as columns with no rows', () => {
    const { table } = buildTable({ fields: byModel.fields, rows: [] }, undefined, 'en')
    expect(table?.columns).toHaveLength(3)
    expect(table?.rows).toEqual([])
  })
})

it('compacts the dates and timestamps of a column in one style and retains the original values', () => {
  const data = {
    fields: [{ name: 'day', type: 'date' }, { name: 'at', type: 'time' }],
    rows: [
      ['2024-12-31', '2024-12-31T12:34:56+01:00'],
      ['2025-01-02', '2025-01-02T00:05:00Z'],
      ['2025-02-31', null],
    ],
  }
  const formats = { day: { format: 'date', style: 'compact' }, at: { format: 'datetime', style: 'compact' } }
  const { table } = buildTable(data, undefined, 'en-US', formats)
  expect(table?.rows.map(row => row.map(cell => cell.compactDate))).toEqual([
    ['Dec 31, 2024', 'Dec 31, 2024 11:34'],
    ['Jan 2, 2025', 'Jan 2, 2025 00:05'],
    [undefined, undefined],
  ])
  expect(table?.rows[0].map(cell => cell.text)).toEqual(data.rows[0])
})

it('shows the year in every date of a column when its dates lie in two years, and in none otherwise', () => {
  const data = { fields: [{ name: 'day', type: 'date' }, { name: 'sent', type: 'date' }], rows: [['2026-12-25', '2025-11-02'], ['2027-01-01', '2025-11-30']] }
  const compact = { format: 'date', style: 'compact' }
  const { table } = buildTable(data, undefined, 'en-US', { day: compact, sent: compact })
  expect(table?.rows.map(row => row.map(cell => cell.compactDate))).toEqual([['Dec 25, 2026', 'Nov 2'], ['Jan 1, 2027', 'Nov 30']])
})

it.each(['2026-12-01T16:42:00Z', '2026-12-01 16:42'])('compacts %s automatically when the phone columns are too narrow', (value) => {
  const data = {
    fields: [{ name: 'session', type: 'string' }, { name: 'last_message', type: 'time' }, { name: 'messages', type: 'number' }],
    rows: [['Resolve an access request', value, 47]],
  }
  expect(buildTable(data, undefined, 'en-US', undefined, 346).table?.rows[0][1])
    .toMatchObject({ text: value, compactDate: 'Dec 1 16:42' })
  expect(buildTable(data, undefined, 'en-US', undefined, 1396).table?.rows[0][1])
    .not.toHaveProperty('compactDate')
})

it('gives numbers, dates and chips one line on a phone, and keeps a line of the names readable', () => {
  const data = {
    fields: [{ name: 'product', type: 'string' }, { name: 'sku', type: 'string' }, { name: 'day', type: 'date' }, { name: 'open', type: 'boolean' }, { name: 'state', type: 'string' }, { name: 'average_order_value', type: 'number' }],
    rows: [['Osprey Writing Desk with Drawers', 'L1', '2026-12-15', true, 'ok', 389.6], ['Internationalization-kit', 'L2', '2026-12-15', false, 'ok', 12]],
  }
  const { table } = buildTable(data, undefined, 'en-US', { state: { format: 'status' } }, 346)
  expect(table!.columns.map((_, c) => columnRoom(table!, c))).toEqual([{ least: 16 }, { least: 2 }, { heading: 0 }, { heading: 0 }, { heading: 0 }, { heading: 12 }])
})
