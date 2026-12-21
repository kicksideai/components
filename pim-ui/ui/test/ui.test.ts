// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'
import Select from 'primevue/select'
import { events } from '../src/test/setup'
import { attribute as a, createSchema as view, createProduct as product, deferred, withPlacements } from '../src/test/fixtures'
import { pim } from '../src/api'
import ProductEditor from '../src/app/ProductEditor.vue'
import FieldControl from '../src/app/FieldControl.vue'
import ProductsGrid from '../src/app/ProductsGrid.vue'
import CatalogShell from '../src/app/CatalogShell.vue'
import { emptySlots, slotsOf } from '../src/placements'
import { route } from '../src/app/route'
import { host } from '@wippy-fe/proxy'

vi.mock('../src/api', () => ({ pim: Object.fromEntries(['administration', 'schema', 'product', 'history', 'listCatalogs', 'catalogSummary', 'invalidateTerms', 'termsPage', 'apply', 'query', 'schemaOptions', 'principalLabels'].map(name => [name, vi.fn()])) }))
const mock = vi.mocked(pim)
const wrappers: ReturnType<typeof mount>[] = []
function render(component: Parameters<typeof mount>[0], props = {}) { const w = mount(component, { props }); wrappers.push(w); return w }
function button(w: ReturnType<typeof mount>, text: string) { const b = w.findAll('button').find(b => b.text() === text); expect(b, text).toBeTruthy(); return b! }
beforeEach(() => {
  vi.clearAllMocks(); events.clear()
  mock.administration.mockResolvedValue(true)
  mock.schema.mockResolvedValue(view()); mock.product.mockResolvedValue(product())
  mock.catalogSummary.mockResolvedValue({ catalog_id: 'c', title: '', access: { read: true, write: true, admin: true } })
  mock.history.mockResolvedValue({ entries: [], as_of: 1 }); mock.principalLabels.mockResolvedValue({})
  mock.termsPage.mockResolvedValue({ terms: [], as_of: 1 }); mock.schemaOptions.mockResolvedValue({ scopes: [] })
  mock.query.mockResolvedValue({ items: [product().product], after: { id: 'cursor-1' }, total: 101, as_of: 1, rebuilding: false })
})
afterEach(() => { for (const w of wrappers.splice(0)) w.unmount() })

describe('product edit session', () => {
  it('keeps the draft and its base version when Work refuses a stale write', async () => {
    const w = render(ProductEditor, { catalogId: 'c', productId: 'p1' }); await flushPromises()
    await w.find('input[type=text]').setValue('mine')
    mock.product.mockResolvedValue(product(9, 'other'))
    mock.apply.mockResolvedValue({ applied: false, outcomes: [{ outcome: 'conflict' }] })
    await button(w, 'Save').trigger('click'); await flushPromises()
    expect(mock.apply.mock.calls[0][1][0].expect_version).toBe(1)
    expect((w.find('input[type=text]').element as HTMLInputElement).value).toBe('mine')
    expect(w.text()).toContain('Someone else changed this product')
  })

  it('locks value editing until the selected context resolves', async () => {
    mock.schema.mockResolvedValue({ ...view(), dimensions: [{ name: 'locale', members: ['en', 'fr'], fallback: {} }] })
    const w = render(ProductEditor, { catalogId: 'c', productId: 'p1' }); await flushPromises()
    const pending = deferred<ReturnType<typeof product>>()
    mock.product.mockReturnValue(pending.promise)
    await button(w, 'fr').trigger('click'); await flushPromises()
    expect(w.find('input[type=text]').attributes()).toHaveProperty('disabled')
    pending.resolve(product(1, 'French')); await flushPromises()
    expect((w.find('input[type=text]').element as HTMLInputElement).value).toBe('French')
    expect(w.find('input[type=text]').attributes()).not.toHaveProperty('disabled')
  })

  it('never lets a slower prior-context response replace the selected context', async () => {
    mock.schema.mockResolvedValue({ ...view(), dimensions: [{ name: 'locale', members: ['en', 'fr'], fallback: {} }] })
    const w = render(ProductEditor, { catalogId: 'c', productId: 'p1' }); await flushPromises()
    const french = deferred<ReturnType<typeof product>>(); const english = deferred<ReturnType<typeof product>>()
    mock.product.mockReturnValueOnce(french.promise).mockReturnValueOnce(english.promise)
    await button(w, 'fr').trigger('click'); await flushPromises()
    await button(w, 'en').trigger('click'); await flushPromises()
    english.resolve(product(3, 'Current English')); await flushPromises()
    french.resolve(product(2, 'Old French')); await flushPromises()
    expect((w.find('input[type=text]').element as HTMLInputElement).value).toBe('Current English')
  })
})

