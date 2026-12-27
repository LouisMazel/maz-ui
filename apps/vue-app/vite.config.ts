import { fileURLToPath, URL } from 'node:url'
import { MazIconsResolver } from '@maz-ui/icons/resolvers'
import { VitePreNestedCss } from '@maz-ui/vite-config'
import { MazUi } from '@maz-ui/vite-plugin'
import svgLoader from '@maz-ui/vite-svg-loader'
import tailwindcss from '@tailwindcss/vite'
import vue from '@vitejs/plugin-vue'
import { MazComponentsResolver } from 'maz-ui/resolvers/MazComponentsResolver'
import { MazDirectivesResolver } from 'maz-ui/resolvers/MazDirectivesResolver'
import { MazModulesResolver } from 'maz-ui/resolvers/MazModulesResolver'
import { visualizer } from 'rollup-plugin-visualizer'
import AutoImport from 'unplugin-auto-import/vite'
import Components from 'unplugin-vue-components/vite'
import { defineConfig } from 'vite'
import dts from 'vite-plugin-dts'
import vueDevTools from 'vite-plugin-vue-devtools'

export default defineConfig(() => {
  return {
    server: {
      host: true,
    },
    plugins: [
      VitePreNestedCss(),
      vue(),
      tailwindcss(),
      vueDevTools(),
      svgLoader(),
      MazUi({
        icons: { prefix: 'app', strict: true },
      }),
      dts({
        compilerOptions: {
          noEmit: true,
        },
        include: ['lib/src/**/*.vue', 'lib/src/**/*.ts'],
        exclude: ['node_modules', 'dist'],
        insertTypesEntry: true,
      }),
      Components({
        dts: true,
        resolvers: [
          MazIconsResolver(),
          MazComponentsResolver(),
          MazDirectivesResolver(),
        ],
      }),
      AutoImport({
        imports: ['vue', 'vue-router'],
        resolvers: [
          MazModulesResolver(),
        ],
        dts: true,
      }),
      visualizer(),
    ],
    // maz-ui from its sources (`monorepo:dev`), in dev and in build: the Tailwind CSS of the app scans these sources,
    // the dist renames their classes
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
      },
      conditions: [
        'monorepo:dev',
        'import',
        'browser',
        'module',
        'default',
      ],
    },
    build: {
      rolldownOptions: {
        output: {
          format: 'es',

          chunkFileNames: 'chunks/[name].[hash].js',
          assetFileNames: 'assets/[name].[hash][extname]',
          exports: 'named',
          minifyInternalExports: true,
        },
      },
    },
  }
})
