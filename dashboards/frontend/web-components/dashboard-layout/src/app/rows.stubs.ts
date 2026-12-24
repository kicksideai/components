// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// Stand-ins for the two Host packages, for the Chromium harness of rows with content height (rows.harness.ts). The test
// build aliases `@wippy-fe/webcomponent-vue` and `@wippy-fe/proxy` to this file. It is not part of the shipped component.
// A data read answers with the frame that the test put in `window.rowFrames` under the name of the data point.
import { inject, ref } from 'vue'
import type { Ref } from 'vue'

export const PROPS = Symbol('rows-harness-props')
export const EMIT = Symbol('rows-harness-emit')

export const useProps = <T>(): Ref<T> => inject(PROPS) as Ref<T>
export const useEvents = () => inject(EMIT, () => {}) as (name: string, detail?: unknown) => void
export const usePropsErrors = () => ref<string[]>([])

export function loadByTagName(tag: string) {
  return customElements.get(tag) ? Promise.resolve() : Promise.reject(new Error(`${tag} is not defined`))
}

declare global {
  interface Window {
    rowFrames?: Record<string, unknown>
  }
}

export const api = {
  async get(url: string) {
    const point = decodeURIComponent(/\/points\/([^?]+)/.exec(url)?.[1] ?? '')
    const data = window.rowFrames?.[point]
    const at = new Date().toISOString()
    return data === undefined
      ? { status: 200, data: { state: 'failed', error: { code: 'source_error', message: `The point ${point} has no data.` } } }
      : { status: 200, data: { state: 'ready', data: JSON.parse(JSON.stringify(data)), computed_at: at, data_as_of: at } }
  },
}

const listeners = new Map<string, Set<(message: unknown) => void>>()
export function on(topic: string, callback: (message: unknown) => void) {
  const set = listeners.get(topic) ?? new Set()
  listeners.set(topic, set.add(callback))
  return () => { set.delete(callback) }
}
export const host = {}
