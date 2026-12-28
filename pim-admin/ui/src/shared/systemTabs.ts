// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { api } from '@wippy-fe/proxy'
import { ref, type Ref } from 'vue'

type SystemTabs = { success?: boolean; tabs?: { key?: unknown }[] }
let cached: Promise<Set<string>> | undefined

// The System page lists its tabs for the signed-in reader. A reader the System page refuses has no tab to open.
function readSystemTabs(): Promise<Set<string>> {
  if (!cached) {
    let pending: Promise<unknown>
    try { pending = Promise.resolve(api.get('/api/v1/settings/tabs')) }
    catch { pending = Promise.reject(new Error('unavailable')) }
    cached = pending.then(
      (response) => {
        const data = (response as { data?: SystemTabs } | undefined)?.data
        if (data?.success !== true || !Array.isArray(data.tabs)) return new Set<string>()
        return new Set(data.tabs.map(tab => tab?.key).filter((key): key is string => typeof key === 'string'))
      },
      () => new Set<string>(),
    )
  }
  return cached
}

export function systemTabAvailable(key: string): Promise<boolean> {
  return readSystemTabs().then(keys => keys.has(key))
}

export function useSystemTab(key: string): Ref<boolean> {
  const available = ref(false)
  void systemTabAvailable(key).then(value => { available.value = value })
  return available
}

export function resetSystemTabs(): void {
  cached = undefined
}

type NavList = { success?: boolean; items?: { path?: unknown }[] }
let cachedNav: Promise<Set<string>> | undefined

function readNavPaths(): Promise<Set<string>> {
  if (!cachedNav) {
    let pending: Promise<unknown>
    try { pending = Promise.resolve(api.get('/api/v1/nav/list')) }
    catch { pending = Promise.reject(new Error('unavailable')) }
    cachedNav = pending.then(
      (response) => {
        const data = (response as { data?: NavList } | undefined)?.data
        if (data?.success !== true || !Array.isArray(data.items)) return new Set<string>()
        return new Set(data.items.map(item => item?.path).filter((path): path is string => typeof path === 'string'))
      },
      () => new Set<string>(),
    )
  }
  return cachedNav
}

export function navPathAvailable(path: string): Promise<boolean> {
  return readNavPaths().then(paths => paths.has(path))
}

export function useNavPath(path: string): Ref<boolean> {
  const available = ref(false)
  void navPathAvailable(path).then(value => { available.value = value })
  return available
}

export function resetNavPaths(): void {
  cachedNav = undefined
}
