// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vitest/config'
export default defineConfig({
  // The public page loads the element from the address at which Forms serves it.
  resolve: {
    alias: [{ find: '../runtime/element.js', replacement: fileURLToPath(new URL('../static/element.js', import.meta.url)) }],
  },
  test: {
    environment: 'happy-dom',
    environmentOptions: {
      happyDOM: { settings: { disableCSSFileLoading: true, handleDisabledFileLoadingAsSuccess: true } },
    },
    include: ['test/**/*.test.ts'],
  },
})
