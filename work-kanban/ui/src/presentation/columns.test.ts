// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { expect, it } from 'vitest'
import type { BoardSchema } from '../work/types'
import { boardStates, presentationContext } from './context'

const state = (id: string, extra = {}) => ({ id, name: id, ...extra })
const move = (id: string, from: string[], to: string, extra = {}) => ({ id, from, to, ...extra })
const board = (...processes: { id: string, initial: string, states: object[], transitions: object[] }[]) => ({ compiled: {
  item_types: processes.map(process => ({ id: process.id + '-item', title: process.id, process: process.id })), fields: [], processes,
} }) as unknown as BoardSchema
const columns = (schema: BoardSchema) => boardStates(presentationContext(schema))

const release = {
  id: 'release', initial: 'planned',
  states: [state('planned'), state('verifying', { kind: 'parallel', regions: [{ id: 'a', initial: 'functional' }, { id: 'b', initial: 'safety' }] }),
    state('functional'), state('safety'), state('checked'), state('released'), state('canceled')],
  transitions: [move('verify', ['planned'], 'verifying'), move('pass', ['functional', 'safety'], 'checked'),
    move('done', ['verifying'], 'released'), move('cancel', [], 'canceled', { any: true })],
}

it('gives no column to a state that lies only inside a parallel stage', () => {
  expect(columns(board(release))).toEqual(['planned', 'verifying', 'released', 'canceled'])
})

it('keeps the column of a state that an item also reaches outside the parallel stage', () => {
  const direct = { ...release, transitions: [...release.transitions, move('skip', ['planned'], 'checked')] }
  expect(columns(board(direct))).toEqual(['planned', 'verifying', 'checked', 'released', 'canceled'])
})

it('keeps the column of a state that another kind of item uses by itself', () => {
  const task = { id: 'task', initial: 'planned', states: [state('planned'), state('checked')], transitions: [move('check', ['planned'], 'checked')] }
  expect(columns(board(release, task))).toEqual(['planned', 'verifying', 'checked', 'released', 'canceled'])
})

it('shows every state of a board without parallel stages, also one that no transition reaches', () => {
  const plain = { id: 'plain', initial: 'todo', states: [state('todo'), state('done'), state('parked')], transitions: [move('finish', ['todo'], 'done')] }
  expect(columns(board(plain))).toEqual(['todo', 'done', 'parked'])
})

it('reads the empty lists of the board service, which arrive as objects', () => {
  const sent = { id: 'sent', initial: 'todo', states: [state('todo', { regions: {} }), state('done')],
    transitions: [move('finish', ['todo'], 'done'), { id: 'cancel', from: {}, any: true, to: 'done' }] }
  expect(columns(board(sent))).toEqual(['todo', 'done'])
})
