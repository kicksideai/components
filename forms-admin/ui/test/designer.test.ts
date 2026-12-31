// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { enableAutoUnmount, flushPromises, mount, type VueWrapper } from '@vue/test-utils'
import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import PrimeVue from 'primevue/config'

const bridge = vi.hoisted(() => ({
  post: vi.fn(),
  get: vi.fn(),
  confirm: vi.fn(async () => true),
  load: vi.fn(async () => undefined),
  handlers: [] as { topic: string; handler: (message: unknown) => void }[],
}))
vi.mock('@wippy-fe/proxy', () => ({
  api: { post: bridge.post, get: bridge.get },
  host: { confirm: bridge.confirm },
  loadByTagName: bridge.load,
  on: (topic: string, handler: (message: unknown) => void) => {
    const entry = { topic, handler }
    bridge.handlers.push(entry)
    return () => bridge.handlers.splice(bridge.handlers.indexOf(entry), 1)
  },
}))
vi.mock('@wippy-fe/webcomponent-vue', async () => {
  const { onMounted } = await import('vue')
  return { useEvents: () => () => {}, useHostVisibilityRefresh: (load: () => void) => onMounted(load) }
})

import App from '../src/App.vue'
import type { FormData, Summary } from '../src/model'

const ID = '0a0dcd6e-6c43-4f0a-9d0e-0f2f3b1f7a11',
  INVITE = '7c1f6f9e-0a55-4c0e-8f7e-55ab0f5f1c22'
const definition = () => ({
  title: 'Visit',
  description: '',
  layout: 'grid',
  audience: 'invite',
  sections: [{ id: 'visit', title: 'Visit', fields: [{ id: 'name', label: 'Name', type: 'text' as const }] }],
})
const row = (values: Partial<Summary> = {}): Summary => ({
  id: ID, title: 'Visit', access: 15, version: 2, live: 2, responses: 0, changed: '2026-12-30T10:00:00Z', ...values,
})
const record = (values: Partial<FormData> = {}): FormData => ({
  id: ID, access: 15, version: 2, live: 2, audience: 'invite', definition: definition(),
  revisions: [{ revision: 2, created: 1798620000 }], invitations: [{ id: INVITE, created: 1798620000 }], ...values,
})
type Body = { action: string; [key: string]: unknown }
let answers: Record<string, (body: Body) => unknown>
const calls = (action: string) => bridge.post.mock.calls.map((c) => c[1] as Body).filter((b) => b.action === action)

enableAutoUnmount(afterEach)
beforeEach(() => {
  vi.clearAllMocks()
  answers = {
    list: () => ({ origin: 'https://forms.example', forms: [row()], more: false }),
    get: () => record(),
    responses: () => ({ responses: [], sections: {}, counts: {}, count: 0, live: 2, more: false }),
    delete: () => ({ job_id: 'job' }),
  }
  bridge.post.mockImplementation(async (_url: string, body: Body) => ({ data: await answers[body.action]!(body) }))
})
async function start() {
  const view = mount(App, { global: { plugins: [PrimeVue] }, attachTo: document.body })
  await flushPromises()
  return view
}
const button = (view: VueWrapper, name: string) =>
  view.findAll('button').find((b) => b.text() === name || b.attributes('aria-label') === name)!
async function press(view: VueWrapper, name: string) {
  await button(view, name).trigger('click')
  await flushPromises()
}
async function openForm(tab?: string) {
  const view = await start()
  await view.get('.row .name').trigger('click')
  await flushPromises()
  if (tab) await press(view, tab)
  return view
}
async function notify(version: number, responses = 0, other?: Record<string, string>) {
  const meta = other ?? { title: 'Visit', version: String(version), live_revision: '2', response_count: String(responses) }
  for (const { topic, handler } of [...bridge.handlers])
    handler({ topic: topic === '@message' ? 'component.' + ID : topic, data: { event: 'component.meta.changed', component_id: ID, meta, deleted: [] } })
  await flushPromises()
}