describe('field values', () => {
  it('emits arrays for repeated text fields from the first member', async () => {
    const w = render(FieldControl, { catalogId: 'c', attribute: { ...a, cardinality: 'list' }, modelValue: undefined })
    await button(w, 'Add value').trigger('click')
    expect(w.emitted('update:modelValue')?.at(-1)).toEqual([['']])
    await w.setProps({ modelValue: [''] }); await w.find('input[type=text]').setValue('first')
    expect(w.emitted('update:modelValue')?.at(-1)).toEqual([['first']])
  })
  it('keeps invalid record text visible and blocks saving', async () => {
    const w = render(FieldControl, { catalogId: 'c', attribute: { ...a, form: 'record' }, modelValue: { x: 1 } })
    await w.find('textarea').setValue('{')
    expect(w.emitted('update:modelValue')).toBeUndefined(); expect(w.emitted('validity')?.at(-1)).toEqual([false])
    await w.find('textarea').setValue('{"x":2}')
    expect(w.emitted('update:modelValue')?.at(-1)).toEqual([{ x: 2 }])
  })
  it('passes the editing context to a plugin editor', () => {
    const w = render(FieldControl, { catalogId: 'c', attribute: a, modelValue: null, context: { locale: 'fr' }, editorTag: 'kickside-editor' })
    expect(w.find('kickside-editor').attributes('context')).toBe('{"locale":"fr"}')
  })
  it('uses the shared component picker for component references', async () => {
    const w = render(FieldControl, { catalogId: 'c', attribute: { ...a, form: 'ref', config: { target: 'component' } }, modelValue: undefined })
    await flushPromises()
    const picker = w.find('wc-component-picker'); expect(picker.exists()).toBe(true)
    await picker.trigger('change', { detail: { thread_id: 'component-1' } })
    expect(w.emitted('update:modelValue')?.at(-1)).toEqual([{ ref: ['component', 'component-1'] }])
  })
  it('keeps another member’s invalid record draft when one member is removed', async () => {
    const w = render(FieldControl, { catalogId: 'c', attribute: { ...a, form: 'record', cardinality: 'list' }, modelValue: [{ x: 1 }, { x: 2 }] })
    await w.findAll('textarea')[1].setValue('{')
    expect(w.emitted('validity')?.at(-1)).toEqual([false])
    await button(w, 'Remove').trigger('click')
    await w.setProps({ modelValue: [{ x: 2 }] })
    expect((w.find('textarea').element as HTMLTextAreaElement).value).toBe('{')
    expect(w.emitted('validity')?.at(-1)).toEqual([false])
  })
})

describe('sorting the grid', () => {
  const sortable = () => { const schema = view(); schema.attributes = { 'core.name': { ...a, id: 1, index: 'text' }, 'core.price': { ...a, id: 2, form: 'dec', type: 'kickside.pim.types:money', index: 'number' }, 'core.note': { ...a, id: 3, index: 'none' },
    'core.rank': { ...a, id: 4, form: 'int', index: 'number', scope: ['locale'], index_contexts: ['locale=fr'] } }; schema.dimensions = [{ name: 'locale', members: ['en', 'fr'], fallback: {} }]; return schema }
  it('offers sorting only where the catalog can sort, and asks the server for the order', async () => {
    localStorage.setItem('pim.columns.sorted', JSON.stringify(['core.name', 'core.price', 'core.note', 'core.rank']))
    const w = render(ProductsGrid, { catalogId: 'sorted', schema: sortable(), slots: emptySlots() }); await flushPromises()
    expect(w.findAll('th button').map(b => b.text())).toEqual(['Price'])
    await w.get('th button').trigger('click'); await flushPromises()
    expect(mock.query.mock.lastCall?.[1].sort).toEqual({ field: 'core.price', dir: 'asc' })
    expect(w.get('th[aria-sort]').attributes('aria-sort')).toBe('ascending')
    await w.get('th button').trigger('click'); await flushPromises()
    expect(mock.query.mock.lastCall?.[1].sort).toEqual({ field: 'core.price', dir: 'desc' })
    await w.get('th button').trigger('click'); await flushPromises()
    expect(mock.query.mock.lastCall?.[1]).not.toHaveProperty('sort')
  })
  it('starts from the first page when the order changes', async () => {
    localStorage.setItem('pim.columns.sorted', JSON.stringify(['core.price']))
    const w = render(ProductsGrid, { catalogId: 'sorted', schema: sortable(), slots: emptySlots() }); await flushPromises()
    await w.findAll('button').find(b => b.text().includes('Next page'))!.trigger('click'); await flushPromises()
    await w.get('th button').trigger('click'); await flushPromises()
    expect(mock.query.mock.lastCall?.[1]).not.toHaveProperty('after')
  })
})

