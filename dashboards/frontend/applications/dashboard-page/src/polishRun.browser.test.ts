// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { mkdirSync, readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { join, resolve } from 'node:path'
import { build } from 'vite'
import { afterAll, afterEach, beforeAll, describe, expect, it } from 'vitest'

// Chromium check of the overlay that a person sees while a polish run uses their page. The test bundles the real page
// code and replaces the Host proxy package (polish.stubs.ts) and the board. The clock of the page is under the control
// of the test. It needs Chromium, so it runs when DASHBOARDS_PLAYWRIGHT_PACKAGE is set, like the other browser tests.
// DASHBOARDS_POLISH_IMAGES=<folder> saves a picture of each size and theme there.

const PLAYWRIGHT = process.env.DASHBOARDS_PLAYWRIGHT_PACKAGE
const IMAGES = process.env.DASHBOARDS_POLISH_IMAGES
const RUN = { id: 'run-1', state: 'running', trigger: 'automatic', overlay: true, active: true, round: 2, max_rounds: 5, minutes: 4 }
const DIALOG = '[role="dialog"]'
const SHOW = 'Show the page now'
const OFF = 'Turn off automatic polish in my browser'
const OFF_LINE = 'Automatic polish is off in your browser.'
const FINAL_LINE = 'The final version of this page is ready.'

const THEMES = {
  light: '--p-content-background: #ffffff; --p-text-color: #334155; --p-content-border-color: #e2e8f0; --p-primary-color: #10b981; --ground: #f1f5f9',
  dark: '--p-content-background: #18181b; --p-text-color: #ffffff; --p-content-border-color: #3f3f46; --p-primary-color: #34d399; --ground: #09090b',
  // An app that sets no theme variables.
  none: '',
} as const

async function bundle(): Promise<string> {
  const result = await build({
    configFile: false,
    logLevel: 'silent',
    root: process.cwd(),
    resolve: { alias: [{ find: '@wippy-fe/proxy', replacement: resolve('src/polish.stubs.ts') }] },
    define: { 'process.env.NODE_ENV': '"production"' },
    build: {
      write: false,
      minify: false,
      target: 'esnext',
      lib: { entry: resolve('src/polish.harness.ts'), formats: ['iife'], name: 'PolishHarnessBundle', fileName: () => 'harness.js' },
      rollupOptions: { output: { inlineDynamicImports: true } },
    },
  })
  const output = (Array.isArray(result) ? result[0] : result as { output: Array<{ type: string, code?: string }> }).output
  const chunk = output.find(item => item.type === 'chunk') as { code: string } | undefined
  if (!chunk)
    throw new Error('The harness bundle has no chunk')
  return chunk.code
}

interface Options {
  theme?: keyof typeof THEMES
  width?: number
  route?: string
  run?: Partial<typeof RUN> | null
  automatic?: boolean
  reducedMotion?: boolean
  chat?: boolean
}

