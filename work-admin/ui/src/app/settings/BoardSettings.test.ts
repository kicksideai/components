// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { editNumber, getButton, schemaForm } from '../../test/controls'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'
import BoardSettings from './BoardSettings.vue'
import { ApiError } from '../../transport'
import DurationControl from './DurationControl.vue'
import InputNumber from 'primevue/inputnumber'
import { settings } from './api'
import { work } from '../../api'
import { deferred, schema } from '../../test/fixtures'
import { host } from '@wippy-fe/proxy'
import { navigatorKey } from '../route'
import { notify, subscriptions, visibility } from '../../test/setup'
import { emptyOptions } from '../../types'
import type { SchemaPlan } from './model'
vi.mock('./api', () => ({ settings: { plan: vi.fn(), apply: vi.fn(), resume: vi.fn(), configure: vi.fn() } }))
vi.mock('../../api', () => ({ work: { boards: vi.fn(), schema: vi.fn(), options: vi.fn(), updateBoard: vi.fn(), packs: vi.fn(), stateCounts: vi.fn() } }))
const wrappers: ReturnType<typeof mount>[] = []
const reviewed: SchemaPlan = { generation: 2, class: 'cosmetic', changes: [{ code: 'name', class: 'cosmetic', what: 'renamed from title' }], refused: [] }
beforeEach(() => {
  vi.clearAllMocks()
  vi.mocked(work.schema).mockResolvedValue(schema())
  vi.mocked(work.packs).mockResolvedValue({ ui_apps: [], packs: [] })
  vi.mocked(work.stateCounts).mockResolvedValue({})
  vi.mocked(work.options).mockResolvedValue({ ...emptyOptions(), access: { read: true, write: true, admin: true }, schema_options: { plugins: [] } })
  vi.mocked(settings.plan).mockResolvedValue(reviewed)
  vi.mocked(settings.apply).mockResolvedValue({ generation: 2, class: 'cosmetic' })
  vi.mocked(work.boards).mockResolvedValue([{ board_id: 'b', title: 'Delivery', access: { read: true, write: true, admin: true } }])
})
afterEach(() => { for (const wrapper of wrappers.splice(0)) wrapper.unmount() })
async function showFields(w: ReturnType<typeof mount>) {
  await section(w, 'Fields').trigger('click')
}
async function render() {
  const w = mount(BoardSettings, { props: { boardId: 'b' } })
  wrappers.push(w)
  await flushPromises()
  return w
}
function section(w: ReturnType<typeof mount>, label: string) {
  return w.get('nav[aria-label="Board settings sections"]').findAll('.kx-settings-rail-item').find(option => option.text() === label)!
}
async function edit(w: ReturnType<typeof mount>) {
  await showFields(w)
  await w.find('form input[aria-label="Field code"]').setValue('name')
  await flushPromises()
}
it('retains the reviewed schema request and key after an uncertain apply', async () => {
  vi.mocked(settings.apply).mockRejectedValueOnce(new ApiError({ message: 'Connection lost', details: { code: 'apply_unavailable' } }, 'Apply changes', 503)).mockResolvedValue({ generation: 2, class: 'cosmetic' })
  const w = await render(); await edit(w)
  await getButton(w.get('.system-section-head .kx-head-actions'), 'Review changes').trigger('click'); await flushPromises()
  await getButton(w.get('dialog[aria-label="Review changes"]'), 'Apply changes').trigger('click'); await flushPromises()
  expect(w.get('[role="alert"]').text()).toContain('Connection lost')
  expect(w.get('[role="alert"]').text()).toMatch(/Error code:\s*apply_unavailable/)
  await getButton(w.get('dialog[aria-label="Review changes"]'), 'Apply changes').trigger('click'); await flushPromises()
  expect(settings.apply).toHaveBeenCalledTimes(2)
  expect(vi.mocked(settings.apply).mock.calls[1]).toEqual(vi.mocked(settings.apply).mock.calls[0])
})
it('plans the exact editor draft then applies the same generation and request', async () => {
  const w = await render(); await edit(w)
  expect(w.get('.system-section-head .kx-head-actions').findAll('button').filter(button => button.text() === 'Apply')).toHaveLength(0)
  await getButton(w.get('.system-section-head .kx-head-actions'), 'Review changes').trigger('click'); await flushPromises()
  expect(w.get('[aria-label="Schema review"]').text()).toContain('Field key')
  expect(getButton(w.get('dialog[aria-label="Review changes"]'), 'Apply changes').attributes('disabled')).toBeUndefined()
  const plan = vi.mocked(settings.plan).mock.calls[0][1]
  expect(plan.expected_generation).toBe(1)
  expect(plan.declaration.fields?.[0].code).toBe('name')
  await getButton(w.get('dialog[aria-label="Review changes"]'), 'Apply changes').trigger('click'); await flushPromises()
  expect(settings.apply).toHaveBeenCalledWith('b', plan, expect.any(String))
  expect(w.text()).toContain('Board changes applied.')
})
it('plans the first plugin activated on a board', async () => {
  vi.mocked(work.options).mockResolvedValue({ ...emptyOptions(), access: { read: true, write: true, admin: true }, schema_options: { plugins: [{ plugin: 'app:plugin', installed: true, active: false, requires: [], tools: [], lifecycle: { state: 'ready' as const }, projections: {}, title: 'Enhancement', config_schema: { type: 'object', properties: {} } }] } })
  const w = await render()
  await section(w, 'Plugins').trigger('click'); await flushPromises()
  await w.get('[aria-label="Plugins editor"] input[type=checkbox]').setValue(true); await flushPromises()
  await getButton(w.get('.system-section-head .kx-head-actions'), 'Review changes').trigger('click'); await flushPromises()
  expect(vi.mocked(settings.plan).mock.calls[0][1].declaration.plugins).toEqual([{ use: 'app:plugin' }])
  await section(w, 'Plugins').trigger('click'); await flushPromises()
  expect((w.get('[aria-label="Plugins editor"] input[type=checkbox]').element as HTMLInputElement).checked).toBe(true)
})
it('invalidates review on edits and refuses to apply a refused plan', async () => {
  const w = await render(); await edit(w)
  await getButton(w.get('.system-section-head .kx-head-actions'), 'Review changes').trigger('click'); await flushPromises()
  await getButton(w, 'Keep editing').trigger('click')
  await w.find('form input[aria-label="Field code"]').setValue('another')
  expect(w.get('.system-section-head .kx-head-actions').findAll('button').filter(button => button.text() === 'Apply')).toHaveLength(0)
  vi.mocked(settings.plan).mockResolvedValue({ ...reviewed, class: 'refused', refused: [{ code: 'title', class: 'refused', what: 'field.type' }], migration: 'Copy values into a new field.' })
  await getButton(w.get('.system-section-head .kx-head-actions'), 'Review changes').trigger('click'); await flushPromises()
  expect(w.text()).toContain('Copy values into a new field.'); expect(getButton(w.get('dialog[aria-label="Review changes"]'), 'Apply changes').attributes('disabled')).toBeDefined()
  await getButton(w.get('dialog[aria-label="Review changes"]'), 'Apply changes').trigger('click'); await flushPromises()
  expect(settings.apply).not.toHaveBeenCalled()
  expect(settings.apply).not.toHaveBeenCalled()
})
it('preserves drafts across wakeups, blocks stale applies, and disposes subscriptions', async () => {
  const w = await render(); await edit(w)
  await getButton(w.get('.system-section-head .kx-head-actions'), 'Review changes').trigger('click'); await flushPromises()
  vi.mocked(work.schema).mockResolvedValue({ ...schema(), generation: 3 })
  notify('component.b'); await flushPromises()
  expect(w.find<HTMLInputElement>('form input[aria-label="Field code"]').element.value).toBe('name')
  expect(w.text()).toContain('Someone saved new settings while you were editing.')
  expect(w.get('.system-section-head .kx-head-actions').findAll('button').filter(button => button.text() === 'Apply')).toHaveLength(0)
  expect(getButton(w.get('.system-section-head .kx-head-actions'), 'Review changes').attributes('disabled')).toBeDefined()
  await getButton(w.get('.system-section-head .kx-head-actions'), 'Review changes').trigger('click'); await flushPromises()
  expect(settings.apply).not.toHaveBeenCalled()
  const count = vi.mocked(work.schema).mock.calls.length
  await Promise.all([...visibility].map(task => task())); expect(work.schema).toHaveBeenCalledTimes(count + 1)
  await getButton(w.get('.system-section-head .kx-head-actions'), 'Discard').trigger('click'); expect(w.text()).not.toContain('Someone saved new settings while you were editing.')
  w.unmount(); wrappers.pop(); expect(subscriptions.has('component.b')).toBe(false)
})
it('keeps advanced settings with their subject and denies non-admin actors', async () => {
  const w = await render()
  await showFields(w)
  expect(w.text()).toContain('Advanced field settings')
  expect(w.find('[aria-label="Who can read"]').exists()).toBe(true)
  await section(w, 'Access').trigger('click')
  expect(w.text()).toContain('Advanced · Item visibility')
  expect(w.find('[aria-label="Board visibility"]').exists()).toBe(true)
  vi.mocked(work.options).mockResolvedValue({ ...emptyOptions(), access: { read: true, write: true, admin: false }, schema_options: { plugins: [] } })
  notify('component.b'); await flushPromises()
  expect(w.text()).toContain('Ask a board administrator to grant you access'); expect(w.find('form').exists()).toBe(false)
})
it('does not accept a late review after a newer schema response', async () => {
  const w = await render(); await edit(w)
  const pending = deferred<SchemaPlan>(); vi.mocked(settings.plan).mockReturnValue(pending.promise)
  await getButton(w.get('.system-section-head .kx-head-actions'), 'Review changes').trigger('click')
  vi.mocked(work.schema).mockResolvedValue({ ...schema(), generation: 2 }); notify('component.b'); await flushPromises()
  pending.resolve(reviewed); await flushPromises()
  expect(w.find('[aria-label="Schema review"]').exists()).toBe(false); expect(w.findAll('button').filter(button => button.text() === 'Apply changes')).toHaveLength(0)
})
it('resumes a parked migration through Work and shows the returned state', async () => {
  vi.mocked(work.schema).mockResolvedValue({ ...schema(), migration_error: 'State map needs attention' })
  vi.mocked(settings.resume).mockResolvedValue({ resumed: true, job_id: 'job' })
  const w = await render(); expect(w.text()).toContain('State map needs attention')
  await getButton(w, 'Resume updating items').trigger('click'); await flushPromises()
  expect(settings.resume).toHaveBeenCalledWith('b'); expect(w.text()).toContain('Migration resumes.')
})
it('keeps a refused field in the draft and shows Work’s removal reason', async () => {
  const w = await render()
  vi.mocked(settings.plan).mockResolvedValue({ generation: 2, class: 'refused', changes: [], refused: [{ code: 'title', class: 'refused', what: 'removed', count: 3 }] })
  await showFields(w)
  await getButton(w.findAll('.work-field-row')[0], 'Remove field').trigger('click'); await flushPromises()
  expect(w.text()).toContain('Items still hold values in this field.')
  expect(w.text()).toContain('3 items')
  expect(w.findAll('.work-field-row')).toHaveLength(6)
  expect(settings.apply).not.toHaveBeenCalled()
})
it('removes a field holding values from the draft so the review can ask what happens to them', async () => {
  const w = await render()
  vi.mocked(settings.plan).mockResolvedValue({ generation: 2, class: 'refused', changes: [],
    refused: [{ code: 'title', class: 'refused', what: 'field.remove', path: 'fields/title', resolution: 'keep', count: 3 }] })
  await showFields(w)
  await getButton(w.findAll('.work-field-row')[0], 'Remove field').trigger('click'); await flushPromises()
  expect(w.findAll('.work-field-row')).toHaveLength(5)
  expect(w.text()).not.toContain('Items still hold values in this field.')
})
it('discards invalid text and permits a fresh review after correcting the draft', async () => {
  const w = await render()
  await showFields(w)
  const config = w.find('[aria-label="Fields editor"] textarea')
  await config.setValue('{ invalid')
  expect(getButton(w.get('.system-section-head .kx-head-actions'), 'Review changes').attributes('disabled')).toBeDefined()
  await edit(w); await getButton(w.get('.system-section-head .kx-head-actions'), 'Discard').trigger('click'); await flushPromises()
  expect(w.findAll('[aria-invalid=true]')).toHaveLength(0)
  await edit(w); await getButton(w, 'Review changes').trigger('click'); await flushPromises()
  expect(settings.plan).toHaveBeenCalledTimes(1)
  expect(w.find('[aria-label="Schema review"]').exists()).toBe(true)
})
it('renders compiler field errors inline and retains the editable draft', async () => {
  vi.mocked(settings.plan).mockRejectedValue(new ApiError({ message: 'This field cannot index by number.', details: { code: 'invalid_schema', field: 'name' } }, 'Schema plan'))
  const w = await render(); await edit(w); await getButton(w.get('.system-section-head .kx-head-actions'), 'Review changes').trigger('click'); await flushPromises()
  const alert = w.get('.work-field-row [role=alert]').text()
  expect(alert).toContain('This field cannot index by number.')
  expect(alert).toMatch(/Error code:\s*invalid_schema/)
  expect(w.get('.system-section-head .kx-head-actions').findAll('button').filter(button => button.text() === 'Apply')).toHaveLength(0)
  expect(w.find<HTMLInputElement>('form input[aria-label="Field code"]').element.value).toBe('name')
})
it('does not carry a draft or a pending review to another board', async () => {
  const w = await render(); await edit(w)
  const pending = deferred<SchemaPlan>(); vi.mocked(settings.plan).mockReturnValue(pending.promise)
  await getButton(w.get('.system-section-head .kx-head-actions'), 'Review changes').trigger('click')
  await w.setProps({ boardId: 'other' }); await flushPromises()
  pending.resolve(reviewed); await flushPromises()
  expect(w.find('[aria-label="Schema review"]').exists()).toBe(false)
  await showFields(w)
  expect(w.find<HTMLInputElement>('form input[aria-label="Field code"]').element.value).toBe('title')
  expect(subscriptions.has('component.b')).toBe(false)
})

