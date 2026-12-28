// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { beforeEach, expect, it, vi } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'
import ProductEditor from './ProductEditor.vue'
import { pim } from '../api'
import { createSchema, product, schema, deferred, withPlacements } from '../test/fixtures'
import { visibility } from '../test/setup'
import { bind } from './route'

vi.mock('../api', async () => {
  const actual = await vi.importActual<typeof import('../api')>('../api')
  return {
    ApiError: actual.ApiError,
    assetUrl: actual.assetUrl,
    pim: {
      schema: vi.fn(), product: vi.fn(), listCatalogs: vi.fn(), catalogSummary: vi.fn(),
      history: vi.fn(), principalLabels: vi.fn(), termsPage: vi.fn(), invalidateTerms: vi.fn(),
      apply: vi.fn(), uploadAsset: vi.fn(), assetMeta: vi.fn(), assetBlob: vi.fn(), componentMeta: vi.fn(), productMeta: vi.fn(),
    },
  }
})
beforeEach(() => {
  vi.mocked(pim.schema).mockResolvedValue(structuredClone(schema))
  vi.mocked(pim.product).mockResolvedValue(structuredClone(product))
  vi.mocked(pim.catalogSummary).mockResolvedValue({ catalog_id: 'cat', title: '', access: { read: true, write: true, admin: true } })
  vi.mocked(pim.history).mockResolvedValue({ entries: [], as_of: 1 })
  vi.mocked(pim.principalLabels).mockResolvedValue({})
})
async function editor() { const w = mount(ProductEditor, { props: { catalogId: 'cat', productId: 'p1' } }); await flushPromises(); return w }

it('retains the edit base version across visibility refreshes', async () => {
  const w = await editor(); await w.get('input[type=text]').setValue('Mine')
  vi.mocked(pim.product).mockResolvedValue({ ...product, product: { ...product.product, version: 2 } })
  await visibility.task!(); await flushPromises()
  vi.mocked(pim.apply).mockResolvedValue({ applied: true, outcomes: [{ outcome: 'updated', version: 3 }] })
  await w.findAll('button').find(b => b.text() === 'Save')!.trigger('click'); await flushPromises()
  expect(vi.mocked(pim.apply).mock.lastCall?.[1][0]).toMatchObject({ expect_version: 1 })
  w.unmount()
})

it('locks the editing surface during an in-flight write', async () => {
  const w = await editor(); await w.get('input[type=text]').setValue('Mine')
  const pending = deferred<Awaited<ReturnType<typeof pim.apply>>>()
  vi.mocked(pim.apply).mockReturnValue(pending.promise)
  await w.findAll('button').find(b => b.text() === 'Save')!.trigger('click')
  expect(w.get('input[type=text]').attributes('disabled')).toBeDefined()
  pending.resolve({ applied: true, outcomes: [{ outcome: 'updated', version: 2 }] }); await flushPromises(); w.unmount()
})

it('shows history read failures separately from empty history', async () => {
  vi.mocked(pim.history).mockRejectedValue(new Error('History offline'))
  const w = await editor(); expect(w.text()).toContain('History offline'); expect(w.text()).not.toContain('No changes recorded yet'); w.unmount()
})

it('keeps history visible and names the failure when people names cannot load', async () => {
  vi.mocked(pim.history).mockResolvedValue({ entries: [{ seq: 1, n: 1, subject: 'p1', kind: 'created', actor: 'user-1', at: '2026-12-01T10:00:00Z' }], as_of: 1 })
  vi.mocked(pim.principalLabels).mockRejectedValue(new Error('Directory offline'))
  const w = await editor()
  expect(w.text()).toContain('Created')
  expect(w.text()).toContain('Names unavailable: Directory offline')
  w.unmount()
})

it('mounts product actions, panels and type editors from the active plugin placements', async () => {
  vi.mocked(pim.schema).mockResolvedValue(withPlacements([
    { slot: 'action', tag: 'kickside-cat-action', title: 'Catalog', access: 'read', target: 'catalog' },
    { slot: 'action', tag: 'kickside-product-action', title: 'Product', access: 'read', target: 'product' },
    { slot: 'panel', tag: 'kickside-panel', title: 'Panel', access: 'read', target: 'product' },
    { slot: 'editor', tag: 'kickside-custom-editor', title: 'Editor', access: 'read', type_ref: schema.attributes['core.name'].type },
  ]))
  const w = await editor()
  expect(w.find('kickside-cat-action').exists()).toBe(false)
  expect(w.get('kickside-product-action').attributes('target')).toBe('product')
  expect(w.get('kickside-panel').attributes('product-id')).toBe('p1')
  expect(w.get('kickside-custom-editor').attributes('context')).toBe('{}')
  expect(w.get('kickside-custom-editor').attributes('label')).toBe('Name')
  w.unmount()
})

