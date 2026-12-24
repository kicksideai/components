// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
// Builds the harness of rows with content height (rows.harness.ts) for a test in Chromium: one script, no server.
import { resolve } from 'node:path'
import vue from '@vitejs/plugin-vue'
import { build } from 'vite'
import type { Plugin } from 'vite'

function layoutCssToShadowRoot(): Plugin {
  const empty = '\0rows-test:empty-css'
  return {
    name: 'rows-test:layout-css',
    enforce: 'pre',
    resolveId(source, importer) {
      return source === './style.css' && importer?.replace(/\\/g, '/').includes('/vendor/layout/index.js') ? empty : null
    },
    load(id) {
      return id === empty ? 'export default ""' : null
    },
  }
}

export async function bundleRowsHarness(entry = resolve('src/app/rows.harness.ts'), aliases: Record<string, string> = {}): Promise<string> {
  const stubs = resolve('src/app/rows.stubs.ts')
  const result = await build({
    configFile: false,
    logLevel: 'silent',
    root: process.cwd(),
    plugins: [layoutCssToShadowRoot(), vue({ template: { compilerOptions: { isCustomElement: tag => tag.startsWith('wippy-') || tag === 'w-artifact' } } })],
    resolve: {
      dedupe: ['vue'],
      alias: Object.entries({ '@wippy-fe/proxy': stubs, '@wippy-fe/webcomponent-vue': stubs, ...aliases }).map(([find, replacement]) => ({ find, replacement })),
    },
    define: { 'process.env.NODE_ENV': '"production"' },
    build: { write: false, minify: false, target: 'esnext', lib: { entry, formats: ['iife'], name: 'RowsHarness', fileName: () => 'harness.js' } },
  })
  const { output } = (Array.isArray(result) ? result[0] : result) as { output: Array<{ type: string, code?: string }> }
  const chunk = output.find(item => item.type === 'chunk')
  if (!chunk?.code)
    throw new Error('The harness bundle has no chunk')
  return chunk.code
}