it('opens one Review changes sheet and keeps the draft in its section', async () => {
  const w = await render(); await edit(w)
  expect(w.findAll('.system-section-head')).toHaveLength(1)
  expect(w.get('.work-section-layout .kx-settings-rail-group').text()).toBe('Delivery')
  expect(w.get('.system-section-head').text()).not.toContain('generation')
  expect(w.findAll('[role="tab"]').some(tab => tab.text() === 'Review')).toBe(false)
  await getButton(w, 'Review changes').trigger('click'); await flushPromises()
  expect(settings.plan).toHaveBeenCalledTimes(1)
  expect(w.get('dialog[aria-label="Review changes"]').attributes('open')).toBeDefined()
  expect(getButton(w, 'Apply changes').attributes('disabled')).toBeUndefined()
  await getButton(w, 'Keep editing').trigger('click')
  expect(w.get('[aria-label="Fields editor"]').isVisible()).toBe(true)
  expect(w.get('dialog[aria-label="Review changes"]').attributes('open')).toBeUndefined()
})

it('includes field titles in the exact reviewed and applied declaration', async () => {
  const w = await render()
  await showFields(w)
  await w.find('.work-field-row input[aria-label="Field title"]').setValue('Summary')
  await getButton(w.get('.system-section-head .kx-head-actions'), 'Review changes').trigger('click'); await flushPromises()
  const reviewed = vi.mocked(settings.plan).mock.calls[0][1]
  expect(reviewed.declaration.fields?.[0].title).toBe('Summary')
  expect(reviewed.declaration.fields?.[0]).not.toHaveProperty('label')
  await getButton(w.get('dialog[aria-label="Review changes"]'), 'Apply changes').trigger('click'); await flushPromises()
  expect(settings.apply).toHaveBeenCalledWith('b', reviewed, expect.any(String))
})

