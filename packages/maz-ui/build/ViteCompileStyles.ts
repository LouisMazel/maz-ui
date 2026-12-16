import type { Plugin } from 'vite'

import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'

import { resolve } from 'node:path'
import process from 'node:process'

import { fileURLToPath } from 'node:url'

import { execPromise, logger } from '@maz-ui/node'
import { generatePurgeManifest, mangleClasses } from '@maz-ui/vite-plugin/manifest'
import autoprefixer from 'autoprefixer'
import postcss from 'postcss'
import { compileAsync } from 'sass'

import pkg from '../package.json' with { type: 'json' }

const _dirname = fileURLToPath(new URL('.', import.meta.url))

const AOS_SCSS_ENTRY = resolve(_dirname, './../src/plugins/aos/scss/index.scss')
const AOS_SCSS_OUTPUT_DIR = resolve(_dirname, './../dist/css')
const AOS_SCSS_OUTPUT = resolve(_dirname, './../dist/css/aos.css')
/** The short names of the classes, kept from one version to the next: the build adds the new classes, commit it */
const CLASS_NAMES_FILE = resolve(_dirname, './class-names.json')

function mangleDistClasses(distDir: string) {
  const known = existsSync(CLASS_NAMES_FILE)
    ? JSON.parse(readFileSync(CLASS_NAMES_FILE, 'utf8')) as Record<string, string>
    : {}
  const { names, registry, added, unknown } = mangleClasses(distDir, known)

  if (added.length > 0) {
    if (process.env.CI)
      throw new Error(`[CompileStyles] ${added.length} classes are not in build/class-names.json (${added.slice(0, 5).join(', ')}...): run the build of maz-ui and commit the file`)

    writeFileSync(CLASS_NAMES_FILE, `${JSON.stringify(registry, null, 2)}\n`)
    logger.info(`[CompileStyles] ${added.length} classes added to build/class-names.json: commit it`)
  }

  if (unknown.length > 0)
    logger.warn(`[CompileStyles] classes without CSS: ${unknown.join(', ')}`)

  return names
}

export async function compileScss() {
  const result = await compileAsync(AOS_SCSS_ENTRY, {
    style: 'compressed',
    verbose: true,
  })

  const cssPrefixed = await postcss([autoprefixer]).process(result.css, {
    from: AOS_SCSS_ENTRY,
    to: AOS_SCSS_OUTPUT,
  })

  const hasCssDir = existsSync(AOS_SCSS_OUTPUT_DIR)

  if (!hasCssDir) {
    mkdirSync(AOS_SCSS_OUTPUT_DIR)
  }

  writeFileSync(AOS_SCSS_OUTPUT, cssPrefixed.css)
}

export function ViteCompileStyles(): Plugin {
  return {
    name: 'vite-compile-styles',
    async writeBundle(options) {
      try {
        const cssDir = resolve(options.dir ?? './dist', 'css')
        if (!existsSync(cssDir)) {
          mkdirSync(cssDir, { recursive: true })
        }

        await execPromise(
          'npx @tailwindcss/cli -i ./src/tailwindcss/dist-entry.css -o dist/css/main.css --minify',
        )

        logger.success('[CompileStyles] ✅ tailwind css compiled')

        await execPromise(
          'npx @tailwindcss/cli -i ./src/tailwindcss/utilities-entry.css -o dist/css/utilities.css --minify',
        )

        logger.success('[CompileStyles] ✅ public utilities compiled')

        const names = mangleDistClasses(resolve(options.dir ?? './dist'))

        logger.success(`[CompileStyles] ✅ ${names.size} classes renamed`)

        generatePurgeManifest(resolve(options.dir ?? './dist'), pkg.version, names)

        logger.success('[CompileStyles] ✅ purge manifest generated')

        await compileScss()

        logger.success('[CompileStyles] ✅ scss compiled')
      }
      catch (error) {
        logger.error('[CompileStyles] 🔴 error while compiling styles', error)

        throw error
      }
    },
  }
}
