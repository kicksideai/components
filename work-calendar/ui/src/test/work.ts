// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { api } from '@wippy-fe/proxy'
import { vi } from 'vitest'
import type { BoardSchema, Item } from '../types'

export const schema: BoardSchema = {
  plugins: [{ plugin: 'kickside.work.calendar:plugin', config: { due_field: 'due', start_field: 'start' } }],
  compiled: {
    fields: [{ code: 'title', form: 'text' }, { code: 'due', title: 'Due date', form: 'time', index: 'key' }, { code: 'start', form: 'time', index: 'key' }],
    item_types: [{ id: 'task', title: 'Task', process: 'flow', fields: ['title', 'due', 'start'] }, { id: 'note', process: 'flow', fields: ['title'] }],
    processes: [{ id: 'flow', states: [{ id: 'open', name: 'Open', category: 'started' }, { id: 'done', name: 'Done', category: 'completed' }] }],
  },
}

export function item(id: string, title: string, due?: string, start?: string, state = 'open'): Item {
  return { id, key: id.toUpperCase(), type: 'task', state, values: { title, ...(due ? { due } : {}), ...(start ? { start } : {}) } }
}

type Body = Record<string, any>
export type Route = (url: string, body: Body) => unknown

// Answers Work's envelope for each POST; a Failure becomes an HTTP failure.
export function serve(route: Route) {
  vi.mocked(api.post).mockReset()
  vi.mocked(api.post).mockImplementation(async (url: string, body?: unknown) => {
    const data = route(url, (body ?? {}) as Body)
    if (data instanceof Failure) throw { response: { status: data.status, data: { success: false, details: { code: data.code } } } }
    return { data: { success: true, data } }
  })
}

export class Failure {
  constructor(readonly status: number, readonly code: string) {}
}

export function posts(path: string) {
  const calls = vi.mocked(api.post).mock.calls as [string, unknown?][]
  return calls.filter(([url]) => url.endsWith(path)).map(([, body]) => body as Body)
}
