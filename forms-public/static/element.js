// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { EditSession, activeFields, projectAnswers } from './core.js'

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
    this.request = crypto.randomUUID()
    this.uploads = new Map()
    this.index = 0
    this.finished = false
    this.retry = null
    this.busy = false
    this.draw()
  }
  message(text) {
    this.root.replaceChildren(el('p', 'notice', text))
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
    if (input) {
      input.setAttribute('aria-invalid', 'true')
      this.shadowRoot.getElementById(id + '-error').textContent = error.message
    } else this.alert.textContent = error.message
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
    const value = row.values[f.id]
    const edit = (v) => {
      if (state.disabled || state.readOnly || this.busy) return
      this.change({ op: 'set', path, value: v })
      this.shadowRoot.getElementById(id + '-error').textContent = ''
      input.removeAttribute('aria-invalid')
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
    if (f.control) {
      const tag = controls.get(f.control)
      if (!tag) throw Error('Unsupported control')
      input = el(tag)
      input.model = { options: f.options, value, edit, path, label: f.label, ...state }
      input.inert = Boolean(state.disabled || state.readOnly)
    } else if (f.type === 'choice' || f.type === 'toggle') {
      input = el('select')
      input.append(new Option('Select…', ''))
      for (const v of f.options ?? ['Yes', 'No']) input.append(new Option(v, v))
      input.value =
        f.type === 'toggle' && typeof value === 'boolean' ? (value ? 'Yes' : 'No') : (value ?? '')
      input.onchange = () => edit(f.type === 'toggle' && input.value ? input.value === 'Yes' : input.value)
    } else if (f.type === 'file') {
      input = el('input')
      input.type = 'file'
      input.accept = '.pdf,.txt,.jpg,.jpeg,.png'
      if (this.uploads.has(value)) wrap.append(el('small', '', this.uploads.get(value)))
      input.onchange = async () => {
        const file = input.files[0]
        if (!file) return
        if (file.size > 1048576 || !file.size)
          return this.issue({ ...path, message: 'Choose a file up to 1 MiB.' })
        const current = this.session
        this.lock(true)
        try {
          const content = await new Promise((resolve, reject) => {
            const reader = new FileReader()
            reader.onload = () => resolve(reader.result.split(',')[1])
            reader.onerror = reject
            reader.readAsDataURL(file)
          })
          const response = await this.options.send({
            action: 'upload',
            field: f.id,
            content,
            label: file.name,
            request: this.request,
          })
          if (current !== this.session) return
          this.lock(false)
          if (!response.file) throw Error(response.message)
          this.uploads.set(response.file, file.name)
          edit(response.file)
        } catch (e) {
          if (current === this.session) {
            this.lock(false)
            this.issue({ ...path, message: e.message || 'Upload failed.' })
          }
        }
      }
    } else {
      input = el(f.type === 'textarea' ? 'textarea' : 'input')
      if (['email', 'date'].includes(f.type)) input.type = f.type
      if (f.type === 'decimal') input.inputMode = 'decimal'
      if (f.type === 'lookup') {
        const list = el('datalist')
        list.id = id + '-options'
        for (const option of f.options) list.append(new Option(option, option))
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
    head.append(el('h1', '', d.title))
    if (d.description) head.append(el('p', '', d.description))
    if (steps) head.append(el('small', '', 'Step ' + (this.index + 1) + ' of ' + d.sections.length))
    form.append(head)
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
      if (s.repeated && rows.length < 50)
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
          this.index--
          this.draw()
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
  }
  lock(value) {
    this.busy = value
    this.form.inert = value
    this.form.setAttribute('aria-busy', String(value))
  }
  async submit() {
    if (this.busy || this.finished) return
    const d = this.definition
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
    const next = d.layout === 'steps' && this.index < d.sections.length - 1
    const problem = this.session.validate(next ? [d.sections[this.index]] : d.sections, this.options.flags)
    if (problem) return this.issue(problem)
    if (next) {
      this.index++
      this.draw()
      this.form.querySelector('input,select,textarea,button')?.focus()
      return
    }
    const current = this.session
    try {
      this.retry ??= {
        action: 'submit',
        request: this.request,
        answers: projectAnswers(d, current.draft, this.options.flags),
      }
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
        return this.issue(result.issue ?? { message: result.message || 'Unable to submit.' })
      }
      this.lock(false)
      this.finished = true
      current.baseline = structuredClone(current.draft)
      this.dispatchEvent(
        new CustomEvent('dirty-change', { detail: { dirty: false }, bubbles: true, composed: true }),
      )
      this.root.replaceChildren(
        el('h2', '', d.thanks || 'Thank you. Your response was received.'),
        el('p', '', 'Receipt · ' + result.receipt),
      )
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
