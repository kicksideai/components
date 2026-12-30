// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { defineConfig } from 'vite'
import { wippyComponentPlugin } from '@wippy-fe/vite-plugin'
export default defineConfig({
  plugins: [wippyComponentPlugin({ required: true })],
  define: { 'process.env.NODE_ENV': JSON.stringify('production') },
  build: {
    emptyOutDir: false,
    target: 'esnext',
    lib: { entry: 'src/index.ts', formats: ['es'], fileName: () => 'index.js' },
    rollupOptions: { preserveEntrySignatures: 'strict', external: ["/kickside-forms/element.js", '@wippy-fe/proxy'] },
  },
})
