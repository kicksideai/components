// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

// Inspect mode in the page app (Wave 1, task T019): the reserved last route segment `~inspect-<px>` sets the
// attribute `inspect-width` of the board, is removed before the page parameters read the path, loads the page
// again on entry, and a route without it ends the mode. The router, the proxy and the DOM are stubs, as in app.test.ts.

const mocks = vi.hoisted(() => ({
  get: vi.fn(),
  load: vi.fn(),
  replace: vi.fn(),
  afterEach: vi.fn(),
  config: { context: { resourceId: 'kickside.dashboards.pages:demo', route: '/' as string | undefined } },
}))
vi.mock('@wippy-fe/proxy', () => ({
  api: { post: vi.fn().mockResolvedValue(undefined), get: mocks.get },
  config: mocks.config,
  on: vi.fn(),
  loadByTagName: mocks.load,
}))
vi.mock('@wippy-fe/router', () => ({
  createAppRouter: () => ({ afterEach: mocks.afterEach, replace: mocks.replace }),
}))

/** A board element that keeps its attributes and its listeners, so a test reads what the page app did to it. */
function board() {
  const attributes = new Map<string, string>()
  const listeners = new Map<string, Array<(event: { preventDefault: () => void }) => void>>()
  return {
    attributes,
    listeners,
    className: '',
    dataset: {},
    setAttribute: (name: string, value: string) => { attributes.set(name, value) },
    removeAttribute: (name: string) => { attributes.delete(name) },
    getAttribute: (name: string) => attributes.get(name) ?? null,
    addEventListener: (name: string, listener: (event: { preventDefault: () => void }) => void) => { listeners.set(name, [...(listeners.get(name) ?? []), listener]) },
    append: vi.fn(),
    replaceChildren: vi.fn(),
  }
}

let element: ReturnType<typeof board>

function deferred() {
  let resolve!: (value: unknown) => void
  const promise = new Promise(done => { resolve = done })
  return { promise, resolve }
}

const page = (revision: number, extra: Record<string, unknown> = {}) => ({
  status: 200,
  data: { id: 'demo', name: 'demo', title: 'Demo', revision, 'page-url': '/api/v1/dashboards/pages/demo', layout: { rev: revision }, tiles: { a: { rev: revision } }, params: {}, ...extra },
})

/** Start the page app on a route. The router runs the callbacks of afterEach as the Host navigation does. */
async function start(route: string | undefined, props = page(3)) {
  mocks.config.context.route = route
  mocks.get.mockResolvedValue(props)
  await import('./app')
  await vi.waitFor(() => expect(mocks.replace).toHaveBeenCalled())
}

/** Move the Host to another route. Waits for what the page app does after the move. */
async function navigate(route: string) {
  const callback = mocks.afterEach.mock.calls[0][0] as (to: { fullPath: string, path: string }) => Promise<void>
  await callback({ fullPath: route, path: route.split('?')[0] })
}

beforeEach(() => {
  vi.resetModules()
  mocks.get.mockReset()
  mocks.load.mockReset().mockResolvedValue(undefined)
  mocks.replace.mockReset().mockResolvedValue(undefined)
  mocks.afterEach.mockReset()
  element = board()
  vi.stubGlobal('document', {
    title: 'Dashboard Page',
    getElementById: () => ({ replaceChildren: vi.fn() }),
    addEventListener: vi.fn(),
    createElement: (tag: string) => tag === 'dashboard-layout' ? element : board(),
  })
})
afterEach(() => vi.unstubAllGlobals())

