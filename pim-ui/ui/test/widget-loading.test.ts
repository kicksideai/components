// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { expect, it, vi } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'
import ScopeFilterForm from '../src/app/ScopeFilterForm.vue'
import { deferred } from '../src/test/fixtures'
import { loadByTagName } from '@wippy-fe/proxy'

const loader = vi.mocked(loadByTagName)
it('shows pending, failed, retry pending and ready without caching a widget failure', async () => {
  const first = deferred<void>(), retry = deferred<void>()
  loader.mockReturnValueOnce(first.promise).mockReturnValueOnce(retry.promise)
  const w = mount(ScopeFilterForm, { props: { schema: { type: 'object', properties: { location: { type: 'string' } } }, modelValue: {} } })
  expect(w.get('[role=status]').text()).toContain('loading')
  first.reject(new Error('offline')); await flushPromises()
  expect(w.get('[role=alert]').text()).toContain('could not be loaded')
  await w.findAll('button').find(b => b.text() === 'Retry')!.trigger('click')
  expect(w.get('[role=status]').text()).toContain('loading')
  retry.resolve(); await flushPromises()
  expect(w.find('wc-schema-form').exists()).toBe(true)
  expect(loader).toHaveBeenCalledTimes(2)
  w.unmount()
})

it('clears the filters it holds', async () => {
  const w = mount(ScopeFilterForm, { props: { schema: { type: 'object' }, modelValue: { 'location.eq': 'main' } } })
  await flushPromises()
  await w.findAll('button').find(b => b.text().includes('Clear filters'))!.trigger('click')
  expect(w.emitted('update:modelValue')?.at(-1)?.[0]).toEqual({})
  w.unmount()
})
