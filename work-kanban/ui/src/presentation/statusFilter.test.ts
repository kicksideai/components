// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// @vitest-environment happy-dom
import PrimeVue from 'primevue/config'
import { createApp, h, nextTick } from 'vue'
import { expect, it, vi } from 'vitest'
import FilterBar from './FilterBar.vue'
import { presentationContext } from './context'
import type { BoardSchema } from '../work/types'

vi.mock('@wippy-fe/proxy', () => ({ host: {}, on: vi.fn(), api: {}, loadByTagName: vi.fn() }))
vi.mock('@iconify/vue', () => ({ Icon: () => null }))

const schema = { compiled: {
  fields: [], item_types: [{ id: 'release', title: 'Release', process: 'release' }],
  processes: [{ id: 'release', initial: 'planned', states: [
    { id: 'planned', name: 'Planned' }, { id: 'verifying', name: 'Verifying', regions: [{ id: 'a', initial: 'check' }] },
    { id: 'check', name: 'Functional check' }, { id: 'released', name: 'Released' },
  ], transitions: [{ id: 'verify', from: ['planned'], to: 'verifying' }, { id: 'done', from: ['verifying'], to: 'released' }] }],
} } as unknown as BoardSchema

const settle = async () => { for (let turn = 0; turn < 20; turn++) { await nextTick(); await new Promise(done => setTimeout(done)) } }

it('offers the statuses that have a column on the board', async () => {
  const root = document.createElement('div')
  document.body.append(root)
  const app = createApp({ render: () => h(FilterBar, { board: 'b1', context: presentationContext(schema), placements: [], selection: [] }) }).use(PrimeVue)
  app.mount(root)
  root.querySelector<HTMLElement>('.kanban-filter-trigger')!.click()
  await settle()
  root.querySelector<HTMLElement>('[role="combobox"][aria-label="Status"]')!.click()
  await settle()
  expect([...root.querySelectorAll('[role="option"]')].map(row => row.textContent?.trim())).toEqual(['Planned', 'Verifying', 'Released'])
  app.unmount()
  root.remove()
})
