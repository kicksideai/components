// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { api, on } from '@wippy-fe/proxy'
import { measureContrast } from './contrast'
import type { ContrastFinding } from './contrast'

// The widths of the board's inspect mode.
const MIN_WIDTH = 364
const MAX_WIDTH = 3840
const MAX_BYTES = 900 * 1024
const MIME_TYPE = 'image/jpeg'
const JPEG_PREFIX = `data:${MIME_TYPE};base64,`
const HIDE_SCROLLBARS = '* { scrollbar-width: none !important; }\n*::-webkit-scrollbar { display: none !important; }'
// A backdrop-filter inside the screenshot copy paints an opaque smear over the controls and text that sit near it, so the copy draws without one.
const NO_BACKDROP_RULE = '{ backdrop-filter: none !important; -webkit-backdrop-filter: none !important; }'
const NO_BACKDROP = `*, *::before, *::after ${NO_BACKDROP_RULE}`
const CAPTURE_SCOPE = '[data-capture-board]'
// The tab tells the server at once that it has a request, and again when the drawing starts. The server gives a request
// 120 s in the queue and 30 s for the drawing, so the tab drops an older request and ends a drawing after 25 s.
const MAX_PENDING = 8
const MAX_AGE_MS = 120_000
const DRAW_LIMIT_MS = 25_000
const STAGE_LIMIT_MS = 5_000
const READY_LIMIT_MS = 9_000
// The theme variable of the surface that cards and the app ground use, set under the theme class.
const SURFACE_VARIABLE = '--p-content-background'

type CaptureTheme = 'light' | 'dark'

interface CaptureRequest {
  request_id: string
  page_id: string
  width: number
  revision: string | number
  theme?: CaptureTheme
  /** Asks for the sizes only: the board is drawn and measured, and no image is made. */
  measure?: boolean
  /** The page that must answer: `user`, or the lease of a page that a page opener opened. Older servers name none. */
  target?: string
}

/** `openWidth` is the board width of the open window. It is 0 when the window hides the board. */
type CaptureBoard = { board: HTMLElement, parent: ParentNode, openWidth?: number }
type MakeBoard = (width: number, revision: string) => Promise<CaptureBoard | undefined>

/**
 * The page outline that the board wrote for this capture (data-model: Page outline), or nothing. The attribute is
 * read as text and checked against the capture: a missing, unreadable or stale outline (another width, theme or
 * revision) is left out, and the tool then answers outline_unavailable. The server checks the same fields again.
 */
function readOutline(value: string | null | undefined, width: number, theme: string, revision: string | number): unknown {
  if (!value)
    return undefined
  try {
    const outline = JSON.parse(value) as Record<string, unknown> | null
    if (outline?.version === 1 && typeof outline.text === 'string' && typeof outline.truncated === 'boolean'
      && outline.width === width && outline.theme === theme && outline.revision === Number(revision))
      return outline
  }
  catch {
    // An unreadable outline is no outline.
  }
  return undefined
}

/**
 * Paints the colours one over the other on a 1x1 canvas, first colour at the bottom, and returns the pixel. The
 * browser reads every CSS colour form (named, hex, rgb with percents, hsl, oklch, color()) and does the blend. A
 * colour that the browser cannot read is skipped. Nothing is returned when no canvas is available.
 */
function paintColors(colors: readonly string[]): [number, number, number, number] | undefined {
  const context = document.createElement('canvas').getContext('2d', { willReadFrequently: true })
  if (!context)
    return undefined
  for (const color of colors) {
    // An unreadable value leaves fillStyle unchanged. A readable one gives the same answer from two start values.
    context.fillStyle = '#000000'
    context.fillStyle = color
    const fromBlack = context.fillStyle
    context.fillStyle = '#ffffff'
    context.fillStyle = color
    if (fromBlack !== context.fillStyle)
      continue
    context.fillRect(0, 0, 1, 1)
  }
  const [r, g, b, a] = context.getImageData(0, 0, 1, 1).data
  return [r, g, b, a]
}

