// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { api, on } from '@wippy-fe/proxy'
import { openOverlay, showBar, showLines } from './polishOverlay'
import type { Line, Overlay, RunView } from './polishOverlay'

// The live message `dash:polish` only says that the run changed. The route is the one source of the state. While the
// overlay is open the page also reads the run by itself, so a lost message or a lost server cannot keep the overlay.
const READ_MS = 5_000
const READ_LIMIT_MS = 4_000
const RETRY_MS = 1_000
// Without an overlay the page still reads an active run, but less often, so that a lost message cannot hide the final version.
const QUIET_READ_MS = 30_000
const FINAL_TRIES = 10
const WRITE_LIMIT_MS = 20_000
const LOST_MS = 30_000
// The final version has this time to load. The overlay closes at most 10 seconds after the end of a run, so a run whose
// end was seen late leaves less of it.
const FINAL_LIMIT_MS = 4_000
const END_LIMIT_MS = 9_500

interface Answer {
  run?: RunView | null
  automatic: boolean
}

export interface PolishPage {
  root: HTMLElement
  /** The element that holds the board. */
  board: HTMLElement
  /** Whether the server has a newer revision than the page shows. Undefined when the server gave no answer. */
  hasNewVersion: () => Promise<boolean | undefined>
  /** Puts the newest revision on the page, unless the signal ends first. False when the page could not be read. */
  showNewVersion: (signal: AbortSignal) => Promise<boolean>
  /** Waits until the board has drawn the revision that it got. */
  drawn: () => Promise<void>
}

function isAnswer(data: unknown): data is Answer {
  const answer = data as Answer | null
  return typeof answer === 'object' && answer !== null && typeof answer.automatic === 'boolean'
    && (answer.run === undefined || answer.run === null || typeof answer.run.id === 'string')
}

function within<T>(work: Promise<T>, ms: number): Promise<T | undefined> {
  let timer: ReturnType<typeof setTimeout> | undefined
  const late = new Promise<undefined>((resolve) => {
    timer = setTimeout(() => resolve(undefined), ms)
  })
  return Promise.race([work.catch(() => undefined), late]).finally(() => clearTimeout(timer))
}

