// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// The page's address. The shell passes the part of the URL after /pim as the
// `route` prop and updates the URL when the page emits `navigate`, so every
// view here is a deep link: `` (catalogs), `<catalog>` and `<catalog>/p/<product>`.
// Catalog settings and form layout belong to PIM administration on the System page.
import { reactive, ref, type Ref } from 'vue'
import { host } from '@wippy-fe/proxy'
import { pim } from '../api'

export type View =
  | { name: 'catalogs' }
  | { name: 'catalog'; id: string }
  | { name: 'product'; id: string; product: string }

export const route = reactive<{ view: View }>({ view: { name: 'catalogs' } })

const navigators: { navigate: (path: string) => void }[] = []

// bind registers the function that tells the shell about a new address.
export function bind(fn: (path: string) => void) {
  const binding = { navigate: fn }
  navigators.push(binding)
  return () => {
    const index = navigators.indexOf(binding)
    if (index >= 0) navigators.splice(index, 1)
  }
}

export function pathOf(view: View): string {
  switch (view.name) {
    case 'catalogs': return ''
    case 'catalog': return view.id
    case 'product': return `${view.id}/p/${view.product}`
  }
}

export function parse(path: string): View {
  const parts = path.replace(/^\/+|\/+$/g, '').split('/').filter(Boolean)
  if (parts.length === 0) return { name: 'catalogs' }
  if (parts.length === 1) return { name: 'catalog', id: parts[0] }
  if (parts.length === 3 && parts[1] === 'p') return { name: 'product', id: parts[0], product: parts[2] }
  return { name: 'catalog', id: parts[0] }
}

export function go(view: View) {
  route.view = view
  navigators.at(-1)?.navigate(pathOf(view))
}

// follow routes a `navigate` event a plugin placement emits with a page route,
// such as `<catalog>/p/<product>`.
export function follow(event: Event) {
  const route = (event as CustomEvent<{ route?: unknown }>).detail?.route
  if (typeof route === 'string') go(parse(route))
}

export type SettingsSection = 'overview' | 'form-layout'

// openSettings opens one catalog's administration on the System page.
export function openSettings(catalogId: string, section: SettingsSection = 'overview') {
  host.navigate(`/system/pim/${encodeURIComponent(catalogId)}/${section}`)
}

// administrationReachable is true once the System page is known to carry catalog administration for the reader, so
// the Settings and Form layout actions show only where they lead somewhere.
export function administrationReachable(): Ref<boolean> {
  const reachable = ref(false)
  void pim.administration().then((value) => { reachable.value = value })
  return reachable
}
