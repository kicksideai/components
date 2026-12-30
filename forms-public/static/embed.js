// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// Load from the configured Forms origin. Only the deployment can select the frame host.
;(() => {
  const origin = new URL(document.currentScript.src).origin
  class EmbeddedForm extends HTMLElement {
    static observedAttributes = ['form-id', 'label']
    resize = (event) => {
      const frame = this.querySelector('iframe')
      if (
        !frame ||
        event.origin !== origin ||
        event.source !== frame.contentWindow ||
        event.data?.type !== 'kickside.forms.height'
      )
        return
      if (Number.isSafeInteger(event.data.height))
        frame.height = String(Math.max(120, Math.min(6000, event.data.height)))
    }
    disconnectedCallback() {
      window.removeEventListener('message', this.resize)
    }
    connectedCallback() {
      window.addEventListener('message', this.resize)
      this.render()
    }
    attributeChangedCallback() {
      if (this.isConnected) this.render()
    }
    render() {
      const id = this.getAttribute('form-id')
      if (!/^[A-Za-z0-9_-]{1,96}$/.test(id || '')) {
        this.textContent = 'Select a form.'
        return
      }
      const frame = document.createElement('iframe')
      frame.src = origin + '/f/' + id
      frame.title = this.getAttribute('label') || 'Form'
      frame.width = '100%'
      frame.height = '720'
      frame.loading = 'lazy'
      frame.referrerPolicy = 'no-referrer'
      frame.setAttribute('sandbox', 'allow-scripts allow-same-origin allow-forms')
      frame.setAttribute('part', 'frame')
      this.replaceChildren(frame)
    }
  }
  if (!customElements.get('kickside-public-form'))
    customElements.define('kickside-public-form', EmbeddedForm)
})()
