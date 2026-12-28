// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { beforeEach, expect, it, vi } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'
import FileUpload from 'primevue/fileupload'
import { api, host } from '@wippy-fe/proxy'
import FieldControl from './FieldControl.vue'
import { bind } from './route'
import { attribute } from '../test/fixtures'

beforeEach(() => {
  vi.mocked(api.get).mockReset()
  vi.mocked(api.post).mockReset()
  vi.mocked(host.navigate).mockReset()
})

it('emits an object for a valid record and reports invalid JSON (M7)', async () => {
  const w = mount(FieldControl, { props: { catalogId: 'cat', attribute: { ...attribute, form: 'record' }, modelValue: {} } })
  await w.get('textarea').setValue('{"name":"x"}')
  expect(w.emitted('update:modelValue')?.at(-1)?.[0]).toEqual({ name: 'x' })
  await w.get('textarea').setValue('{bad')
  expect(w.emitted('validity')?.at(-1)?.[0]).toBe(false)
  expect(w.get('textarea').element.value).toBe('{bad'); w.unmount()
})

it.each([
  { form: 'text', selector: 'input[type=text]', input: 'first', value: 'first', other: 'second' },
  { form: 'int', selector: 'input[type=text]', input: '2', value: '2', other: '3' },
  { form: 'dec', selector: 'input[type=text]', input: '1.25', value: '1.25', other: '3.50' },
  { form: 'bool', selector: 'input[type=checkbox]', input: true, value: true, other: false },
  { form: 'time', selector: 'input[type=datetime-local]', input: '2026-01-01T12:00', value: '2026-01-01T12:00:00Z', other: '2026-02-01T12:00:00Z' },
  { form: 'quantity', selector: 'input[type=text]', input: '2', value: '2 kg', other: '3 kg' },
  { form: 'record', selector: 'textarea', input: '{"x":2}', value: { x: 2 }, other: { x: 3 } },
])('edits repeated $form and preserves another member (M6)', async ({ form, selector, input, value, other }) => {
  const w = mount(FieldControl, { props: { catalogId: 'cat', attribute: { ...attribute, form, cardinality: 'list', config: { canonical: 'kg', units: { kg: 'Kilograms' } } }, modelValue: [] } })
  await w.findAll('button').find(b => b.text() === 'Add value')!.trigger('click')
  const added = w.emitted('update:modelValue')!.at(-1)![0] as unknown[]
  await w.setProps({ modelValue: added })
  await w.get(selector).setValue(input)
  if (form === 'int') await w.get(selector).trigger('blur')
  expect(w.emitted('update:modelValue')?.at(-1)?.[0]).toEqual([value])
  await w.setProps({ modelValue: [value, other] })
  if (form === 'bool') await w.findAll(selector)[0].setValue(false)
  await w.findAll(selector)[0].setValue(input)
  if (form === 'int') await w.findAll(selector)[0].trigger('blur')
  expect(w.emitted('update:modelValue')?.at(-1)?.[0]).toEqual([value, other])
  w.unmount()
})

it.each(['int', 'dec'])('preserves exact %s text without numeric rounding', async form => {
  const w = mount(FieldControl, { props: { catalogId: 'cat', attribute: { ...attribute, form }, modelValue: undefined } })
  await w.get('input').setValue('9007199254740993.1250')
  expect(w.emitted('update:modelValue')?.at(-1)?.[0]).toBe('9007199254740993.1250')
  w.unmount()
})

it('keeps component references removable without rendering their machine ids', async () => {
  const id = '95fc46c1-4d10-4786-aad3-b05bfb37e89c'
  const w = mount(FieldControl, { props: { catalogId: 'cat', attribute: { ...attribute, form: 'ref', cardinality: 'set', config: { target: 'component' } }, modelValue: [{ ref: ['component', id] }] } })
  await flushPromises()
  expect(w.text()).not.toContain(id)
  expect(w.text()).toContain('Linked component')
  await w.get('[aria-label="Remove component"]').trigger('click')
  expect(w.emitted('update:modelValue')?.at(-1)?.[0]).toEqual([])
  w.unmount()
})

