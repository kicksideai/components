// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// @vitest-environment happy-dom
import { afterEach, describe, expect, it, vi } from 'vitest'
import { ref } from 'vue'
import type { Ref } from 'vue'
import { flushPromises, mount } from '@vue/test-utils'
import PrimeVue from 'primevue/config'
import Select from 'primevue/select'

const host = vi.hoisted(() => ({ props: null as unknown, events: [] as Array<{ name: string, detail: Record<string, unknown> }> }))
vi.mock('@wippy-fe/webcomponent-vue', () => ({
  useProps: () => host.props,
  useEvents: () => (name: string, detail: Record<string, unknown>) => host.events.push({ name, detail }),
}))
vi.mock('@wippy-fe/proxy', () => ({
  api: { get: async () => ({ status: 200, data: { state: 'ready', data: {
    fields: [{ name: 'value' }, { name: 'label' }], rows: [['mini', 'GPT-4.1 mini']],
  } } }) },
  on: () => () => {},
}))
const { default: DashSelect } = await import('./dash-select.vue')
afterEach(() => { host.events.length = 0 })

describe('select reset and labels', () => {
  it.each([null, ''])('shows All models on load (%j) and uses the same null choice after selecting and clearing', async (initial) => {
    host.props = ref({ tileId: 'picker', requestId: 'r1', dataSources: { main: { url: '/options' } }, params: { model: initial }, options: { label: 'Model', all_label: 'All models' } })
    const wrapper = mount(DashSelect, { global: { plugins: [[PrimeVue, { unstyled: true }]] } })
    await flushPromises()
    const select = wrapper.getComponent(Select)
    expect(wrapper.text()).toContain('All models')
    expect((select.props('options') ?? []).map((item: { label: string }) => item.label)).toEqual(['All models', 'GPT-4.1 mini'])
    expect(host.events.find(event => event.name === 'tile-event')?.detail).toMatchObject({ name: 'options', detail: { options: [{ value: 'mini', label: 'GPT-4.1 mini' }] } })
    select.vm.$emit('update:modelValue', 'o:mini')
    await flushPromises()
    expect(wrapper.text()).toContain('GPT-4.1 mini')
    expect(host.events[host.events.length - 1]?.detail).toMatchObject({ name: 'change', detail: { value: 'mini', label: 'GPT-4.1 mini' } })
    select.vm.$emit('update:modelValue', 'all')
    await flushPromises()
    expect(host.events[host.events.length - 1]?.detail).toMatchObject({ name: 'change', detail: { value: null, label: 'All models' } })
    const props = host.props as Ref<Record<string, unknown>>
    props.value = { ...props.value, params: { model: 'mini' } }
    await flushPromises()
    expect(wrapper.text()).toContain('GPT-4.1 mini')
    props.value = { ...props.value, params: { model: null } }
    await flushPromises()
    expect(wrapper.text()).toContain('All models')
    expect(select.props('modelValue')).toBe('all')
    wrapper.unmount()
  })
})
