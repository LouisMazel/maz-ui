/// <reference types="vitest" />

import { resolve } from 'node:path'
import { coverageConfigDefaults, defaultExclude, defineConfig } from 'vitest/config'

const resolveAliases = {
  '#maz-ui/inline-css.mjs': resolve(import.meta.dirname, 'src/runtime/server/plugins/__tests__/fixtures/inline-css.mjs'),
  '#build/maz-ui-translations.mjs': resolve(import.meta.dirname, 'src/runtime/plugins/__tests__/fixtures/maz-ui-translations.mjs'),
  '#build/maz-ui-flags.mjs': resolve(import.meta.dirname, 'src/runtime/plugins/__tests__/fixtures/maz-ui-flags.mjs'),
  '#build/maz-ui-open-external.mjs': resolve(import.meta.dirname, 'src/runtime/plugins/__tests__/fixtures/maz-ui-open-external.mjs'),
  '@maz-ui/utils/helpers': resolve(import.meta.dirname, '../utils/src/helpers'),
  '@maz-ui/utils': resolve(import.meta.dirname, '../utils/src/index.ts'),
  '@maz-ui/translations/plugin': resolve(import.meta.dirname, '../translations/src/plugin.ts'),
  '@maz-ui/translations': resolve(import.meta.dirname, '../translations/src/index.ts'),
  '@maz-ui/themes/plugin': resolve(import.meta.dirname, '../themes/src/plugin.ts'),
  '@maz-ui/themes/utils': resolve(import.meta.dirname, '../themes/src/utils/index.ts'),
  '@maz-ui/themes': resolve(import.meta.dirname, '../themes/src/index.ts'),
}

export default defineConfig({
  // @ts-expect-error -- tsconfig is omitted from Vite's OxcOptions type but supported by Rolldown; needed to prevent coverage query params from breaking tsconfig resolution in CI
  oxc: { tsconfig: false },
  logLevel: process.env.CI ? 'error' : 'info',
  resolve: {
    alias: resolveAliases,
  },
  test: {
    silent: !!process.env.CI,
    hideSkippedTests: !!process.env.CI,
    reporters: process.env.CI
      ? ['dot']
      : ['tree'],
    globals: true,
    environment: 'node',
    projects: [
      {
        extends: true,
        define: {
          'import.meta.server': false,
          'import.meta.client': true,
        },
        test: {
          name: 'client',
          include: ['src/**/__tests__/*.spec.ts'],
          exclude: [
            ...defaultExclude,
            '**/node_modules/**',
            '**/dist/**',
            'test/**',
            'src/**/__tests__/*.server.spec.ts',
          ],
        },
      },
      {
        extends: true,
        define: {
          'import.meta.server': true,
          'import.meta.client': false,
        },
        test: {
          name: 'server',
          include: ['src/**/__tests__/*.server.spec.ts'],
          exclude: [
            ...defaultExclude,
            '**/node_modules/**',
            '**/dist/**',
            'test/**',
          ],
        },
      },
    ],
    coverage: {
      provider: 'v8',
      reporter: [
        'clover',
        'html',
        'lcov',
        'text',
        'text-summary',
      ],
      include: ['src/**/*.{js,ts}'],
      exclude: [
        ...coverageConfigDefaults.exclude,
        'src/types/**/*',
        'src/**/*.d.ts',
        'src/**/__tests__/fixtures/**',
      ],
      thresholds: {
        lines: 100,
        functions: 100,
        branches: 100,
        statements: 100,
      },
    },
    exclude: [
      ...defaultExclude,
      '**/node_modules/**',
      '**/dist/**',
      'test/**',
    ],
  },
})
