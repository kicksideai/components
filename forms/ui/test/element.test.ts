// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import type { Definition, Draft } from '../../static/core.js'
import type { FormElement, Send } from '../../static/element.js'

await import('../../static/element.js')

let form: FormElement
beforeEach(() => {
  form = document.body.appendChild(document.createElement('kickside-form'))
})
afterEach(() => form.remove())

type Fields = Definition['sections'][number]['fields']
const definition = (...fields: Fields): Definition => ({
  title: 'Visit',
  sections: [{ id: 'visit', title: 'Visit', fields }],
})
const rows = (values: Draft[string][number]['values']): Draft => ({ visit: [{ id: 'first', values }] })
const get = <T extends Element>(selector: string) => form.shadowRoot!.querySelector<T>(selector)!
const input = (id: string) => get<HTMLInputElement>('[data-testid="' + id + '"]')
const buttons = () => [...form.shadowRoot!.querySelectorAll('button')].map((b) => b.textContent)
function pick(id: string, file: File) {
  Object.defineProperty(input(id), 'files', { value: [file], configurable: true })
  input(id).dispatchEvent(new Event('change'))
}
const unused: Send = async () => ({})

test('a cleared Yes or No answer is no answer', () => {
  form.mount(definition({ id: 'parking', label: 'Parking', type: 'toggle' }), { send: unused })
  const values = () => form.session.draft.visit![0]!.values
  for (const [choice, value] of [
    ['No', { parking: false }],
    ['Yes', { parking: true }],
    ['', {}],
  ] as const) {
    input('parking').value = choice
    input('parking').dispatchEvent(new Event('change'))
    expect(values()).toEqual(value)
  }
})

test.each([{ readOnly: true }, { enabled: false }, { disabled: true }])(
  'an attachment that cannot change offers no removal %o',
  (flags) => {
    form.mount(definition({ id: 'proof', label: 'Proof', type: 'file' }), {
      values: rows({ proof: 'version' }),
      flags: () => flags,
      send: unused,
    })
    expect(input('proof').disabled).toBe(true)
    expect(input('proof').hidden).toBe(true)
    expect(get('.field small').textContent).toBe('File attached')
    expect(buttons()).toEqual(['Submit'])
  },
)

test('an attachment that can change keeps its file picker', () => {
  form.mount(definition({ id: 'proof', label: 'Proof', type: 'file' }), {
    values: rows({ proof: 'version' }),
    send: unused,
  })
  expect(input('proof').hidden).toBe(false)
})

test('a page that shows the title itself gets the form without it', () => {
  const visit = { ...definition({ id: 'proof', label: 'Proof', type: 'file' }), description: 'Bring a badge.' }
  form.mount(visit, { send: unused })
  expect(get('header h1').textContent).toBe('Visit')
  form.setAttribute('untitled', '')
  form.mount(visit, { send: unused })
  expect(get('h1')).toBeNull()
  expect(get('header p').textContent).toBe('Bring a badge.')
  form.mount({ ...visit, description: undefined }, { send: unused })
  expect(get('header')).toBeNull()
})

test('an attachment is sent as a file with its field and request', async () => {
  const send = vi.fn<Send>(async () => ({ file: 'version' }))
  form.mount(definition({ id: 'proof', label: 'Proof', type: 'file' }), { request: 'one', send })
  expect(input('proof').hasAttribute('accept')).toBe(false)
  pick('proof', new File(['x'.repeat(2 * 1024 * 1024)], 'plan.dwg'))
  await vi.waitFor(() => expect(buttons()).toContain('Remove attachment'))
  const body = send.mock.calls[0]![0] as FormData
  expect([body.get('request'), body.get('field')]).toEqual(['one', 'proof'])
  expect((body.get('file') as File).name).toBe('plan.dwg')
  expect(form.session.draft.visit![0]!.values).toEqual({ proof: 'version' })
  expect(get('.field small').textContent).toBe('Attached: plan.dwg')
})

test('a refused attachment shows the reason at its field', async () => {
  form.mount(definition({ id: 'proof', label: 'Proof', type: 'file' }), {
    send: async () => ({ error: 'This invitation is complete.' }),
  })
  pick('proof', new File(['x'], 'plan.pdf'))
  await vi.waitFor(() => expect(get('.field .error').textContent).toBe('This invitation is complete.'))
  pick('proof', Object.defineProperty(new File(['x'], 'film.mov'), 'size', { value: 26214401 }))
  await vi.waitFor(() => expect(get('.field .error').textContent).toBe('Choose a file up to 25 MiB.'))
})

