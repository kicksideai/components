// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { loadByTagName } from '@wippy-fe/proxy'

// The Kickside Share dialog is the generic widget that Workflows and other modules use. It reads the grants and
// writes them through the component access API, so the plugin has no sharing API of its own. The widget is
// told which component to share. Kickside checks the rights of the caller on every call.
export const SHARE_TAG = 'kickside-share'

export function shareConfig(componentId: string, title: string) {
  return {
    resource_id: componentId,
    access_url: `/api/v1/component-access/grants/${encodeURIComponent(componentId)}`,
    share_url: `/api/v1/component-access/share/${encodeURIComponent(componentId)}`,
    title: title.trim() || 'Dashboard',
  }
}

// Mounts the widget in host and calls onClose once, when the dialog closes. It returns null when the widget
// cannot load. Then no dialog opens, onClose never runs, and the caller must release its own state.
export async function mountShare(host: HTMLElement, componentId: string, title: string, onClose: () => void) {
  host.innerHTML = ''
  if (!customElements.get(SHARE_TAG)) {
    try { await loadByTagName(SHARE_TAG, { timeoutMs: 8000 }) } catch { /* handled below */ }
  }
  if (!customElements.get(SHARE_TAG)) return null
  const el = document.createElement(SHARE_TAG)
  el.setAttribute('config', JSON.stringify(shareConfig(componentId, title)))
  el.style.display = 'block'
  let observer: MutationObserver | null = null
  let seenDialog = false
  let closed = false
  const finish = () => {
    if (closed) return
    closed = true
    observer?.disconnect()
    onClose()
  }
  const checkDialog = () => {
    const visible = !!el.shadowRoot?.querySelector('[role="dialog"]')
    if (visible) seenDialog = true
    else if (seenDialog) finish()
  }
  el.addEventListener('close', finish)
  host.appendChild(el)
  queueMicrotask(() => {
    if (!el.shadowRoot) return
    observer = new MutationObserver(checkDialog)
    observer.observe(el.shadowRoot, { childList: true, subtree: true })
    checkDialog()
  })
  return el
}