/**
 * The colour that a transparent area of the capture must show, as a JPEG has no alpha channel. `layers` are the
 * computed background colours of the elements behind the board, nearest first and ending with the document.
 * The browser paints the theme surface first, then the layers from the document down to the nearest one, so the
 * first opaque layer wins and a translucent layer in front of it is blended over it. The result is undefined when
 * the paint is not opaque (no surface and no opaque layer). Nothing here is a fixed colour, so a dark theme stays dark.
 */
export function pickBackground(layers: readonly string[], surface?: string): string | undefined {
  const pixel = paintColors([surface ?? '', ...[...layers].reverse()].filter(color => color.trim()))
  return pixel && pixel[3] === 255 ? `rgb(${pixel[0]}, ${pixel[1]}, ${pixel[2]})` : undefined
}

/** The parent in the composed tree: the slot that the element is assigned to, then its parent, then the shadow host. */
function parentOf(node: Element): Element | null {
  return node.assignedSlot ?? node.parentElement ?? (node.getRootNode?.() as ShadowRoot | undefined)?.host ?? null
}

/**
 * The background that the viewer sees behind the capture target, in the theme of the capture. The walk goes up
 * the composed tree from the target (through slots and shadow hosts) to the document, and `pickBackground` takes
 * the first opaque colour. When `fromBoardOnly` is set, the capture shows another theme than the page around it, so
 * the page layers do not apply: the walk stops at the board, and the theme surface variable (read on the target,
 * below the theme class) takes over.
 */
export function backgroundBehind(target: Element, board: Element, fromBoardOnly: boolean): string | undefined {
  const layers: string[] = []
  for (let node = parentOf(target); node; node = parentOf(node)) {
    layers.push(getComputedStyle(node).backgroundColor)
    if (fromBoardOnly && node === board)
      break
  }
  return pickBackground(layers, getComputedStyle(target).getPropertyValue(SURFACE_VARIABLE))
}

/** The texts that are hard to read, or no field when they cannot be measured: that never costs the image. */
function readContrast(target: Element, background: string | undefined): { contrast_findings?: ContrastFinding[] } {
  if (!background)
    return {}
  try {
    return { contrast_findings: measureContrast(target, background) }
  }
  catch (error) {
    console.warn('[dashboards] The contrast of the text was not measured.', error)
    return {}
  }
}

function hasThemeClass(board: Element, theme: CaptureTheme): boolean {
  return Array.from(board.classList).includes(`w-theme-${theme}`)
}

async function waitForBoard(element: HTMLElement, signal: AbortSignal): Promise<Element> {
  // Web fonts change the size of text, so the stable window starts after they have loaded.
  await document.fonts?.ready
  const deadline = performance.now() + READY_LIMIT_MS
  let readySince = performance.now()
  let previous: Element | null = null
  while (performance.now() < deadline) {
    signal.throwIfAborted()
    const root = element.shadowRoot
    const board = root?.querySelector('.board')
    const target = board && (board.closest('[data-inspect-shell]') ?? board)
    if (!target || root?.querySelector('[aria-busy="true"]')) {
      previous = null
    }
    else if (target !== previous) {
      previous = target
      readySince = performance.now()
    }
    else if (performance.now() - readySince >= 600) {
      return target
    }
    await new Promise(resolve => setTimeout(resolve, 50))
  }
  throw new Error('The board did not finish drawing within 9 seconds.')
}

/**
 * The variables that the host gives another value in the other theme, with their values in `theme`. Only the document
 * holds the colours of the host: the theme sheet inside a shadow root holds the defaults of Wippy. Undefined when the
 * host has no such variable, or when the browser cannot list the variables of an element.
 */
function hostTheme(theme: CaptureTheme): Map<string, string> | undefined {
  const read = (name: string) => {
    const probe = document.createElement('div')
    probe.className = name
    document.body.append(probe)
    try {
      return new Map([...probe.computedStyleMap()].filter(([key]) => key.startsWith('--')).map(([key, [value]]) => [key, String(value)]))
    }
    finally {
      probe.remove()
    }
  }
  if (typeof document.body?.computedStyleMap !== 'function')
    return undefined
  const other = read(theme === 'dark' ? 'w-theme-light' : 'w-theme-dark')
  const values = new Map([...read(`w-theme-${theme}`)].filter(([key, value]) => other.get(key) !== value))
  return values.size ? values : undefined
}