describe('the status and the end of a product', () => {
  it('changes the status against the version on the screen', async () => {
    const w = render(ProductEditor, { catalogId: 'c', productId: 'p1' }); await flushPromises()
    mock.apply.mockResolvedValue({ applied: true, outcomes: [{ outcome: 'updated', version: 2 }] })
    w.findAllComponents(Select).find(s => s.props('ariaLabel') === 'Status' || s.attributes('aria-label') === 'Status')!.vm.$emit('update:modelValue', 'archived'); await flushPromises()
    expect(mock.apply.mock.lastCall).toEqual(['c', [{ product: { id: 'p1' }, expect_version: 1, status: 'archived' }]])
  })
  it('deletes only after the person agrees, and goes back to the catalog', async () => {
    const w = render(ProductEditor, { catalogId: 'c', productId: 'p1' }); await flushPromises()
    vi.mocked(host.confirm).mockResolvedValueOnce(false)
    await w.get('button[aria-label="Delete product"]').trigger('click'); await flushPromises()
    expect(mock.apply).not.toHaveBeenCalled()
    vi.mocked(host.confirm).mockResolvedValueOnce(true)
    mock.apply.mockResolvedValue({ applied: true, outcomes: [{ outcome: 'updated', version: 2 }] })
    await w.get('button[aria-label="Delete product"]').trigger('click'); await flushPromises()
    expect(mock.apply.mock.lastCall).toEqual(['c', [{ product: { id: 'p1' }, expect_version: 1, delete: true }]])
    expect(route.view).toEqual({ name: 'catalog', id: 'c' })
  })
  it('stays and says why when the catalog refuses the delete', async () => {
    const w = render(ProductEditor, { catalogId: 'c', productId: 'p1' }); await flushPromises()
    vi.mocked(host.confirm).mockResolvedValueOnce(true)
    mock.apply.mockResolvedValue({ applied: false, outcomes: [{ outcome: 'invalid', findings: [{ code: 'product_has_variants', message: 'products with descendants cannot be deleted' }] }] })
    await w.get('button[aria-label="Delete product"]').trigger('click'); await flushPromises()
    expect(w.get('[role=alert]').text()).toContain('This product has variants. Delete them first.')
  })
})

describe('a reader without write access', () => {
  const typed = (type: string, form: string, config = {}) => ({ ...a, type: 'kickside.pim.types:' + type, form, config })
  it('reads values as text and is offered no control', () => {
    const cases: [ReturnType<typeof typed>, unknown, string][] = [
      [typed('text', 'text'), 'Trail runner', 'Trail runner'], [typed('money', 'dec', { currency: 'USD', scale: 2 }), { m: 129, e: 0 }, '$129.00'],
      [typed('boolean', 'bool'), true, 'Yes'], [typed('date', 'time'), '2026-09-01', 'Sep 1, 2026'], [typed('text', 'text'), undefined, 'Not set'],
    ]
    for (const [attribute, modelValue, text] of cases) {
      const w = render(FieldControl, { catalogId: 'c', attribute, modelValue, readonly: true })
      expect(w.text()).toBe(text); expect(w.find('input, textarea, button').exists()).toBe(false)
    }
  })
})

