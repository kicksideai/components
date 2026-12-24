// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
/**
 * What the page shows when its props cannot be read (RC1-06): "access denied" for a 403, "not available"
 * for a missing page (404) and for any other refusal, "not ready yet" for a page that the engine stored but
 * could not give its address (the props answer 200 with the state `pending`, RC1-12), "must be built again"
 * for a page that names a part that is no longer installed (the code `page_broken`), and a plain load error when the request itself failed.
 */
export type PageState = 'loading' | 'ready' | 'denied' | 'unavailable' | 'pending' | 'broken' | 'error'

export function pageStateForStatus(status: number | null): PageState {
  if (status === null)
    return 'error'
  if (status === 200)
    return 'ready'
  if (status === 403)
    return 'denied'
  return 'unavailable'
}

/**
 * The state for a whole answer of the props endpoint. A page whose route is taken answers 200 with
 * `{ state: "pending", reason }` and no layout or tiles: that is not a page to draw.
 */
export function pageStateForAnswer(status: number | null, data: unknown): PageState {
  if (status === 500 && (data as { error?: { code?: unknown } } | null)?.error?.code === 'page_broken')
    return 'broken'
  const state = pageStateForStatus(status)
  if (state !== 'ready')
    return state
  if (typeof data === 'object' && data !== null && (data as { state?: unknown }).state === 'pending')
    return 'pending'
  return 'ready'
}

export const PAGE_MESSAGES: Record<Exclude<PageState, 'ready'>, { title: string, detail: string }> = {
  loading: { title: 'Loading dashboard', detail: '' },
  denied: { title: 'Access denied', detail: 'You may not view this page.' },
  unavailable: { title: 'This page is not available', detail: 'It may have been removed, or its address may be wrong.' },
  pending: { title: 'This page is not ready yet', detail: 'It is stored, but it cannot be opened until its address is free.' },
  broken: { title: 'This page must be built again', detail: 'It uses a part that is no longer installed. Ask the person who made the page, or an administrator, to build it again.' },
  error: { title: 'This page could not be loaded', detail: 'The page could not be read. Try again in a moment.' },
}

/** The words of a state. A pending page adds the reason that the engine gave, and a broken page the name of the missing part. */
export function pageMessage(state: Exclude<PageState, 'ready'>, reason?: unknown): { title: string, detail: string } {
  const base = PAGE_MESSAGES[state]
  if (state === 'pending' && typeof reason === 'string' && reason !== '')
    return { title: base.title, detail: `${base.detail} ${reason}` }
  if (state === 'broken' && typeof reason === 'string' && reason !== '')
    return { title: base.title, detail: `${base.detail} Missing: ${reason}.` }
  return base
}