function switchTheme(container: HTMLElement, board: HTMLElement, theme: CaptureTheme): void {
  const values = hostTheme(theme)
  for (const [key, value] of values ?? [])
    container.style.setProperty(key, value)

  function replaceTheme(element: Element) {
    for (const name of Array.from(element.classList)) {
      if (name.startsWith('w-theme-'))
        element.classList.remove(name)
    }
    element.classList.add(`w-theme-${theme}`)
    // With this mark an element takes the variables of the host from outside, here from the container.
    if (values)
      element.setAttribute('data-wippy-theme-root', '')
  }

  function switchDescendants(root: Element | ShadowRoot) {
    for (const element of root.querySelectorAll('*')) {
      // A tile picks some of its own colours by the class of its element (`:host(.w-theme-dark)`).
      if (element.shadowRoot || Array.from(element.classList).some(name => name.startsWith('w-theme-')))
        replaceTheme(element)
      if (element.shadowRoot)
        switchRoot(element.shadowRoot)
    }
  }

  /** The theme sheet inside a shadow root follows the browser's own preference until an element inside it names a theme. */
  function switchRoot(root: ShadowRoot) {
    for (const element of root.children) {
      if (element.localName !== 'style' && element.localName !== 'link')
        replaceTheme(element)
    }
    switchDescendants(root)
  }

  replaceTheme(board)
  switchDescendants(board)
  if (board.shadowRoot)
    switchRoot(board.shadowRoot)
}

function hideShadowEffects(root: ShadowRoot): void {
  const style = document.createElement('style')
  style.textContent = `:host { scrollbar-width: none !important; }\n${HIDE_SCROLLBARS}\n${NO_BACKDROP}`
  root.appendChild(style)
  for (const element of root.querySelectorAll('*')) {
    if (element.shadowRoot)
      hideShadowEffects(element.shadowRoot)
  }
}

/** Hides scrollbars and backdrop filters in the off-screen board only, including every nested shadow root. */
function hideEffects(container: HTMLElement): void {
  const style = document.createElement('style')
  style.textContent = `${CAPTURE_SCOPE} ${HIDE_SCROLLBARS.replace('\n', `\n${CAPTURE_SCOPE} `)}\n${CAPTURE_SCOPE} *, ${CAPTURE_SCOPE} *::before, ${CAPTURE_SCOPE} *::after ${NO_BACKDROP_RULE}`
  container.append(style)
  for (const element of container.querySelectorAll('*')) {
    if (element.shadowRoot)
      hideShadowEffects(element.shadowRoot)
  }
}

