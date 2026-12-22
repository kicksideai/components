// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { flushPromises, mount, type VueWrapper } from '@vue/test-utils'
import DatePicker from 'primevue/datepicker'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import type { Item } from '../types'
import { hostEmit, hostProps } from '../test/setup'
import { Failure, item, posts, schema, serve } from '../test/work'
import CalendarRoot from './CalendarRoot.vue'

let wrapper: VueWrapper | undefined
let rows: Item[], waiting: Item[], refuse: string | undefined, phone: boolean, sequence: number

beforeEach(() => {
  vi.useFakeTimers({ now: new Date(2026, 11, 22, 12), toFake: ['Date', 'setTimeout', 'clearTimeout'] })
  rows = [item('a', 'Checkout rewrite', '2026-12-18', '2026-12-01'), item('b', 'Release notes', '2026-12-22'), item('c', 'Certificates', '2026-12-02', undefined, 'done')]
  waiting = [item('n', 'Remove the old banner')]
  refuse = undefined
  phone = false
  sequence = 7
  hostEmit.mockReset()
  hostProps.value = { boardId: 'board-1', canWrite: true, sequence }
  window.matchMedia = vi.fn(() => ({ matches: phone, addEventListener: vi.fn(), removeEventListener: vi.fn() })) as never
  serve((url, body) => {
    if (url.endsWith('/get_schema')) return schema
    if (url.endsWith('/count')) return { total: waiting.length }
    if (url.endsWith('/apply')) {
      if (refuse) return { applied: false, outcomes: [{ status: 'refused', findings: [{ code: refuse }] }] }
      const op = body.ops[0]
      const known = [...rows, ...waiting].find(row => row.id === op.item)!
      rows = [...rows.filter(row => row.id !== op.item), { ...known, values: { ...known.values, ...op.values } }]
      waiting = waiting.filter(row => row.id !== op.item)
      return { applied: true, seq: ++sequence, outcomes: [{ status: 'applied' }] }
    }
    const where = JSON.stringify(body.where)
    if (where.includes('is_null')) return { items: waiting }
    const first = body.where.and[0]
    return { items: first.op === 'gte' ? rows.filter(row => String(row.values.due) >= first.value) : rows.filter(row => row.id === 'a') }
  })
})
afterEach(() => {
  wrapper?.unmount()
  wrapper = undefined
  vi.useRealTimers()
})
async function open() {
  wrapper = mount(CalendarRoot, { attachTo: document.body })
  await flushPromises()
  return wrapper
}
const bar = (id: string) => wrapper!.get(`[data-item="${id}"]`)
const ops = () => posts('/apply').map(body => body.ops[0])
const undated = () => wrapper!.findAll('button').find(button => button.text().startsWith('No date'))!

it('reads the shown weeks only, and another month when it is opened', async () => {
  const w = await open()
  const months = () => posts('/query').map(body => body.where.and[0]).filter(leaf => leaf.op === 'gte').map(leaf => leaf.value)
  expect(months()).toEqual(['2026-11-30'])
  expect(posts('/query')[0]).toMatchObject({ limit: 200, min_seq: 7 })
  await w.get('[aria-label="Next month"]').trigger('click')
  await flushPromises()
  expect(months()).toEqual(['2026-11-30', '2026-12-28'])
  expect(w.get('h2').text()).toContain('2027')
})

it('reads several hundred items page by page', async () => {
  const many = Array.from({ length: 450 }, (_, index) => item('m' + index, 'Item ' + index, '2026-12-09'))
  serve((url, body) => {
    if (url.endsWith('/get_schema')) return schema
    if (url.endsWith('/count')) return { total: 0 }
    const from = body.after?.id ?? 0
    return { items: many.slice(from, from + body.limit), after: from + body.limit < many.length ? { id: from + body.limit } : undefined }
  })
  const w = await open()
  expect(posts('/query')).toHaveLength(3)
  expect(w.get('.calendar-more').text()).toBe('447 more')
  await w.get('.calendar-more').trigger('click')
  expect(w.findAll('.calendar-side .calendar-row')).toHaveLength(450)
})

it('moves an item with the keys, writes once and keeps its length', async () => {
  await open()
  await bar('a').trigger('keydown', { key: 'ArrowRight', shiftKey: true })
  await bar('a').trigger('keydown', { key: 'ArrowDown', shiftKey: true })
  expect(ops()).toEqual([])
  vi.advanceTimersByTime(400)
  await flushPromises()
  expect(ops()).toEqual([{ op: 'set', item: 'a', values: { due: '2026-12-26', start: '2026-12-09' } }])
  expect(hostEmit).toHaveBeenCalledWith('board-changed', { seq: 8 })
  expect(posts('/query').at(-1)).toMatchObject({ min_seq: 8 })
})