test('a new form keeps one id until its first save arrives', async () => {
  const view = await start()
  await press(view, 'New form')
  expect(view.get('header [role=status]').text()).toBe('New form')
  answers.save = () => Promise.reject(new Error('The connection was lost.'))
  await press(view, 'Save draft')
  expect(view.text()).toContain('The connection was lost.')
  answers.save = () => ({ version: 1 })
  answers.get = () => record({ version: 1, live: 0, invitations: [], revisions: [] })
  await press(view, 'Save draft')
  const [first, second] = calls('save')
  expect(first!.id).toMatch(/^[0-9a-f-]{36}$/)
  expect(second).toEqual(first)
  expect(first!.version).toBe(0)
  expect(view.get('header [role=status]').text()).toBe('Draft saved')
  await press(view, 'Back to forms')
  await press(view, 'New form')
  await press(view, 'Save draft')
  expect(calls('save')[2]!.id).not.toBe(first!.id)
})

test('an untouched form has nothing to save and closes without a question', async () => {
  const view = await openForm()
  expect(button(view, 'Save draft').attributes('disabled')).toBeDefined()
  await press(view, 'Back to forms')
  expect(bridge.confirm).not.toHaveBeenCalled()
  expect(view.find('.rows').exists()).toBe(true)
})

test('an invitation can be revoked while a newer draft exists', async () => {
  answers.get = () => record({ version: 3 })
  answers.revoke = () => ({})
  const view = await openForm('Publish')
  await press(view, 'Revoke')
  expect(calls('revoke')).toEqual([{ action: 'revoke', id: ID, invitation: INVITE }])
})

test('the publish page names no internal id outside a link', async () => {
  answers.invite = () => ({ url: `https://forms.example/f/${ID}#invite=${INVITE}` })
  const view = await openForm('Publish')
  await press(view, 'Create invitation')
  const link = view.get<HTMLInputElement>('.copy input').element
  expect(link.type).toBe('text')
  expect(link.value).toContain(INVITE)
  expect(view.text()).not.toMatch(/[0-9a-f]{8}-[0-9a-f]{4}|\bID\b|byte/i)
})

test('a form created elsewhere appears in the open list', async () => {
  answers.list = () => ({ origin: '', forms: [], more: false })
  const view = await start()
  expect(view.findAll('.row')).toHaveLength(0)
  answers.list = () => ({ origin: '', forms: [row()], more: false })
  await notify(1, 0, { title: 'A workspace', status: 'ready' })
  expect(calls('list')).toHaveLength(1)
  await notify(1)
  expect(view.get('.row').text()).toMatch(/Visit/)
  const read = calls('list').length
  await notify(2)
  expect(calls('list')).toHaveLength(read)
})

test('a deletion is confirmed, then shown as running', async () => {
  const view = await start()
  bridge.confirm.mockResolvedValueOnce(false)
  await press(view, 'Delete Visit')
  expect(calls('delete')).toEqual([])
  await press(view, 'Delete Visit')
  expect(calls('delete')).toEqual([{ action: 'delete', id: ID }])
  expect(view.get('.row').text()).toMatch(/Deleting/)
  expect(view.get('.row .name').attributes('disabled')).toBeDefined()
})

test('share and delete follow the rights of the person', async () => {
  answers.list = () => ({ origin: 'disabled', forms: [row({ access: 1 })], more: false })
  answers.get = () => record({ access: 1 })
  const view = await start()
  expect(view.findAll('.row button')).toHaveLength(1)
  await view.get('.row .name').trigger('click')
  await flushPromises()
  expect(view.findAll('nav button').map((b) => b.text())).toEqual(['Preview', 'Responses'])
  expect(button(view, 'Save draft')).toBeUndefined()
})

test('sharing opens the platform dialog for the form', async () => {
  const view = await start()
  await press(view, 'Share Visit')
  const dialog = view.element.parentElement!.querySelector('kickside-share')!
  expect(JSON.parse(dialog.getAttribute('config')!)).toMatchObject({
    resource_id: ID, title: 'Visit', access_url: '/api/v1/component-access/grants/' + ID,
  })
  dialog.dispatchEvent(new CustomEvent('close'))
  await flushPromises()
  expect(view.element.parentElement!.querySelector('kickside-share')).toBeNull()
})