describe('the route of the page app', () => {
  it('sets inspect-width from the last segment, and removes the segment from the sub-path', async () => {
    await start('/~inspect-768')
    expect(element.attributes.get('inspect-width')).toBe('768')
    expect(element.attributes.get('sub-path')).toBe('')
    expect(element.attributes.get('page-revision')).toBe('3')
  })

  it('has no inspect mode on a route without the segment', async () => {
    await start('/')
    expect(element.attributes.has('inspect-width')).toBe(false)
    expect(element.attributes.get('sub-path')).toBe('')
  })

  it('keeps the parameter values of a drill-down path with the segment at its end', async () => {
    await start('/emea/q3/~inspect-390')
    expect(element.attributes.get('sub-path')).toBe('/emea/q3')
    expect(element.attributes.get('inspect-width')).toBe('390')
    // The same path without the segment gives the same sub-path.
    await navigate('/emea/q3')
    expect(element.attributes.get('sub-path')).toBe('/emea/q3')
    await navigate('/apac/~inspect-1280')
    expect(element.attributes.get('sub-path')).toBe('/apac')
    expect(element.attributes.get('inspect-width')).toBe('1280')
  })

  it('ends the mode when the route has no segment any more', async () => {
    await start('/emea/~inspect-768')
    expect(element.attributes.get('inspect-width')).toBe('768')
    await navigate('/emea')
    expect(element.attributes.has('inspect-width')).toBe(false)
    expect(element.attributes.get('sub-path')).toBe('/emea')
    // Another move without the segment changes nothing about the mode.
    await navigate('/apac')
    expect(element.attributes.has('inspect-width')).toBe(false)
  })

  it('loads the page again on entry, so the board shows the revision that was published since', async () => {
    await start('/')
    expect(element.attributes.get('page-revision')).toBe('3')
    expect(mocks.get).toHaveBeenCalledTimes(1)
    // A publish makes revision 4. The viewer enters inspect mode.
    mocks.get.mockResolvedValue(page(4))
    await navigate('/~inspect-768')
    expect(mocks.get).toHaveBeenCalledTimes(2)
    expect(element.attributes.get('page-revision')).toBe('4')
    expect(JSON.parse(element.attributes.get('layout') ?? '{}')).toEqual({ rev: 4 })
    expect(JSON.parse(element.attributes.get('tiles') ?? '{}')).toEqual({ a: { rev: 4 } })
    expect(element.attributes.get('inspect-width')).toBe('768')
  })

  it('sets the new revision before the width, so the bar never shows the old revision in inspect mode', async () => {
    await start('/')
    mocks.get.mockResolvedValue(page(5))
    const order: string[] = []
    const set = element.setAttribute
    element.setAttribute = (name: string, value: string) => { order.push(name); set(name, value) }
    await navigate('/~inspect-390')
    expect(order.indexOf('page-revision')).toBeGreaterThan(-1)
    expect(order.indexOf('page-revision')).toBeLessThan(order.indexOf('inspect-width'))
  })

  it('says in the bar that the page could not be read again, and clears the note when a later read works', async () => {
    await start('/')
    mocks.get.mockResolvedValue({ status: 500, data: null })
    await navigate('/~inspect-768')
    // The board keeps its props, so it may show an old revision: the page app tells the bar.
    expect(element.attributes.get('page-revision')).toBe('3')
    expect(element.attributes.get('inspect-error')).toMatch(/could not be loaded again/)
    expect(element.attributes.get('inspect-width')).toBe('768')
    mocks.get.mockResolvedValue(page(6))
    await navigate('/~inspect-390')
    expect(element.attributes.has('inspect-error')).toBe(false)
    expect(element.attributes.get('page-revision')).toBe('6')
  })

  it('ignores a load that finishes after a newer request, and a load that finishes after the mode ended', async () => {
    await start('/')
    const late = deferred()
    const newer = deferred()
    mocks.get.mockReturnValueOnce(late.promise).mockReturnValueOnce(newer.promise)
    const first = navigate('/~inspect-768')
    const second = navigate('/~inspect-390')
    newer.resolve(page(8))
    await second
    expect(element.attributes.get('page-revision')).toBe('8')
    expect(element.attributes.get('inspect-width')).toBe('390')
    // The older load answers last. It changes nothing.
    late.resolve(page(7))
    await first
    expect(element.attributes.get('page-revision')).toBe('8')
    expect(element.attributes.get('inspect-width')).toBe('390')

    // A load that is still running when the viewer leaves does not turn the mode on again.
    const slow = deferred()
    mocks.get.mockReturnValueOnce(slow.promise)
    const entering = navigate('/emea/~inspect-1280')
    await navigate('/emea')
    slow.resolve(page(9))
    await entering
    expect(element.attributes.has('inspect-width')).toBe(false)
    expect(element.attributes.get('page-revision')).toBe('8')
  })

  it('removes an attribute that the new props no longer carry', async () => {
    await start('/', page(3, { header: { eyebrow: 'E' } }))
    expect(element.attributes.has('header')).toBe(true)
    mocks.get.mockResolvedValue(page(4))
    await navigate('/~inspect-768')
    expect(element.attributes.has('header')).toBe(false)
  })

  it('reads the page again for a new width, and not for the same width', async () => {
    await start('/~inspect-768')
    expect(mocks.get).toHaveBeenCalledTimes(1)
    await navigate('/~inspect-768')
    expect(mocks.get).toHaveBeenCalledTimes(1)
    await navigate('/~inspect-390')
    expect(mocks.get).toHaveBeenCalledTimes(2)
    expect(element.attributes.get('inspect-width')).toBe('390')
  })

  it('passes a width outside the range on: the board ignores it', async () => {
    await start('/~inspect-100')
    expect(element.attributes.get('inspect-width')).toBe('100')
    expect(element.attributes.get('sub-path')).toBe('')
  })

  it('uses the query parameter inspect_width where the engine delivers no segment', async () => {
    await start('/emea?inspect_width=1280')
    expect(element.attributes.get('inspect-width')).toBe('1280')
    expect(element.attributes.get('sub-path')).toBe('/emea')
  })

  it('uses the query of the location of the page when the route has none, and a plain route ends it', async () => {
    vi.stubGlobal('location', { search: '?inspect_width=768', href: 'https://host.test/dash/demo/emea?inspect_width=768' })
    await start('/emea')
    expect(element.attributes.get('inspect-width')).toBe('768')
    // The report of the start route does not end the mode. A later plain route does, as it does for the segment.
    await navigate('/apac')
    expect(element.attributes.has('inspect-width')).toBe(false)
    expect(element.attributes.get('sub-path')).toBe('/apac')
  })

  it('removes the location query when the viewer leaves a mode that the location asked for', async () => {
    const replaceState = vi.fn()
    vi.stubGlobal('location', { search: '?inspect_width=768&tab=2', href: 'https://host.test/dash/demo?inspect_width=768&tab=2' })
    vi.stubGlobal('history', { state: { k: 1 }, replaceState })
    await start('/')
    for (const listener of element.listeners.get('inspect-exit') ?? [])
      listener({ preventDefault: vi.fn() })
    expect(element.attributes.has('inspect-width')).toBe(false)
    expect(replaceState).toHaveBeenCalledTimes(1)
    expect(String(replaceState.mock.calls[0][2])).toBe('https://host.test/dash/demo?tab=2')
  })

  it('leaves the mode when the board asks for it: it moves to the route without the segment', async () => {
    await start('/emea/~inspect-768')
    mocks.replace.mockClear()
    const preventDefault = vi.fn()
    for (const listener of element.listeners.get('inspect-exit') ?? [])
      listener({ preventDefault })
    expect(preventDefault).toHaveBeenCalled()
    expect(element.attributes.has('inspect-width')).toBe(false)
    expect(mocks.replace).toHaveBeenCalledWith('/emea')
    // The router then reports the new route, which has no segment: nothing more changes.
    await navigate('/emea')
    expect(element.attributes.has('inspect-width')).toBe(false)
    expect(element.attributes.get('sub-path')).toBe('/emea')
  })
})
