// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// @vitest-environment happy-dom
import { describe, expect, it } from 'vitest'
import { createApp, h, nextTick } from 'vue'
import { PrimeVuePlugin } from '@wippy-fe/theme/primevue-plugin'
import BoardShell from './BoardShell.vue'

describe('BoardShell inline view tabs', () => {
  it('renders Board and Backlog tabs inline inside .kanban-head and switches on click and keyboard', async () => {
    const emitted: string[] = []
    const host = document.createElement('div')
    document.body.appendChild(host)

    const board = {
      board_id: 'b1',
      title: 'Q1 Customer Rollout',
      access: { read: true, write: true, delete: true, admin: true },
    }
    const app = createApp({
      render: () => h(BoardShell, {
        boards: [board],
        active: board,
        summary: '5 open · 4 in progress · 0 blocked',
        tab: 'board',
        tabs: [
          { value: 'board', label: 'Board' },
          { value: 'backlog', label: 'Backlog' },
        ],
        panel: 'kanban-panel',
        hasMore: false,
        paging: false,
        issueOpen: false,
        compact: false,
        refreshing: false,
        onTab: (value: string) => { emitted.push(value) },
      }),
    })
    app.use(PrimeVuePlugin)
    app.mount(host)
    await nextTick()

    try {
      const header = host.querySelector('header.kanban-head')
      expect(header).not.toBeNull()
      const tablist = header!.querySelector('.kanban-tabs[role="tablist"]')
      expect(tablist).not.toBeNull()
      expect(tablist!.getAttribute('aria-label')).toBe('Work views')

      const tabs = Array.from(tablist!.querySelectorAll<HTMLButtonElement>('button[role="tab"]'))
      expect(tabs.map(t => t.textContent?.trim())).toEqual(['Board', 'Backlog'])
      expect(tabs[0].getAttribute('aria-selected')).toBe('true')
      expect(tabs[1].getAttribute('aria-selected')).toBe('false')
      expect(tabs[0].getAttribute('aria-controls')).toBe('kanban-panel')

      tabs[1].click()
      await nextTick()
      expect(emitted).toEqual(['backlog'])

      tabs[0].dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }))
      await nextTick()
      expect(emitted).toEqual(['backlog', 'backlog'])

      tabs[0].dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowLeft', bubbles: true }))
      await nextTick()
      expect(emitted).toEqual(['backlog', 'backlog', 'backlog'])
    } finally {
      app.unmount()
      host.remove()
    }
  })
})
