// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// A respondent opts in on each device. Invitation secrets and attached files stay out of the draft.
const key = 'kickside.forms.draft.' + location.pathname
export function forget() {
  try {
    localStorage.removeItem(key)
  } catch {
    /* A frame may have no storage. */
  }
}
// A published revision never changes, so a draft of the same revision fits its questions.
export function restore(revision) {
  try {
    const saved = JSON.parse(localStorage.getItem(key))
    if (saved?.revision === revision) return saved
  } catch {
    /* A frame may have no storage. */
  }
  forget()
}
export function keep(revision, definition, form) {
  const values = structuredClone(form.session.draft)
  for (const s of definition.sections)
    for (const row of values[s.id])
      for (const f of s.fields) if (f.type === 'file') delete row.values[f.id]
  try {
    const section = definition.sections[form.index].id
    localStorage.setItem(key, JSON.stringify({ revision, request: form.request, values, section }))
    return true
  } catch {
    forget()
    return false
  }
}
export function progress(form, definition, revision, mount) {
  if (!definition.resume) {
    forget()
    return mount()
  }
  const saved = restore(revision)
  const bar = document.createElement('div')
  bar.slot = 'progress'
  bar.className = 'progress'
  const label = document.createElement('label')
  const choice = document.createElement('input')
  choice.type = 'checkbox'
  choice.checked = Boolean(saved)
  label.append(choice, 'Remember answers on this device')
  const note = document.createElement('p')
  note.textContent = 'Files are not kept. Leave this off on a shared device.'
  bar.append(label, note)
  form.append(bar)
  const persist = () => {
    if (!choice.checked || form.finished || keep(revision, definition, form)) return
    choice.checked = false
    note.textContent = 'This browser cannot keep answers. Leave this page open until you send them.'
  }
  choice.onchange = () => (choice.checked ? persist() : forget())
  form.addEventListener('dirty-change', persist)
  form.addEventListener('completed', forget, { once: true })
  mount(saved, persist)
  if (!saved) return
  const files = definition.sections.some((s) => s.fields.some((f) => f.type === 'file'))
  note.textContent = 'Your answers are back.' + (files ? ' Attach your files again.' : '')
  const reset = document.createElement('button')
  reset.type = 'button'
  reset.textContent = 'Start again'
  reset.onclick = () => {
    forget()
    reset.remove()
    note.textContent = 'Files are not kept. Leave this off on a shared device.'
    mount(undefined, persist)
  }
  bar.append(reset)
}