it('keeps Apply disabled for an unchanged review and gives one clear sentence', async () => {
  vi.mocked(settings.plan).mockResolvedValue({ generation: 1, class: 'cosmetic', changes: [], refused: [] })
  const w = await render(); await edit(w)
  await getButton(w, 'Review changes').trigger('click'); await flushPromises()
  expect(w.get('[aria-label="Schema review"]').text()).toBe('No changes to apply.')
  expect(getButton(w.get('dialog[aria-label="Review changes"]'), 'Apply changes').attributes('disabled')).toBeDefined()
  await getButton(w.get('dialog[aria-label="Review changes"]'), 'Apply changes').trigger('click')
  expect(settings.apply).not.toHaveBeenCalled()
})
it('refreshes projection health from the latest read while preserving a schema draft', async () => {
  const view = { ...schema(), as_of: 5, plugins: [{ plugin: 'app:plugin', installed: true, active: true, requires: [], tools: [], lifecycle: { state: 'ready' as const }, projections: { index: { last_seq: 2, parked: false, bootstrapping: false } } }] }
  view.declaration.plugins = [{ use: 'app:plugin' }]
  vi.mocked(work.schema).mockResolvedValue(view)
  vi.mocked(work.options).mockResolvedValue({ ...emptyOptions(), access: { read: true, write: true, admin: true }, schema_options: { plugins: [{ plugin: 'app:plugin', installed: true, active: false, requires: [], tools: [], lifecycle: { state: 'ready' as const }, projections: {}, title: 'Search', config_schema: {} }] } })
  const w = await render(); await edit(w); await section(w, 'Plugins').trigger('click'); await flushPromises()
  expect(w.get('.work-plugin-state').text()).toBe('Catching up')
  expect(w.text()).toContain('Catching up · Indexed through 2 of 5 events.')
  vi.mocked(work.schema).mockResolvedValue({ ...view, as_of: 8, plugins: [{ ...view.plugins[0], projections: { index: { last_seq: 8, parked: false, bootstrapping: false } } }] })
  await getButton(w, 'Refresh status').trigger('click'); await flushPromises()
  expect(w.get('.work-plugin-state').text()).toBe('Enabled')
  expect(w.text()).toContain('Up to date · Indexed through 8 of 8 events.')
  expect(w.find<HTMLInputElement>('form input[aria-label="Field code"]').element.value).toBe('name')
})
it('reviews the settings form without validating an unrelated closed process-creation form', async () => {
  const w = await render(); await edit(w)
  await section(w, 'Workflow').trigger('click')
  const name = w.get<HTMLInputElement>('[aria-label="New process name"]')
  const closedDialogValidity = vi.spyOn(name.element, 'reportValidity').mockReturnValue(false)
  await getButton(w.get('.system-section-head .kx-head-actions'), 'Review changes').trigger('click'); await flushPromises()
  expect(closedDialogValidity).not.toHaveBeenCalled()
  expect(settings.plan).toHaveBeenCalledOnce()
})
it('still refuses review when a control owned by the settings form is invalid', async () => {
  const w = await render(); await edit(w)
  await w.get('.work-field-row .work-definition-toggle').trigger('click')
  vi.spyOn(w.get<HTMLInputElement>('[aria-label="Field code"]').element, 'reportValidity').mockReturnValue(false)
  await getButton(w.get('.system-section-head .kx-head-actions'), 'Review changes').trigger('click'); await flushPromises()
  expect(settings.plan).not.toHaveBeenCalled()
})

