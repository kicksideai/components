// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  plugins: [vue({ template: { compilerOptions: { isCustomElement: tag => tag.startsWith('w-') || tag.startsWith('wippy-') || tag === 'dashboard-page-view' } } })],
  test: {
    environment: 'happy-dom',
    include: ['test/**/*.test.ts'],
    css: { include: [/board-host\.css\?inline$/] },
  },
})
