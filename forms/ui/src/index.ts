// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { WippyElement, define, type WippyElementConfig } from '@wippy-fe/webcomponent-core'
import { api, loadByTagName } from '@wippy-fe/proxy'
import type { Definition } from '../../static/core.js'
import type { Send } from '../../static/element.js'
import pkg from '../package.json'

interface Props {
  formId?: string
  requestId?: string
  itemId?: string
  dataMeta?: string
  revision?: string
  status?: string
}
type Reply = Awaited<ReturnType<Send>> & { definition?: Definition; revision?: number }
const TAG = 'kickside-form'

// The server explains a refusal in its body. Without such a body the outcome is unknown.
async function post(body: object): Promise<Reply> {
  try {
    return (await api.post<Reply>('/api/v1/forms/respond', body)).data
  } catch (e) {
    const response = (e as { response?: { data?: Reply; status: number } }).response
    if (!response?.data || response.status >= 500) throw e
    return response.data
  }
}

class RequestElement extends WippyElement<Props> {
  static get wippyConfig(): WippyElementConfig {
    return {
      propsSchema: pkg.wippy.props as WippyElementConfig['propsSchema'],
      hostCssKeys: [],
      inlineCss:
        ':host{display:block;min-width:0}kickside-form{max-width:760px;margin:auto}' +
        'button{display:block;margin:12px auto 0;height:34px;padding:0 14px;border-radius:8px;cursor:pointer;' +
        'font:600 13px/1 inherit;border:1px solid var(--p-content-border-color);' +
        'background:var(--p-content-background);color:var(--p-text-color)}' +
        'button:focus-visible{outline:none;border-color:var(--p-focus-ring-color);box-shadow:var(--p-focus-ring-shadow)}',
    }
  }
  private target?: HTMLElement
  private identity = ''
  private generation = 0
  protected onMount(_root: ShadowRoot, node: HTMLElement, p: Props) {
    this.target = node
    void this.load(p)
  }
  protected onPropsChanged(p: Props) {
    void this.load(p)
  }
  protected onUnmount() {
    this.target = undefined
    this.identity = ''
    this.generation++
  }
  private resolve(receipt: string) {
    this.dispatchEvent(
      new CustomEvent('inbox-resolve', {
        detail: { action: 'submitted', form: { receipt } },
        bubbles: true,
        composed: true,
      }),
    )
  }
  private async load(p: Props) {
    const node = this.target
    if (!node) return
    const identity = JSON.stringify([p.formId, p.requestId, p.itemId, p.dataMeta, p.revision, p.status])
    if (this.identity === identity) return
    this.identity = identity
    const current = ++this.generation
    try {
      await loadByTagName(TAG)
      if (this.generation !== current) return
      const form = document.createElement(TAG)
      node.replaceChildren(form)
      if (p.status === 'resolved') return form.message('Response received.')
      form.message('Loading form…')
      const meta: Record<string, unknown> = p.dataMeta ? JSON.parse(p.dataMeta) : {}
      const id = p.formId || meta.form_id
      const request = p.requestId || meta.request_id || p.itemId || crypto.randomUUID()
      const wanted = p.revision || meta.revision
      const data = await post({
        action: 'open',
        id,
        request,
        ...(wanted ? { revision: Number(wanted) } : {}),
      })
      if (this.generation !== current) return
      const { definition, receipt, revision } = data
      if (receipt) {
        form.message('Response received.')
        if (!p.itemId) return
        const finish = document.createElement('button')
        finish.textContent = 'Finish Inbox item'
        finish.onclick = () => this.resolve(receipt)
        node.append(finish)
        return
      }
      if (!definition) return form.message(data.error || 'This form is unavailable.')
      if (p.itemId)
        form.addEventListener('completed', (event) => {
          if (this.generation === current) this.resolve((event as CustomEvent).detail.receipt)
        })
      form.mount(definition, {
        request: String(request),
        send(body) {
          if (!(body instanceof FormData)) return post({ ...body, id, revision })
          body.set('id', String(id))
          body.set('revision', String(revision))
          return post(body)
        },
      })
    } catch {
      if (this.generation === current) node.textContent = 'This form is unavailable.'
    }
  }
}
export async function webComponent() {
  return RequestElement
}
define(import.meta.url, RequestElement)