async function draw(request: CaptureRequest, makeBoard: MakeBoard, state: { container?: HTMLElement }, signal: AbortSignal) {
  const { width } = request
  const revision = String(request.revision)
  const capture = await makeBoard(width, revision)
  signal.throwIfAborted()
  if (!capture)
    throw new Error('The page could not be loaded.')

  const { board, parent } = capture
  const openWidth = { open_board_px: Math.round(capture.openWidth ?? 0) }
  const container = board.ownerDocument.createElement('div')
  Object.assign(container.style, {
    position: 'fixed',
    left: '-20000px',
    top: '0',
    width: `${width + 40}px`,
    pointerEvents: 'none',
  })
  container.setAttribute('aria-hidden', 'true')
  container.setAttribute('data-capture-board', '')
  container.inert = true
  container.append(board)
  parent.append(container)
  state.container = container
  try {
    let target = await waitForBoard(board, signal)
    const themeSwitched = request.theme !== undefined && !hasThemeClass(board, request.theme)
    if (request.theme) {
      switchTheme(container, board, request.theme)
      // Let the tiles read their new theme colours and redraw before copying their canvases.
      target = await waitForBoard(board, signal)
    }
    const theme = target.querySelector('[data-inspect-text]')?.textContent?.match(/, (light|dark)$/)?.[1]
    if (!theme || (request.theme && theme !== request.theme))
      throw new Error('The board did not report the capture theme.')
    const renderedRevision = target.querySelector('[data-page-revision]')?.getAttribute('data-page-revision')
      ?? target.getAttribute('data-page-revision') ?? board.getAttribute('data-page-revision')
    if (renderedRevision !== revision)
      throw new Error('The board rendered a different page revision.')
    const cut = board.getAttribute('data-cut-tiles')
      ?? target.getAttribute('data-cut-tiles')
      ?? target.querySelector('[data-cut-tiles]')?.getAttribute('data-cut-tiles')
    const cut_tiles = cut?.trim().split(/\s+/).filter(Boolean).slice(0, 30) ?? []
    const renderedBoard = board.shadowRoot?.querySelector('.board')
    const findings = (attribute: string) => {
      const value: unknown = JSON.parse(renderedBoard?.getAttribute(attribute) ?? '[]')
      return Array.isArray(value) ? value.slice(0, 30) : []
    }
    const hidden_tiles = findings('data-hidden-tiles')
    const bands = renderedBoard?.getAttribute('data-band-findings')
    const bandFindings = typeof bands === 'string' ? { band_findings: findings('data-band-findings') } : {}
    const empty_tiles = findings('data-empty-tiles')
    const panel_measurements = findings('data-panel-measurements')
    const focal = renderedBoard?.getAttribute('data-focal-px')
    const singles = renderedBoard?.getAttribute('data-single-rows')
    const boardPx = renderedBoard?.getAttribute('data-board-px')
    const boldness = typeof focal === 'string' && typeof singles === 'string'
      ? {
          focal_px: Number(focal),
          focal_tile: renderedBoard?.getAttribute('data-focal-tile') ?? undefined,
          single_rows: Number(singles),
          ...(typeof boardPx === 'string' ? { board_px: Number(boardPx), viewport_px: window.innerHeight, repeated_figures: findings('data-repeated-figures') } : {}),
        }
      : {}
    // A JPEG has no alpha channel, so a transparent area (a board with no ground, the gaps between tiles) would turn
    // black. The image gets the ground that the viewer sees behind the board, in the theme of the capture. The contrast
    // of the text is measured on the same ground.
    const backgroundColor = backgroundBehind(target, board, themeSwitched)
    const contrast = readContrast(target, backgroundColor)
    if (request.measure)
      return { measured: true, width, revision: request.revision, theme, cut_tiles, hidden_tiles, empty_tiles, panel_measurements, ...boldness, ...bandFindings, ...contrast, ...openWidth }
    // The board builds the outline once, now that it is stable, and writes it to its attribute before the event returns.
    // It is read before hideEffects changes the board's styles.
    renderedBoard?.dispatchEvent(new CustomEvent('dash-outline-request'))
    const outline = readOutline(renderedBoard?.getAttribute('data-page-outline'), width, theme, request.revision)
    const { domToJpeg } = await import('modern-screenshot')
    signal.throwIfAborted()
    hideEffects(container)
    for (const [scale, quality] of [[1, 0.85], [1, 0.7], [0.75, 0.7]] as const) {
      const jpeg = await domToJpeg(target, { width, scale, quality, ...(backgroundColor ? { backgroundColor } : {}) })
      signal.throwIfAborted()
      if (!jpeg.startsWith(`${JPEG_PREFIX}/9j/`))
        throw new Error('The screenshot renderer did not return a JPEG.')
      const image_base64 = jpeg.slice(JPEG_PREFIX.length)
      const padding = image_base64.endsWith('==') ? 2 : image_base64.endsWith('=') ? 1 : 0
      if (image_base64.length * 3 / 4 - padding <= MAX_BYTES)
        return { image_base64, mime_type: MIME_TYPE, width, revision: request.revision, theme, cut_tiles, hidden_tiles, empty_tiles, panel_measurements, ...boldness, ...bandFindings, ...contrast, ...openWidth, ...(outline ? { outline } : {}) }
    }
    return { error: 'image_too_large', width, revision: request.revision }
  }
  finally {
    container.remove()
  }
}

