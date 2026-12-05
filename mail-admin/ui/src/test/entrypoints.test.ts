// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { describe, expect, it, vi } from 'vitest'
import { webComponent as admin } from '../admin'
import { webComponent as delivery } from '../delivery'
import { loadConfigFromFile } from 'vite'
import hostImportMap from '../../web-host.import-map.snapshot.json'

vi.mock('@wippy-fe/webcomponent-vue', () => ({
  WippyVueElement: HTMLElement,
  define: vi.fn(),
  lazyVueConfig: vi.fn(),
}))

describe('Mail Admin web components', () => {
  it.each([admin, delivery])('gives the shadow mount wrapper the surface height', async (webComponent) => {
    const element = await webComponent()
    const { containerClasses, inlineCss } = element.wippyConfig

    expect(containerClasses).toContain('mail-mount')
    expect(inlineCss).toMatch(/\.mail-mount\s*\{\s*height:\s*100%/)
  })

  it('externalizes exactly the imports provided by the pinned Web Host', async () => {
    const loaded = await loadConfigFromFile({ command: 'build', mode: 'production' }, 'vite.config.ts')
    expect(loaded?.config.build?.rollupOptions?.external).toEqual(Object.keys(hostImportMap.imports))
  })
})
