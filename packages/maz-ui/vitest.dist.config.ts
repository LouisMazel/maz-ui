/// <reference types="vitest" />

import { defineConfig } from 'vitest/config'

/** The specs of the built package: they need `dist`, and see what the build removes from the sources */
export default defineConfig({
  test: {
    include: ['tests/built-package/**/*.spec.ts'],
    exclude: ['**/node_modules/**'],
    environment: 'jsdom',
    globals: true,
  },
})
