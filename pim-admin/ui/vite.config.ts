// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import vue from '@vitejs/plugin-vue'
import { wippyComponentPlugin } from '@wippy-fe/vite-plugin'
import { defineConfig } from 'vite'
import hostImportMap from './web-host.import-map.snapshot.json'

const moduleRoot = fileURLToPath(new URL('.', import.meta.url))

const wcRuntimeChunk = (id: string) =>
  id.includes('/@wippy-fe/webcomponent-') || id.includes('/@wippy-fe/theme/') ? 'wc-runtime' : undefined

export default defineConfig({
  plugins: [vue({ template: { compilerOptions: { isCustomElement: (t) => t.startsWith('wc-') || t.startsWith('kickside-') } } }), wippyComponentPlugin({ required: true, lazyEntries: ['admin', 'settings'] })],
  // Lib builds don't auto-replace process.env; provide it so deps that read
  // NODE_ENV don't throw "process is not defined" in the browser/shadow DOM.
  define: {
    'process.env.NODE_ENV': JSON.stringify('production'),
    'process.env': '{}',
  },
  build: {
    target: 'esnext',
    lib: {
      entry: { admin: resolve(moduleRoot, 'src/admin/index.ts'), settings: resolve(moduleRoot, 'src/settings/index.ts') },
      name: 'KicksidePimAdmin',
      formats: ['es'],
    },
    rollupOptions: {
      external: Object.keys(hostImportMap.imports),
      output: {
        manualChunks: wcRuntimeChunk,
        entryFileNames: '[name].js',
        chunkFileNames: '[name]-[hash].js',
        assetFileNames: '[name]-[hash][extname]',
      },
      preserveEntrySignatures: 'strict',
    },
    sourcemap: true,
  },
})
