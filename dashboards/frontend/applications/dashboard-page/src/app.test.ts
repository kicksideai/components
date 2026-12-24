// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

const mocks = vi.hoisted(() => ({
  get: vi.fn(),
  load: vi.fn(),
  replace: vi.fn(),
}))
vi.mock('@wippy-fe/proxy', () => ({
  api: { post: vi.fn().mockResolvedValue(undefined), get: mocks.get },
  config: { context: { resourceId: 'kickside.dashboards.pages:demo', route: '/' } },
  on: vi.fn(),
  loadByTagName: mocks.load,
}))
vi.mock('@wippy-fe/router', () => ({
  createAppRouter: () => ({ afterEach: vi.fn(), replace: mocks.replace }),
}))

// The bootstrap uses DOM methods only. A small document stub keeps this suite in the page's Node environment.
function element() {
  return { className: '', dataset: {}, setAttribute: vi.fn(), removeAttribute: vi.fn(), getAttribute: vi.fn(), addEventListener: vi.fn(), append: vi.fn(), replaceChildren: vi.fn() }
}

beforeEach(() => {
  vi.resetModules()
  mocks.get.mockReset()
  mocks.load.mockReset().mockResolvedValue(undefined)
  mocks.replace.mockReset().mockResolvedValue(undefined)
  vi.stubGlobal('document', { title: 'Dashboard Page', getElementById: () => element(), createElement: element, addEventListener: vi.fn() })
})
afterEach(() => vi.unstubAllGlobals())

describe('dashboard document title', () => {
  it('uses the title returned with ready props before mounting the board', async () => {
    mocks.get.mockResolvedValue({ status: 200, data: { title: 'Usage <demo> & costs', 'page-url': '/p', layout: {}, tiles: {}, params: {} } })
    let finishBoardLoad!: () => void
    mocks.load.mockReturnValueOnce(new Promise<void>(resolve => { finishBoardLoad = resolve }))
    await import('./app')
    await vi.waitFor(() => expect(mocks.load).toHaveBeenCalledWith('dashboard-layout'))
    expect(document.title).toBe('Usage <demo> & costs')
    expect(mocks.replace).not.toHaveBeenCalled()
    finishBoardLoad()
    await vi.waitFor(() => expect(mocks.replace).toHaveBeenCalled())
  })

  it.each([undefined, '', '   ', 7])('keeps the fallback for missing or invalid title %s', async (title) => {
    mocks.get.mockResolvedValue({ status: 200, data: { title, 'page-url': '/p', layout: {}, tiles: {}, params: {} } })
    await import('./app')
    await vi.waitFor(() => expect(mocks.replace).toHaveBeenCalled())
    expect(document.title).toBe('Dashboard Page')
  })

  it.each([403, 404, 500])('keeps the fallback when props answer %s', async (status) => {
    mocks.get.mockResolvedValue({ status, data: { title: 'Private title' } })
    await import('./app')
    await vi.waitFor(() => expect(mocks.get).toHaveBeenCalled())
    expect(document.title).toBe('Dashboard Page')
    expect(mocks.load).not.toHaveBeenCalled()
  })
})

describe('the names that the board receives', () => {
  /** The attributes that the page app set on the board element, by tag. */
  function boardAttributes(): Record<string, string> {
    const attributes: Record<string, string> = {}
    vi.stubGlobal('document', {
      title: 'Dashboard Page',
      getElementById: () => element(),
      addEventListener: vi.fn(),
      createElement: (tag: string) => ({
        ...element(),
        setAttribute: (name: string, value: string) => {
          if (tag === 'dashboard-layout')
            attributes[name] = value
        },
      }),
    })
    return attributes
  }

  it('passes page-id and page-name from the compiled props', async () => {
    const attributes = boardAttributes()
    mocks.get.mockResolvedValue({ status: 200, data: { id: 'usage_growth', name: 'usage-growth', 'page-url': '/p', layout: {}, tiles: {}, params: {} } })
    await import('./app')
    await vi.waitFor(() => expect(mocks.replace).toHaveBeenCalled())
    expect(attributes['page-id']).toBe('usage_growth')
    expect(attributes['page-name']).toBe('usage-growth')
    expect(attributes['page-url']).toBe('/p')
  })

  it('takes the page id from the route when the props have none, and sets no empty name', async () => {
    const attributes = boardAttributes()
    mocks.get.mockResolvedValue({ status: 200, data: { name: '', 'page-url': '/p', layout: {}, tiles: {}, params: {} } })
    await import('./app')
    await vi.waitFor(() => expect(mocks.replace).toHaveBeenCalled())
    expect(attributes['page-id']).toBe('demo')
    expect(attributes).not.toHaveProperty('page-name')
  })
})

describe('the page CSS that the board receives', () => {
  /** The attributes that the page app set on the board element. */
  function boardAttributes() {
    const attributes: Record<string, string> = {}
    vi.stubGlobal('document', {
      title: 'Dashboard Page',
      getElementById: () => element(),
      addEventListener: vi.fn(),
      createElement: (tag: string) => ({
        ...element(),
        setAttribute: (name: string, value: string) => {
          if (tag === 'dashboard-layout')
            attributes[name] = value
        },
        getAttribute: (name: string) => (tag === 'dashboard-layout' ? attributes[name] ?? null : null),
      }),
    })
    return { attributes }
  }

  const base = { 'page-url': '/p', layout: {}, tiles: {}, params: {} }

  it('passes the scoped CSS text as the page-css attribute', async () => {
    const { attributes } = boardAttributes()
    const css = '.board [data-tile-name="x"] { outline: 3px solid red }'
    mocks.get.mockResolvedValue({ status: 200, data: { ...base, pageCss: css } })
    await import('./app')
    await vi.waitFor(() => expect(mocks.replace).toHaveBeenCalled())
    expect(attributes['page-css']).toBe(css)
  })

  it.each([['an empty text', ''], ['a text of spaces', '  '], ['a missing field', undefined], ['a wrong type', 7]])('sets no page-css attribute for %s', async (_label, pageCss) => {
    const { attributes } = boardAttributes()
    mocks.get.mockResolvedValue({ status: 200, data: { ...base, pageCss } })
    await import('./app')
    await vi.waitFor(() => expect(mocks.replace).toHaveBeenCalled())
    expect(attributes).not.toHaveProperty('page-css')
  })
})
