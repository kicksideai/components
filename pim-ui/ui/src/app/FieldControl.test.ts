// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { expect, it } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'
import FieldControl from './FieldControl.vue'
import { attribute } from '../test/fixtures'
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