it('follows an item that the keys move into the next month', async () => {
  const w = await open()
  ;(bar('b').element as HTMLElement).focus()
  await bar('b').trigger('keydown', { key: 'ArrowDown', shiftKey: true })
  await bar('b').trigger('keydown', { key: 'ArrowDown', shiftKey: true })
  await flushPromises()
  expect(w.get('h2').text()).toContain('2027')
  expect(document.activeElement).toBe(bar('b').element)
  vi.advanceTimersByTime(400)
  await flushPromises()
  expect(ops()).toEqual([{ op: 'set', item: 'b', values: { due: '2027-01-05' } }])
  expect(document.activeElement).toBe(bar('b').element)
})

it('puts an item back and says why when the write is refused', async () => {
  const w = await open()
  refuse = 'field_denied'
  await bar('b').trigger('keydown', { key: 'ArrowLeft', shiftKey: true })
  expect(bar('b').attributes('aria-label')).toContain('21')
  vi.advanceTimersByTime(400)
  await flushPromises()
  expect(w.get('.kx-notice').text()).toContain('“Release notes” keeps its date. You cannot change this date.')
  expect(bar('b').attributes('aria-label')).toContain('22')
})

it('writes a waiting move when the calendar closes', async () => {
  const w = await open()
  await bar('b').trigger('keydown', { key: 'ArrowRight', shiftKey: true })
  w.unmount()
  wrapper = undefined
  await flushPromises()
  expect(ops()).toEqual([{ op: 'set', item: 'b', values: { due: '2026-12-23' } }])
})

it('drags an item to a day, and a drag opens nothing', async () => {
  const w = await open()
  let day = '2026-12-10'
  document.elementsFromPoint = () => [{ dataset: { day } }] as never
  const pointer = (type: string, x: number) => new PointerEvent(type, { bubbles: true, button: 0, pointerType: 'mouse', clientX: x, clientY: 0 })
  bar('a').element.dispatchEvent(pointer('pointerdown', 0))
  day = '2026-12-12'
  window.dispatchEvent(pointer('pointermove', 80))
  await flushPromises()
  expect(w.get('[data-target]').attributes('data-day')).toBe('2026-12-12')
  window.dispatchEvent(pointer('pointerup', 80))
  await bar('a').trigger('click')
  vi.advanceTimersByTime(0)
  await flushPromises()
  expect(ops()).toEqual([{ op: 'set', item: 'a', values: { due: '2026-12-20', start: '2026-12-03' } }])
  expect(hostEmit).not.toHaveBeenCalledWith('issue-open', expect.anything())
})

it('gives an item without a date the chosen one', async () => {
  phone = true
  const w = await open()
  await undated().trigger('click')
  await flushPromises()
  await w.get('[aria-label="Set a due date for Remove the old banner"]').trigger('click')
  await flushPromises()
  w.getComponent(DatePicker).vm.$emit('update:modelValue', '2026-12-24')
  vi.advanceTimersByTime(0)
  await flushPromises()
  expect(ops()).toEqual([{ op: 'set', item: 'n', values: { due: '2026-12-24' } }])
  expect(w.text()).toContain('Every open item has a date.')
})

it('lists the days of a phone from today, with overdue items first', async () => {
  phone = true
  const w = await open()
  expect(w.findAll('h3').map(heading => heading.text().split(',')[0])).toEqual(['Overdue', 'Today'])
  expect(w.findAll('.calendar-title').map(title => title.text())).toEqual(['Checkout rewrite', 'Release notes'])
})

it('offers no way to move to a person who only reads', async () => {
  hostProps.value = { boardId: 'board-1', canWrite: false }
  const w = await open()
  expect(bar('a').attributes('aria-keyshortcuts')).toBeUndefined()
  await bar('a').trigger('keydown', { key: 'ArrowRight', shiftKey: true })
  await bar('a').trigger('pointerdown', { button: 0 })
  window.dispatchEvent(new PointerEvent('pointermove', { clientX: 90 }))
  await flushPromises()
  expect(w.find('[data-dragging]').exists()).toBe(false)
  vi.advanceTimersByTime(1000)
  await flushPromises()
  expect(ops()).toEqual([])
  await undated().trigger('click')
  await flushPromises()
  expect(w.find('[aria-label^="Set a due date"]').exists()).toBe(false)
  await bar('a').trigger('click')
  expect(hostEmit).toHaveBeenCalledWith('issue-open', { itemId: 'a' })
})

it('says what an administrator does when the board has no usable date', async () => {
  serve(() => ({ compiled: { ...schema.compiled, fields: [{ code: 'due_date', title: 'Due date', form: 'time' }] } }))
  expect((await open()).text()).toContain('“Due date” cannot be searched yet')
  expect(posts('/query')).toEqual([])
})

it('reports a board that can no longer be read', async () => {
  serve(() => new Failure(403, 'permission_denied'))
  await open()
  expect(hostEmit).toHaveBeenCalledWith('error', { message: 'You do not have permission to make this change.' })
})
