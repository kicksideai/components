// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import './element.js'
const form = document.querySelector('kickside-form')
const token = new URLSearchParams(location.hash.slice(1)).get('invite')
history.replaceState(null, '', location.pathname)
async function call(body) {
  const response = await fetch(location.pathname, {
    method: 'POST',
    credentials: 'omit',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ...body, token }),
  })
  if (response.status >= 500) throw Error('No confirmation')
  return response.json()
}
async function load() {
  form.message('Opening form…')
  try {
    const result = await call({ action: 'open' })
    if (!result.definition) return form.message(result.message ?? 'Form unavailable.')
    form.mount(result.definition, { send: (body) => call({ ...body, revision: result.revision }) })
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
