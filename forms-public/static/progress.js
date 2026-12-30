// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// A respondent explicitly opts in on each device. Neither invitation secrets
// nor staged file identifiers belong in a persistent draft.
const key = 'kickside.forms.draft.' + location.pathname
export function forget() {
  try {
    localStorage.removeItem(key)
  } catch {
    /* Storage may be blocked inside a frame. */
  }
}
function snapshotValid(saved, definition, revision) {
  if (
    !saved ||
    saved.expires <= Date.now() ||
    !Number.isFinite(saved.expires) ||
    saved.revision !== revision ||
    !saved.values ||
    typeof saved.request !== 'string' ||
    !/^[a-f0-9-]{36}$/.test(saved.request)
  )
    return false
  if (Object.keys(saved.values).length !== definition.sections.length) return false
  return definition.sections.every((s) => {
    const rows = saved.values[s.id]
    if (!Array.isArray(rows) || !rows.length || rows.length > (s.repeated ? 50 : 1)) return false
    const ids = new Set()
    return rows.every((r) => {
      if (
        !r?.values ||
        typeof r.values !== 'object' ||
        Array.isArray(r.values) ||
        typeof r.id !== 'string' ||
        ids.has(r.id)
      )
        return false
      ids.add(r.id)
      return Object.entries(r.values).every(([key, value]) => {
        const field = s.fields.find((f) => f.id === key)
        if (!field || field.type === 'file') return false
        if (field.type === 'toggle') return typeof value === 'boolean'
        if (['multi', 'ranking'].includes(field.type))
          return Array.isArray(value) && value.every((v) => field.options.includes(v))
        return typeof value === 'string'
      })
    })
  })
}
export function progress(form, definition, revision, mount) {
  const bar = document.createElement('div')
  bar.className = 'progress'
  form.before(bar)
  if (!definition.resume) {
    forget()
    bar.remove()
    return mount()
  }
  let saved
  try {
    saved = JSON.parse(localStorage.getItem(key) ?? 'null')
    if (saved && !snapshotValid(saved, definition, revision)) {
      forget()
      saved = null
    }
  } catch {
    forget()
    bar.remove()
    return mount()
  }
  function begin(snapshot) {
    const label = document.createElement('label')
    const opt = document.createElement('input')
    opt.type = 'checkbox'
    opt.checked = Boolean(snapshot)
    label.append(
      opt,
      ' Remember answers on this device for 24 hours. Excludes files. Avoid shared devices.',
    )
    bar.replaceChildren(label)
    const persist = () => {
      if (!opt.checked || form.finished) return
      const values = structuredClone(form.session.draft)
      for (const s of definition.sections)
        for (const row of values[s.id])
          for (const f of s.fields) if (f.type === 'file') delete row.values[f.id]
      try {
        localStorage.setItem(
          key,
          JSON.stringify({
            revision,
            request: form.request,
            expires: Date.now() + 86400000,
            values,
            section: definition.sections[form.index].id,
          }),
        )
      } catch {
        forget()
        opt.checked = false
        bar.textContent = 'This browser cannot save progress. Keep this tab open.'
      }
    }
    opt.onchange = () => (opt.checked ? persist() : forget())
    form.addEventListener('dirty-change', persist)
    form.addEventListener(
      'completed',
      () => {
        forget()
        bar.remove()
      },
      { once: true },
    )
    mount(snapshot, persist)
  }
  if (!saved) return begin()
  const resume = document.createElement('button')
  const reset = document.createElement('button')
  resume.textContent = 'Resume saved answers'
  reset.textContent = 'Delete draft and start again'
  resume.onclick = () => begin(saved)
  reset.onclick = () => {
    forget()
    begin()
  }
  bar.append(resume, reset)
  form.message('Saved on this device. Attachments need to be selected again.')
}