test('an automation starts with the next response of the form', async () => {
  const view = await openForm('Publish')
  await press(view, 'Connect responses')
  const setup = view.get('kickside-sync-create').element
  expect(JSON.parse(setup.getAttribute('input')!)).toEqual({
    title: 'Visit',
    trigger: {
      v: 2,
      source: 'kickside.forms:submissions',
      config: { form_id: ID },
      schedule: { type: 'ticker', expression: '1m' },
      backfill: 'none',
    },
  })
  await press(view, 'Create automation')
  expect(setup.getAttribute('submit-nonce')).toBe('1')
  setup.dispatchEvent(new CustomEvent('created'))
  await flushPromises()
  expect(view.text()).toContain('Connected. Manage it in Automations.')
})

test('the list follows component notifications', async () => {
  const view = await start()
  await notify(3, 1)
  expect(view.get('.row').text()).toContain('1 response')
  expect(calls('list')).toHaveLength(1)
})

test('a change by another editor is announced and keeps the draft', async () => {
  const view = await openForm()
  await view.get('input[aria-label="Form title"]').setValue('My title')
  await notify(3)
  expect(view.text()).toContain('Another editor changed this form.')
  expect(view.get('h1').text()).toBe('My title')
})

test('answers follow the order of the revision they were given in', async () => {
  const field = (id: string, label: string) => ({ id, label, type: 'text' })
  answers.responses = () => ({
    responses: [
      {
        id: 'r1', seq: 1, created: '2026-12-30T10:00:00Z', revision: 1, files: [],
        answers: {
          contact: [{ id: 'a', values: { name: 'Mira' } }],
          visit: [{ id: 'a', values: { arrival: 'Noon', zone: 'North' } }],
        },
      },
    ],
    sections: {
      1: [
        { id: 'visit', title: 'Visit', fields: [field('zone', 'Zone'), field('note', 'Note'), field('arrival', 'Arrival')] },
        { id: 'extra', title: 'Extra', fields: [field('more', 'More')] },
        { id: 'contact', title: 'Contact', fields: [field('name', 'Name')] },
      ],
    },
    counts: {}, count: 1, live: 2, more: false,
  })
  const view = await openForm('Responses')
  expect(view.findAll('.response h3, .response dt, .response dd').map((e) => e.text())).toEqual([
    'Visit', 'Zone', 'North', 'Arrival', 'Noon', 'Contact', 'Name', 'Mira',
  ])
})

test('responses are read again when their number changes', async () => {
  const view = await openForm('Responses')
  expect(calls('responses')).toHaveLength(1)
  await notify(2, 1)
  expect(calls('responses')).toHaveLength(2)
  await notify(2, 1)
  expect(calls('responses')).toHaveLength(2)
  expect(view.text()).toContain('Responses · 0')
})

test('a question stays behind the question it depends on', async () => {
  const conditional = definition()
  conditional.sections[0]!.fields = [
    { id: 'use', label: 'Use', type: 'toggle' },
    { id: 'company', label: 'Company', type: 'text', when: { field: 'use', equals: true } },
  ] as never
  answers.get = () => record({ definition: conditional })
  const view = await openForm()
  await view.findAll('.cell')[1]!.trigger('click')
  await press(view, 'Move field up')
  expect(view.text()).toContain('Move the controlling question first.')
  expect(view.findAll('.cell strong').map((c) => c.text())).toEqual(['Use', 'Company'])
})

// A browser reports the change of a text control when the control loses the focus.
function type(field: HTMLInputElement | HTMLTextAreaElement, value: string) {
  field.focus()
  field.value = value
  field.addEventListener('blur', () => field.dispatchEvent(new Event('change', { bubbles: true })), { once: true })
}
test.each([
  ['Choices, one per line', 'North\nSouth', 'options', ['North', 'South']],
  ['Maximum length', '40', 'max', 40],
])('the save shortcut includes the edit in progress of %s', async (label, value, key, saved) => {
  const visit = definition()
  visit.sections[0]!.fields = [
    label === 'Maximum length'
      ? { id: 'name', label: 'Name', type: 'text' }
      : ({ id: 'zone', label: 'Zone', type: 'choice', options: ['East'] } as never),
  ]
  answers.get = () => record({ definition: visit })
  answers.save = () => ({ version: 3 })
  const view = await openForm()
  await view.get('.cell').trigger('click')
  const box = view.findAll('.inspector .kx-formfield').find((f) => f.text().startsWith(label))!
  const field = box.get<HTMLInputElement>('input, textarea')
  type(field.element, value)
  await field.trigger('keydown', { key: 's', ctrlKey: true })
  await flushPromises()
  const sent = calls('save')[0]!.definition as ReturnType<typeof definition>
  expect(sent.sections[0]!.fields[0]).toMatchObject({ [key]: saved })
  expect(document.activeElement).toBe(field.element)
})

