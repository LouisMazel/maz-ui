import { defineConfig } from '@maz-ui/eslint-config'

export default defineConfig(
  {
    formatters: true,
    vue: { a11y: true },
    vueAccessibility: false,
    typescript: true,
    sonarjs: true,
    tailwindcss: {
      preset: 'recommended',
      entryPoint: 'src/tailwindcss/tailwind.css',
    },
    logLevel: 'default',
  },
  {
    rules: {
      'sonarjs/no-nested-conditional': 'off',
    },
  },
  {
    files: ['src/components/**/*.vue'],
    rules: {
      'import/first': 'off',
    },
  },
)
