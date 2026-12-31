// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { registerControl } from '../../static/element.js'
const find = (selector) => document.querySelector(selector)
class Codes extends HTMLElement {
  set model({ value, edit, label }) {
    const input = document.createElement('input')
    input.setAttribute('aria-label', label)
    input.value = value ?? ''
    input.placeholder = 'Enter codes'
    input.oninput = () => edit(input.value)
    this.replaceChildren(input)
  }
}
customElements.define('example-codes', Codes)
registerControl('codes', 'example-codes')
const sections = [
  {
    id: 'tax',
    title: 'Tax',
    repeated: true,
    fields: [
      { id: 'parcel', label: 'Parcel', type: 'text', required: true },
      { id: 'value', label: 'Amount', type: 'decimal' },
    ],
  },
  {
    id: 'ownership',
    title: 'Ownership',
    fields: [{ id: 'owner', label: 'Owner', type: 'text', required: true }],
  },
  { id: 'mortgage', title: 'Mortgage', fields: [{ id: 'loan', label: 'Loan', type: 'decimal' }] },
  {
    id: 'other',
    title: 'Other matters',
    repeated: true,
    fields: [
      { id: 'document', label: 'Document type', type: 'text', required: true },
      { id: 'codes', label: 'Codes', type: 'text', control: 'codes', required: true },
    ],
  },
]
let version = 1
const full = find('#full'),
  status = find('[role=status]')
function flags(path) {
  return { enabled: path.section !== 'ownership' || !find('#disabled').checked }
}
function mount(view, partial) {
  const list = partial ? sections.slice(0, 1) : sections
  const plan = partial
    ? [{ name: 'tax' }]
    : [
        { name: 'tax' },
        { name: 'save-parcels', section: 'tax', command: true },
        { name: 'ownership', when: 'include-owner' },
        { name: 'mortgage' },
        { name: 'other' },
        { name: 'save-record', command: true },
      ]
  view.mount(
    { title: partial ? 'Tax only' : 'Property record', layout: 'grid', sections: list },
    {
      singleSection: true,
      flags,
      actionLabel: partial ? 'Check tax' : 'Save record',
      context: { recordId: 'sample', expectedVersion: version, definitionRev: '1', policyRev: '1' },
      async action(session) {
        status.textContent = ''
        const result = await session.run(plan, {
          condition: () => !find('#disabled').checked || find('#include').checked,
          check: (name) => session.validate(list.filter((section) => section.id === name)),
          async execute(intent) {
            await Promise.resolve()
            if (intent.expectedVersion !== version)
              return { requestId: intent.requestId, outcome: 'conflict' }
            return {
              requestId: intent.requestId,
              outcome: 'saved',
              version: ++version,
              accepted: intent.changes.map((c) => c.path),
            }
          },
          message: (text) => {
            status.textContent = text
          },
          select: (section) => view.selectSection(section),
          focus: (path) => view.issue({ ...path, message: status.textContent }),
        })
        if (result) status.textContent = partial ? 'Tax checked' : 'Saved'
        if (session.conflict) status.textContent = 'Conflict. Your draft is preserved.'
        find('ol').replaceChildren(
          ...session.trace.map((entry) => {
            const line = document.createElement('li')
            line.textContent = entry.step + ' · ' + entry.phase
            return line
          }),
        )
      },
    },
  )
}
mount(full, false)
for (const section of sections) {
  const tab = document.createElement('button')
  tab.textContent = section.title
  tab.onclick = () => full.selectSection(section.id)
  find('#tabs').append(tab)
}
find('#disabled').onchange = () => full.draw()
find('#change').onclick = () => version++
find('#dialog').onclick = () => {
  mount(find('#tax'), true)
  find('dialog').showModal()
}
find('#close').onclick = () => find('dialog').close()
