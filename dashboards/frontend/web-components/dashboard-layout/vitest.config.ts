// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vitest/config'

// Unit tests of src/lib run in Node without a DOM. A component test names its own environment with
// `// @vitest-environment happy-dom` on its first line.
export default defineConfig({
  plugins: [vue()],
  test: {
    environment: 'node',
    include: ['src/**/*.test.ts'],
  },
})
