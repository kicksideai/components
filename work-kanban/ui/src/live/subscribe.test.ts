// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { beforeEach, describe, expect, it, vi } from 'vitest'

const listeners = new Map<string, (message: unknown) => void>()
vi.mock('@wippy-fe/proxy', () => ({
  on: (topic: string, listener: (message: unknown) => void) => {
    listeners.set(topic, listener)
    return () => listeners.delete(topic)
  },
}))

const { subscribeBoard } = await import('./subscribe')

describe('the board subscription', () => {
  beforeEach(() => listeners.clear())

  it('ends the page on a deletion of its board and revalidates on any other board event', () => {
    const coordinator = { invalidate: vi.fn(), stop: vi.fn() }
    const gone = vi.fn()
    const stop = subscribeBoard('board', coordinator as never, gone)
    const deliver = listeners.get('component.board')!
    deliver({ event: 'component.meta.changed', component_id: 'board', meta: {} })
    expect(coordinator.invalidate).toHaveBeenCalledWith(undefined, true)
    expect(gone).not.toHaveBeenCalled()
    deliver({ event: 'component.deleting', component_id: 'board', deletion_job_id: 'job' })
    deliver({ event: 'component.deleted', component_id: 'board' })
    expect(gone).toHaveBeenCalledTimes(2)
    expect(coordinator.invalidate).toHaveBeenCalledTimes(1)
    stop()
    expect(listeners.has('component.board')).toBe(false)
  })
})