test('a refused invitation shows its reason and no earlier link', async () => {
  answers.invite = () => ({ url: `https://forms.example/f/${ID}#invite=${INVITE}` })
  const view = await openForm('Publish')
  await press(view, 'Create invitation')
  expect(view.find('.copy input').exists()).toBe(true)
  answers.invite = () => Promise.reject(new Error('Publish with invitation access first.'))
  await press(view, 'Create invitation')
  expect(view.text()).toContain('Publish with invitation access first.')
  expect(view.find('.copy input').exists()).toBe(false)
})

test('a refused revocation shows its reason', async () => {
  answers.revoke = () => Promise.reject(new Error('The connection was lost.'))
  const view = await openForm('Publish')
  await press(view, 'Revoke')
  expect(view.text()).toContain('The connection was lost.')
})

test('a response that another editor deletes leaves the open page', async () => {
  const response = { id: 'r1', seq: 1, created: '2026-12-30T10:00:00Z', revision: 2, files: [], answers: {} }
  answers.responses = () => ({ responses: [response], sections: { 2: [] }, counts: {}, count: 1, live: 2, more: false })
  const view = await openForm('Responses')
  expect(view.findAll('.response')).toHaveLength(1)
  answers.responses = () => ({ responses: [], sections: { 2: [] }, counts: {}, count: 0, live: 2, more: false })
  await notify(2, 0)
  expect(view.findAll('.response')).toHaveLength(0)
  expect(view.text()).toContain('Responses · 0')
})

test('step visits carry the labels of the live revision', async () => {
  const draft = definition()
  draft.sections = [{ ...draft.sections[0]!, title: 'Draft title' }]
  answers.get = () => record({ version: 3, definition: draft })
  answers.responses = () => ({
    responses: [], sections: { 2: [{ id: 'visit', title: 'Arrival', fields: [] }, { id: 'stay', title: 'Stay', fields: [] }] },
    counts: { view: 4, 'step.visit': 3, 'step.stay': 2 }, count: 0, live: 2, more: false,
  })
  const view = await openForm('Responses')
  expect(view.findAll('.kx-panel details label').map((l) => l.text())).toEqual([
    expect.stringContaining('Arrival · 3'),
    expect.stringContaining('Stay · 2'),
  ])
})

const inspected = (view: VueWrapper, label: string) =>
  view.findAll('.inspector .kx-formfield').find((f) => f.text().startsWith(label))!.get<HTMLInputElement>('input, textarea')
async function openQuestion(question: object) {
  const visit = definition()
  visit.sections[0]!.fields = [{ id: 'zone', label: 'Zone', ...question } as never]
  answers.get = () => record({ definition: visit })
  answers.save = () => ({ version: 3 })
  const view = await openForm()
  await view.get('.cell').trigger('click')
  return view
}
const points = (view: VueWrapper) =>
  view.findAll('.inspector .kx-formfield')
    .filter((f) => f.text().startsWith('Points for '))
    .map((f) => [f.text().slice('Points for '.length), f.get<HTMLInputElement>('input').element.value])

