// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { define } from '@wippy-fe/proxy'
import { mountPage } from './pageMount'
import mountCss from './mount.css?inline'

class DashboardPageView extends HTMLElement {
  static observedAttributes = ['page-id', 'sub-path', 'host-header', 'host-css']

  private root?: HTMLDivElement
  private mount?: ReturnType<typeof mountPage>

  connectedCallback(): void {
    const style = document.createElement('style')
    style.textContent = `${mountCss}
      dashboard-page-view { display: block; width: 100%; height: 100%; box-sizing: border-box; }
      dashboard-page-view > .dashboard-page__mount { height: 100%; }`
    this.root = document.createElement('div')
    this.root.className = 'dashboard-page__mount'
    this.replaceChildren(style, this.root)
    this.addEventListener('dash-refresh-request', this.refresh)
    if (this.getAttribute('page-id'))
      this.loadPage()
  }

  disconnectedCallback(): void {
    this.removeEventListener('dash-refresh-request', this.refresh)
    this.mount?.dispose()
    this.mount = undefined
    this.root = undefined
  }

  attributeChangedCallback(name: string, previous: string | null, value: string | null): void {
    if (!this.root || previous === value)
      return
    if (name === 'page-id')
      this.loadPage()
    else if (name === 'sub-path')
      void this.mount?.setRoute(value ?? '')
    else if (name === 'host-css')
      this.mount?.setHostCss(value ?? '')
    else
      this.mount?.setHostHeader(this.hostHeader)
  }

  private get hostHeader(): boolean {
    const value = this.getAttribute('host-header')
    return value !== null && value !== 'false'
  }

  private refresh = (event: Event): void => {
    if (event.target === this)
      this.mount?.refresh()
  }

  private loadPage(): void {
    if (!this.root)
      return
    this.mount?.dispose()
    this.mount = mountPage(this.root, this.getAttribute('page-id') ?? '', {
      route: this.getAttribute('sub-path') ?? '',
      hostHeader: this.hostHeader,
      hostCss: this.getAttribute('host-css') ?? '',
      deniedState: 'unavailable',
      serverFailureIsError: true,
      onState: detail => this.dispatchEvent(new CustomEvent('page-state', { detail, bubbles: true, composed: true })),
      onInspectExit: route => this.setAttribute('sub-path', route),
    })
  }
}

export async function webComponent() {
  return DashboardPageView
}

define(import.meta.url, DashboardPageView)