it('consumes the committed reset once even when a notification supersedes the apply read', async () => {
  const w = await render(); await edit(w)
  await getButton(w, 'Review changes').trigger('click'); await flushPromises()
  const pending = deferred<ReturnType<typeof schema>>()
  vi.mocked(work.schema).mockReturnValueOnce(pending.promise)
  await getButton(w, 'Apply changes').trigger('click'); await flushPromises()
  const committed = schema(); committed.generation = 2; committed.declaration.fields![0].code = 'name'
  vi.mocked(work.schema).mockResolvedValue(committed)
  notify('component.b'); await flushPromises()
  pending.resolve(committed); await flushPromises()
  expect(w.text()).toContain('Board changes applied.')
  expect(w.text()).not.toContain('Unsaved changes'); expect(w.text()).not.toContain('Someone saved new settings while you were editing.')
  await w.find('form input[aria-label="Field code"]').setValue('new_draft')
  notify('component.b'); await flushPromises()
  expect(w.find<HTMLInputElement>('form input[aria-label="Field code"]').element.value).toBe('new_draft')
})
it('initializes a legacy schemaless board at generation zero without claiming access was denied', async () => {
  vi.mocked(work.schema).mockRejectedValue(new ApiError({ message: 'board has no schema', details: { code: 'board_schema_missing' } }, 'Schema'))
  const w = await render()
  expect(w.get('.work-section-layout .kx-settings-rail-group').text()).toBe('Delivery')
  expect(w.text()).not.toContain('Ask a board administrator to grant you access')
  await w.get('[aria-label="Item key prefix"]').setValue('INIT')
  await getButton(w, 'Review changes').trigger('click'); await flushPromises()
  expect(vi.mocked(settings.plan).mock.calls[0][1].expected_generation).toBe(0)
  expect(vi.mocked(settings.plan).mock.calls[0][1].declaration.key_prefix).toBe('INIT')
})
it('keeps service failures retryable without describing them as access denials', async () => {
  vi.mocked(work.schema).mockRejectedValue(new Error('Service unavailable'))
  const w = await render(); expect(w.text()).toContain('Service unavailable')
  expect(w.text()).not.toContain('Ask a board administrator to grant you access')
})
it('blocks Review while a state duration edit is invalid, including after switching sections', async () => {
  const view = schema()
  view.declaration.processes![0].states[1] = { id: 'doing', name: 'In progress', category: 'started', kind: 'automated', run: { stage: 'Build' } }
  vi.mocked(work.schema).mockResolvedValue(view)
  const w = await render(); await edit(w)
  await section(w, 'Workflow').trigger('click')
  await w.get('[aria-label="Edit state In progress"]').trigger('click'); await flushPromises()
  const duration = w.findAllComponents(DurationControl).find(control => control.props('label') === 'Default attempt timeout')!
  await editNumber(duration.getComponent(InputNumber), 0)
  await section(w, 'Item types').trigger('click')
  expect(getButton(w, 'Review changes').attributes('disabled')).toBeDefined()
  await getButton(w, 'Review changes').trigger('click'); await flushPromises()
  expect(settings.plan).not.toHaveBeenCalled()
  await section(w, 'Workflow').trigger('click')
  await editNumber(duration.getComponent(InputNumber), 2)
  await getButton(w, 'Review changes').trigger('click'); await flushPromises()
  expect(settings.plan).toHaveBeenCalledOnce()
})