it('resolves component titles and navigates on click in editable and readonly modes', async () => {
  const id = '11111111-2222-3333-4444-555555555555'
  vi.mocked(api.get).mockResolvedValueOnce({
    data: {
      success: true,
      component_id: id,
      impl_id: 'kickside.pim.binding:catalog',
      meta: { title: 'Winter Collection', icon: 'tabler:packages' },
    },
  } as never)
  const w = mount(FieldControl, {
    props: {
      catalogId: 'cat',
      attribute: { ...attribute, form: 'ref', cardinality: 'one', config: { target: 'component' } },
      modelValue: { ref: ['component', id] },
      readonly: true,
    },
  })
  await flushPromises()
  expect(w.text()).toContain('Winter Collection')
  expect(w.text()).not.toContain('Linked component')
  expect(w.text()).not.toContain(id)
  await w.get('button.pim-chip-link').trigger('click')
  expect(host.navigate).toHaveBeenCalledWith(`/pim/${id}`)
  w.unmount()
})

it('uploads, previews raster thumbnails, and removes single and multi assets cleanly', async () => {
  const pngId = 'aaaaaaaa-1111-2222-3333-444444444444'
  const svgId = 'bbbbbbbb-1111-2222-3333-444444444444'
  vi.mocked(api.post).mockResolvedValueOnce({
    data: { success: true, data: { asset_id: pngId, filename: 'hero.png', media_type: 'image/png', size: 2048 } },
  } as never)

  const single = mount(FieldControl, {
    props: {
      catalogId: 'cat/1',
      attributeCode: 'media.photo',
      attribute: { ...attribute, form: 'ref', cardinality: 'one', config: { target: 'asset', media_types: ['image/*'], max_bytes: 1024 * 1024 } },
      modelValue: undefined,
    },
  })
  const file = new File([new Uint8Array([1, 2, 3])], 'hero.png', { type: 'image/png' })
  single.findComponent(FileUpload).vm.$emit('uploader', { files: [file] })
  await flushPromises()
  expect(api.post).toHaveBeenCalledWith(
    '/api/v1/pim/catalogs/cat%2F1/assets',
    expect.any(FormData),
    { headers: { 'Content-Type': 'multipart/form-data' } },
  )
  expect(single.emitted('update:modelValue')?.at(-1)?.[0]).toEqual({ ref: ['asset', pngId] })

  await single.setProps({ modelValue: { ref: ['asset', pngId] } })
  await flushPromises()
  expect(single.get('img.pim-asset-thumb').attributes('src')).toBe(`/api/v1/pim/catalogs/cat%2F1/assets/${pngId}`)
  expect(single.text()).toContain('hero.png')
  await single.get('[aria-label="Remove hero.png"]').trigger('click')
  expect(single.emitted('update:modelValue')?.at(-1)?.[0]).toBeUndefined()
  single.unmount()

  // Multi cardinality with non-raster SVG renders file chip without <img>, and readonly hides controls.
  vi.mocked(api.get).mockResolvedValueOnce({
    data: { success: true, data: { asset_id: svgId, filename: 'diagram.svg', media_type: 'image/svg+xml', size: 512 } },
  } as never)
  const multi = mount(FieldControl, {
    props: {
      catalogId: 'cat',
      attribute: { ...attribute, form: 'ref', cardinality: 'list', config: { target: 'asset' } },
      modelValue: [{ ref: ['asset', svgId] }],
      readonly: true,
    },
  })
  await flushPromises()
  expect(multi.text()).toContain('diagram.svg')
  expect(multi.find('img').exists()).toBe(false)
  expect(multi.get('a.pim-asset-link').attributes('href')).toBe(`/api/v1/pim/catalogs/cat/assets/${svgId}`)
  expect(multi.findComponent(FileUpload).exists()).toBe(false)
  expect(multi.find('[aria-label^="Remove"]').exists()).toBe(false)
  multi.unmount()
})

it('shows product SKU with title and navigates to the linked product on click', async () => {
  vi.mocked(api.get).mockResolvedValueOnce({
    data: {
      success: true,
      data: {
        product: { product_id: 'p-42', sku: 'SKU-42', family: 'generic', level: 0, is_item: true, status: 'active', version: 1, root_id: 'p-42' },
        values: { 'core.name': { state: 'provided', value: 'Trail Boot', owner: 'p-42' } },
        as_of: 1,
      },
    },
  } as never)
  const navigate = vi.fn()
  const stop = bind(navigate)
  const w = mount(FieldControl, {
    props: {
      catalogId: 'cat',
      attribute: { ...attribute, form: 'ref', cardinality: 'one', config: { target: 'product' } },
      modelValue: { ref: ['product', 'p-42'] },
    },
  })
  await flushPromises()
  expect(w.text()).toContain('SKU-42 · Trail Boot')
  await w.get('button.pim-chip-link').trigger('click')
  expect(navigate).toHaveBeenLastCalledWith('cat/p/p-42')
  stop()
  w.unmount()
})
