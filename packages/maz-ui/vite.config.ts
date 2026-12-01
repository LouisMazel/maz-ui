import { extname, relative, resolve } from 'node:path'
import { codecovVitePlugin } from '@codecov/vite-plugin'
import { getExternalDependencies, ViteExportNames, VitePreNestedCss } from '@maz-ui/vite-config'
import SvgLoader from '@maz-ui/vite-svg-loader'
import tailwindcss from '@tailwindcss/vite'
import Vue from '@vitejs/plugin-vue'
import { glob } from 'glob'
import { defineConfig } from 'vite'

import dts from 'vite-plugin-dts'
import { libInjectCss } from 'vite-plugin-lib-inject-css'

import { ViteCompileStyles } from './build/index.ts'

import pkg from './package.json' with { type: 'json' }

function resolver(path: string) {
  return resolve(import.meta.dirname, path)
}

function getEntries(pattern: string) {
  return [
    relative('src', pattern.slice(0, pattern.length - extname(pattern).length)),
    resolver(pattern),
  ]
}

const moduleEntries = Object.fromEntries(
  glob.sync([
    'src/components/**/*.vue',
    'src/composables/*.ts',
    'src/directives/*.ts',
    'src/resolvers/*.ts',
    'src/plugins/*.ts',
    'src/tailwindcss/**/*.ts',
  ], {
    ignore: ['**/*/index.ts'],
  })
    .map(getEntries),
)

const isExternal = getExternalDependencies(pkg)

export default defineConfig(({ mode }) => {
  const isProduction = mode === 'production'
  return {
    plugins: [
      // Pre-flatten postcss-nested `&-child` syntax in SFCs BEFORE
      // @tailwindcss/vite intercepts. Required only for the lib's own
      // build because @tailwindcss/vite hooks earlier than css.postcss
      // and lightningcss can't parse `&-X` concatenation. Consumers do
      // not need this plugin — they get the already-flattened dist.
      VitePreNestedCss(),
      ViteExportNames({
        components: { entry: 'components/index', include: /^Maz[A-Z]/ },
        composables: 'composables/index',
      }),
      Vue(),
      tailwindcss(),
      SvgLoader(),
      libInjectCss(),
      dts({
        tsconfigPath: resolver('./tsconfig.json'),
        entryRoot: resolver('src'),
        outDirs: {
          dir: resolver('dist'),
          moduleFormat: 'esm',
        },
        // vue-tsc expands the instance types of the template refs, whose `$watch` uses `OnCleanup`: `vue` does not
        // re-export it, the declaration would import `@vue/reactivity`, which the consumers do not declare
        beforeWriteFile: (filePath, content) => ({
          filePath,
          content: content.replaceAll('import(\'@vue/reactivity\').OnCleanup', '((cleanupFn: () => void) => void)'),
        }),
      }),
      ViteCompileStyles(),
      codecovVitePlugin({
        enableBundleAnalysis: process.env.CODECOV_TOKEN !== undefined,
        bundleName: 'lib',
        uploadToken: process.env.CODECOV_TOKEN,
        telemetry: false,
      }),
    ],
    build: {
      cssCodeSplit: true,
      emptyOutDir: true,
      sourcemap: false,
      target: 'es2022',
      lib: {
        entry: {
          ...moduleEntries,
          'index': resolver('src/index.ts'),
          'components/index': resolver('src/components/index.ts'),
          'components/types': resolver('src/components/types.ts'),
          'composables/index': resolver('src/composables/index.ts'),
          'plugins/index': resolver('src/plugins/index.ts'),
          'directives/index': resolver('src/directives/index.ts'),
          'resolvers/index': resolver('src/resolvers/index.ts'),
          'tailwindcss/index': resolver('src/tailwindcss/index.ts'),
          'country-flags': resolver('src/utils/country-flags.ts'),
        },
        formats: ['es'],
        fileName: (_, name) => `${name}.js`,
        cssFileName: '[name].[hash].css',
      },
      rolldownOptions: {
        treeshake: {
          moduleSideEffects: false,
          propertyReadSideEffects: false,
          unknownGlobalSideEffects: false,
          manualPureFunctions: isProduction
            ? ['console.log', 'console.debug']
            : [],
        },
        external: (id) => {
          // Bundle dayjs plugins to avoid CJS interop issues
          if (id.startsWith('dayjs/plugin/'))
            return false
          // The resolvers run in Node.js (`node:module`)
          if (id.startsWith('node:'))
            return true
          return isExternal(id)
        },
        output: {
          format: 'es',
          comments: { legal: false },
          minify: isProduction
            ? {
                compress: { dropDebugger: true, dropConsole: false, joinVars: false },
                mangle: false,
              }
            : false,
          chunkFileNames: 'chunks/[name].[hash].js',
          assetFileNames: 'assets/[name].[hash][extname]',
          exports: 'named',
          minifyInternalExports: true,
        },
      },
    },
  }
})
