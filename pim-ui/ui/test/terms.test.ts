// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { beforeEach, expect, it, vi } from 'vitest'
import { api } from '@wippy-fe/proxy'
import { pim } from '../src/api'
import { flushPromises, mount } from '@vue/test-utils'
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
it('term fields show a bounded page and expose the returned cursor', async () => {
  vi.mocked(api.get).mockResolvedValue({ data: { success: true, data: { terms: [{ code: 'red', labels: { en: 'Red' }, retired: false }], next: 'next-page', as_of: 1 } } })
  const w = mount(FieldControl, { props: { catalogId: 'term-field', attribute: { ...attribute, form: 'ref', vocabulary: 'color', config: { target: 'term' }, cardinality: 'set' }, modelValue: [] } })
  await flushPromises()
  expect(w.find('input[type=search]').attributes('placeholder')).toContain('this page')
  await w.findAll('button').find(button => button.text() === 'Next terms')!.trigger('click'); await flushPromises()
  expect(vi.mocked(api.get).mock.lastCall?.[1]).toMatchObject({ params: { after: 'next-page' } })
  w.unmount()
})
