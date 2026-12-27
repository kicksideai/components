// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { flushPromises, mount, type VueWrapper, DOMWrapper } from '@vue/test-utils'
import { host } from '@wippy-fe/proxy'
import Catalogs from './Catalogs.vue'
import CatalogShell from './CatalogShell.vue'
import ProductEditor from './ProductEditor.vue'
import { pim } from '../api'
import { createProduct, createSchema, withPlacements } from '../test/fixtures'
import ProductsGrid from './ProductsGrid.vue'
import { slotsOf } from '../placements'

vi.mock('../api', () => ({ pim: Object.fromEntries(['administration', 'schema', 'product', 'history', 'listCatalogs', 'catalogSummary', 'invalidateTerms', 'termsPage', 'apply', 'query', 'schemaOptions', 'principalLabels'].map(name => [name, vi.fn()])) }))
const wrappers: VueWrapper[] = []
afterEach(() => { wrappers.splice(0).forEach(wrapper => wrapper.unmount()) })
beforeEach(() => {
  vi.mocked(pim.schema).mockResolvedValue(createSchema())
  vi.mocked(pim.product).mockResolvedValue(createProduct())
  vi.mocked(pim.catalogSummary).mockResolvedValue({ catalog_id: 'cat', title: 'Apparel', access: { read: true, write: true, admin: true } })
  vi.mocked(pim.listCatalogs).mockResolvedValue({ catalogs: [{ catalog_id: 'cat', title: 'Apparel', access: { read: true, write: true, admin: true } }] })
  vi.mocked(pim.history).mockResolvedValue({ entries: [], as_of: 1 })
  vi.mocked(pim.principalLabels).mockResolvedValue({})
  vi.mocked(pim.query).mockResolvedValue({ items: [], total: 0, as_of: 1, rebuilding: false })
  vi.mocked(pim.schemaOptions).mockResolvedValue({ scopes: [] })
  vi.mocked(pim.administration).mockResolvedValue(true)
})

for (const [name, component, props, title, subtitle] of [
  ['catalogs', Catalogs, {}, 'Products', "Browse each catalog's products and edit their values."],
  ['catalog grid', CatalogShell, { catalogId: 'cat' }, 'Apparel', '1 field · 0 families'],
  ['product editor', ProductEditor, { catalogId: 'cat', productId: 'p1' }, 'Original', 'Apparel · Version 1'],
] as const) {
  it(`${name} renders one shared surface header`, async () => {
    const wrapper = mount(component, { props }); wrappers.push(wrapper)
    await flushPromises()
    expect(wrapper.findAll('.kx-head')).toHaveLength(1)
    expect(wrapper.find('.kx-head-icon').exists()).toBe(true)
    expect(wrapper.get('.kx-title').text()).toBe(title)
    expect(wrapper.get('.kx-head-sub').text()).toBe(subtitle)
  })
}

it('opens catalog administration on the System page for catalog administrators', async () => {
  const wrapper = mount(CatalogShell, { props: { catalogId: 'cat' } }); wrappers.push(wrapper)
  await flushPromises()
  await wrapper.findAll('.pim-toolbar button').find(button => button.text() === 'Form layout')!.trigger('click')
  expect(host.navigate).toHaveBeenLastCalledWith('/system/pim/cat/form-layout')
  await wrapper.findAll('.pim-toolbar button').find(button => button.text() === 'Settings')!.trigger('click')
  expect(host.navigate).toHaveBeenLastCalledWith('/system/pim/cat/overview')
})

it('offers no catalog administration when the System page has none for the reader', async () => {
  vi.mocked(pim.administration).mockResolvedValue(false)
  const shell = mount(CatalogShell, { props: { catalogId: 'cat' } }); wrappers.push(shell)
  const list = mount(Catalogs); wrappers.push(list)
  await flushPromises()
  expect(shell.findAll('button').some(button => ['Settings', 'Form layout'].some(label => button.text().includes(label)))).toBe(false)
  expect(list.find('.pim-card-settings').exists()).toBe(false)
})

it('offers no administration or product creation to readers', async () => {
  vi.mocked(pim.schema).mockResolvedValue({ ...createSchema(), access: { read: true, write: false, admin: false } })
  const wrapper = mount(CatalogShell, { props: { catalogId: 'cat' } }); wrappers.push(wrapper)
  await flushPromises()
  expect(wrapper.findAll('button').some(button => ['Settings', 'Form layout', 'New product'].some(label => button.text().includes(label)))).toBe(false)
})

it('places search and the primary action in the catalog header and collapses scope filters', async () => {
  vi.mocked(pim.schema).mockResolvedValue({ ...createSchema(), declaration: { scopes: ['stock'] } })
  vi.mocked(pim.schemaOptions).mockResolvedValue({ scopes: [{ id: 'stock', title: 'Stock', access: 'read', filters: {} }] })
  const wrapper = mount(CatalogShell, { props: { catalogId: 'cat' } }); wrappers.push(wrapper)
  await flushPromises()
  expect(wrapper.findAll('.kx-head-actions input[type=search]')).toHaveLength(1)
  expect(wrapper.get('.kx-head-actions > button:last-child').text()).toContain('New product')
  expect(wrapper.get('#scope-filters').attributes('style')).toContain('display: none')
  await wrapper.get('.pim-toolbar button[aria-controls=scope-filters]').trigger('click')
  expect(wrapper.get('#scope-filters').attributes('style') || '').not.toContain('display: none')
})

