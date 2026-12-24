// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
/**
 * A page that a page opener opened for a polish run carries `?lease=<id>` in its route. In Kickside the route comes from
 * the Host (`config.context.route`), in an app with only the core from the location. The page takes the parameter out
 * before anything else reads the route. Only a UUID is a lease, because the core makes no other: a page can have an own
 * parameter with the same name.
 */

const NAME = 'lease'
const UUID = /^[\da-f]{8}(?:-[\da-f]{4}){3}-[\da-f]{12}$/i

function decode(text: string): string {
  try {
    return decodeURIComponent(text)
  }
  catch {
    return text
  }
}

/** The route without its lease, and the lease. */
export function splitLease(route: string | undefined | null): { route: string, lease: string | null } {
  if (!route)
    return { route: '', lease: null }
  const hashAt = route.indexOf('#')
  const hash = hashAt === -1 ? '' : route.slice(hashAt)
  const beforeHash = hashAt === -1 ? route : route.slice(0, hashAt)
  const queryAt = beforeHash.indexOf('?')
  if (queryAt === -1)
    return { route, lease: null }
  let lease: string | null = null
  const rest = beforeHash.slice(queryAt + 1).split('&').filter((part) => {
    const at = part.indexOf('=')
    const value = at === -1 ? '' : decode(part.slice(at + 1))
    if (at === -1 || decode(part.slice(0, at)) !== NAME || !UUID.test(value))
      return true
    lease ??= value
    return false
  })
  if (lease === null)
    return { route, lease }
  return { route: beforeHash.slice(0, queryAt) + (rest.length ? `?${rest.join('&')}` : '') + hash, lease }
}

/** The lease of a location query string, for an engine that gives the page no route. */
export function leaseFromSearch(search: string | undefined | null): string | null {
  return search ? splitLease(search.startsWith('?') ? search : `?${search}`).lease : null
}