function failure(request: CaptureRequest, message: string) {
  return { error: 'capture_failed', width: request.width, revision: request.revision, message }
}

/** The drawing, or a failure after DRAW_LIMIT_MS, so that a hang never leaves the tool waiting. */
function drawWithLimit(request: CaptureRequest, makeBoard: MakeBoard, signal: AbortSignal) {
  const drawing = new AbortController()
  const state: { container?: HTMLElement } = {}
  function cancel(): void {
    drawing.abort()
    state.container?.remove()
  }
  signal.addEventListener('abort', cancel, { once: true })
  let timer: ReturnType<typeof setTimeout> | undefined
  const limit = new Promise<ReturnType<typeof failure>>((resolve) => {
    timer = setTimeout(() => {
      cancel()
      resolve(failure(request, 'The drawing took too long.'))
    }, DRAW_LIMIT_MS)
  })
  return Promise.race([draw(request, makeBoard, state, drawing.signal), limit]).finally(() => {
    clearTimeout(timer)
    signal.removeEventListener('abort', cancel)
  })
}

const captureListeners = Symbol.for('kickside.dashboards.captureListeners')

interface CaptureListener {
  responders: MakeBoard[]
  stop: () => void
}

/** `lease` is set on a page that a page opener opened. Such a page answers only the requests of its lease. */
export function registerCaptureResponder(owner: Document, pageId: string, makeBoard: MakeBoard, lease: string | null = null): () => void {
  // The standalone app and the component are built as separate bundles.
  const scope: Document & { [captureListeners]?: Map<string, CaptureListener> } = owner
  const listeners = scope[captureListeners] ??= new Map()
  const key = lease === null ? pageId : `${pageId}?${lease}`
  const existing = listeners.get(key)
  const responders = existing?.responders ?? []
  responders.push(makeBoard)
  const listener = existing ?? {
    responders,
    stop: listenForCapture(pageId, async (width, revision) => responders.at(-1)?.(width, revision), lease),
  }
  listeners.set(key, listener)

  return () => {
    const index = responders.indexOf(makeBoard)
    if (index === -1)
      return
    responders.splice(index, 1)
    if (responders.length === 0) {
      listeners.delete(key)
      listener.stop()
    }
  }
}

function acceptsWidth(width: number): boolean {
  return Number.isInteger(width) && width >= MIN_WIDTH && width <= MAX_WIDTH
}

const USER_PAGE = 'user'

