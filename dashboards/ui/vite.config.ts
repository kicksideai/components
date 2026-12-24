// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { fileURLToPath, URL } from 'node:url'
import vue from '@vitejs/plugin-vue'
import { wippyComponentPlugin } from '@wippy-fe/vite-plugin'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [vue({ template: { compilerOptions: { isCustomElement: tag => tag.startsWith('w-') || tag.startsWith('wippy-') || tag === 'dashboard-page-view' } } }), wippyComponentPlugin()],
  build: {
    target: 'esnext',
    lib: { entry: fileURLToPath(new URL('./src/index.ts', import.meta.url)), formats: ['es'], fileName: () => 'index.js' },
    rollupOptions: {
      // KickSide's frontend guide requires the factory export as well as registration.
      // The shared runtime chunk keeps both in this entry without a lazy back-import.
      preserveEntrySignatures: 'strict',
      external: ['vue', 'pinia', '@iconify/vue', '@wippy-fe/proxy'],
      output: {
        manualChunks(id) {
          if (id.includes('/@wippy-fe/webcomponent-') || id.includes('/@wippy-fe/theme/')) return 'wc-runtime'
        },
      },
    },
  },
})