/** Shows the person what polish does on their open page. Not for a page with a lease. Returns the function that ends it. */
export function watchPolish(pageId: string, page: PolishPage): () => void {
  const url = `/api/v1/dashboards/pages/${encodeURIComponent(pageId)}/polish`
  // The runs whose overlay the person closed here. The server keeps the same choice for the next page load.
  const closed = new Set<string>()
  let overlay: Overlay | undefined
  let overlayRun = ''
  let final: AbortController | undefined
  let activeRun = ''
  // The request whose answer counts. A choice of the person makes the answer of an older request worthless.
  let request = 0
  let pending: 'read' | 'write' | undefined
  let readAgain = false
  let readTimer: ReturnType<typeof setTimeout> | undefined
  let lostTimer: ReturnType<typeof setTimeout> | undefined
  let finalTimer: ReturnType<typeof setTimeout> | undefined
  // When the server last said that the run works.
  let lastActive = 0
  let ended = false
  let off = false
  let hideBar: (() => void) | undefined
  let failed = ''

  function drawLines(): void {
    const lines: Line[] = []
    if (failed)
      lines.push({ text: failed })
    else if (off)
      lines.push({ text: 'Automatic polish is off in your browser.', action: 'Turn on', press: () => void choose(true) })
    showLines(page.root, lines)
  }

  function removeBar(): void {
    hideBar?.()
    hideBar = undefined
  }

  /** The page does not change under the hands of the person: they ask for the new version, or keep the old one. */
  function offer(): void {
    removeBar()
    hideBar = showBar(page.root, page.board, () => void showFinal(), removeBar)
  }

  async function showFinal(): Promise<void> {
    if (await page.showNewVersion(new AbortController().signal).catch(() => false))
      removeBar()
  }

  async function offerFinal(tries = FINAL_TRIES): Promise<void> {
    clearTimeout(finalTimer)
    const ready = await page.hasNewVersion().catch(() => undefined)
    // The end of another active run gives its own offer.
    if (ended || overlay || activeRun)
      return
    if (ready)
      offer()
    else if (ready === undefined && tries > 1)
      finalTimer = setTimeout(() => void offerFinal(tries - 1), QUIET_READ_MS)
  }

  function close(): void {
    overlay?.remove()
    overlay = undefined
    final?.abort()
    final = undefined
    clearTimeout(lostTimer)
  }

  /** The run has ended while the person waits: first the final version, then the page. */
  async function finish(): Promise<void> {
    if (!overlay || final)
      return
    const mine = final = new AbortController()
    clearTimeout(lostTimer)
    overlay.finish()
    const until = performance.now() + Math.max(500, Math.min(FINAL_LIMIT_MS, lastActive + END_LIMIT_MS - performance.now()))
    const loaded = await within(page.showNewVersion(mine.signal), until - performance.now())
    if (loaded)
      await within(page.drawn(), until - performance.now())
    if (ended || final !== mine)
      return
    close()
    if (loaded)
      removeBar()
    else
      offer()
  }

  function apply(answer: Answer): void {
    const run = answer.run ?? null
    if (off === answer.automatic || failed) {
      off = !answer.automatic
      failed = ''
      drawLines()
    }
    if (run?.overlay && !closed.has(run.id)) {
      if (overlay && (overlayRun !== run.id || final))
        close()
      if (overlay) {
        overlay.update(run)
      }
      else {
        overlayRun = run.id
        overlay = openOverlay(page.root, page.board, run, { show: () => void show(run.id), turnOff: () => void choose(false), stop: () => void stop(run.id) })
      }
      lastActive = performance.now()
      clearTimeout(lostTimer)
      lostTimer = setTimeout(() => {
        close()
        readLater(QUIET_READ_MS)
      }, LOST_MS)
    }
    else if (overlay) {
      // The run left this browser: it goes on in another one or waits, or it ended.
      if (run?.id === overlayRun && (run.active || run.state === 'waiting'))
        close()
      else
        void finish()
    }
    else if (activeRun && run?.id === activeRun && !run.active && run.state !== 'waiting') {
      void offerFinal()
    }
    activeRun = run && (run.active || run.state === 'waiting') ? run.id : ''
  }

  function readLater(ms: number): void {
    clearTimeout(readTimer)
    if (!ended && !final && (overlay || activeRun))
      readTimer = setTimeout(() => void read(), overlay ? ms : QUIET_READ_MS)
  }

  const call = (method: 'GET' | 'POST' | 'PUT', path: string, data?: unknown) => (async () =>
    api.request({ method, url: url + path, data, validateStatus: () => true }) as Promise<{ status: number, data: unknown }>)()

  /** One request at a time. A message that comes meanwhile makes one more read after it. */
  async function ask(kind: 'read' | 'write', method: 'GET' | 'POST' | 'PUT', path: string, data?: unknown): Promise<Answer | undefined> {
    const mine = ++request
    pending = kind
    clearTimeout(readTimer)
    const reply = await within(call(method, path, data), kind === 'read' ? READ_LIMIT_MS : WRITE_LIMIT_MS)
    if (ended || mine !== request)
      return undefined
    pending = undefined
    const answer = reply?.status === 200 && isAnswer(reply.data) ? reply.data : undefined
    if (answer)
      apply(answer)
    else if (kind === 'read' && [401, 403, 404].includes(reply?.status ?? 0) && !final) {
      activeRun = ''
      close()
    }
    if (readAgain) {
      readAgain = false
      void read()
    }
    else {
      readLater(answer ? READ_MS : RETRY_MS)
    }
    return answer
  }

  async function read(): Promise<void> {
    if (pending)
      readAgain = true
    else
      await ask('read', 'GET', '')
  }

  async function show(id: string): Promise<void> {
    closed.add(id)
    const finishing = final !== undefined
    close()
    if (finishing)
      void offerFinal()
    // When this fails, the overlay stays closed here, and only a reload can show it again.
    await ask('write', 'POST', '/show', { run: id })
  }

  async function choose(automatic: boolean): Promise<void> {
    if (!automatic) {
      closed.add(overlayRun)
      close()
    }
    const mine = request + 1
    const answer = await ask('write', 'PUT', '/automatic', { on: automatic })
    if (!answer && !ended && mine === request) {
      failed = automatic ? 'Automatic polish could not be turned on. Try again later.' : 'Automatic polish could not be turned off. Try again later.'
      drawLines()
    }
  }

  /** The server can need long to stop a run. The page reads the run meanwhile, so it sees the end in time. */
  async function stop(id: string): Promise<void> {
    const mine = overlay
    const reply = await within(call('POST', '/stop', { run: id }), WRITE_LIMIT_MS)
    if (ended || overlay !== mine || final)
      return
    if (reply?.status === 200)
      void read()
    else
      mine?.stopFailed()
  }

  const unsubscribe = on('dash:polish', (message: unknown) => {
    if ((message as { data?: { page_id?: unknown } } | null)?.data?.page_id === pageId)
      void read()
  })
  void read()

  return () => {
    ended = true
    unsubscribe()
    close()
    clearTimeout(readTimer)
    clearTimeout(finalTimer)
    removeBar()
    showLines(page.root, [])
  }
}
