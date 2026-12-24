// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// @vitest-environment node
import { expect, it } from 'vitest'
import { readFileSync, readdirSync } from 'node:fs'
import { dirname, resolve, relative } from 'node:path'
import { fileURLToPath } from 'node:url'

const ui = fileURLToPath(new URL('../', import.meta.url))
const repository = resolve(ui, '../..')
function sources(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
    const path = resolve(dir, entry.name)
    return entry.isDirectory() ? sources(path) : /\.(ts|vue|css)$/.test(path) ? [path] : []
  })
}

it('resolves code from its own tree, the ui-kit and the repository transport only', () => {
  const allowed = new Set([resolve(repository, 'admin-http'), resolve(repository, 'wc-build')])
  for (const path of sources(resolve(ui, 'src'))) {
    const text = readFileSync(path, 'utf8')
    for (const match of text.matchAll(/(?:from\s*|import\s*\(|@import\s*)['"](\.[^'"]+)['"]/g)) {
      const target = resolve(dirname(path), match[1])
      if (allowed.has(target)) continue
      expect(relative(ui, target), path).not.toMatch(/^\.\./)
    }
  }
})

it('takes shared pieces from the ui-kit and shell-provided packages', () => {
  const manifest = JSON.parse(readFileSync(resolve(ui, 'package.json'), 'utf8'))
  expect(Object.keys(manifest.dependencies).sort()).toEqual(['@kickside/ui-kit', '@wippy-fe/theme', '@wippy-fe/webcomponent-core', '@wippy-fe/webcomponent-vue', 'primevue'])
  expect(manifest.wippy.tagName).toBe('kickside-pim')
})
