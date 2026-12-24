// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// Stand-in for the Host proxy package, for the Chromium test of the polish overlay (polishRun.browser.test.ts). The
// test sets the answers of the server in `window.__server` and reads the calls there. It is not part of the shipped app.
interface Call { method: string, url: string, data?: unknown }
interface Server {
  calls: Call[]
  answer: (call: Call) => unknown
  handlers: Record<string, Set<(message: unknown) => void>>
}
const server: Server = ((window as unknown as { __server?: Server }).__server ??= { calls: [], answer: () => ({ status: 200, data: {} }), handlers: {} })

function ask(method: string, url: string, data?: unknown): Promise<unknown> {
  const call = { method, url, data }
  server.calls.push(call)
  return Promise.resolve(server.answer(call))
}

export const api = {
  request: (options: { method: string, url: string, data?: unknown }) => ask(options.method, options.url, options.data),
  post: (url: string, data?: unknown) => ask('POST', url, data),
  get: (url: string) => ask('GET', url),
}
export const on = (name: string, handler: (message: unknown) => void) => {
  (server.handlers[name] ??= new Set()).add(handler)
  return () => server.handlers[name].delete(handler)
}
export const config = { context: {} }
export const loadByTagName = () => Promise.resolve()