it('keeps a newer user draft stale if it changes while the committed refresh is still pending', async () => {
  const w = await render(); await edit(w)
  await getButton(w, 'Review changes').trigger('click'); await flushPromises()
  const first = deferred<ReturnType<typeof schema>>(), accepted = deferred<ReturnType<typeof schema>>()
  vi.mocked(work.schema).mockReturnValueOnce(first.promise).mockReturnValueOnce(accepted.promise)
  await getButton(w, 'Apply changes').trigger('click'); await flushPromises()
  notify('component.b'); await flushPromises()
  const committed = schema(); committed.generation = 2; committed.declaration.fields![0].code = 'name'
  first.resolve(committed); await flushPromises()
  await w.get('form input[aria-label="Field code"]').setValue('newer_draft')
  accepted.resolve(committed); await flushPromises()
  expect(w.get<HTMLInputElement>('form input[aria-label="Field code"]').element.value).toBe('newer_draft')
  expect(w.text()).toContain('Someone saved new settings while you were editing.')
})

it('asks before Back discards settings and keeps editing on cancel', async () => {
  const go = vi.fn(), w = mount(BoardSettings, { props: { boardId: 'b' }, global: { provide: { [navigatorKey as symbol]: go } } }); wrappers.push(w)
  await flushPromises(); await edit(w)
  vi.mocked(host.confirm).mockResolvedValueOnce(false)
  await getButton(w, 'Back to board').trigger('click'); await flushPromises()
  expect(go).not.toHaveBeenCalled()
  vi.mocked(host.confirm).mockResolvedValueOnce(true)
  await getButton(w, 'Back to board').trigger('click'); await flushPromises()
  expect(go).toHaveBeenCalledWith({ name: 'board', board: 'b' })
})

