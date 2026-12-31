// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { EditSession, activeFields, activeSections, answer, oversized, projectAnswers } from './core.js'

function el(tag, cls, text) {
  const node = document.createElement(tag)
  if (cls) node.className = cls
  if (text !== undefined) node.textContent = text
  return node
}
function button(text, fn, cls = '') {
  const b = el('button', cls, text)
  b.type = 'button'
  b.onclick = fn
  return b
}
// A text without its own value loses repeated spaces.
function listed(text) {
  const option = el('option', '', text)
  option.value = text
  return option
}
class ChoiceCards extends HTMLElement {
  set model({ options, value, edit }) {
    this.setAttribute('role', 'group')
    for (const option of options) {
      const b = button(option, () => {
        edit(option)
        for (const child of this.children) child.setAttribute('aria-pressed', String(child === b))
      })
      b.setAttribute('aria-pressed', String(value === option))
      this.append(b)
    }
  }
}
if (!customElements.get('ks-form-cards')) customElements.define('ks-form-cards', ChoiceCards)
const controls = new Map([['cards', 'ks-form-cards']])
export function registerControl(key, tag) {
  if (controls.has(key) || !customElements.get(tag)) throw Error('Register a unique, installed control')
  controls.set(key, tag)
}
// Uploads stores up to this many bytes for a file that a form owns.
const FILE_BYTES = 25 * 1024 * 1024
const rowKey = () => 'r' + crypto.randomUUID()
export class FormElement extends HTMLElement {
  constructor() {
    super()
    this.attachShadow({ mode: 'open' })
    const css = el('link')
    css.rel = 'stylesheet'
    css.href = new URL('./form.css', import.meta.url).href
    this.root = el('div')
    this.shadowRoot.append(css, this.root)
  }
  mount(definition, options = {}) {
    this.session = new EditSession(definition, options.values, options.context)
    this.options = options
    this.request = options.request ?? crypto.randomUUID()
    this.uploads = new Map()
    this.failedUploads = new Map()
    this.index = 0
    if (options.initialSection && definition.layout === 'steps') {
      const section = activeSections(definition, this.session.draft).find(
        (s) => s.id === options.initialSection,
      )
      if (section) this.index = definition.sections.indexOf(section)
    }
    this.finished = false
    this.retry = null
    this.busy = false
    this.draw()
  }
  message(text, action) {
    this.root.replaceChildren(el('p', 'notice', text))
    if (!action) return
    const bar = el('footer')
    bar.append(button(action.label, action.run, 'primary'))
    this.root.append(bar)
  }
  get canClose() {
    return !this.retry && !this.busy && this.session?.canClose
  }
  get definition() {
    return this.session.definition
  }
  change(c) {
    this.session.patch(c)
    this.dispatchEvent(
      new CustomEvent('dirty-change', {
        detail: { dirty: !this.session.canClose },
        bubbles: true,
        composed: true,
      }),
    )
  }
  selectSection(id) {
    const i = this.definition.sections.findIndex((s) => s.id === id)
    if (i < 0) throw Error('Unknown section')
    this.index = i
    this.draw()
  }
  focusPath(path) {
    const node = this.shadowRoot.getElementById(path.field + ':' + path.rowId)
    const target = node?.querySelector('input,button,select,textarea') ?? node
    if (!target || target.disabled || target.closest('[hidden],[inert]')) {
      this.alert.textContent = this.session.issue?.message || 'This field is unavailable.'
      this.alert.focus()
    } else target.focus()
  }
  issue(error) {
    const section = this.definition.sections.findIndex((s) => s.id === error.section)
    if (section >= 0) this.index = section
    this.draw()
    const id = error.field + ':' + error.rowId
    const input = this.shadowRoot.getElementById(id)
    if (!input) {
      this.alert.textContent = error.message
      return this.alert.focus()
    }
    input.setAttribute('aria-invalid', 'true')
    this.shadowRoot.getElementById(id + '-error').textContent = error.message
    this.focusPath(error)
  }
  field(s, row, f) {
    const path = { section: s.id, rowId: row.id, field: f.id }
    const id = f.id + ':' + row.id
    const wrap = el('div', f.wide || f.type === 'textarea' ? 'field full' : 'field')
    const state = { ...this.options.flags?.(path) }
    if (state.enabled === false) state.disabled = true
    const label = el('label', '', f.label + ((state.required ?? f.required) ? ' *' : ''))
    label.id = id + '-label'
    label.htmlFor = id
    wrap.append(label)
    if (state.visible === false) wrap.hidden = true
    const value = answer(row.values, f.id)
    const edit = (v) => {
      if (state.disabled || state.readOnly || this.form.inert) return
      this.change(v === undefined ? { op: 'unset', path } : { op: 'set', path, value: v })
      this.shadowRoot.getElementById(id + '-error').textContent = ''
      input.removeAttribute('aria-invalid')
      if (this.definition.layout === 'steps') this.updateSteps()
      if (s.fields.some((x) => x.when?.field === f.id)) {
        const active = new Set(activeFields(s, rowAt(this.session.draft, path).values))
        for (const field of s.fields) {
          const box = this.shadowRoot.getElementById(field.id + ':' + row.id)?.closest('.field')
          if (box)
            box.hidden =
              !active.has(field) || this.options.flags?.({ ...path, field: field.id })?.visible === false
        }
      }
    }
    let input
    if (f.type === 'multi' || f.type === 'ranking') {
      input = el('div', 'selections')
      input.setAttribute('role', 'group')
      input.inert = Boolean(state.disabled || state.readOnly)
      const choices = new Map()
      for (const option of f.options) {
        const line = el('label')
        const choice = el('input')
        choice.type = 'checkbox'
        choice.checked = value?.includes(option) ?? false
        choice.onchange = () => {
          const ordered = answer(rowAt(this.session.draft, path).values, f.id) ?? []
          const selected = choice.checked ? [...ordered, option] : ordered.filter((x) => x !== option)
          edit(selected.length ? selected : undefined)
          paint(selected)
        }
        const caption = el('span')
        choices.set(option, caption)
        line.append(choice, caption)
        input.append(line)
      }
      function paint(selected) {
        for (const [option, caption] of choices) {
          const rank = selected.indexOf(option)
          caption.textContent = f.type === 'ranking' && rank >= 0 ? rank + 1 + '. ' + option : option
        }
      }
      if (f.type === 'ranking')
        input.prepend(el('small', '', 'Choose in order of preference. Uncheck to change a rank.'))
      paint(value ?? [])
    } else if (f.control || f.type === 'rating') {
      const tag = controls.get(f.control ?? 'cards')
      if (!tag) throw Error('Unsupported control')
      input = el(tag)
      input.model = { options: f.options, value, edit, path, label: f.label, ...state }
      input.inert = Boolean(state.disabled || state.readOnly)
    } else if (f.type === 'choice' || f.type === 'toggle') {
      input = el('select')
      const none = el('option', '', 'Select…')
      none.value = ''
      input.append(none, ...(f.options ?? ['Yes', 'No']).map(listed))
      input.value =
        f.type === 'toggle' && typeof value === 'boolean' ? (value ? 'Yes' : 'No') : (value ?? '')
      input.onchange = () =>
        edit(f.type !== 'toggle' ? input.value : input.value ? input.value === 'Yes' : undefined)
    } else if (f.type === 'file') {
      input = el('input')
      input.type = 'file'
      const fixed = Boolean(state.disabled || state.readOnly)
      input.hidden = Boolean(fixed && value)
      const discard = () => {
        this.failedUploads.delete(id)
        this.uploads.delete(value)
        this.change({ op: 'unset', path })
        this.draw()
        this.focusPath(path)
      }
      const name = this.uploads.get(value)
      if (value) wrap.append(el('small', '', name ? 'Attached: ' + name : 'File attached'))
      if (!fixed && (value || this.failedUploads.has(id)))
        wrap.append(button(value ? 'Remove attachment' : 'Clear failed upload', discard))
      const rejectFile = (message) => {
        this.failedUploads.set(id, { ...path, message })
        this.issue({ ...path, message })
      }
      input.onchange = async () => {
        const file = input.files[0]
        if (!file) return
        if (value) {
          this.uploads.delete(value)
          this.change({ op: 'unset', path })
        }
        if (!file.size) return rejectFile('This file is empty. Choose another one.')
        if (file.size > FILE_BYTES) return rejectFile('Choose a file up to 25 MiB.')
        const current = this.session
        const upload = new FormData()
        for (const [name, value] of Object.entries(this.options.body ?? {})) upload.set(name, value)
        upload.set('request', this.request)
        upload.set('field', f.id)
        upload.set('file', file, file.name)
        this.lock(true)
        try {
          const response = await this.options.send(upload)
          if (current !== this.session) return
          this.lock(false)
          if (!response.file) return rejectFile(response.error || 'Upload failed.')
          this.failedUploads.delete(id)
          this.uploads.set(response.file, file.name)
          edit(response.file)
          this.draw()
          this.focusPath(path)
        } catch {
          if (current !== this.session) return
          this.lock(false)
          rejectFile('Upload failed. Choose the file again.')
        }
      }
    } else {
      input = el(f.type === 'textarea' ? 'textarea' : 'input')
      if (['email', 'date'].includes(f.type)) input.type = f.type
      if (f.type === 'decimal') input.inputMode = 'decimal'
      if (f.type === 'lookup') {
        const list = el('datalist')
        list.id = id + '-options'
        list.append(...f.options.map(listed))
        wrap.append(list)
        input.setAttribute('list', list.id)
      }
      input.value = value ?? ''
      input.oninput = () => edit(input.value)
    }
    input.id = id
    if (state.readOnly && ['INPUT', 'TEXTAREA'].includes(input.tagName) && input.type !== 'file') {
      input.readOnly = true
      input.disabled = Boolean(state.disabled)
    } else input.disabled = Boolean(state.disabled || state.readOnly)
    input.setAttribute('aria-labelledby', label.id)
    input.setAttribute('aria-required', String(!!(state.required ?? f.required)))
    input.setAttribute('aria-describedby', id + '-error' + (f.help ? ' ' + id + '-help' : ''))
    input.dataset.testid = f.id
    wrap.append(input)
    if (f.help) {
      const help = el('small', '', f.help)
      help.id = id + '-help'
      wrap.append(help)
    }
    const error = el('div', 'error')
    error.id = id + '-error'
    error.setAttribute('role', 'alert')
    const failure = this.failedUploads.get(id)
    if (failure) {
      input.setAttribute('aria-invalid', 'true')
      error.textContent = failure.message
    }
    wrap.append(error)
    return wrap
  }
  draw() {
    const d = this.definition,
      steps = d.layout === 'steps',
      single = this.options.singleSection
    const form = el('form', d.layout ?? 'stack')
    this.form = form
    form.noValidate = true
    form.onsubmit = (e) => {
      e.preventDefault()
      this.submit()
    }
    this.root.className = d.theme ?? 'forest'
    const head = el('header')
    if (!this.hasAttribute('untitled')) head.append(el('h1', '', d.title))
    if (d.description) head.append(el('p', '', d.description))
    if (steps) head.append(el('small', 'progress'))
    const progress = el('slot')
    progress.name = 'progress'
    if (head.hasChildNodes()) form.append(head)
    form.append(progress)
    for (const s of steps || single ? [d.sections[this.index]] : d.sections) {
      const section = el('fieldset')
      section.append(el('legend', '', s.title))
      const rows = this.session.draft[s.id]
      rows.forEach((row, i) => {
        const group = el('div', 'fields')
        if (s.repeated) {
          const toolbar = el('div', 'row full')
          toolbar.append(el('b', '', 'Item ' + (i + 1)))
          if (i)
            toolbar.append(
              button('Move up', () => {
                this.change({
                  op: 'move',
                  path: { section: s.id, rowId: row.id },
                  beforeRowId: rows[i - 1].id,
                })
                this.draw()
                this.focusPath({ field: s.fields[0].id, rowId: row.id })
              }),
            )
          if (rows.length > 1)
            toolbar.append(
              button('Remove', () => {
                for (const f of s.fields) this.uploads.delete(answer(row.values, f.id))
                this.change({ op: 'remove', path: { section: s.id, rowId: row.id } })
                this.draw()
              }),
            )
          group.append(toolbar)
        }
        const active = new Set(activeFields(s, row.values))
        for (const f of s.fields) {
          const box = this.field(s, row, f)
          if (!active.has(f)) box.hidden = true
          group.append(box)
        }
        section.append(group)
      })
      if (s.repeated)
        section.append(
          button('+ Add item', () => {
            const rowId = rowKey()
            this.change({ op: 'insert', path: { section: s.id, rowId } })
            this.draw()
            this.focusPath({ field: s.fields[0].id, rowId })
          }),
        )
      form.append(section)
    }
    this.alert = el('div', 'error')
    this.alert.tabIndex = -1
    this.alert.setAttribute('role', 'alert')
    const actions = el('footer')
    if (!single && steps && this.index)
      actions.append(
        button('Back', () => {
          const path = activeSections(d, this.session.draft)
          this.index = d.sections.indexOf(path[path.indexOf(d.sections[this.index]) - 1])
          this.draw()
          this.focusStep()
        }),
      )
    actions.append(
      el(
        'button',
        'primary',
        this.options.actionLabel ||
          (!single && steps && this.index < d.sections.length - 1 ? 'Continue →' : d.submit || 'Submit'),
      ),
    )
    form.append(this.alert, actions)
    this.root.replaceChildren(form)
    if (steps) this.updateSteps()
    this.options.step?.(d.sections[this.index].id)
  }
  updateSteps() {
    const path = activeSections(this.definition, this.session.draft)
    const pos = path.indexOf(this.definition.sections[this.index])
    this.form.querySelector('.progress').textContent = 'Step ' + (pos + 1) + ' of ' + path.length
    if (!this.options.actionLabel && !this.options.singleSection)
      this.form.querySelector('.primary').textContent =
        pos + 1 < path.length ? 'Continue →' : this.definition.submit || 'Submit'
  }
  focusStep() {
    const input = this.form.querySelector(
      '.field:not([hidden]) :is(input,select,textarea,button):not(:disabled)',
    )
    ;(input ?? this.form.querySelector('.primary'))?.focus()
  }
  lock(value) {
    this.busy = value
    this.form.inert = value
    this.form.setAttribute('aria-busy', String(value))
  }
  async submit() {
    if (this.busy || this.finished) return
    const d = this.definition
    const path = activeSections(d, this.session.draft)
    const next = d.layout === 'steps' && path[path.indexOf(d.sections[this.index]) + 1]
    for (const [key, failure] of this.failedUploads) {
      const row = rowAt(this.session.draft, failure)
      const section = d.sections.find((s) => s.id === failure.section)
      if (
        row &&
        path.includes(section) &&
        (!next || section === d.sections[this.index]) &&
        activeFields(section, row.values).some((f) => f.id === failure.field)
      )
        return this.issue(failure)
      if (!row) this.failedUploads.delete(key)
    }
    if (this.options.action) {
      const current = this.session
      this.busy = true
      try {
        await this.options.action(current, this)
      } finally {
        if (this.session === current) {
          this.busy = false
          this.dispatchEvent(
            new CustomEvent('dirty-change', {
              detail: { dirty: !current.canClose },
              bubbles: true,
              composed: true,
            }),
          )
        }
      }
      return
    }
    const problem = this.session.validate(next ? [d.sections[this.index]] : path, this.options.flags)
    if (problem) return this.issue(problem)
    if (next) {
      this.index = d.sections.indexOf(next)
      this.draw()
      this.focusStep()
      return
    }
    const current = this.session
    try {
      const request = this.retry ?? {
        ...this.options.body,
        action: 'submit',
        request: this.request,
        answers: projectAnswers(d, current.draft, this.options.flags),
      }
      const excess = oversized(d, request)
      if (excess) return this.issue(excess)
      this.retry = request
    } catch (error) {
      this.alert.textContent = error.message
      return
    }
    this.lock(true)
    try {
      const result = await this.options.send(structuredClone(this.retry))
      if (this.session !== current) return
      if (result.uncertain) throw Error('Unknown outcome')
      this.retry = null
      if (!result.receipt) {
        this.lock(false)
        return this.issue(result.details?.issue ?? { message: result.error || 'Unable to submit.' })
      }
      this.lock(false)
      this.finished = true
      current.baseline = structuredClone(current.draft)
      current.trace = []
      this.dispatchEvent(
        new CustomEvent('dirty-change', { detail: { dirty: false }, bubbles: true, composed: true }),
      )
      this.root.replaceChildren(
        el('h2', '', result.ending || d.thanks || 'Thank you. Your response was received.'),
      )
      const confirmation = this.root.querySelector('h2')
      confirmation.tabIndex = -1
      confirmation.focus()
      this.dispatchEvent(
        new CustomEvent('completed', {
          detail: { receipt: result.receipt },
          bubbles: true,
          composed: true,
        }),
      )
    } catch {
      if (this.session === current) {
        this.lock(false)
        for (const node of this.form.querySelectorAll('fieldset,footer')) node.inert = true
        this.alert.replaceChildren(
          'No confirmation yet. ',
          button('Retry this request', () => this.submit()),
        )
        this.alert.querySelector('button').focus()
      }
    }
  }
}
function rowAt(draft, path) {
  return draft[path.section].find((r) => r.id === path.rowId)
}
if (!customElements.get('kickside-form')) customElements.define('kickside-form', FormElement)