export function listenForCapture(pageId: string, makeBoard: MakeBoard, lease: string | null = null): () => void {
  const queue: { request: CaptureRequest, at: number }[] = []
  let running = false
  let current: { id: string, stop: AbortController } | undefined
  const mount = new AbortController()

  const targetOf = (request: CaptureRequest) => request.target === undefined ? {} : { target: request.target }

  async function post(request: CaptureRequest, data: object): Promise<number | undefined> {
    const response = await api.request({
      method: 'POST',
      url: `/api/v1/dashboards/capture/${encodeURIComponent(request.request_id)}`,
      data: { ...data, ...targetOf(request) },
      validateStatus: () => true,
    }) as { status?: number } | undefined
    return response?.status
  }

  /** Tells the server how far the request is. The status is undefined when the server gives no answer in time. */
  async function tell(request: CaptureRequest, stage: 'accepted' | 'started'): Promise<number | undefined> {
    const answered = (api.post(
      `/api/v1/dashboards/capture/${encodeURIComponent(request.request_id)}`,
      { stage, width: request.width, revision: request.revision, ...targetOf(request) },
      { validateStatus: () => true },
    ) as Promise<{ status?: number } | undefined>).then(response => response?.status, () => undefined)
    let timer: ReturnType<typeof setTimeout> | undefined
    const late = new Promise<undefined>((resolve) => {
      timer = setTimeout(() => resolve(undefined), STAGE_LIMIT_MS)
    })
    return Promise.race([answered, late]).finally(() => clearTimeout(timer))
  }

  function drop(request: CaptureRequest, reason: 'queue_full' | 'too_old'): void {
    void post(request, { error: 'capture_dropped', reason, width: request.width, revision: request.revision })
      .catch(() => undefined)
  }

  async function answer(request: CaptureRequest, signal: AbortSignal): Promise<void> {
    // 404 or 409: the request is over, or another tab has answered it. The next one gets its turn.
    const status = await tell(request, 'started')
    if (signal.aborted || status === 404 || status === 409)
      return
    const data = await drawWithLimit(request, makeBoard, signal).catch((error: unknown) =>
      failure(request, error instanceof Error ? error.message : String(error)))
    if (signal.aborted)
      return
    let posted = await post(request, data)
    // A server of version 0.0.8 has a smaller body limit and answers 413 to a body that carries the outline. The tab
    // then sends the same image and measurements once more, without the outline.
    if (!signal.aborted && posted === 413 && 'outline' in data) {
      const { outline: _outline, ...withoutOutline } = data
      posted = await post(request, withoutOutline)
    }
    // 200: taken. 404 or 409: the request is over or answered. Any other status: tell the tool once.
    if (!signal.aborted && typeof posted === 'number' && ![200, 404, 409].includes(posted) && !('error' in data && data.error === 'capture_failed'))
      await post(request, failure(request, `The answer was refused with status ${posted}.`))
  }

  const unsubscribe = on('dash:capture', (message: unknown) => {
    if (mount.signal.aborted)
      return
    const request = (message as { data?: Partial<CaptureRequest> & { cancelled?: boolean } } | null)?.data
    // The server has ended the request, for example because the person took the page back.
    if (request?.cancelled === true) {
      const at = queue.findIndex(item => item.request.request_id === request.request_id)
      if (at !== -1)
        queue.splice(at, 1)
      else if (current && current.id === request.request_id)
        current.stop.abort()
      return
    }
    if (!request || request.page_id !== pageId || !request.request_id
      || typeof request.request_id !== 'string' || typeof request.width !== 'number'
      || !acceptsWidth(request.width) || (typeof request.revision !== 'string' && typeof request.revision !== 'number')
      || (request.theme !== undefined && request.theme !== 'light' && request.theme !== 'dark')
      || (request.target ?? USER_PAGE) !== (lease ?? USER_PAGE))
      return
    const capture = request as CaptureRequest
    if (queue.length + Number(running) >= MAX_PENDING) {
      drop(capture, 'queue_full')
      return
    }
    queue.push({ request: capture, at: performance.now() })
    void tell(capture, 'accepted')
    if (running)
      return
    running = true
    void (async () => {
      for (let next = queue.shift(); next; next = queue.shift()) {
        if (performance.now() - next.at > MAX_AGE_MS) {
          drop(next.request, 'too_old')
          continue
        }
        const stop = new AbortController()
        current = { id: next.request.request_id, stop }
        // A request that the server ended does not hold the next one, also when its work does not settle.
        const over = new Promise<void>(resolve => stop.signal.addEventListener('abort', () => resolve(), { once: true }))
        await Promise.race([answer(next.request, stop.signal).catch(() => undefined), over])
      }
      running = false
    })()
  })

  // An open page of the person continues a waiting run, also a tab that the person comes back to. A page with a lease serves
  // a run that works already.
  const continueRun = () => {
    void api.post(`/api/v1/dashboards/pages/${encodeURIComponent(pageId)}/capture-listener`)
      .catch(() => undefined)
  }
  const onVisible = () => {
    if (document.visibilityState === 'visible')
      continueRun()
  }
  if (lease === null) {
    continueRun()
    document.addEventListener('visibilitychange', onVisible)
  }

  return () => {
    document.removeEventListener('visibilitychange', onVisible)
    mount.abort()
    current?.stop.abort()
    queue.length = 0
    unsubscribe()
  }
}