it('clears option validity after an earlier field is removed and the duplicate id is corrected', async () => {
  const view = schema()
  view.declaration.fields = [{ id: 1, code: 'first', form: 'text' }, { id: 2, code: 'choices', form: 'text', type: 'option', options: [{ id: 'XL' }, { id: 'XL' }] }]
  view.declaration.item_types = []
  vi.mocked(work.schema).mockResolvedValue(view)
  const w = await render()
  expect(w.get('.system-section-head').findAll('button')).toHaveLength(0)
  await showFields(w)
  await w.findAll('[aria-label="Remove field"]')[0].trigger('click'); await flushPromises()
  await w.findAll('[aria-label="Option ID"]')[1].setValue('42')
  expect(getButton(w, 'Review changes').attributes('disabled')).toBeUndefined()
})

it('keeps the open plugin status visible when a refresh changes only lifecycle progress', async () => {
  const plugin = { plugin: 'app:plugin', installed: true, active: true, requires: [], tools: [], lifecycle: { state: 'pending' as const }, projections: {} }
  const view = schema()
  view.plugins = [plugin]
  view.declaration.plugins = [{ use: plugin.plugin }]
  vi.mocked(work.schema).mockResolvedValue(view)
  vi.mocked(work.options).mockResolvedValue({ ...emptyOptions(), access: { read: true, write: true, admin: true }, schema_options: { plugins: [{ ...plugin, title: 'Search', config_schema: {} }] } })
  const w = await render(); await section(w, 'Plugins').trigger('click')
  await w.get('[aria-label="Plugins editor"] .kx-settings-item-expand').trigger('click')
  expect(w.get('.work-plugin-state').isVisible()).toBe(true)
  vi.mocked(work.schema).mockResolvedValue({ ...view, plugins: [{ ...plugin, lifecycle: { state: 'ready' as const } }] })
  await getButton(w, 'Refresh status').trigger('click'); await flushPromises()
  expect(w.get('.work-plugin-state').isVisible()).toBe(true)
  expect(w.get('.work-plugin-state').text()).toBe('Enabled')
  expect(w.get('[aria-label="Plugins editor"] .kx-settings-item-expand').attributes('aria-expanded')).toBe('true')
})

it('keeps a plugin draft and readable error when its configuration fails review', async () => {
  const plugin = { plugin: 'app:plugin', title: 'Files', installed: true, active: true,
    lifecycle: { state: 'ready' as const }, projections: {}, requires: [], tools: [], config: { limit: 2 },
    config_schema: { properties: { limit: { type: 'integer' } } } }
  const view = schema()
  view.plugins = [plugin]
  view.declaration.plugins = [{ use: plugin.plugin }]
  vi.mocked(work.schema).mockResolvedValue(view)
  vi.mocked(work.options).mockResolvedValue({ ...emptyOptions(), access: { read: true, write: true, admin: true }, schema_options: { plugins: [plugin] } })
  vi.mocked(settings.plan).mockRejectedValueOnce(new ApiError({ message: 'app:plugin effective config is malformed', details: { code: 'plugin_config_invalid' } }, 'Schema plan', 400))
  const w = await render()
  await section(w, 'Plugins').trigger('click')
  await w.get('[aria-label="Plugins editor"] .kx-settings-item-expand').trigger('click')
  await flushPromises()
  await schemaForm(w).change({ limit: 4 })
  await getButton(w, 'Review changes').trigger('click')
  await flushPromises()
  const alert = w.get('[role="alert"]').text()
  expect(alert).toContain('The plugin rejected this configuration. Check its settings and try again.')
  expect(alert).toMatch(/Error code:\s*plugin_config_invalid/)
  expect(alert).not.toContain('app:plugin')
  expect(settings.plan).toHaveBeenCalledWith('b', expect.objectContaining({ plugin_configs: { [plugin.plugin]: { limit: 4 } } }))
  expect(schemaForm(w).config()).toEqual({ limit: 4 })
  expect(settings.configure).not.toHaveBeenCalled()
})

