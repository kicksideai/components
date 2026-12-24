// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { api, config, loadByTagName } from '@wippy-fe/proxy'
import { pageMessage, pageStateForAnswer } from './pageState'
import type { PageState } from './pageState'
import { splitInspectRoute } from './inspectRoute'
import { registerCaptureResponder } from './capture'
import { leaseFromSearch, splitLease } from './leaseRoute'
import { watchPolish } from './polishRun'
import { toSubPath } from './subPath'

const TAG = 'dashboard-layout'

interface PageProps {
  /** The page id and the readable page name. The board carries them as data-page-id and data-page-name. */
  id?: string
  name?: string
  /** The revision of the page that these props compile. Inspect mode shows it. */
  revision?: number | string
  title?: string
  header?: { subtitle?: string }
  footer?: 'full' | 'quiet' | 'report'
  'page-url': string
  layout: unknown
  tiles: unknown
  params: unknown
  /** The width and height that the frame around a tile adds (tile contract section 5.6). */
  frame?: unknown
  /** The board widths at which the layouts md, lg and xl start. */
  widths?: unknown
  /** The page CSS, already scoped under `.board`. Absent for a page without style. The board draws it in its shadow root. */
  pageCss?: string
  compositionPattern?: string
}

/** Shows why the page cannot be shown. The state is also on the element, for tests and assistive tools. */
function showState(root: HTMLElement, state: Exclude<PageState, 'ready'>, reason?: unknown): void {
  const message = pageMessage(state, reason)
  const box = document.createElement('div')
  box.className = 'dashboard-page__unavailable'
  box.dataset.pageState = state
  box.setAttribute('role', state === 'loading' ? 'status' : 'alert')
  const title = document.createElement('strong')
  title.textContent = message.title
  const detail = document.createElement('span')
  detail.textContent = message.detail
  box.append(title, detail)
  root.replaceChildren(box)
}

interface PropsResult {
  state: PageState
  props: PageProps | null
  /** Why a pending page cannot open yet, or the missing part of a broken page, as the engine says it. */
  reason?: unknown
}

async function fetchProps(pageId: string, serverFailureIsError = false): Promise<PropsResult> {
  let status: number | null = null
  let data: unknown = null
  try {
    const res = await api.get(`/api/v1/dashboards/pages/${encodeURIComponent(pageId)}/props`, {
      // 403 and 404 are expected answers, not exceptions.
      validateStatus: () => true,
    })
    status = res.status
    data = res.data
  }
  catch {
    return { state: 'error', props: null }
  }
  const answer = pageStateForAnswer(status, data)
  const state = serverFailureIsError && status >= 500 && status < 600 && answer !== 'broken' ? 'error' : answer
  if (state === 'pending')
    return { state, props: null, reason: (data as { reason?: unknown }).reason }
  // The server names the missing part only for a viewer who may edit the page.
  if (state === 'broken')
    return { state, props: null, reason: (data as { error: { missing?: unknown } }).error.missing }
  if (state !== 'ready')
    return { state, props: null }
  return data ? { state, props: data as PageProps } : { state: 'unavailable', props: null }
}

const INSPECT_ATTRIBUTE = 'inspect-width'
const INSPECT_ERROR_ATTRIBUTE = 'inspect-error'
const DRAWN_LIMIT_MS = 3_000
/** The board shows no finished drawing outside inspect mode. It has finished when no tile was busy for this long. */
const DRAWN_QUIET_MS = 300

/** The width of the canvas that the open window shows, or 0 when it is hidden or drawn at the fixed width of inspect mode. */
function openBoardWidth(el: HTMLElement): number {
  if (el.getAttribute(INSPECT_ATTRIBUTE) !== null)
    return 0
  return Math.round(el.shadowRoot?.querySelector('[data-board-canvas]')?.getBoundingClientRect().width ?? 0)
}

/**
 * Put the compiled props on the board element. A repeat call (the page read again) changes only what differs and
 * removes an attribute that the new props no longer have. `applied` names the attributes that an earlier call set.
 */
