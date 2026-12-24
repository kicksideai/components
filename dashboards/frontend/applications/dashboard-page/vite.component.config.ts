// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { resolve } from 'node:path'
import { wippyComponentPlugin } from '@wippy-fe/vite-plugin'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [wippyComponentPlugin({
    packageJsonPath: resolve(__dirname, 'page-view/package.json'),
    required: true,
  })],
  build: {
    target: 'esnext',
    sourcemap: false,
    lib: {
      entry: resolve(__dirname, 'src/pageComponent.ts'),
      formats: ['es'],
      fileName: () => 'index.js',
    },
    rollupOptions: {
      external: ['@wippy-fe/proxy'],
      // The entry owns define(import.meta.url), as in the other web components (Wippy FE rule 11.12).
      preserveEntrySignatures: false,
    },
  },
})