it('reviews the exact Flow and version, preserves permission failures and invalidates a replaced binding', async () => {
  const { api } = await import('@wippy-fe/proxy')
  const Select = (await import('primevue/select')).default
  const view = schema()
  view.declaration.processes![0].states[1] = { id: 'doing', name: 'In progress', category: 'started', kind: 'automated', run: { stage: 'Build' } }
  vi.mocked(work.schema).mockResolvedValue(view)
  vi.mocked(api.get).mockImplementation(async (path: string, options?: { params?: { id?: string } }) => ({ data: path.endsWith('/published') ? { success: true, item: { title: options?.params?.id === 'flow-a' ? 'Deployment checks' : 'Release gates' } } : String(path).endsWith('/versions') ? { success: true, versions: [{ version: 2 }, { version: 1 }] } : { success: true, version: { version: Number(String(path).split('/').at(-1)) } } }) as never)
  const w = await render()
  await section(w, 'Workflow').trigger('click'); await flushPromises()
  await w.get('[aria-label="Edit state In progress"]').trigger('click'); await flushPromises()
  await w.get('wc-workflow-picker').trigger('change', { detail: { flow_ref: { kind: 'flow', id: 'flow-a', version: 2 } } }); await flushPromises()
  expect(getButton(w.get('.system-section-head .kx-head-actions'), 'Review changes').attributes('disabled')).toBeDefined()
  await w.get('.work-flow-version').setValue('1'); await flushPromises()
  await getButton(w.get('.system-section-head .kx-head-actions'), 'Review changes').trigger('click'); await flushPromises()
  const snapshot = vi.mocked(settings.plan).mock.calls.at(-1)![1]
  expect(snapshot.declaration.processes![0].states[1].run?.flow_ref).toEqual({ kind: 'flow', id: 'flow-a', version: 1 })
  expect(w.get('[aria-label="Schema review"]').text()).toContain('Deployment checks · v1')
  expect(w.get('[aria-label="Schema review"]').text()).not.toContain('flow-a')
  vi.mocked(settings.apply).mockRejectedValueOnce(new ApiError({ message: 'Flow READ access denied', details: { code: 'flow_unavailable' } }, 'Schema apply'))
  await getButton(w.get('dialog[aria-label="Review changes"]'), 'Apply changes').trigger('click'); await flushPromises()
  expect(w.text()).toContain('Flow READ access denied')
  expect(w.text()).toContain('Error code: flow_unavailable')
  expect(settings.apply).toHaveBeenCalledWith('b', snapshot, expect.any(String))
  await getButton(w, 'Keep editing').trigger('click')
  await w.get('wc-workflow-picker').trigger('change', { detail: { flow_ref: { kind: 'flow', id: 'flow-b', version: 2 } } }); await flushPromises()
  expect(getButton(w.get('.system-section-head .kx-head-actions'), 'Review changes').attributes('disabled')).toBeDefined()
  await w.get('.work-flow-version').setValue('2'); await flushPromises()
  expect(w.get('.system-section-head .kx-head-actions').text()).toContain('Review changes')
})

it('protects unsaved board descriptions through the settings dirty boundary until save or cancel', async () => {
  vi.mocked(work.updateBoard).mockRejectedValueOnce(new ApiError({ message: 'Could not save description.', details: { code: 'metadata_refused' } }, 'Board')).mockResolvedValue({ board_id: 'b', status: 'updated' })
  const go = vi.fn(), w = mount(BoardSettings, { props: { boardId: 'b' }, global: { provide: { [navigatorKey as symbol]: go } } })
  wrappers.push(w); await flushPromises()
  const editBoard = () => getButton(w, 'Board description and icon').trigger('click')
  const form = () => w.get('form[aria-label="Edit board details"]')
  await editBoard()
  expect(w.emitted('dirty-change')?.at(-1)).toEqual([false])
  await form().get('textarea').setValue('Unsaved release details')
  expect(w.emitted('dirty-change')?.at(-1)).toEqual([true])
  vi.mocked(host.confirm).mockResolvedValueOnce(false)
  await getButton(w, 'Back to board').trigger('click'); await flushPromises()
  expect(go).not.toHaveBeenCalled()
  expect(form().get('textarea').element.value).toBe('Unsaved release details')
  await form().trigger('submit'); await flushPromises()
  expect(w.text()).toContain('Error code: metadata_refused')
  expect(w.emitted('dirty-change')?.at(-1)).toEqual([true])
  await form().trigger('submit'); await flushPromises()
  expect(work.updateBoard).toHaveBeenLastCalledWith('b', { description: 'Unsaved release details' })
  expect(w.emitted('dirty-change')?.at(-1)).toEqual([false])
  await edit(w)
  await form().get('textarea').setValue('Other details')
  await getButton(form(), 'Cancel').trigger('click')
  expect(w.emitted('dirty-change')?.at(-1)).toEqual([true])
  await getButton(w.get('.system-section-head .kx-head-actions'), 'Discard').trigger('click')
  expect(w.emitted('dirty-change')?.at(-1)).toEqual([false])
})