test('answers above one request stay in the form and name the longest field', async () => {
  const send = vi.fn<Send>(unused)
  form.mount(
    definition(
      { id: 'transcript', label: 'Transcript', type: 'textarea' },
      { id: 'notes', label: 'Notes', type: 'textarea' },
    ),
    { values: rows({ transcript: 'a'.repeat(900000), notes: 'b'.repeat(200000) }), send },
  )
  await form.submit()
  expect(send).not.toHaveBeenCalled()
  expect(get('.field .error').textContent).toBe(
    'Your answers are too long to send. Shorten Transcript first.',
  )
  expect(input('transcript').value.length).toBe(900000)
})

test('a request is sent up to exactly one mebibyte with all the host adds', async () => {
  const send = vi.fn<Send>(async () => ({ receipt: 'accepted' }))
  const host = { id: 'form', revision: 12, token: 't'.repeat(100) }
  const mounted = (story: string) =>
    form.mount(definition({ id: 'story', label: 'Story', type: 'textarea' }), {
      values: rows({ story }),
      request: 'one',
      body: host,
      send,
    })
  const surrounding = { ...host, action: 'submit', request: 'one', answers: rows({ story: '' }) }
  const room = 1048576 - JSON.stringify(surrounding).length
  mounted('a'.repeat(room + 1))
  await form.submit()
  expect(send).not.toHaveBeenCalled()
  mounted('a'.repeat(room))
  await form.submit()
  expect(JSON.stringify(send.mock.calls[0]![0]).length).toBe(1048576)
})

test('a refused answer is shown at its field', async () => {
  const issue = { section: 'visit', rowId: 'first', field: 'name', message: 'Check Name.' }
  form.mount(definition({ id: 'name', label: 'Name', type: 'text' }), {
    values: rows({ name: 'Kim' }),
    send: async () => ({ error: 'Check Name.', details: { issue } }),
  })
  await form.submit()
  expect(get('.field .error').textContent).toBe('Check Name.')
  form.mount(definition({ id: 'name', label: 'Name', type: 'text' }), {
    values: rows({ name: 'Kim' }),
    send: async () => ({ error: 'Form unavailable.' }),
  })
  await form.submit()
  expect(get('form > .error').textContent).toBe('Form unavailable.')
})

test('the confirmation carries no identifier', async () => {
  form.mount(definition({ id: 'name', label: 'Name', type: 'text' }), {
    send: async () => ({ receipt: '56bca431-c55b-40ce-826d-57d5a5cfbed3' }),
  })
  const completed = vi.fn()
  form.addEventListener('completed', (event) => completed((event as CustomEvent).detail))
  await form.submit()
  expect(form.shadowRoot!.textContent).toBe('Thank you. Your response was received.')
  expect(completed).toHaveBeenCalledWith({ receipt: '56bca431-c55b-40ce-826d-57d5a5cfbed3' })
})

test('an edit while the host works stays in the draft', async () => {
  let finish = () => {}
  const visit = definition(
    { id: 'name', label: 'Name', type: 'text' },
    { id: 'zone', label: 'Zone', type: 'choice', control: 'cards', options: ['North', 'South'] },
  )
  form.mount(visit, {
    values: rows({ name: 'Kim' }),
    async action(session) {
      await session.run([{ name: 'save', command: true }], {
        async execute(intent) {
          await new Promise<void>((resolve) => (finish = resolve))
          return { requestId: intent.requestId, outcome: 'saved', version: 2, accepted: intent.changes.map((c) => c.path) }
        },
      })
    },
  })
  const heard = vi.fn()
  const enter = (value: string) => {
    input('name').value = value
    input('name').dispatchEvent(new Event('input'))
  }
  enter('Kim A')
  const saving = form.submit()
  enter('Kim Berg')
  get<HTMLButtonElement>('ks-form-cards button').click()
  form.addEventListener('dirty-change', (event) => heard((event as CustomEvent).detail))
  finish()
  await saving
  expect(form.session.draft.visit![0]!.values).toEqual({ name: 'Kim Berg', zone: 'North' })
  expect(form.session.baseline.visit![0]!.values).toEqual({ name: 'Kim A' })
  expect(heard).toHaveBeenLastCalledWith({ dirty: true })
  expect(form.canClose).toBe(false)
})

test('a request that is too large without a long answer is explained', async () => {
  const send = vi.fn<Send>(unused)
  form.mount(definition({ id: 'name', label: 'Name', type: 'text' }), { body: { id: 'f'.repeat(1048576) }, send })
  await form.submit()
  expect(send).not.toHaveBeenCalled()
  expect(get('form > .error').textContent).toBe('Your answers are too long to send. Remove some items first.')
})

test.each(['choice', 'lookup'] as const)('a %s keeps the spaces of its options', (type) => {
  form.mount(definition({ id: 'zone', label: 'Zone', type, options: ['North  gate', 'South'] }), { send: unused })
  const offered = [...form.shadowRoot!.querySelectorAll('option')].map((option) => option.getAttribute('value'))
  expect(offered.filter(Boolean)).toEqual(['North  gate', 'South'])
})
