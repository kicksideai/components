// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
export const componentTag = 'kickside-dashboard-page'
export const navProvider = 'kickside.dashboards:nav_provider'

// The Kickside shell gives a surface `base-path` (the nav item path) and `route` (the rest of the visited
// path, without a leading slash). An explicit `path` wins, for hosts that pass the whole path.
export function surfacePath(path, basePath, route) {
  if (path) return path
  const base = (basePath || '').replace(/\/+$/, '')
  const rest = (route || '').replace(/^\/+/, '')
  return rest ? `${base}/${rest}` : (basePath || '')
}

export function resolvePage(items, path, basePath) {
  const target = (path || basePath || '').split(/[?#]/, 1)[0].replace(/\/+$/, '')
  let match = null
  let longest = -1
  for (const item of Array.isArray(items) ? items : []) {
    if (item?.render !== 'component' || item.provider !== navProvider
      || item.component_tag !== componentTag || item.hidden === true
      || typeof item.path !== 'string' || !item.path.startsWith('/')
      || typeof item.id !== 'string' || !/^kickside\.dashboards\.pages:[a-z][a-z0-9_]*$/.test(item.id)) continue
    const listedPath = item.path.replace(/\/+$/, '')
    if (listedPath.length <= longest || (target !== listedPath && !target.startsWith(`${listedPath}/`))) continue
    match = { id: item.id, subPath: target.slice(listedPath.length) }
    longest = listedPath.length
  }
  return match
}

// A later path/event must never allow an earlier response to restore a removed page.
export function pageLookup(read, apply) {
  let revision = 0
  let page = null
  return {
    async load(path, basePath) {
      const current = ++revision
      apply(page, true)
      try {
        const items = await read()
        if (current === revision) {
          page = resolvePage(items, path, basePath)
          apply(page, false)
        }
      }
      catch {
        if (current === revision) {
          page = null
          apply(null, false)
        }
      }
    },
    dispose() { revision++ },
  }
}
