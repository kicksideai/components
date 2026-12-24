// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
export function* themeAncestors(element: Element | null): Generator<Element> {
  let node: Node | null = element
  while (node) {
    if (node.nodeType === 1)
      yield node as Element
    // A shadow root has no parent. Continue at its host.
    node = node.parentNode ?? (node.nodeType === 11 ? (node as ShadowRoot).host : null)
  }
}

/** Use the nearest Wippy theme class or the system colour scheme. */
export function themeOf(element: Element | null): 'light' | 'dark' {
  for (const { classList } of themeAncestors(element)) {
    if (classList.contains('w-theme-dark'))
      return 'dark'
    if (classList.contains('w-theme-light'))
      return 'light'
  }
  return typeof matchMedia === 'function' && matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}
