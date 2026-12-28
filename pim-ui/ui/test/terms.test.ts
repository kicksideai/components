// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { beforeEach, expect, it, vi } from 'vitest'
import { api } from '@wippy-fe/proxy'
import { pim } from '../src/api'
import { flushPromises, mount } from '@vue/test-utils'
import MultiSelect from 'primevue/multiselect'
import Select from 'primevue/select'
import FieldControl from '../src/app/FieldControl.vue'
import { attribute } from '../src/test/fixtures'

beforeEach(() => { vi.mocked(api.get).mockReset() })
it('vocabulary reads fetch one bounded page, reuse it and invalidate on notifications', async () => {
  vi.mocked(api.get).mockResolvedValue({ data: { success: true, data: { terms: [{ code: 'red', labels: { en: 'Red' }, retired: false }], next: 'next-page', as_of: 1 } } })
  const first = await pim.termsPage('terms-catalog', 'color')
  await pim.termsPage('terms-catalog', 'color')
  expect(api.get).toHaveBeenCalledTimes(1)
  expect(first.next).toBe('next-page')
  await pim.termsPage('terms-catalog', 'color', first.next)
  expect(api.get).toHaveBeenCalledTimes(2)
  expect(vi.mocked(api.get).mock.lastCall?.[1]).toMatchObject({ params: { limit: '50', after: 'next-page' } })
  pim.invalidateTerms('terms-catalog')
  await pim.termsPage('terms-catalog', 'color')
  expect(api.get).toHaveBeenCalledTimes(3)
})
it('term fields offer the loaded choices and load the next page on request', async () => {
  vi.mocked(api.get).mockResolvedValue({ data: { success: true, data: { terms: [{ code: 'red', labels: { en: 'Red' }, retired: false }], next: 'next-page', as_of: 1 } } })
  const w = mount(FieldControl, { props: { catalogId: 'term-field', attribute: { ...attribute, form: 'ref', vocabulary: 'color', config: { target: 'term' }, cardinality: 'set' }, modelValue: [] } })
  await flushPromises()
  const picker = w.findComponent(MultiSelect)
  expect(picker.props('options')).toEqual([{ value: 'red', label: 'Red' }])
  vi.mocked(api.get).mockResolvedValue({ data: { success: true, data: { terms: [{ code: 'blue', labels: { en: 'Blue' }, retired: false }], as_of: 1 } } })
  await w.find('.p-multiselect').trigger('click'); await flushPromises()
  await w.findAll('button').find(button => button.text() === 'Load more choices')!.trigger('click'); await flushPromises()
  expect(vi.mocked(api.get).mock.lastCall?.[1]).toMatchObject({ params: { after: 'next-page' } })
  expect(picker.props('options')).toEqual([{ value: 'red', label: 'Red' }, { value: 'blue', label: 'Blue' }])
  picker.vm.$emit('update:modelValue', ['blue'])
  expect(w.emitted('update:modelValue')?.at(-1)).toEqual([['blue']])
  w.unmount()
})
it('a field with one choice keeps a term no loaded page holds and clears to nothing', async () => {
  vi.mocked(api.get).mockResolvedValue({ data: { success: true, data: { terms: [{ code: 'red', labels: { en: 'Red' }, retired: false }], as_of: 1 } } })
  const w = mount(FieldControl, { props: { catalogId: 'term-single', attribute: { ...attribute, form: 'ref', vocabulary: 'color', config: { target: 'term' } }, label: 'Color', modelValue: { ref: ['term', 'color:old'] } } })
  await flushPromises()
  const picker = w.findComponent(Select)
  expect(w.get('[role=combobox]').attributes('aria-label')).toBe('Color')
  expect(picker.props('modelValue')).toBe('old')
  expect(picker.props('options')).toEqual([{ value: 'old', label: 'old' }, { value: 'red', label: 'Red' }])
  picker.vm.$emit('update:modelValue', null)
  expect(w.emitted('update:modelValue')?.at(-1)).toEqual([undefined])
  w.unmount()
})
it('a media field shows what it holds and never asks for an id', async () => {
  const media = { ...attribute, form: 'ref', config: { target: 'asset' } }
  const w = mount(FieldControl, { props: { catalogId: 'media', attribute: media, modelValue: { ref: ['asset', 'a-1'] } } })
  expect(w.text()).toContain('Attached file')
  expect(w.text()).not.toContain('a-1')
  expect(w.find('button.pim-asset-link').exists()).toBe(true)
  expect(w.find('a[href*="/api/v1/"]').exists()).toBe(false)
  expect(w.find('input[type=text]').exists()).toBe(false)
  await w.setProps({ modelValue: undefined, readonly: true })
  expect(w.text()).toContain('Not set')
  w.unmount()
})