describe('product grid', () => {
  it('follows the returned keyset cursor and resets on filters', async () => {
    const w = render(ProductsGrid, { catalogId: 'c', schema: view(), slots: emptySlots() }); await flushPromises()
    await w.findAll('button').find(b => b.text().includes('Next page'))!.trigger('click'); await flushPromises()
    expect(mock.query.mock.calls.at(-1)?.[1].after).toEqual({ id: 'cursor-1' })
    await w.findAllComponents(Select)[1].setValue('draft'); await flushPromises()
    expect(mock.query.mock.calls.at(-1)?.[1]).not.toHaveProperty('after')
  })
  it('refetches visible rows on catalog notifications', async () => {
    render(CatalogShell, { catalogId: 'c' }); await flushPromises()
    const before = mock.query.mock.calls.length
    mock.schema.mockResolvedValue(view())
    events.get('component.c')?.(); await flushPromises()
    expect(mock.query.mock.calls.length).toBe(before + 1)
  })
  it('opens a product from a focusable control in its row', async () => {
    const w = render(ProductsGrid, { catalogId: 'c', schema: view(), slots: emptySlots() }); await flushPromises()
    expect(w.find('tbody button').text()).toContain('P1')
  })
  it('submits typed scope predicates through query.scopes', async () => {
    const schema = { ...view(), declaration: { scopes: ['stock'] } }
    mock.schemaOptions.mockResolvedValue({ scopes: [{ id: 'stock', title: 'Stock', access: 'read', filters: { available: { type: 'integer', ops: ['gte'] } } }] })
    const w = render(ProductsGrid, { catalogId: 'c', schema, slots: emptySlots() }); await flushPromises()
    const form = w.find('wc-schema-form'); expect(form.exists()).toBe(true)
    await form.trigger('config-changed', { detail: { 'available.gte': 5 } }); await flushPromises()
    expect(mock.query.mock.calls.at(-1)?.[1].scopes).toEqual([{ id: 'stock', where: { available: { gte: 5 } } }])
  })
  it('gives selection actions the selected visible ids only', async () => {
    const schema = withPlacements([{ slot: 'action', tag: 'kickside-selection-action', title: 'Act', access: 'read', target: 'selection' }])
    const w = render(ProductsGrid, { catalogId: 'c', schema, slots: slotsOf(schema) }); await flushPromises()
    await w.find('tbody input[type=checkbox]').setValue(true); await flushPromises()
    const action = w.find('kickside-selection-action'); expect(action.attributes('target')).toBe('selection')
    expect(action.attributes('product-ids')).toBe('["p1"]')
  })
  it('mounts plugin columns with the visible page and a revision', async () => {
    const schema = withPlacements([{ slot: 'column', tag: 'kickside-cell', title: 'Available', access: 'read' }])
    const w = render(ProductsGrid, { catalogId: 'c', schema, slots: slotsOf(schema) }); await flushPromises()
    expect(w.text()).toContain('Available')
    const cell = w.get('kickside-cell')
    expect(cell.attributes('product-ids')).toBe('["p1"]')
    expect(cell.attributes('revision')).toBe('1')
  })
})

describe('a catalog that changes while its grid is open', () => {
  it('reads the products again only once the changed schema is known', async () => {
    render(CatalogShell, { catalogId: 'c' }); await flushPromises()
    const before = mock.query.mock.calls.length
    const changed = deferred<ReturnType<typeof view>>()
    mock.schema.mockReturnValue(changed.promise)
    events.get('component.c')!(); await flushPromises()
    expect(mock.query.mock.calls.length).toBe(before)
    changed.resolve({ ...view(), schema_generation: 2 }); await flushPromises()
    expect(mock.query.mock.calls.length).toBe(before + 1)
  })
})

describe('references', () => {
  it('looks up products only for a reference to a product', async () => {
    const term = { ...a, form: 'ref', type: 'kickside.pim.types:select', vocabulary: 'colors', config: { target: 'term' } }
    render(FieldControl, { catalogId: 'c', attribute: term, modelValue: { ref: ['term', 'colors:moss'] } }); await flushPromises()
    expect(mock.product).not.toHaveBeenCalled()
    render(FieldControl, { catalogId: 'c', attribute: { ...a, form: 'ref', type: 'kickside.pim.types:reference', config: { target: 'product' } }, modelValue: { ref: ['product', 'p2'] } }); await flushPromises()
    expect(mock.product).toHaveBeenCalledWith('c', { id: 'p2' })
  })
})
