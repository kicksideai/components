// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { DOMWrapper, flushPromises, mount, type VueWrapper } from '@vue/test-utils'
import StockPanel from './StockPanel.vue'
import LocationsAction from './LocationsAction.vue'
import LocationPicker from './LocationPicker.vue'
import LocationDetail from './LocationDetail.vue'
import AvailableCell from './AvailableCell.vue'
import { inventory } from '../api'
import { hostProps } from '../test/setup'

vi.mock('../api', () => ({ key: () => 'stock-key', inventory: { locations: vi.fn(), stock: vi.fn(), upsertLocation: vi.fn(), receive: vi.fn() } }))
const wrappers: VueWrapper[] = []
afterEach(() => wrappers.splice(0).forEach(wrapper => wrapper.unmount()))
beforeEach(() => {
  hostProps.value = { catalogId: 'cat', productId: 'product' }
  vi.mocked(inventory.locations).mockResolvedValue([{ location_id: 'location', code: 'main', title: 'Main', active: true }])
  vi.mocked(inventory.stock).mockResolvedValue({ stock: [], held: [] })
})
it('stock panel names its available total in one panel header', async () => {
  vi.mocked(inventory.locations).mockResolvedValue([
    { location_id: 'location', code: 'main', title: 'Main', active: true },
    { location_id: 'second', code: 'overflow', title: 'Overflow', active: true },
  ])
  vi.mocked(inventory.stock).mockResolvedValue({ stock: [
    { product_id: 'product', location_id: 'location', on_hand: 12, reserved: 3, available: 9 },
    { product_id: 'product', location_id: 'second', on_hand: 7, reserved: 2, available: 5 },
  ], held: [] })
  const wrapper = mount(StockPanel); wrappers.push(wrapper); await flushPromises()
  expect(wrapper.findAll('.pim-panel-head')).toHaveLength(1)
  expect(wrapper.get('.pim-panel-head h3').text()).toBe('Stock')
  expect(wrapper.get('.pim-panel-head .muted').text()).toBe('14 available · 2 locations')
  expect(wrapper.get('tfoot .num').text()).toBe('14')
  expect(wrapper.findAll('tbody tr .p-tag').map(cell => cell.text())).toEqual(['9', '5'])
  await wrapper.get('input[role=spinbutton]').setValue('4'); await wrapper.get('input[role=spinbutton]').trigger('blur')
  expect(wrapper.get('#stock-change button[type=submit]').attributes('disabled')).toBeUndefined()
  await wrapper.get('#stock-change').trigger('submit'); await flushPromises()
  expect(inventory.receive).toHaveBeenCalledWith('cat', 'product', 'location', 4, 'stock-key', undefined)
  expect((wrapper.get('input[role=spinbutton]').element as HTMLInputElement).value).toBe('')
})
// A dialog renders on the page, outside the element that opens it.
const onPage = () => new DOMWrapper(document.body)
it('locations dialog lists the catalog locations and adds one from its form', async () => {
  const wrapper = mount(LocationsAction); wrappers.push(wrapper)
  await wrapper.get('button').trigger('click'); await flushPromises()
  expect(onPage().get('.p-dialog-title').text()).toBe('Locations')
  expect(onPage().get('#location-create button[type=submit]').text()).toBe('Add')
  expect(onPage().text()).toContain('1 location in this catalog')
  await onPage().get('input[placeholder=Code]').setValue('extra')
  await onPage().get('input[placeholder=Title]').setValue('Extra')
  await onPage().get('#location-create').trigger('submit'); await flushPromises()
  expect(inventory.upsertLocation).toHaveBeenCalledWith('cat', { code: 'extra', title: 'Extra' })
  await onPage().findAll('.pim-dialog-actions button').find(button => button.text() === 'Done')!.trigger('click'); await flushPromises()
  expect(onPage().find('.p-dialog').exists()).toBe(false)
})

it('keeps stock commands in one wrapping form with explicit operation labels', async () => {
  const wrapper = mount(StockPanel); wrappers.push(wrapper); await flushPromises()
  const form = wrapper.get('#stock-change')
  expect(form.classes()).toContain('pim-stock-command')
  expect(form.get('button[type=submit]').text()).toBe('Receive stock')
  expect(form.element.lastElementChild).toBe(form.get('button[type=submit]').element)
  await form.findAll('button').find(button => button.text() === 'Count')!.trigger('click')
  expect(form.get('button[type=submit]').text()).toBe('Record count')
})
it('shows stock and holds without commands to a person who may not write', async () => {
  vi.mocked(inventory.stock).mockResolvedValue({
    stock: [{ product_id: 'product', location_id: 'location', on_hand: 12, reserved: 3, available: 9 }],
    held: [{ reservation_id: 'hold', product_id: 'product', location_id: 'location', qty: 3, status: 'held', expires_at: '2026-12-21T10:00:00Z' }] as never })
  hostProps.value = { catalogId: 'cat', productId: 'product', readonly: true }
  const wrapper = mount(StockPanel); wrappers.push(wrapper); await flushPromises()
  expect(wrapper.text()).toContain('9 available')
  expect(wrapper.text()).toContain('Holds in flight')
  expect(wrapper.findAll('button')).toHaveLength(0)
  expect(wrapper.find('#stock-change').exists()).toBe(false)
})
it('keeps catalog, product and location identifiers out of every inventory surface', async () => {
  const id = '95fc46c1-4d10-4786-aad3-b05bfb37e89c'
  hostProps.value = { catalogId: id, productId: id, productIds: [id], target: id, value: JSON.stringify({ ref: ['inventory.location', id] }) }
  vi.mocked(inventory.locations).mockResolvedValue([{ location_id: id, code: 'main', title: 'Main warehouse', active: true }])
  vi.mocked(inventory.stock).mockResolvedValue({ stock: [{ product_id: id, location_id: id, on_hand: 2, reserved: 0, available: 2 }], held: [] })
  for (const component of [StockPanel, LocationsAction, LocationPicker, LocationDetail, AvailableCell]) {
    const wrapper = mount(component); wrappers.push(wrapper); await flushPromises()
    if (component === LocationsAction) { await wrapper.get('button').trigger('click'); await flushPromises() }
    const text = component === LocationsAction ? onPage().text() : wrapper.text()
    expect(text, component.__name).not.toMatch(/[\da-f]{8}-[\da-f]{4}-[\da-f]{4}-[\da-f]{4}-[\da-f]{12}|\bkickside\.[\w.]+:[\w.-]+/i)
    if (component !== AvailableCell) expect(text).toContain('Main warehouse')
  }
})

it('starts in the code of a new location when the Locations dialog opens', async () => {
  const wrapper = mount(LocationsAction, { attachTo: document.body }); wrappers.push(wrapper)
  await wrapper.get('button').trigger('click'); await flushPromises()
  expect(document.activeElement?.getAttribute('aria-label')).toBe('Location code')
})
