// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// Stand-in for the Host proxy package, for the Chromium test of the capture (capture.browser.test.ts). The test
// build aliases `@wippy-fe/proxy` to this file. It keeps the handler of the `dash:capture` event and the answers that
// the capture posts, so the test can send a request and read the image. It is not part of the shipped app.
interface Capture { handler?: (message: unknown) => void, posted: unknown[] }
const state: Capture = ((window as unknown as { __capture?: Capture }).__capture ??= { posted: [] })

export const api = {
  request: (options: { data?: unknown }) => {
    state.posted.push(options.data)
    return Promise.resolve({ status: 200 })
  },
  post: () => Promise.resolve({ status: 200 }),
  get: () => Promise.resolve({ status: 200, data: {} }),
}
export const on = (_name: string, handler: (message: unknown) => void) => {
  state.handler = handler
  return () => {}
}
export const config = { context: {} }
export const loadByTagName = () => Promise.resolve()