function applyProps(el: HTMLElement, props: PageProps, pageId: string, applied: Set<string>, hostCss: string): void {
  const next = new Map<string, string>()
  // The names that CSS selects a page by. The id of the compiled props is the page id of the route.
  next.set('page-url', props['page-url'])
  next.set('page-id', typeof props.id === 'string' && props.id !== '' ? props.id : pageId)
  if (typeof props.name === 'string' && props.name !== '')
    next.set('page-name', props.name)
  if (typeof props.revision === 'number' || (typeof props.revision === 'string' && props.revision !== ''))
    next.set('page-revision', String(props.revision))
  if (props.compositionPattern === 'story_rail')
    next.set('composition-pattern', props.compositionPattern)
  next.set('layout', JSON.stringify(props.layout))
  next.set('tiles', JSON.stringify(props.tiles))
  next.set('params', JSON.stringify(props.params))
  if (props.title !== undefined)
    next.set('page-title', props.title)
  if (props.header !== undefined)
    next.set('header', JSON.stringify(props.header))
  if (props.footer !== undefined)
    next.set('footer', props.footer)
  // The frame metrics and the board widths come from the engine, so the board and the layouts use the same numbers.
  if (props.frame !== undefined)
    next.set('frame', JSON.stringify(props.frame))
  if (props.widths !== undefined)
    next.set('widths', JSON.stringify(props.widths))
  const pageCss = typeof props.pageCss === 'string' && props.pageCss.trim() !== '' ? props.pageCss : ''
  const css = hostCss && pageCss ? `${hostCss}\n${pageCss}` : hostCss || pageCss
  if (css)
    next.set('page-css', css)
  for (const name of applied) {
    if (!next.has(name)) {
      el.removeAttribute(name)
      applied.delete(name)
    }
  }
  for (const [name, value] of next) {
    // An unchanged attribute stays untouched, so a read of the same page does not wake the board.
    if (!applied.has(name) || el.getAttribute(name) !== value)
      el.setAttribute(name, value)
    applied.add(name)
  }
}

export interface PageStateDetail {
  pageId: string
  state: PageState
  title: string
  subtitle: string
}

interface MountOptions {
  route?: string
  locationWidth?: string | null
  hostHeader?: boolean
  hostCss?: string
  deniedState?: 'unavailable'
  serverFailureIsError?: boolean
  onPropsAccepted?: (props: PageProps) => void
  onState?: (detail: PageStateDetail) => void
  onInspectExit: (route: string) => void
}