// A dialog renders on the page, outside the element that opens it.
const onPage = () => new DOMWrapper(document.body)

it('creates a product from the dialog and opens it', async () => {
  vi.mocked(pim.apply).mockResolvedValue({ applied: true, outcomes: [{ outcome: 'created', product_id: 'p9' }] })
  const wrapper = mount(CatalogShell, { props: { catalogId: 'cat' } }); wrappers.push(wrapper)
  await flushPromises()
  await wrapper.findAll('.kx-head-actions button').find(button => button.text().includes('New product'))!.trigger('click'); await flushPromises()
  await onPage().get('.pim-dialog input').setValue('SKU-9')
  await onPage().get('.pim-dialog form').trigger('submit'); await flushPromises()
  expect(vi.mocked(pim.apply).mock.lastCall).toEqual(['cat', [{ product: { sku: 'SKU-9' }, create: {} }]])
})

it('says that another product has the SKU and keeps the dialog', async () => {
  vi.mocked(pim.apply).mockResolvedValue({ applied: false, outcomes: [{ outcome: 'conflict', findings: [{ message: 'sku already exists' }] }] })
  const wrapper = mount(CatalogShell, { props: { catalogId: 'cat' } }); wrappers.push(wrapper)
  await flushPromises()
  await wrapper.findAll('.kx-head-actions button').find(button => button.text().includes('New product'))!.trigger('click')
  await onPage().get('input[placeholder="SKU-001"]').setValue('TAKEN')
  await onPage().get('form.pim-stack').trigger('submit')
  await flushPromises()
  expect(onPage().get('form.pim-stack [role=alert]').text()).toBe('Another product has this SKU.')
  expect((onPage().get('input[placeholder="SKU-001"]').element as HTMLInputElement).value).toBe('TAKEN')
})

it('shows and offers columns in the order the catalog declares its fields', async () => {
  const base = createSchema(), field = base.attributes['core.name']
  const codes = ['name', 'price', 'brand']
  vi.mocked(pim.schema).mockResolvedValue({ ...base,
    declaration: { aspects: [{ namespace: 'core', attributes: codes.map(code => ({ code, type: field.type })) }], scopes: [] },
    attributes: Object.fromEntries(['core.brand', 'core.name', 'core.price', 'stock.reorder'].map((code, id) => [code, { ...field, id, index: 'text' as const }])) })
  vi.mocked(pim.query).mockResolvedValue({ items: [{ ...createProduct().product, values: {} }], total: 1, as_of: 1, rebuilding: false })
  const wrapper = mount(CatalogShell, { props: { catalogId: 'ordered' } }); wrappers.push(wrapper)
  await flushPromises()
  expect(wrapper.findAll('table.pim-grid th').map(cell => cell.text()).slice(0, 4)).toEqual(['SKU', 'Name', 'Price', 'Brand'])
})

it('fills the cells of a plugin column that is turned on while the grid is open', async () => {
  vi.mocked(pim.query).mockResolvedValue({ items: [{ ...createProduct().product, values: {} }], total: 1, as_of: 1, rebuilding: false })
  const wrapper = mount(ProductsGrid, { props: { catalogId: 'cat', schema: createSchema(), slots: slotsOf(createSchema()) } }); wrappers.push(wrapper)
  await flushPromises()
  expect(wrapper.find('kickside-stock-cell').exists()).toBe(false)
  const view = withPlacements([{ slot: 'column', tag: 'kickside-stock-cell', title: 'Stock', access: 'read' }])
  await wrapper.setProps({ schema: view, slots: slotsOf(view) }); await flushPromises()
  expect(wrapper.findAll('table.pim-grid th').map(cell => cell.text())).toContain('Stock')
  expect(wrapper.get('kickside-stock-cell').attributes('product-id')).toBe('p1')
})

it('leaves the version and the fields of plugins to the Columns drawer', async () => {
  const base = createSchema(), field = { ...base.attributes['core.name'], index: 'text' as const }
  vi.mocked(pim.schema).mockResolvedValue({ ...base, attributes: { 'core.name': field, 'stock.reorder': { ...field, id: 2 } } })
  vi.mocked(pim.query).mockResolvedValue({ items: [{ ...createProduct().product, values: {} }], total: 1, as_of: 1, rebuilding: false })
  const wrapper = mount(CatalogShell, { props: { catalogId: 'plain' } }); wrappers.push(wrapper)
  await flushPromises()
  const heads = () => wrapper.findAll('table.pim-grid th').map(cell => cell.text())
  expect(heads()).toEqual(['SKU', 'Name', 'Family', 'Status'])
  await wrapper.findAll('.pim-toolbar button').find(button => button.text() === 'Columns')!.trigger('click'); await flushPromises()
  for (const label of ['Version', 'Reorder']) {
    // The drawer renders on the page, outside the grid's element.
    const option = [...document.querySelectorAll('.pim-column-option')].find(entry => entry.textContent?.trim() === label)!
    option.querySelector('input')!.click(); await flushPromises()
  }
  expect(heads()).toEqual(['SKU', 'Name', 'Reorder', 'Family', 'Status', 'Version'])
  expect(vi.mocked(pim.query).mock.lastCall?.[1].columns).toEqual(['core.name', 'stock.reorder'])
})

