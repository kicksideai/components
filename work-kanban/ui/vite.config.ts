// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { fileURLToPath } from 'node:url'
import vue from '@vitejs/plugin-vue'
import { wippyComponentPlugin } from '@wippy-fe/vite-plugin'
import { defineConfig } from 'vite'
import hostImportMap from './web-host.import-map.snapshot.json'

const entry = fileURLToPath(new URL('./src/index.ts', import.meta.url))

export default defineConfig({
  base: '',
  plugins: [
    vue({ template: { compilerOptions: { isCustomElement: tag => tag.startsWith('wc-') } } }),
    wippyComponentPlugin({ required: true, lazyEntries: ['index'] }),
  ],
  define: {
    'process.env.NODE_ENV': JSON.stringify('production'),
    'process.env': '{}',
  },
  build: {
    sourcemap: true,
    target: 'es2022',
    lib: { entry, name: 'KicksideWorkKanban', formats: ['es'], fileName: 'index' },
    rollupOptions: {
      external: Object.keys(hostImportMap.imports),
      preserveEntrySignatures: 'strict',
      output: { manualChunks: id => id.includes('/@wippy-fe/webcomponent-') || id.includes('/@wippy-fe/theme/') ? 'wc-runtime' : undefined },
    },
  },
})
