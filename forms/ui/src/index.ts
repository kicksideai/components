// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { WippyElement, define, type WippyElementConfig } from '@wippy-fe/webcomponent-core'
import { api } from '@wippy-fe/proxy'
import pkg from '../package.json'

interface Props {
  formId?: string
  requestId?: string
  itemId?: string
  dataMeta?: string
  revision?: string
  status?: string
}
interface Reply {
  message?: string
  receipt?: string
  definition?: object
  revision?: number
}
type Body = { action: string; request?: string }
type Runner = HTMLElement & { mount(d: object, options: { send: (body: Body) => Promise<Reply> }): void }
class RequestElement extends WippyElement<Props> {
  static get wippyConfig(): WippyElementConfig {
    return {
      propsSchema: pkg.wippy.props as WippyElementConfig['propsSchema'],
      hostCssKeys: [],
      inlineCss: ':host{display:block;overflow:auto;min-width:0}kickside-form{max-width:760px;margin:auto}',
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
  private async load(p: Props) {
    const node = this.target
    if (!node) return
    const identity = JSON.stringify([p.formId, p.requestId, p.itemId, p.dataMeta, p.revision, p.status])
    if (this.identity === identity) return
    this.identity = identity
    const current = ++this.generation
    node.textContent = 'Loading form…'
    try {
      const meta: unknown = p.dataMeta ? JSON.parse(p.dataMeta) : {}
      if (!meta || typeof meta !== 'object') throw Error('Invalid form metadata.')
      const metadata: Record<string, unknown> = { ...meta }
      const id = p.formId || (typeof metadata.form_id === 'string' ? metadata.form_id : undefined)
      const request =
        p.requestId ||
        (typeof metadata.request_id === 'string' ? metadata.request_id : undefined) ||
        p.itemId
      const revision = Number(p.revision || metadata.revision || 0)
      if (!id) throw Error('Missing form ID.')
      if (request && !/^[a-zA-Z0-9_-]{24,96}$/.test(request)) throw Error('Invalid request ID.')
      if ((p.revision || metadata.revision != null) && (!Number.isSafeInteger(revision) || revision < 1))
        throw Error('Invalid revision.')
      if (p.status === 'resolved') {
        node.textContent = 'Response received.'
        return
      }
      const send = async (body: Body): Promise<Reply> => {
        try {
          return (
            await api.post<Reply>('/api/v1/forms/respond', {
              ...body,
              id,
              request: request || body.request,
            })
          ).data
        } catch (e) {
          const response = (e as { response?: { data?: Reply; status: number } }).response
          if (!response || response.status >= 500) throw e
          const message = response.data
          if (message) return message
          throw e
        }
      }
      const [data] = await Promise.all([send({ action: 'open' }), import('/kickside-forms/element.js')])
      if (this.generation !== current) return
      const complete = (receipt: string) => {
        if (this.generation !== current) return
        if (p.itemId)
          this.dispatchEvent(
            new CustomEvent('inbox-resolve', {
              detail: { action: 'submitted', form: { receipt } },
              bubbles: true,
              composed: true,
            }),
          )
      }
      if (data.receipt) {
        node.textContent = 'Response received.'
        if (p.itemId) {
          const retry = document.createElement('button')
          retry.textContent = 'Finish Inbox item'
          retry.onclick = () => complete(data.receipt!)
          node.append(retry)
        }
        return
      }
      if (!data.definition || (revision && revision !== data.revision)) {
        node.textContent = data.message || 'This form revision is unavailable.'
        return
      }
      const runner = document.createElement('kickside-form') as Runner
      runner.addEventListener('completed', (event) => complete((event as CustomEvent).detail.receipt))
      runner.mount(data.definition, { send: (body) => send({ ...body, revision: data.revision } as Body) })
      node.replaceChildren(runner)
    } catch {
      if (this.generation === current) node.textContent = 'This form is unavailable.'
    }
  }
}
export async function webComponent() {
  return RequestElement
}
define(import.meta.url, RequestElement)
