// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { resolve } from 'node:path'
import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vitest/config'

// Unit tests of src/lib run in Node without a DOM. A component test names its own environment with
// `// @vitest-environment happy-dom` on its first line.
export default defineConfig({
  plugins: [
    vue({ template: { compilerOptions: { isCustomElement: tag => tag.startsWith('w-') || tag.startsWith('wippy-') } } }),
  ],
  resolve: {
    // The tile helper is linked from outside this package and imports the Host proxy by name. Resolving the name
    // here makes the helper and the tile see one module, so a test can replace it.
    alias: { '@wippy-fe/proxy': resolve(__dirname, 'node_modules/@wippy-fe/proxy') },
  },
  test: {
    environment: 'node',
    include: ['src/**/*.test.ts'],
  },
})
