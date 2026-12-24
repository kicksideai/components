// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// A stand-in for lib/inspect.ts in the Chromium harness (inspect.browser.test.ts). It re-exports the real module and
// counts the calls of the two functions that read the DOM, so that the test can show that they never run while
// inspect mode is off. The test build aliases `../lib/inspect` to this file.
import { measureCutTiles as measure, themeOf as theme } from '../lib/inspect.ts'

export * from '../lib/inspect.ts'

const counts = ((window as unknown as { __inspectCalls?: { measure: number, theme: number } }).__inspectCalls ??= { measure: 0, theme: 0 })

export const measureCutTiles: typeof measure = (root) => {
  counts.measure++
  return measure(root)
}

export const themeOf: typeof theme = (element) => {
  counts.theme++
  return theme(element)
}
