// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { expect, it } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'
import { schemaForm } from '../../test/controls'
import { reactive } from 'vue'
import Select from 'primevue/select'
import ToggleSwitch from 'primevue/toggleswitch'
import ProcessEditor from './ProcessEditor.vue'
import StateSettings from './StateSettings.vue'
import TransitionSettings from './TransitionSettings.vue'
import ConditionEditor from './ConditionEditor.vue'
import FilterNode from '../query/FilterNode.vue'
import type { Declaration, Process } from '../../types'
it('adds a manual state without declaring an invalid automatic default', async () => {
  const draft = reactive<Declaration>({ processes: [{ id: 'flow', initial: 'ready', states: [{ id: 'ready', name: 'Ready', category: 'unstarted' }], transitions: [] }] })
  const w = mount(ProcessEditor, { props: { draft } })
  await w.findAll('button').find(b => b.text() === 'Add state')!.trigger('click')
  expect(draft.processes![0].transitions).toHaveLength(1)
  expect(draft.processes![0].transitions![0].default).not.toBe(true)
  w.unmount()
})
it('clears a condition validity failure when the condition is disabled', async () => {
  const w = mount(ConditionEditor, { props: { draft: {}, label: 'Release', modelValue: { field: 'state', op: 'eq', value: 'ready' } } })
  w.getComponent(FilterNode).vm.$emit('validity', false)
  await w.getComponent(ToggleSwitch).setValue(false)
  expect(w.emitted('validity')?.at(-1)).toEqual([true])
  w.unmount()
})
it('exposes each automation outcome route through a labeled platform select', async () => {
  const process = reactive<Process>({ id: 'flow', initial: 'build', states: [{ id: 'build', category: 'started', kind: 'automated', run: { stage: 'build' } }, { id: 'done', category: 'completed' }], transitions: [{ id: 'finish', name: 'Finish', from: ['build'], to: 'done' }] })
  const w = mount(StateSettings, { props: { state: process.states[0], process, draft: { processes: [process] } } })
  for (const label of ['If it succeeds, go to', 'If declined or canceled, go to', 'If it fails, go to']) {
    const control = w.findAllComponents(Select).find(c => c.props('ariaLabel') === label)
    expect(control, label).toBeDefined()
    await control!.setValue('finish')
  }
  expect(process.states[0].run).toMatchObject({ on_pass: 'finish', on_cancel: 'finish', on_fail: 'finish' })
  w.unmount()
})
it('names a required field that an automation outcome route does not fill', async () => {
  const process = reactive<Process>({ id: 'flow', initial: 'build', states: [
    { id: 'build', category: 'started', kind: 'automated', require: ['title'], run: { stage: 'build', on_pass: 'finish', on_fail: 'stop' } },
    { id: 'done', name: 'Done', category: 'completed', require: ['title', 'resolution'] }, { id: 'stopped', category: 'canceled' },
  ], transitions: [{ id: 'finish', name: 'Finish', from: ['build'], to: 'done' }, { id: 'stop', name: 'Stop', from: ['build'], to: 'stopped' }] })
  const draft: Declaration = { fields: [{ code: 'title', title: 'Title' }, { code: 'resolution', title: 'Resolution' }], processes: [process] }
  const w = mount(StateSettings, { props: { state: process.states[0], process, draft } })
  expect(w.findAll('.work-route-gap').map(line => line.text())).toEqual(['Done needs Resolution. Fill it before this route can be used.'])
  process.transitions![0].set = [{ field: 'resolution', value: 'delivered' }]
  await flushPromises()
  expect(w.find('.work-route-gap').exists()).toBe(false)
  process.transitions![0].set = [{ field: 'resolution', clear: true }]
  await flushPromises()
  expect(w.findAll('.work-route-gap')).toHaveLength(1)
  w.unmount()
})
it('exposes transition people visibility and evaluation order without changing the draft on mount', async () => {
  const process = reactive<Process>({ id: 'flow', initial: 'ready', states: [{ id: 'ready', category: 'unstarted' }], transitions: [{ id: 'retry', from: ['ready'], to: 'ready' }] })
  const transition = process.transitions![0], before = JSON.stringify(transition)
  const w = mount(TransitionSettings, { props: { transition, process, draft: {} } })
  expect(JSON.stringify(transition)).toBe(before)
  const people = w.findAllComponents(Select).find(c => c.props('ariaLabel') === 'Offer to people')
  expect(people).toBeDefined(); await people!.setValue(false)
  expect(transition).toHaveProperty('people', false)
  const order = w.find('[aria-label="Transition order"]')
  expect(order.exists()).toBe(true)
  w.unmount()
})
it('offers all formula result forms and all Work option categories', async () => {
  const { default: FieldsEditor } = await import('./FieldsEditor.vue')
  const draft = reactive<Declaration>({ fields: [{ code: 'derived', type: 'formula', form: 'int', expression: '1' }, { code: 'status', type: 'option', form: 'text', options: [{ id: 'ready' }] }] })
  const w = mount(FieldsEditor, { props: { draft } })
  const result = w.findAllComponents(Select).find(c => c.props('ariaLabel') === 'Result type')
  expect(result).toBeDefined(); await result!.setValue('text')
  expect(draft.fields![0].form).toBe('text')
  const category = w.findAllComponents(Select).find(c => c.props('ariaLabel') === 'Option category')
  expect(category).toBeDefined(); await category!.setValue('backlog')
  expect(draft.fields![1].options![0].category).toBe('backlog')
  w.unmount()
})
it('uses the custom type’s form, index choices and configuration for a new field', async () => {
  const { default: FieldsEditor } = await import('./FieldsEditor.vue')
  const draft = reactive<Declaration>({})
  const installedTypes = [{ id: 'app:score_type', title: 'Score', form: 'int' as const, indexes: ['number'], config_schema: {
    type: 'object', required: ['limit'], properties: { limit: { type: 'integer', title: 'Score limit', minimum: 1 } },
  } }]
  const w = mount(FieldsEditor, { props: { draft, installedTypes } })
  try {
    await w.get('button[aria-label="Add field"]').trigger('click')
    await w.get('[aria-label="Field name"]').setValue('Score')
    await w.get('button[aria-label="Add field"]').trigger('click')
    const control = (label: string) => w.findAll('label').find(item => item.text().startsWith(label))!.getComponent(Select)
    await control('Allow filters to use').setValue('key')
    const kind = control('Kind')
    expect(kind.props('options')).toContainEqual({ value: 'app:score_type', label: 'Score' })
    expect(w.get('[aria-label="Kind"]').attributes('role')).toBe('combobox')
    expect(w.text()).not.toContain('Custom field type')
    await kind.setValue('app:score_type')
    expect(draft.fields![0]).toMatchObject({ type: 'app:score_type', form: 'int' })
    expect(draft.fields![0].index ?? 'none').toBe('none')
    const index = control('Allow filters to use')
    expect(index.props('options')?.map(option => option.value)).toEqual(['none', 'number'])
    await index.setValue('number')
    await flushPromises()
    const editor = schemaForm(w)
    expect(editor.schema()).toEqual(installedTypes[0].config_schema)
    await editor.report({ limit: 'A value is required.' })
    expect(w.emitted('validity')?.at(-1)).toEqual(['config-0', false])
    await editor.change({ limit: 5 })
    await editor.report()
    expect(draft.fields![0]).toMatchObject({ index: 'number', config: { limit: 5 } })
    expect(w.emitted('validity')?.at(-1)).toEqual(['config-0', true])
    await editor.report({ limit: 'Enter at least 1.' })
    await kind.setValue('text')
    expect(w.find('wc-schema-form').exists()).toBe(false)
    expect(w.emitted('validity')?.filter(([key]) => key === 'config-0').at(-1)).toEqual(['config-0', true])
    expect(draft.fields![0]).toMatchObject({ form: 'text' })
    expect(draft.fields![0]).not.toHaveProperty('type')
    expect(draft.fields![0]).not.toHaveProperty('config')
    expect(draft.fields![0]).not.toHaveProperty('index')
  } finally {
    w.unmount()
  }
})
it('retains backend predicate forms and combines validity from both condition editors', async () => {
  const { default: JsonInput } = await import('./JsonInput.vue')
  const w = mount(ConditionEditor, { props: { draft: {}, label: 'Release', modelValue: { awaiting: true } } })
  const raw = w.findComponent(JsonInput)
  expect(raw.exists()).toBe(true)
  raw.vm.$emit('validity', false); w.getComponent(FilterNode).vm.$emit('validity', true)
  expect(w.emitted('validity')?.at(-1)).toEqual([false])
  raw.vm.$emit('update:modelValue', { awaiting: true })
  expect(w.emitted('update:modelValue')?.at(-1)).toEqual([{ awaiting: true }])
  await w.getComponent(ToggleSwitch).setValue(false)
  expect(w.emitted('validity')?.at(-1)).toEqual([true]); w.unmount()
})