it('tells an empty catalog from a search without a match', async () => {
  const wrapper = mount(CatalogShell, { props: { catalogId: 'cat' } }); wrappers.push(wrapper)
  await flushPromises()
  expect(wrapper.text()).toContain('No products yet')
  expect(wrapper.text()).toContain('Create the first one with New product.')
  vi.useFakeTimers()
  try {
    await wrapper.get('input[type=search]').setValue('canoe')
    await vi.advanceTimersByTimeAsync(300)
  } finally { vi.useRealTimers() }
  await flushPromises()
  expect(wrapper.text()).toContain('No products match')
  expect(wrapper.text()).toContain('Change the search or the filters.')
})

it('keeps product draft actions in the header', async () => {
  const wrapper = mount(ProductEditor, { props: { catalogId: 'cat', productId: 'p1' } }); wrappers.push(wrapper)
  await flushPromises()
  await wrapper.get('input[type=text]').setValue('Changed')
  await wrapper.findAll('.kx-head-actions button').find(button => button.text().includes('Discard'))!.trigger('click'); await flushPromises()
  expect((wrapper.get('input[type=text]').element as HTMLInputElement).value).toBe('Original')
  expect(wrapper.findAll('.kx-head-actions button').find(button => button.text() === 'Save')!.attributes('disabled')).toBeDefined()
})

it('excludes catalogs bound to a custom UI app from the catalog list without summarizing them', async () => {
  const access = { read: true, write: true, admin: true }
  vi.mocked(pim.listCatalogs).mockResolvedValue({
    catalogs: [
      { catalog_id: 'cat-default', title: 'Apparel', access },
      { catalog_id: 'cat-custom', title: 'Storefront', ui_app: 'acme.store:storefront', access },
    ],
  })
  const wrapper = mount(Catalogs); wrappers.push(wrapper)
  await flushPromises()
  expect(wrapper.findAll('.pim-entity-card').map(card => card.get('.kx-card-name').text())).toEqual(['Apparel'])
  expect(wrapper.get('.kx-head-actions .muted').text()).toBe('1 catalog')
  expect(vi.mocked(pim.schema).mock.calls).toEqual([['cat-default']])
  expect(vi.mocked(pim.query).mock.calls.map(call => call[0])).toEqual(['cat-default'])
})

it('pages past custom-UI-only catalog pages on initial load and Load more', async () => {
  const access = { read: true, write: true, admin: true }
  vi.mocked(pim.listCatalogs)
    .mockResolvedValueOnce({
      catalogs: [{ catalog_id: 'cat-custom-1', title: 'Custom 1', ui_app: 'acme.store:storefront', access }],
      after: 1,
    })
    .mockResolvedValueOnce({
      catalogs: [{ catalog_id: 'cat-default-1', title: 'Hardware', access }],
      after: 2,
    })
    .mockResolvedValueOnce({
      catalogs: [{ catalog_id: 'cat-custom-2', title: 'Custom 2', ui_app: 'acme.store:b2b', access }],
    })
  const wrapper = mount(Catalogs); wrappers.push(wrapper)
  await flushPromises()
  expect(vi.mocked(pim.listCatalogs).mock.calls).toEqual([[undefined], [1]])
  expect(wrapper.findAll('.pim-entity-card').map(card => card.get('.kx-card-name').text())).toEqual(['Hardware'])
  const more = wrapper.find('.pim-more button')
  expect(more.exists()).toBe(true)
  await more.trigger('click'); await flushPromises()
  expect(vi.mocked(pim.listCatalogs).mock.calls).toEqual([[undefined], [1], [2]])
  expect(wrapper.findAll('.pim-entity-card').map(card => card.get('.kx-card-name').text())).toEqual(['Hardware'])
  expect(wrapper.find('.pim-more').exists()).toBe(false)
})

it('shows empty state when all readable catalogs are bound to custom UI apps', async () => {
  const access = { read: true, write: true, admin: true }
  vi.mocked(pim.listCatalogs).mockResolvedValue({
    catalogs: [{ catalog_id: 'cat-custom', title: 'Storefront', ui_app: 'acme.store:storefront', access }],
  })
  const wrapper = mount(Catalogs); wrappers.push(wrapper)
  await flushPromises()
  expect(wrapper.findAll('.pim-entity-card')).toHaveLength(0)
  expect(wrapper.text()).toContain('No catalogs yet')
  expect(vi.mocked(pim.schema)).not.toHaveBeenCalled()
})