describe.skipIf(!PLAYWRIGHT)('the overlay of a polish run in Chromium', () => {
  let code = ''
  let browser: any
  let page: any
  const css = readFileSync(resolve('src/mount.css'), 'utf8') + readFileSync(resolve('src/styles.css'), 'utf8')

  beforeAll(async () => {
    code = await bundle()
    const { chromium } = createRequire(PLAYWRIGHT || import.meta.url)('@playwright/test')
    browser = await chromium.launch({ headless: true })
  }, 180_000)

  afterAll(async () => {
    await browser?.close()
  })

  afterEach(async () => {
    await page?.context().close()
  })

  /** Opens the page with a board of two tiles. `state` holds the answers of the server; the test changes it later. */
  async function open(options: Options = {}): Promise<void> {
    const context = await browser.newContext({
      viewport: { width: options.width ?? 1440, height: 900 },
      reducedMotion: options.reducedMotion ? 'reduce' : 'no-preference',
    })
    page = await context.newPage()
    // Only the test moves the clock. A clock that also runs by itself makes the limits depend on the speed of the computer.
    await page.clock.install({ time: 0 })
    await page.clock.pauseAt(1_000)
    const theme = options.theme ?? 'light'
    await page.setContent(`<!doctype html><html><head><style>${css}
      :root { ${THEMES[theme]} } html { background: var(--ground, Canvas); font-family: system-ui, sans-serif }
    </style></head><body class="w-theme-${theme}">${options.chat ? '<input id="chat">' : ''}<div id="app"></div>
      <script>${code.replace(/<\/script/g, '<\\/script')}</script></body></html>`)
    await page.evaluate(({ route, run, automatic }: { route: string, run: unknown, automatic: boolean }) => {
      class Board extends HTMLElement {
        static observedAttributes = ['page-revision', 'inspect-width', 'class']
        clicks = 0
        connectedCallback() {
          this.attachShadow({ mode: 'open' }).innerHTML = `<style>
            :host { display: block; overflow: auto; color: var(--p-text-color) } [data-inspect-shell] { padding: 16px }
            .board { display: grid; grid-template-columns: 1fr 1fr; gap: 24px } .tile { height: 420px; border: 1px solid gray; background: var(--p-content-background) }
          </style><div data-inspect-shell><div data-inspect-text></div><div data-board-canvas><div class="board" data-focal-px="40" data-single-rows="0" data-board-px="420" data-panel-measurements='[{"tile":"a","frame_px":420,"content_px":30}]'>
            <button class="tile">Orders 1,204</button><div class="tile">Sales <span style="color:#d9d9d9;background:#ffffff">39.1%</span></div></div></div></div>`
          this.shadowRoot!.querySelector('button')!.addEventListener('click', () => { this.clicks++ })
          this.draw()
        }

        attributeChangedCallback() {
          if (this.shadowRoot)
            this.draw()
        }

        draw() {
          const revision = this.getAttribute('page-revision') ?? ''
          const width = this.getAttribute('inspect-width')
          const shell = this.shadowRoot!.querySelector<HTMLElement>('[data-inspect-shell]')!
          shell.style.width = width ? `${width}px` : ''
          this.shadowRoot!.querySelector('[data-inspect-text]')!.textContent = width
            ? `Inspect: sales, revision ${revision}, ${width} px, ${this.classList.contains('w-theme-dark') || (!this.classList.contains('w-theme-light') && document.body.classList.contains('w-theme-dark')) ? 'dark' : 'light'}`
            : ''
          // The board needs a moment to draw a new revision.
          const board = this.shadowRoot!.querySelector('.board')!
          board.setAttribute('aria-busy', 'true')
          setTimeout(() => {
            // Only this test reads data-drawn. The real board names its revision only in inspect mode.
            board.setAttribute('data-drawn', revision)
            if (width)
              board.setAttribute('data-page-revision', revision)
            board.removeAttribute('aria-busy')
          }, 300)
        }
      }
      customElements.define('dashboard-layout', Board)
      const state = { run, automatic, revision: 3, down: false, status: 200, refuse: '' }
      const server = (window as any).__server
      server.answer = ({ method, url, data }: { method: string, url: string, data?: { on?: boolean } }) => {
        if (state.down)
          return new Promise(() => undefined)
        if (state.refuse && url.endsWith(state.refuse))
          return { status: 500, data: {} }
        if (url.endsWith('/props'))
          return { status: 200, data: { id: 'sales', title: 'Sales', revision: state.revision, 'page-url': '/sales', layout: {}, tiles: {}, params: {} } }
        if (!url.includes('/polish'))
          return { status: 200, data: {} }
        if (url.endsWith('/show') && state.run)
          state.run = { ...(state.run as object), overlay: false }
        if (url.endsWith('/stop') && state.run)
          state.run = { ...(state.run as object), overlay: false, active: false, state: 'stopped' }
        if (method === 'PUT') {
          state.automatic = data?.on === true
          if (!state.automatic && state.run)
            state.run = { ...(state.run as object), overlay: false, active: false, state: 'stopped' }
        }
        return { status: state.status, data: { run: state.run, automatic: state.automatic } }
      }
      const harness = (window as any).PolishHarness
      Object.assign(window, { state, mount: () => harness.mountPage(document.getElementById('app'), 'sales', { route, onInspectExit: () => undefined }) })
      ;(window as any).mounted = (window as any).mount()
    }, { route: options.route ?? '/', run: options.run === null ? null : { ...RUN, ...options.run }, automatic: options.automatic ?? true })
    await page.clock.runFor(500)
  }

  const set = (changes: object) => page.evaluate((next: object) => Object.assign((window as any).state, next), changes)
  const setRun = (changes: object) => page.evaluate((next: object) => {
    const state = (window as any).state
    state.run = { ...state.run, ...next }
  }, changes)
  const notice = () => page.evaluate(() => {
    for (const handler of (window as any).__server.handlers['dash:polish'] ?? [])
      handler({ data: { page_id: 'sales' } })
  })
  const overlays = () => page.locator(DIALOG).count()
  const revision = () => page.evaluate(() => document.querySelector('dashboard-layout')!.shadowRoot!.querySelector('.board')!.getAttribute('data-drawn'))
  const calls = (path: string) => page.evaluate((end: string) => (window as any).__server.calls.filter((call: { url: string }) => call.url.endsWith(end)), path)
  const ENDED = { overlay: false, active: false, state: 'done' }

  it('covers the page with a blurred modal overlay and a turning spinner, and the dashboard cannot be used', async () => {
    await open()
    expect(await overlays()).toBe(1)
    const look = await page.evaluate(() => {
      const overlay = document.querySelector('[role="dialog"]')!
      const spinner = overlay.querySelector('.dashboard-page__polish-spinner')!
      const { width, height } = overlay.getBoundingClientRect()
      return { width, height, modal: overlay.getAttribute('aria-modal'), blur: getComputedStyle(overlay).backdropFilter, spin: getComputedStyle(spinner).animationName }
    })
    expect(look).toEqual({ width: 1440, height: 900, modal: 'true', blur: 'blur(8px)', spin: 'dashboard-page-polish-turn' })
    await page.mouse.click(60, 300)
    expect(await page.evaluate(() => (document.querySelector('dashboard-layout') as any).clicks)).toBe(0)
    await page.getByRole('button', { name: SHOW }).click()
    await page.mouse.click(60, 300)
    expect(await page.evaluate(() => (document.querySelector('dashboard-layout') as any).clicks)).toBe(1)
  }, 60_000)

  it('says what happens, and follows the round and the minutes', async () => {
    await open()
    const text = await page.locator(DIALOG).innerText()
    expect(text).toContain('An agent is testing the layout of this page')
    expect(text).toContain('You see the final result when it is ready. Please keep this tab open.')
    expect(text).toContain('Round 2 of 5, 4 minutes so far')
    expect(text).not.toMatch(/claude/i)
    for (const [minutes, words] of [[0, 'less than a minute so far'], [1, '1 minute so far'], [12, '12 minutes so far']] as const) {
      await setRun({ round: 3, minutes })
      await page.clock.runFor(5_100)
      expect(await page.locator(DIALOG).innerText()).toContain(`Round 3 of 5, ${words}`)
    }
  }, 60_000)

  it.each(['click', 'Escape'])('shows the page now after %s, and the overlay does not come back for this run', async (way) => {
    await open()
    if (way === 'click')
      await page.getByRole('button', { name: SHOW }).click()
    else
      await page.keyboard.press('Escape')
    expect(await overlays()).toBe(0)
    expect(await page.evaluate(() => (document.querySelector('.dashboard-page__host') as HTMLElement).inert)).toBe(false)
    expect(await calls('/polish/show')).toHaveLength(1)
    // Also when a late answer of the server still asks for the overlay.
    await setRun({ overlay: true })
    await notice()
    await page.clock.runFor(6_000)
    expect(await overlays()).toBe(0)
    // After a reload the server knows the choice.
    await setRun({ overlay: false })
    await page.evaluate(() => {
      (window as any).mounted.dispose()
      ;(window as any).mounted = (window as any).mount()
    })
    await page.clock.runFor(6_000)
    expect(await overlays()).toBe(0)
    // Another run of the same page shows it again.
    await setRun({ id: 'run-2', overlay: true })
    await notice()
    await page.clock.runFor(100)
    expect(await overlays()).toBe(1)
  }, 60_000)

  it('turns automatic polish off and on again at the end of the page', async () => {
    await open()
    expect(await page.locator(DIALOG).innerText()).toContain('You can turn it on again at the end of this page.')
    await page.getByRole('button', { name: OFF }).click()
    expect(await overlays()).toBe(0)
    await page.clock.runFor(200)
    expect((await calls('/polish/automatic')).map((call: { method: string, data: unknown }) => [call.method, call.data])).toEqual([['PUT', { on: false }]])
    await page.getByText(OFF_LINE).waitFor()
    const places = await page.evaluate(() => ({
      board: document.querySelector('.dashboard-page__host')!.getBoundingClientRect().bottom,
      line: document.querySelector('.dashboard-page__lines')!.getBoundingClientRect().top,
      end: document.querySelector('.dashboard-page__lines')!.getBoundingClientRect().bottom,
    }))
    expect(places.line).toBeGreaterThanOrEqual(places.board)
    expect(places.end).toBeLessThanOrEqual(900)
    await page.getByRole('button', { name: 'Turn on' }).click()
    await page.clock.runFor(200)
    expect(await page.getByText(OFF_LINE).count()).toBe(0)
    expect((await calls('/polish/automatic')).at(-1).data).toEqual({ on: true })
  }, 60_000)

  it('says when the choice could not be saved', async () => {
    await open()
    await set({ refuse: '/automatic' })
    await page.getByRole('button', { name: OFF }).click()
    await page.clock.runFor(200)
    expect(await overlays()).toBe(0)
    expect(await page.locator('.dashboard-page__lines').innerText()).toBe('Automatic polish could not be turned off. Try again later.')
  }, 60_000)

  it('shows the overlay of a run that the person asked for when the choice is off, and can stop it', async () => {
    await open({ automatic: false, run: { trigger: 'user_request' } })
    expect(await overlays()).toBe(1)
    expect(await page.getByRole('button', { name: OFF }).count()).toBe(0)
    await set({ refuse: '/stop', revision: 4 })
    await page.getByRole('button', { name: 'Stop the test' }).click()
    await page.clock.runFor(100)
    expect(await page.locator(DIALOG).innerText()).toContain('The test could not be stopped. Try again.')
    await set({ refuse: '' })
    await page.getByRole('button', { name: 'Stop the test' }).click()
    await page.clock.runFor(1_000)
    expect(await overlays()).toBe(0)
    expect(await revision()).toBe('4')
  }, 60_000)

  it.each(['done', 'failed', 'paused', 'stopped', 'superseded'])('shows the final version first when the run is %s, then closes', async (state) => {
    await open()
    await setRun({ ...ENDED, state })
    await set({ revision: 5 })
    await notice()
    await page.clock.runFor(100)
    // The overlay waits until the board has drawn the new version.
    expect(await overlays()).toBe(1)
    expect(await page.locator(DIALOG).innerText()).toContain('The page loads its final version.')
    expect(await revision()).toBe('3')
    await page.clock.runFor(1_000)
    expect(await overlays()).toBe(0)
    expect(await revision()).toBe('5')
    expect(await page.locator('.dashboard-page__lines').count()).toBe(0)
  }, 60_000)

  it('closes within 10 seconds when the message about the end is lost', async () => {
    await open()
    await setRun(ENDED)
    await set({ revision: 5 })
    await page.clock.runFor(9_900)
    expect(await overlays()).toBe(0)
    expect(await revision()).toBe('5')
  }, 60_000)

  it('closes within 10 seconds when the final version does not load, and offers it later', async () => {
    await open()
    await page.evaluate(() => {
      const server = (window as any).__server
      const answer = server.answer
      server.answer = (call: { url: string }) => call.url.endsWith('/props') ? new Promise(() => undefined) : answer(call)
    })
    await setRun(ENDED)
    await page.clock.runFor(9_900)
    expect(await overlays()).toBe(0)
    expect(await page.locator('.dashboard-page__bar').innerText()).toContain(FINAL_LINE)
  }, 60_000)

  it('closes when the run waits for a browser, and opens again when it goes on', async () => {
    await open()
    await setRun({ state: 'waiting', overlay: false, active: false })
    await notice()
    await page.clock.runFor(100)
    expect(await overlays()).toBe(0)
    await setRun(RUN)
    await notice()
    await page.clock.runFor(100)
    expect(await overlays()).toBe(1)
  }, 60_000)

  it('closes after 30 seconds without the server, not before, and at once when the page is no longer allowed', async () => {
    await open()
    await set({ down: true })
    await page.clock.runFor(24_000)
    expect(await overlays()).toBe(1)
    await page.clock.runFor(7_000)
    expect(await overlays()).toBe(0)
    await set({ down: false })
    await notice()
    await page.clock.runFor(100)
    expect(await overlays()).toBe(1)
    await set({ status: 404 })
    await notice()
    await page.clock.runFor(100)
    expect(await overlays()).toBe(0)
  }, 60_000)

  // No live message comes in any of these cases.
  it.each([
    ['the run is done', { state: 'done' }, 0],
    ['the run failed', { state: 'failed' }, 0],
    ['the run is paused', { state: 'paused' }, 0],
    ['the run is stopped', { state: 'stopped' }, 0],
    ['the row of the run is deleted', null, 0],
    ['the app restarts during a round and the run is lost', { state: 'failed' }, 8_000],
    ['the app does not come back', undefined, 0],
  ] as const)('never stays on a page without a running polish: %s', async (_name, end, downFor) => {
    await open()
    expect(await overlays()).toBe(1)
    if (end === undefined || downFor)
      await set({ down: true })
    if (downFor)
      await page.clock.runFor(downFor)
    if (end === null)
      await set({ run: null })
    else if (end)
      await setRun({ ...ENDED, ...end })
    if (end !== undefined)
      await set({ down: false })
    await page.clock.runFor(end === undefined ? 30_000 : 10_000)
    expect(await overlays()).toBe(0)
    // It does not come back.
    await page.clock.runFor(61_000)
    expect(await overlays()).toBe(0)
  }, 90_000)

  /** Answers each request whose address ends with `path` only after `ms` of the page clock. */
  const slow = (path: string, ms: number) => page.evaluate(({ path, ms }: { path: string, ms: number }) => {
    const server = (window as any).__server
    const answer = server.answer
    server.answer = (call: { url: string }) => call.url.endsWith(path)
      ? new Promise(resolve => setTimeout(() => resolve(answer(call)), ms))
      : answer(call)
  }, { path, ms })

  it('closes after 30 seconds without the server also while a stop waits for its answer', async () => {
    await open({ run: { trigger: 'user_request' } })
    await page.clock.runFor(5_100)
    await set({ down: true })
    await page.getByRole('button', { name: 'Stop the test' }).click()
    await page.clock.runFor(31_000)
    expect(await overlays()).toBe(0)
  }, 60_000)

  it('closes within 10 seconds of the end on a slow server, and does not change the page after that', async () => {
    await open()
    await slow('/polish', 3_800)
    await slow('/props', 3_800)
    await page.clock.runFor(5_000)
    await page.clock.runFor(3_900)
    // The last answer said that the run works. It ends now, and no message comes.
    await setRun(ENDED)
    await set({ revision: 5 })
    await page.clock.runFor(10_000)
    expect(await overlays()).toBe(0)
    expect(await page.locator('.dashboard-page__bar').innerText()).toContain(FINAL_LINE)
    await page.clock.runFor(10_000)
    expect(await revision()).toBe('3')
  }, 60_000)

  it('reads again after a choice when a message came meanwhile, and keeps reading', async () => {
    await open()
    await slow('/show', 1_000)
    await page.getByRole('button', { name: SHOW }).click()
    const reads = (await calls('/polish')).length
    await setRun({ id: 'run-2', overlay: true })
    await notice()
    await page.clock.runFor(1_100)
    // The message came while the choice was on its way, so one more read follows at once.
    expect(await calls('/polish')).toHaveLength(reads + 1)
    expect(await overlays()).toBe(0)
    // The page goes on reading, also without a message. The person did not hide the next run.
    await setRun({ id: 'run-2', overlay: true })
    await page.clock.runFor(30_100)
    expect(await overlays()).toBe(1)
    await setRun(ENDED)
    await page.clock.runFor(9_900)
    expect(await overlays()).toBe(0)
  }, 60_000)

  it('closes in time when the run ends while the server still works on the stop', async () => {
    await open({ run: { trigger: 'user_request' } })
    await slow('/stop', 18_000)
    await page.getByRole('button', { name: 'Stop the test' }).click()
    await setRun(ENDED)
    await page.clock.runFor(10_000)
    expect(await overlays()).toBe(0)
  }, 60_000)

  it('closes soon after the board has drawn, and does not wait for a mark that the board does not give', async () => {
    await open()
    await set({ revision: 5 })
    await setRun(ENDED)
    await notice()
    await page.clock.runFor(1_200)
    expect(await overlays()).toBe(0)
    expect(await revision()).toBe('5')
  }, 60_000)

  it('keeps the overlay when the server cannot read the run, and goes on when it can', async () => {
    await open()
    await set({ status: 500 })
    await page.clock.runFor(12_000)
    expect(await overlays()).toBe(1)
    await set({ status: 200 })
    await page.clock.runFor(29_000)
    expect(await overlays()).toBe(1)
  }, 60_000)

  it('finds the final version without a message after the person closed the overlay', async () => {
    await open()
    await page.getByRole('button', { name: SHOW }).click()
    await setRun(ENDED)
    await set({ revision: 5, refuse: '/props' })
    await page.clock.runFor(31_000)
    expect(await page.locator('.dashboard-page__bar').count()).toBe(0)
    await set({ refuse: '' })
    await page.clock.runFor(31_000)
    expect(await page.locator('.dashboard-page__bar').innerText()).toContain(FINAL_LINE)
  }, 90_000)

  it('does not offer a version of the next run as the final one', async () => {
    await open()
    await page.getByRole('button', { name: SHOW }).click()
    await set({ refuse: '/props' })
    await setRun(ENDED)
    await notice()
    await page.clock.runFor(200)
    await setRun({ id: 'run-2', active: true, state: 'running' })
    await notice()
    await set({ revision: 5, refuse: '' })
    await page.clock.runFor(61_000)
    expect(await page.locator('.dashboard-page__bar').count()).toBe(0)
    await setRun(ENDED)
    await page.clock.runFor(31_000)
    expect(await page.locator('.dashboard-page__bar').count()).toBe(1)
  }, 90_000)

  it('gives the focus back to the control inside the board', async () => {
    await open({ run: null })
    await page.evaluate(() => document.querySelector('dashboard-layout')!.shadowRoot!.querySelector('button')!.focus())
    await set({ run: RUN })
    await notice()
    await page.clock.runFor(200)
    expect(await overlays()).toBe(1)
    await page.keyboard.press('Escape')
    expect(await page.evaluate(() => document.querySelector('dashboard-layout')!.shadowRoot!.activeElement?.textContent)).toBe('Orders 1,204')
  }, 60_000)

  it('names the run that the person sees when it hides or stops it', async () => {
    await open({ run: { trigger: 'user_request' } })
    await set({ refuse: '/stop' })
    await page.getByRole('button', { name: 'Stop the test' }).focus()
    await page.keyboard.press('Enter')
    // The focus stays in the dialog while the button is off.
    expect(await page.evaluate(() => document.activeElement?.textContent)).toBe(SHOW)
    await page.keyboard.press('Escape')
    expect((await calls('/polish/stop')).at(-1).data).toEqual({ run: 'run-1' })
    expect((await calls('/polish/show')).at(-1).data).toEqual({ run: 'run-1' })
  }, 60_000)

  it('offers the final version after "Show the page now" and does not change the page by itself', async () => {
    await open()
    await page.getByRole('button', { name: SHOW }).click()
    await setRun(ENDED)
    await set({ revision: 5 })
    await notice()
    await page.clock.runFor(1_000)
    expect(await revision()).toBe('3')
    expect(await page.locator('.dashboard-page__bar').innerText()).toContain(FINAL_LINE)
    // It stands at the lower edge of the visible page, over the board, and takes no focus and no space.
    const bar = await page.evaluate(() => {
      const box = document.querySelector('.dashboard-page__bar')!.getBoundingClientRect()
      return { bottom: innerHeight - box.bottom, left: box.left, right: innerWidth - box.right, role: document.querySelector('.dashboard-page__bar [role="status"]')?.textContent, board: document.querySelector('.dashboard-page__host')!.getBoundingClientRect().height, focus: document.querySelector('.dashboard-page__bar')!.contains(document.activeElement) }
    })
    expect(bar).toMatchObject({ bottom: 16, role: FINAL_LINE, board: 900, focus: false })
    expect(Math.min(bar.left, bar.right)).toBeGreaterThanOrEqual(16)
    await page.getByRole('button', { name: 'Show it' }).click()
    await page.clock.runFor(1_000)
    expect(await revision()).toBe('5')
    expect(await page.locator('.dashboard-page__bar').count()).toBe(0)
  }, 60_000)

  it('lets the person close the message about the final version and keep the old one', async () => {
    await open({ width: 390 })
    await page.getByRole('button', { name: SHOW }).click()
    await setRun(ENDED)
    await set({ revision: 5 })
    await notice()
    await page.clock.runFor(200)
    if (IMAGES)
      await page.screenshot({ path: join(IMAGES, 'bar-light-390.png') })
    const box = await page.locator('.dashboard-page__bar').boundingBox()
    expect(box.x).toBeGreaterThanOrEqual(0)
    expect(box.x + box.width).toBeLessThanOrEqual(390)
    await page.getByRole('button', { name: 'Close this message' }).click()
    expect(await page.locator('.dashboard-page__bar').count()).toBe(0)
    await notice()
    await page.clock.runFor(6_000)
    expect(await page.locator('.dashboard-page__bar').count()).toBe(0)
    expect(await revision()).toBe('3')
  }, 60_000)

  it('shows nothing without a run, for a run in another browser, and on a page with a lease', async () => {
    await open({ run: null })
    expect(await overlays()).toBe(0)
    await page.context().close()
    await open({ run: { overlay: false } })
    expect(await overlays()).toBe(0)
    await page.context().close()
    await open({ route: '/?lease=11111111-2222-4333-8444-555555555555', automatic: false })
    await notice()
    await page.clock.runFor(6_000)
    expect(await overlays()).toBe(0)
    expect(await page.locator('.dashboard-page__lines').count()).toBe(0)
    expect(await calls('/polish')).toEqual([])
    expect(await calls('/capture-listener')).toEqual([])
  }, 60_000)

  it('is in no picture and changes no measurement, and neither do the line and the bar', async () => {
    const pictures: string[] = []
    const cases: Array<Options & { bar?: boolean }> = [{ run: null }, {}, { run: null, automatic: false }, { bar: true }]
    for (const { bar, ...options } of cases) {
      await open(options)
      if (bar) {
        await page.getByRole('button', { name: SHOW }).click()
        await set({ revision: 4 })
        await setRun(ENDED)
        await notice()
        await page.clock.runFor(200)
        expect(await page.locator('.dashboard-page__bar').count()).toBe(1)
        await set({ revision: 3 })
      }
      expect(await overlays()).toBe(options.run === null || bar ? 0 : 1)
      expect(await page.getByText(OFF_LINE).count()).toBe(options.automatic === false ? 1 : 0)
      await page.clock.resume()
      for (const [width, theme, measure] of [[1160, 'light', false], [390, 'dark', false], [768, 'light', true]] as const) {
        await page.evaluate((request: object) => {
          for (const handler of (window as any).__server.handlers['dash:capture'])
            handler({ data: { request_id: 'r1', page_id: 'sales', revision: 3, target: 'user', ...request } })
        }, { width, theme, measure })
        const posted = await page.waitForFunction((at: number) => {
          const done = (window as any).__server.calls.filter((call: any) => call.url.endsWith('/capture/r1') && !call.data.stage)
          return done.length > at && done[at].data
        }, pictures.length % 3, { timeout: 20_000 })
        const data = await posted.jsonValue()
        expect(data.error, JSON.stringify(data).slice(0, 200)).toBeUndefined()
        expect(data.target).toBe('user')
        expect(typeof data.image_base64).toBe(measure ? 'undefined' : 'string')
        // Nothing is left out: the width of the open board, the sizes, the contrast and the bytes of the picture.
        expect(data.open_board_px).toBeGreaterThan(1_000)
        expect(data.contrast_findings).toMatchObject([{ text: '39.1%' }])
        pictures.push(JSON.stringify(data))
      }
      if (!bar)
        await page.context().close()
    }
    expect(pictures).toHaveLength(12)
    expect(pictures.slice(3, 6)).toEqual(pictures.slice(0, 3))
    expect(pictures.slice(6, 9)).toEqual(pictures.slice(0, 3))
    expect(pictures.slice(9, 12)).toEqual(pictures.slice(0, 3))
  }, 120_000)

  it('works with the keyboard and a screen reader, and rests with less motion', async () => {
    await open({ reducedMotion: true })
    const focused = () => page.evaluate(() => document.activeElement?.textContent)
    expect(await focused()).toBe(SHOW)
    await page.keyboard.press('Tab')
    expect(await focused()).toBe(OFF)
    await page.keyboard.press('Tab')
    expect(await focused()).toBe(SHOW)
    await page.keyboard.press('Shift+Tab')
    expect(await focused()).toBe(OFF)
    const dialog = page.getByRole('dialog', { name: 'An agent is testing the layout of this page' })
    expect(await dialog.count()).toBe(1)
    expect(await dialog.evaluate((element: Element) => document.getElementById(element.getAttribute('aria-describedby')!)!.textContent)).toContain('Please keep this tab open.')
    expect(await page.evaluate(() => getComputedStyle(document.querySelector('.dashboard-page__polish-spinner')!).animationName)).toBe('none')
  }, 60_000)

  it('does not take the focus from a field beside the page', async () => {
    await open({ chat: true, run: null })
    await page.locator('#chat').focus()
    await set({ run: RUN })
    await notice()
    await page.clock.runFor(100)
    expect(await overlays()).toBe(1)
    expect(await page.evaluate(() => document.activeElement?.id)).toBe('chat')
  }, 60_000)

  it.each((['light', 'dark', 'none'] as const).flatMap(theme => [1440, 390].map(width => ({ theme, width }))))('is readable: $theme, $width px', async ({ theme, width }) => {
    await open({ theme, width })
    const result = await page.evaluate(() => {
      const card = document.querySelector<HTMLElement>('.dashboard-page__polish-card')!
      const box = card.getBoundingClientRect()
      const ground = getComputedStyle(card).backgroundColor
      const context = document.createElement('canvas').getContext('2d')!
      const level = (color: string) => {
        context.fillStyle = color
        context.fillRect(0, 0, 1, 1)
        const [r, g, b] = Array.from(context.getImageData(0, 0, 1, 1).data).map((value) => {
          const part = value / 255
          return part <= 0.04045 ? part / 12.92 : ((part + 0.055) / 1.055) ** 2.4
        })
        return 0.2126 * r + 0.7152 * g + 0.0722 * b
      }
      const ratio = (one: string, two: string) => {
        const [low, high] = [level(one), level(two)].sort((a, b) => a - b)
        return (high + 0.05) / (low + 0.05)
      }
      const ratios = Array.from(card.querySelectorAll<HTMLElement>('h2, p, button')).map((item) => {
        const style = getComputedStyle(item)
        return ratio(style.color, style.backgroundColor === 'rgba(0, 0, 0, 0)' ? ground : style.backgroundColor)
      })
      return { ratios, left: box.left, right: box.right, top: box.top, bottom: box.bottom, wide: card.scrollWidth > card.clientWidth }
    })
    expect(result.ratios).toHaveLength(6)
    expect(Math.min(...result.ratios)).toBeGreaterThanOrEqual(4.5)
    expect(result.wide).toBe(false)
    expect(result.left).toBeGreaterThanOrEqual(0)
    expect(result.right).toBeLessThanOrEqual(width)
    expect(result.top).toBeGreaterThanOrEqual(0)
    expect(result.bottom).toBeLessThanOrEqual(900)
    if (IMAGES) {
      mkdirSync(IMAGES, { recursive: true })
      await page.screenshot({ path: join(IMAGES, `overlay-${theme}-${width}.png`) })
    }
  }, 60_000)
})
