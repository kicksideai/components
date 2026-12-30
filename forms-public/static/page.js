// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import '../runtime/element.js'
import { progress, forget } from './progress.js'
const form = document.querySelector('kickside-form')
const token = new URLSearchParams(location.hash.slice(1)).get('invite')
history.replaceState(null, '', location.pathname)
async function call(body) {
  const upload = body instanceof FormData
  if (upload && token) body.set('token', token)
  const response = await fetch(location.pathname, {
    method: 'POST',
    credentials: 'omit',
    headers: upload ? {} : { 'Content-Type': 'application/json' },
    body: upload ? body : JSON.stringify({ ...body, token }),
  })
  if (response.status >= 500) throw Error('No confirmation')
  if (!token && [403, 404].includes(response.status)) forget()
  return response.json()
}
async function load() {
  form.message('Opening form…')
  try {
    const result = await call({ action: 'open' })
    if (!result.definition) return form.message(result.receipt ? 'Response received.' : (result.error ?? 'Form unavailable.'))
    const { definition, revision } = result
    const events = new Set()
    function count(event) {
      if (!definition.insights || events.has(event)) return
      events.add(event)
      call({ action: 'activity', event, revision }).catch(() => events.delete(event))
    }
    count('view')
    form.addEventListener('dirty-change', (e) => {
      if (e.detail.dirty) count('start')
    })
    const mount = (snapshot, persist) =>
      form.mount(definition, {
        values: snapshot?.values,
        request: snapshot?.request,
        initialSection: snapshot?.section,
        step(id) {
          if (definition.layout === 'steps') count('step.' + id)
          persist?.()
        },
        send(body) {
          if (!(body instanceof FormData)) return call({ ...body, revision })
          body.set('revision', revision)
          return call(body)
        },
      })
    if (token) mount()
    else progress(form, definition, revision, mount)
    if (result.frame && window.parent !== window) {
      document.body.classList.add('embedded')
      const observer = new ResizeObserver(() => {
        window.parent.postMessage(
          {
            type: 'kickside.forms.height',
            height: Math.ceil(document.body.getBoundingClientRect().height),
          },
          result.frame,
        )
      })
      observer.observe(document.body)
    }
  } catch {
    form.message('Unable to open the form. Please try again.')
  }
}
if (token) {
  const confirm = document.createElement('button')
  confirm.textContent = 'Open invitation'
  confirm.onclick = () => {
    confirm.remove()
    load()
  }
  form.before(confirm)
} else load()
