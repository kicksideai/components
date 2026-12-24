// SPDX-License-Identifier: LicenseRef-KickSide-Community-1.0
import { defineConfig } from 'vitest/config'

// The helper has no DOM dependency in its logic, so tests run in Node with fake timers.
export default defineConfig({
  test: {
    setupFiles: ['test/setup.ts'],
    environment: 'node',
    include: ['test/**/*.test.ts'],
  },
})