export function mountPage(root: HTMLElement, pageId: string, options: MountOptions) {
  const opened = splitLease(options.route)
  // A host can pass the component less than the whole route, so the route of the Host and the address count too. A page
  // keeps its lease when its route changes.
  const lease = opened.lease ?? splitLease(config?.context?.route).lease ?? leaseFromSearch(globalThis.location?.search)
  let route = opened.route
  let width = splitInspectRoute(route).width ?? options.locationWidth ?? null
  let hostHeader = options.hostHeader ?? false
  let hostCss = options.hostCss ?? ''
  let boardProps: PageProps | undefined
  let board: HTMLElement | undefined
  let disposed = false
  let request = 0
  let stopPolish: (() => void) | undefined
  const applied = new Set<string>()

  function report(state: PageState, props?: PageProps): void {
    options.onState?.({
      pageId,
      state,
      title: typeof props?.title === 'string' ? props.title : '',
      subtitle: typeof props?.header?.subtitle === 'string' ? props.header.subtitle : '',
    })
  }

  function applyRoute(el: HTMLElement): void {
    const subPath = toSubPath(splitInspectRoute(route).route)
    if (el.getAttribute('sub-path') !== subPath)
      el.setAttribute('sub-path', subPath)
  }

  function applyHostHeader(el: HTMLElement): void {
    if (hostHeader)
      el.setAttribute('host-header', 'true')
    else if (el.getAttribute('host-header') !== null)
      el.removeAttribute('host-header')
  }

  function exitInspect(event: Event): void {
    event.preventDefault()
    const cleanRoute = splitInspectRoute(route).route
    void setRoute(cleanRoute)
    options.onInspectExit(cleanRoute)
  }

  async function setRoute(nextRoute: string): Promise<void> {
    route = splitLease(nextRoute).route
    const nextWidth = splitInspectRoute(route).width
    const el = board
    if (el)
      applyRoute(el)
    if (width === nextWidth)
      return
    width = nextWidth
    const mine = ++request
    if (!el)
      return
    if (nextWidth === null) {
      el.removeAttribute(INSPECT_ATTRIBUTE)
      el.removeAttribute(INSPECT_ERROR_ATTRIBUTE)
      return
    }

    const again = await fetchProps(pageId)
    if (disposed || mine !== request)
      return
    if (again.state === 'ready' && again.props) {
      options.onPropsAccepted?.(again.props)
      boardProps = again.props
      applyProps(el, boardProps, pageId, applied, hostCss)
      el.removeAttribute(INSPECT_ERROR_ATTRIBUTE)
    }
    else {
      el.setAttribute(INSPECT_ERROR_ATTRIBUTE, 'The page could not be loaded again. The board may show an old revision.')
    }
    el.setAttribute(INSPECT_ATTRIBUTE, nextWidth)
    if (again.state === 'ready' && again.props)
      report('ready', again.props)
  }

  async function newProps(): Promise<PageProps | null> {
    const again = await fetchProps(pageId)
    return again.state === 'ready' ? again.props : null
  }

  async function hasNewVersion(): Promise<boolean | undefined> {
    const props = await newProps()
    return props === null ? undefined : !disposed && String(props.revision) !== board?.getAttribute('page-revision')
  }

  /** Puts the newest revision on the board, unless the signal ended before the server answered. */
  async function showNewVersion(signal: AbortSignal): Promise<boolean> {
    const el = board
    const mine = ++request
    const props = await newProps()
    if (disposed || signal.aborted || mine !== request || !el || !props)
      return false
    if (String(props.revision) === el.getAttribute('page-revision'))
      return true
    options.onPropsAccepted?.(props)
    boardProps = props
    applyProps(el, props, pageId, applied, hostCss)
    report('ready', props)
    return true
  }

  async function drawn(): Promise<void> {
    const el = board
    const deadline = performance.now() + DRAWN_LIMIT_MS
    let quietSince = performance.now()
    while (!disposed && performance.now() < deadline && performance.now() - quietSince < DRAWN_QUIET_MS) {
      await new Promise(resolve => setTimeout(resolve, 50))
      if (el?.shadowRoot?.querySelector('[aria-busy="true"]'))
        quietSince = performance.now()
    }
  }

  async function load(): Promise<HTMLElement | undefined> {
    if (pageId) {
      showState(root, 'loading')
      report('loading')
      if (disposed)
        return
    }
    const result = pageId ? await fetchProps(pageId, options.serverFailureIsError) : { state: 'unavailable' as const, props: null }
    if (disposed)
      return
    if (result.state !== 'ready' || !result.props) {
      const state = result.state === 'ready' || (result.state === 'denied' && options.deniedState)
        ? 'unavailable' : result.state
      showState(root, state, result.reason)
      report(state)
      return
    }
    options.onPropsAccepted?.(result.props)
    try {
      await loadByTagName(TAG)
    }
    catch {
      if (!disposed) {
        showState(root, 'error')
        report('error')
      }
      return
    }
    if (disposed)
      return

    const el = document.createElement(TAG)
    applyRoute(el)
    boardProps = result.props
    applyProps(el, boardProps, pageId, applied, hostCss)
    applyHostHeader(el)
    if (width !== null)
      el.setAttribute(INSPECT_ATTRIBUTE, width)
    el.addEventListener('inspect-exit', exitInspect)
    const host = document.createElement('div')
    host.className = 'dashboard-page__host'
    host.append(el)
    board = el
    root.replaceChildren(host)
    if (lease === null)
      stopPolish = watchPolish(pageId, { root, board: host, hasNewVersion, showNewVersion, drawn })
    // Last, because a host can end this mount when it hears that the page is ready.
    report('ready', result.props)
    return el
  }

  // Defer the load so callers can retain the mount before the first state event.
  const ready = Promise.resolve().then(() => disposed ? undefined : load())
  const stopCapture = pageId ? registerCaptureResponder(root.ownerDocument ?? document, pageId, async (captureWidth, revision) => {
    const el = await ready
    if (disposed || !el)
      return

    const subPath = el.getAttribute('sub-path') ?? ''
    const captureBoard = el.ownerDocument.createElement(TAG)
    if (el.getAttribute('page-revision') === revision) {
      for (const name of applied) {
        const value = el.getAttribute(name)
        if (value !== null)
          captureBoard.setAttribute(name, value)
      }
    }
    else {
      const current = await fetchProps(pageId)
      if (disposed)
        return
      if (current.state !== 'ready' || !current.props || String(current.props.revision) !== revision)
        throw new Error('The requested page revision is unavailable.')
      applyProps(captureBoard, current.props, pageId, new Set<string>(), hostCss)
    }
    applyHostHeader(captureBoard)
    // This copy loads its own data. Its status is not the status of the page that the host shows.
    captureBoard.addEventListener('dashboard-status', event => event.stopPropagation())
    captureBoard.setAttribute('sub-path', subPath)
    captureBoard.setAttribute(INSPECT_ATTRIBUTE, String(captureWidth))
    const parent = el.parentNode
    if (parent)
      return { board: captureBoard, parent, openWidth: openBoardWidth(el) }
  }, lease) : undefined

  return {
    ready,
    setRoute,
    setHostHeader(value: boolean) {
      hostHeader = value
      if (board)
        applyHostHeader(board)
    },
    setHostCss(value: string) {
      hostCss = value
      if (board && boardProps)
        applyProps(board, boardProps, pageId, applied, hostCss)
    },
    refresh() {
      board?.dispatchEvent(new Event('dash-refresh-request'))
    },
    dispose() {
      disposed = true
      stopCapture?.()
      stopPolish?.()
      board?.removeEventListener('inspect-exit', exitInspect)
      root.replaceChildren()
      board = undefined
    },
  }
}