test.each([
  ['reordered', 'South\nNorth', [['South', '1'], ['North', '10']]],
  ['added', 'North\nWest\nSouth', [['North', '10'], ['West', '0'], ['South', '1']]],
  ['removed', 'South', [['South', '1']]],
  ['renamed', 'North\nWest', [['North', '10'], ['West', '0']]],
])('choices that are %s and their points are undone and redone together', async (_, value, changed) => {
  const view = await openQuestion({ type: 'choice', options: ['North', 'South'], points: [10, 1] })
  const box = inspected(view, 'Choices')
  box.element.value = value
  await box.trigger('change')
  expect(points(view)).toEqual(changed)
  await press(view, 'Undo')
  expect(button(view, 'Undo').attributes('disabled')).toBeDefined()
  await view.get('.cell').trigger('click')
  expect(points(view)).toEqual([['North', '10'], ['South', '1']])
  await press(view, 'Redo')
  await view.get('.cell').trigger('click')
  expect(points(view)).toEqual(changed)
})

test.each([
  ['Use 0–10 scale', { type: 'rating', options: ['1', '2'] }, { options: ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10'] }],
  ['Add ending', undefined, { outcomes: [{ minimum: 1, message: '' }] }],
])('one click on %s is one step to undo and redo', async (name, question, made) => {
  const view = question ? await openQuestion(question) : await openForm()
  answers.save = () => ({ version: 3 })
  await press(view, name)
  await press(view, 'Undo')
  expect(button(view, 'Undo').attributes('disabled')).toBeDefined()
  expect(view.get('header [role=status]').text()).toBe('Published')
  await press(view, 'Redo')
  await press(view, 'Save draft')
  const sent = calls('save')[0]!.definition as ReturnType<typeof definition>
  expect(question ? sent.sections[0]!.fields[0] : sent).toMatchObject(made)
})

function leaving() {
  const event = new Event('beforeunload', { cancelable: true })
  window.dispatchEvent(event)
  return event.defaultPrevented
}
test.each([
  ['Choices', 'East\nWest', { type: 'choice', options: ['East'] }],
  ['Maximum length', '40', { type: 'text' }],
])('leaving the page asks about the edit in progress of %s', async (label, value, question) => {
  const view = await openQuestion(question)
  const box = inspected(view, label),
    before = box.element.value
  const enter = (text: string) => {
    box.element.value = text
    return box.trigger('input')
  }
  expect(leaving()).toBe(false)
  box.element.focus()
  await enter(value)
  expect(leaving()).toBe(true)
  expect(view.get('header [role=status]').text()).toBe('Unsaved changes')
  expect(box.element.value).toBe(value)
  await enter(before)
  box.element.blur()
  await flushPromises()
  expect(leaving()).toBe(false)
  await enter(value)
  await box.trigger('change')
  await press(view, 'Save draft')
  expect(leaving()).toBe(false)
})

test('answers in the preview leave the form as it is', async () => {
  const view = await openForm('Preview')
  await view.get('.preview').trigger('input')
  expect(leaving()).toBe(false)
})

test('reopening a changed form reads the insights of its live revision', async () => {
  const visited = (live: number, title: string) => () => ({
    responses: [], sections: { [live]: [{ id: 'visit', title, fields: [] }] },
    counts: { view: live, 'step.visit': live }, count: 1, live, more: false,
  })
  answers.responses = visited(2, 'Arrival')
  const view = await openForm('Responses')
  await notify(2, 1)
  await notify(3, 1)
  answers.get = () => record({ version: 3, live: 3 })
  answers.responses = visited(3, 'Welcome')
  await press(view, 'Reopen')
  expect(view.findAll('.kx-panel details label').map((l) => l.text())).toEqual([expect.stringContaining('Welcome · 3')])
})

test('embed snippets follow the website of the live revision', async () => {
  const open = { ...definition(), audience: 'open' }
  answers.get = () => record({ audience: 'open', definition: open })
  const view = await openForm('Publish')
  const website = view.findAll('.kx-formfield').find((f) => f.text().startsWith('Website'))!.get('input')
  await website.setValue('https://pages.example.com')
  expect(view.text()).not.toContain('Embed on a website')
  answers.publish = () => ({ version: 3 })
  answers.get = () =>
    record({ version: 3, live: 3, audience: 'open', frame: 'https://pages.example.com', definition: { ...open, frame: 'https://pages.example.com' } })
  await press(view, 'Publish revision')
  expect(view.text()).toContain('Embed on a website')
  await website.setValue('')
  expect(view.text()).toContain('Embed on a website')
})