it('presents product fields as read only without catalog WRITE', async () => {
  vi.mocked(pim.schema).mockResolvedValue({ ...structuredClone(schema), access: { read: true, write: false, admin: false } })
  const w = await editor()
  expect(w.find('.pim-product-form input, .pim-product-form textarea').exists()).toBe(false)
  expect(w.get('.pim-read').text()).not.toBe('')
  expect(w.findAll('.kx-head-actions button').some(button => button.text() === 'Save')).toBe(false)
  w.unmount()
})

it('opens the product a plugin panel names in its navigate event', async () => {
  vi.mocked(pim.schema).mockResolvedValue(withPlacements([{ slot: 'panel', tag: 'kickside-related', title: 'Related', access: 'read', target: 'product' }]))
  const navigate = vi.fn(); const stop = bind(navigate)
  const w = await editor()
  w.get('kickside-related').element.dispatchEvent(new CustomEvent('navigate', { detail: { route: 'cat/p/p2' } }))
  expect(navigate).toHaveBeenLastCalledWith('cat/p/p2')
  stop(); w.unmount()
})

it('edits the attributes the read names this product as owner of, set or not', async () => {
  const view = structuredClone(schema)
  view.attributes['core.color'] = { ...view.attributes['core.name'], id: 2 }
  view.attributes['core.size'] = { ...view.attributes['core.name'], id: 3 }
  vi.mocked(pim.schema).mockResolvedValue(view)
  vi.mocked(pim.product).mockResolvedValue({ ...structuredClone(product), values: {
    'core.name': { state: 'provided', value: 'Boot', owner: 'root' },
    'core.color': { state: 'absent', owner: 'p1' },
    'core.size': { state: 'provided', value: '42', owner: 'p1' },
  } })
  const w = await editor()
  expect(w.findAll('.pim-f label').map(label => label.text())).toEqual(['Color', 'Size'])
  w.unmount()
})

it('puts the reason of a refused value at its field until the value changes', async () => {
  const w = await editor(); await w.get('input[type=text]').setValue('abc')
  vi.mocked(pim.apply).mockResolvedValue({ applied: false, outcomes: [{ outcome: 'invalid', findings: [{ attribute: 'core.name', message: 'core.name: invalid decimal: abc' }] }] })
  await w.findAll('button').find(b => b.text() === 'Save')!.trigger('click'); await flushPromises()
  expect(w.get('.pim-f [role=alert]').text()).toBe('Invalid decimal: abc')
  expect(w.get('.pim-f').classes()).toContain('refused')
  expect(w.get('.pim-f input').attributes('aria-invalid')).toBe('true')
  expect(w.get('.pim-f input').attributes('aria-describedby')).toBe(w.get('.pim-f [role=alert]').attributes('id'))
  expect(w.findAll('.kx-err').some(e => e.text().includes('core.name'))).toBe(false)
  await w.get('input[type=text]').setValue('ab')
  expect(w.find('.pim-f [role=alert]').exists()).toBe(false)
  w.unmount()
})

it('names the field of a refusal about a value the person did not change', async () => {
  const base = createSchema()
  vi.mocked(pim.schema).mockResolvedValue({ ...base, attributes: { ...base.attributes, 'core.net_weight': { ...base.attributes['core.name'], id: 2 } } })
  const w = await editor(); await w.get('input[type=text]').setValue('Mine')
  vi.mocked(pim.apply).mockResolvedValue({ applied: false, outcomes: [{ outcome: 'invalid', findings: [{ attribute: 'core.net_weight', message: 'core.net_weight: too light for this family' }] }] })
  await w.findAll('button').find(b => b.text() === 'Save')!.trigger('click'); await flushPromises()
  expect(w.get('.kx-err[role=alert]').text()).toBe('Net weight: Too light for this family')
  w.unmount()
})

it.each([[true, undefined], [false, '']])('tells a plugin panel whether the person may write (%s)', async (write, readonly) => {
  const view = withPlacements([{ slot: 'panel', tag: 'kickside-panel', title: 'Panel', access: 'read', target: 'product' }])
  vi.mocked(pim.schema).mockResolvedValue({ ...view, access: { read: true, write, admin: false } })
  const w = await editor()
  expect(w.get('kickside-panel').attributes('readonly')).toBe(readonly)
  w.unmount()
})