it('shows the schema refusal when stored items still use an uninstalled plugin', async () => {
  const plugin = { plugin: 'app:plugin', installed: false, active: true, requires: [], tools: [],
    lifecycle: { state: 'failed' as const }, projections: {} }
  const view = schema()
  view.plugins = [plugin]
  view.declaration.plugins = [{ use: plugin.plugin }]
  vi.mocked(work.schema).mockResolvedValue(view)
  vi.mocked(work.options).mockResolvedValue({ ...emptyOptions(), access: { read: true, write: true, admin: true },
    schema_options: { plugins: [plugin] } })
  vi.mocked(settings.plan).mockResolvedValue({ ...reviewed, class: 'refused', changes: [],
    refused: [{ code: 'risk', class: 'refused', what: 'removed', count: 1 }] })
  const w = await render()
  await section(w, 'Plugins').trigger('click')
  const pluginEditor = w.get('[aria-label="Plugins editor"]')
  expect(pluginEditor.get('.kx-settings-item-title').text()).toBe('Unavailable plugin')
  expect(pluginEditor.text()).toContain('Not installed')
  await getButton(w, 'Review references').trigger('click')
  await flushPromises()
  expect(vi.mocked(settings.plan).mock.calls[0][1].declaration.plugins).toEqual([])
  const review = w.get('dialog[aria-label="Review changes"]')
  expect(review.text()).toContain('Items still hold values in this field.')
  expect(getButton(review, 'Apply changes').attributes('disabled')).toBeDefined()
})

it('asks what happens to saved values before removing a populated field and keeps them by default', async () => {
  const removal = { code: 'priority', what: 'field.remove', path: 'item_types/task/fields/priority', item_type: 'task', count: 3 }
  vi.mocked(settings.plan)
    .mockResolvedValueOnce({ generation: 1, class: 'refused', changes: [], refused: [{ ...removal, class: 'refused', resolution: 'keep' }], migration: 'Choose how to handle saved values.' })
    .mockResolvedValueOnce({ generation: 2, class: 'semantic', changes: [{ ...removal, class: 'semantic', resolution: 'archive' }], refused: [] })
    .mockResolvedValueOnce({ generation: 2, class: 'semantic', changes: [{ ...removal, class: 'semantic', resolution: 'drop' }], refused: [] })
  const w = await render(); await edit(w)
  await getButton(w.get('.system-section-head .kx-head-actions'), 'Review changes').trigger('click'); await flushPromises()
  const dialog = () => w.get('dialog[aria-label="Review changes"]')
  const panel = () => dialog().get('[aria-label="Fields with saved values"]')
  expect(panel().text()).toContain('Priority · Task')
  expect(panel().text()).toContain('3 items on this board hold values in this field; Task items lose it.')
  expect(panel().get('input[type="radio"][value="keep"]').element).toHaveProperty('checked', true)
  expect(dialog().text()).not.toContain('Blocked changes')
  expect(getButton(dialog(), 'Apply changes').attributes('disabled')).toBeDefined()
  expect(vi.mocked(settings.plan).mock.calls[0][1].resolutions).toEqual({})

  await panel().get('input[type="radio"][value="archive"]').setValue(true); await flushPromises()
  const archived = vi.mocked(settings.plan).mock.calls[1][1]
  expect(archived.resolutions).toEqual({ [removal.path]: 'archive' })
  expect(archived.expected_generation).toBe(schema().generation)
  expect(panel().text()).toContain('Saved values stay stored and return if the field is added back.')
  await getButton(dialog(), 'Apply changes').trigger('click'); await flushPromises()
  expect(vi.mocked(settings.apply).mock.calls[0][1].resolutions).toEqual({ [removal.path]: 'archive' })
})

it('requires an explicit confirmation before deleting saved values and forgets choices when the draft changes', async () => {
  const removal = { code: 'priority', what: 'field.remove', path: 'item_types/task/fields/priority', item_type: 'task', count: 1 }
  vi.mocked(settings.plan)
    .mockResolvedValueOnce({ generation: 1, class: 'refused', changes: [], refused: [{ ...removal, class: 'refused', resolution: 'keep' }] })
    .mockResolvedValueOnce({ generation: 2, class: 'semantic', changes: [{ ...removal, class: 'semantic', resolution: 'drop' }], refused: [] })
  const w = await render(); await edit(w)
  await getButton(w.get('.system-section-head .kx-head-actions'), 'Review changes').trigger('click'); await flushPromises()
  const dialog = () => w.get('dialog[aria-label="Review changes"]')
  await dialog().get('input[type="radio"][value="drop"]').setValue(true); await flushPromises()
  expect(vi.mocked(settings.plan).mock.calls[1][1].resolutions).toEqual({ [removal.path]: 'drop' })
  expect(dialog().text()).toContain('1 item on this board holds a value in this field')
  expect(getButton(dialog(), 'Apply changes').attributes('disabled')).toBeDefined()
  await dialog().get('.work-field-removal-confirm input[type="checkbox"]').setValue(true); await flushPromises()
  expect(getButton(dialog(), 'Apply changes').attributes('disabled')).toBeUndefined()

  await getButton(dialog(), 'Keep editing').trigger('click'); await flushPromises()
  await w.find('form input[aria-label="Field code"]').setValue('label'); await flushPromises()
  vi.mocked(settings.plan).mockResolvedValueOnce(reviewed)
  await getButton(w.get('.system-section-head .kx-head-actions'), 'Review changes').trigger('click'); await flushPromises()
  expect(vi.mocked(settings.plan).mock.calls[2][1].resolutions).toEqual({})
})
