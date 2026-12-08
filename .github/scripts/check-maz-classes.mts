import { globSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import process from 'node:process'
import { logger } from '@maz-ui/node'

/**
 * Every `maz:` class of a built site (JS and HTML) has a rule in its CSS. The JS of the components and the CSS that
 * styles them must come from the same maz-ui: its build renames the classes, so the dist with a Tailwind CSS compiled
 * from the sources renders the components without style.
 *
 * Usage: `node .github/scripts/check-maz-classes.mts <build dir> [<CSS glob>]`: the CSS glob (default every CSS file of
 * the build) is the CSS that comes with the JS, `css/main.css` for the dist of maz-ui
 */

/**
 * `maz:` then the class, its arbitrary values (`[&>svg]`, `content-['']`) read up to their closing bracket. Not after
 * `>` (the text of an element) nor with a trailing comma (a list in a text): the docs write about the classes too
 */
const CLASS_TOKEN = /(?<![\w:\\>-])maz:(?:\[[^\]\n]*\]|[^\s"'`\\<>[])+(?<!,)/g
const CSS_CLASS = /\.((?:\\.|[\w-])+)/g
/** The classes of the HTML are read in the `class` attributes only: the text of the pages names classes too */
const CLASS_ATTRIBUTE = /\sclass="([^"]*)"/g
const HTML_ENTITIES: Record<string, string> = { '&amp;': '&', '&lt;': '<', '&gt;': '>', '&quot;': '"', '&#39;': '\'' }

function decodeHtml(value: string): string {
  return value.replaceAll(/&(?:amp|lt|gt|quot|#39);/g, entity => HTML_ENTITIES[entity])
}

function getClassTexts(file: string, content: string): string[] {
  if (!file.endsWith('.html'))
    return [content]

  return [...content.matchAll(CLASS_ATTRIBUTE)].map(([, value]) => decodeHtml(value))
}

/** A class built at runtime (`maz:bg-${color}`, `'maz:bg-' + color`): its parts are not classes */
function isPartialClass(token: string): boolean {
  return token.includes('${') || token.endsWith('-')
}

function getCssClasses(dir: string, cssGlob: string): Set<string> {
  const classes = new Set<string>()

  for (const file of globSync(cssGlob, { cwd: dir })) {
    for (const [, escaped] of readFileSync(join(dir, file), 'utf8').matchAll(CSS_CLASS))
      classes.add(escaped.replaceAll(/\\(.)/g, '$1'))
  }

  return classes
}

function getUsedClasses(dir: string): Map<string, string> {
  const used = new Map<string, string>()

  for (const file of globSync('**/*.{js,mjs,html}', { cwd: dir })) {
    for (const text of getClassTexts(file, readFileSync(join(dir, file), 'utf8'))) {
      for (const [token] of text.matchAll(CLASS_TOKEN)) {
        if (!used.has(token) && !isPartialClass(token))
          used.set(token, file)
      }
    }
  }

  return used
}

const [dir, cssGlob = '**/*.css'] = process.argv.slice(2)

if (!dir) {
  logger.error('Usage: node .github/scripts/check-maz-classes.mts <build dir> [<CSS glob>]')
  process.exit(1)
}

const cssClasses = getCssClasses(dir, cssGlob)
const missing = [...getUsedClasses(dir)].filter(([token]) => !cssClasses.has(token))

if (missing.length > 0) {
  logger.error(`[check-maz-classes] ${dir}: ${missing.length} maz: classes without CSS rule in ${cssGlob}`)
  for (const [token, file] of missing.slice(0, 30))
    logger.error(`  ${token} (${file})`)
  process.exit(1)
}

logger.success(`[check-maz-classes] ${dir}: every maz: class has a CSS rule in ${cssGlob}`)