it('asks for a number when letters stand in a number field', async () => {
  const base = createSchema()
  vi.mocked(pim.schema).mockResolvedValue({ ...base, attributes: { 'core.name': { ...base.attributes['core.name'], type: 'kickside.pim.types:number', form: 'dec' } } })
  vi.mocked(pim.product).mockResolvedValue({ ...product, values: { 'core.name': { state: 'provided', value: { m: 5, e: 0 }, owner: 'p1' } } })
  const refuse = (message: string) => vi.mocked(pim.apply).mockResolvedValue({ applied: false, outcomes: [{ outcome: 'invalid', findings: [{ attribute: 'core.name', message }] }] })
  const save = async (w: Awaited<ReturnType<typeof editor>>, value: string) => {
    await w.get('.pim-f input').setValue(value)
    await w.findAll('button').find(b => b.text() === 'Save')!.trigger('click'); await flushPromises()
    return w.get('.pim-f [role=alert]').text()
  }
  const w = await editor()
  refuse('core.name: invalid decimal: eighty')
  expect(await save(w, 'eighty')).toBe('Enter a number.')
  refuse('core.name: value is outside the field range')
  expect(await save(w, '-80')).toBe('Value is outside the field range')
  w.unmount()
})

it('reuses the same idempotency key across save retries and resets it on draft edit or success', async () => {
  const w = await editor()
  await w.get('input[type=text]').setValue('First draft')
  vi.mocked(pim.apply).mockRejectedValueOnce(new Error('Request timed out'))
  await w.findAll('button').find(b => b.text() === 'Save')!.trigger('click')
  await flushPromises()
  const firstKey = vi.mocked(pim.apply).mock.lastCall?.[2]
  expect(typeof firstKey).toBe('string')
  expect(firstKey!.length).toBeGreaterThan(0)
  expect(w.text()).toContain('Request timed out')

  // Retrying without changing the draft reuses the exact same idempotency key.
  vi.mocked(pim.apply).mockResolvedValueOnce({ applied: true, seq: 2, outcomes: [{ outcome: 'updated', version: 2 }] })
  await w.findAll('button').find(b => b.text() === 'Save')!.trigger('click')
  await flushPromises()
  const retryKey = vi.mocked(pim.apply).mock.lastCall?.[2]
  expect(retryKey).toBe(firstKey)

  // Editing again after a successful save mints a brand-new idempotency key.
  await w.get('input[type=text]').setValue('Second draft')
  vi.mocked(pim.apply).mockRejectedValueOnce(new Error('Network glitch'))
  await w.findAll('button').find(b => b.text() === 'Save')!.trigger('click')
  await flushPromises()
  const secondKey = vi.mocked(pim.apply).mock.lastCall?.[2]
  expect(typeof secondKey).toBe('string')
  expect(secondKey).not.toBe(firstKey)

  // Modifying the draft after a failed attempt resets the key before the next save.
  await w.get('input[type=text]').setValue('Second draft revised')
  vi.mocked(pim.apply).mockResolvedValueOnce({ applied: true, seq: 3, outcomes: [{ outcome: 'updated', version: 3 }] })
  await w.findAll('button').find(b => b.text() === 'Save')!.trigger('click')
  await flushPromises()
  const revisedKey = vi.mocked(pim.apply).mock.lastCall?.[2]
  expect(typeof revisedKey).toBe('string')
  expect(revisedKey).not.toBe(secondKey)
  w.unmount()
})

it('handles projection_pending writes cleanly without marking the save failed or keeping dirty state', async () => {
  const w = await editor()
  await w.get('input[type=text]').setValue('Committed value')
  vi.mocked(pim.apply).mockResolvedValueOnce({
    applied: true,
    seq: 9,
    token: 'tok-9',
    projection_pending: true,
    outcomes: [{ outcome: 'updated', version: 2 }],
  })
  // Simulate immediate post-save read timing out while projection catches up.
  vi.mocked(pim.product).mockRejectedValueOnce(new Error('projection behind'))
  await w.findAll('button').find(b => b.text() === 'Save')!.trigger('click')
  await flushPromises()
  expect(vi.mocked(pim.product).mock.lastCall?.[3]).toBe('tok-9')
  expect(w.find('.pim-unsaved').exists()).toBe(false)
  expect(w.find('.kx-err[role=alert]').exists()).toBe(false)
  expect(w.get('[role=status]').text()).toContain('Saved as version 2')
  w.unmount()
})
