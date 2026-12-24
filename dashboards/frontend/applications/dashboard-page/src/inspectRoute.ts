// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
/**
 * Inspect mode in the page route (board contract, "Inspect mode"). The reserved last segment `~inspect-<px>`
 * asks for the board at a fixed width, for example `/dash/usage_growth/~inspect-768`. The page app removes the
 * segment before the page parameters read the path, so a drill-down path keeps its values.
 *
 * Some page engine of the Host may not deliver the segment. The query parameter `inspect_width` carries the same
 * number there. The segment wins when both are present.
 */

const SEGMENT = /^~inspect-(\d+)$/
const QUERY_NAME = 'inspect_width'

export interface InspectRoute {
  /** The route without the inspect segment and without the `inspect_width` parameter. */
  route: string
  /** The digits that follow `~inspect-`, or the value of `inspect_width`. Null when the route asks for no inspect mode. */
  width: string | null
}

function decode(text: string): string {
  try {
    return decodeURIComponent(text)
  }
  catch {
    return text
  }
}

/** The value of `inspect_width` in a query string, when it is a run of digits. The query without that parameter. */
function takeQuery(query: string): { width: string | null, rest: string } {
  let width: string | null = null
  const rest: string[] = []
  for (const part of query.split('&')) {
    if (part === '')
      continue
    const [name, value = ''] = part.split('=', 2)
    if (decode(name) === QUERY_NAME) {
      if (width === null && /^\d+$/.test(decode(value)))
        width = decode(value)
      continue
    }
    rest.push(part)
  }
  return { width, rest: rest.join('&') }
}

/** Split an inspect request off a route. A route without one comes back unchanged, apart from an empty value. */
export function splitInspectRoute(route: string | undefined | null): InspectRoute {
  if (!route)
    return { route: '', width: null }
  const hashAt = route.indexOf('#')
  const hash = hashAt === -1 ? '' : route.slice(hashAt)
  const beforeHash = hashAt === -1 ? route : route.slice(0, hashAt)
  const queryAt = beforeHash.indexOf('?')
  const path = queryAt === -1 ? beforeHash : beforeHash.slice(0, queryAt)
  const query = takeQuery(queryAt === -1 ? '' : beforeHash.slice(queryAt + 1))

  const trimmed = path.replace(/\/+$/, '')
  const segments = trimmed.split('/')
  const last = segments[segments.length - 1] ?? ''
  const match = SEGMENT.exec(decode(last))
  let width = query.width
  let kept = path
  if (match) {
    width = match[1]
    kept = segments.slice(0, -1).join('/')
    if (path.startsWith('/') && kept === '')
      kept = '/'
  }
  return { route: kept + (query.rest ? `?${query.rest}` : '') + hash, width }
}

/** The inspect request of a location query string (`?inspect_width=768`), for an engine that gives the page no route. */
export function inspectWidthFromSearch(search: string | undefined | null): string | null {
  return search ? takeQuery(search.replace(/^\?/, '')).width : null
}
