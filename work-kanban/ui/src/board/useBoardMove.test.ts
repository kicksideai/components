// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// @vitest-environment happy-dom
import { effectScope, nextTick, ref, shallowRef } from 'vue'
import { expect, it, vi } from 'vitest'
import type { ItemSummary } from '../presentation/query'
import type { BoardColumn } from '../presentation/usePages'
import { useBoardMove, type MoveResult } from './useBoardMove'
import { rowLayout, type MoveIntent } from './window'

const card = (id: string) => ({ id, key: 'K-' + id, type: 'task', state: 'todo', version: 1, values: {} }) as unknown as ItemSummary
const lane = (id: string, asOf: number, ...items: string[]) => ({ id, state: id, title: id, items: items.map(card), asOf }) as unknown as BoardColumn
const settle = async () => { for (let turn = 0; turn < 6; turn++) await nextTick() }

function board() {
  const viewport = document.createElement('div')
  viewport.setPointerCapture = vi.fn()
  viewport.releasePointerCapture = vi.fn()
  viewport.hasPointerCapture = () => false
  viewport.getBoundingClientRect = () => new DOMRect(0, 0, 400, 400)
  const bodies = [0, 1].map(() => {
    const column = document.createElement('div')
    column.innerHTML = '<div class="kanban-column-body"></div>'
    return column
  })
  const columns = shallowRef([lane('todo', 1, '1', '2', '3'), lane('doing', 1)])
  const writes: { intent: MoveIntent; done: (result: MoveResult) => void }[] = []
  const scope = effectScope()
  const shown = ref<HTMLElement>()
  const move = scope.run(() => useBoardMove({
    viewport: shown, active: () => true, columns: () => columns.value, columnElement: index => bodies[index],
    columnStride: () => 200, rowGap: () => 0, rows: id => rowLayout(columns.value.find(column => column.id === id)!.items.map(() => 50), 0),
    canMove: () => true, hold: () => undefined, reveal: async () => undefined, focus: async () => undefined,
    move: intent => new Promise(done => writes.push({ intent, done })),
  }))!
  const send = (type: string, x: number, y: number) => {
    const event = new MouseEvent(type, { clientX: x, clientY: y, button: 0 })
    Object.assign(event, { pointerId: 1, isPrimary: true })
    window.dispatchEvent(event)
  }
  const grab = (id: string, x: number, y: number) => {
    const element = document.createElement('article')
    element.dataset.cardId = id
    const item = columns.value.flatMap(column => column.items).find(item => item.id === id)!
    const event = { button: 0, isPrimary: true, pointerId: 1, clientX: x, clientY: y, currentTarget: element }
    move.begin(event as unknown as PointerEvent, item)
  }
  shown.value = viewport
  return { move, columns, writes, send, grab, stop: () => scope.stop() }
}

it('lifts a card grabbed while the drop before it is written, from the row it then stands in', async () => {
  const { move, columns, writes, send, grab, stop } = board()
  await nextTick()
  grab('1', 10, 10)
  send('pointermove', 210, 10)
  send('pointerup', 210, 10)
  await settle()
  expect(writes.map(write => write.intent.item)).toEqual(['1'])

  grab('3', 10, 110)
  send('pointermove', 10, 90)
  expect(move.pick.value?.item.id).toBe('1')
  expect(move.pick.value?.target).toEqual({ column: 'doing', row: 0 })

  writes[0].done({ status: 'applied', sequence: 2 })
  columns.value = [lane('todo', 2, '2', '3'), lane('doing', 2, '1')]
  await settle()
  expect(move.pick.value?.item.id).toBe('3')
  expect(move.pick.value?.source).toEqual({ column: 'todo', row: 1 })

  send('pointermove', 10, 10)
  send('pointerup', 10, 10)
  await settle()
  expect(writes[1].intent).toMatchObject({ item: '3', before: '2' })
  stop()
})

it('forgets a card grabbed and let go while the drop before it is written', async () => {
  const { move, columns, writes, send, grab, stop } = board()
  await nextTick()
  grab('1', 10, 10)
  send('pointermove', 210, 10)
  send('pointerup', 210, 10)
  await settle()
  grab('3', 10, 110)
  send('pointermove', 210, 10)
  send('pointerup', 210, 10)
  expect(move.pick.value?.item.id).toBe('1')
  writes[0].done({ status: 'applied', sequence: 2 })
  columns.value = [lane('todo', 2, '2', '3'), lane('doing', 2, '1')]
  await settle()
  expect(move.pick.value).toBeUndefined()
  expect(writes).toHaveLength(1)
  stop()
})
