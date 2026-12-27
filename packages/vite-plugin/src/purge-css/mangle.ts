import { readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import postcss from 'postcss'
import { renameClasses } from './selectors.ts'

const PREFIX = 'maz:'
const FIRST_CHARS = 'abcdefghijklmnopqrstuvwxyz'
const NEXT_CHARS = `0123456789${FIRST_CHARS}`
/** The start of a class in the code: not after a character of a class, except the letter of an escape (`"a\nmaz:flex"`) */
const TOKEN_START = '(?:(?<![\\w:-])|(?<=\\\\[nrtv]))'
const UNKNOWN_CLASS = new RegExp(`${TOKEN_START}maz:[^\\s"'\`\\\\]+`, 'g')

/** The short name at `index`: `maz:a`... `maz:z`, `maz:a0`... `maz:zz`, `maz:a00`... */
export function shortClassName(index: number): string {
  let name = FIRST_CHARS[index % FIRST_CHARS.length]!
  let rest = Math.floor(index / FIRST_CHARS.length)

  while (rest > 0) {
    rest--
    name += NEXT_CHARS[rest % NEXT_CHARS.length]
    rest = Math.floor(rest / NEXT_CHARS.length)
  }

  return `${PREFIX}${name}`
}

function escapeRegExp(value: string): string {
  return value.replaceAll(/[.*+?^${}()|[\]\\/]/g, '\\$&')
}

/**
 * A pattern that finds the classes in the code as whole tokens, the longest first: `maz:p-2` is not found in
 * `maz:p-2.5`, `maz:p-2!`, `maz:group/x` nor `maz:hover:p-2`
 */
function classPattern(classes: string[]): RegExp {
  const alternatives = [...classes].sort((a, b) => b.length - a.length).map(className => escapeRegExp(className.slice(PREFIX.length)))

  return new RegExp(`${TOKEN_START}${PREFIX}(?:${alternatives.join('|')})(?![\\w:!/-]|\\.\\d)`, 'g')
}

/** The classes of the selectors of a CSS file, at any depth, with a filter on their name */
function collectAllClasses(css: string, filter: (className: string) => boolean): string[] {
  const classes = new Set<string>()

  postcss.parse(css).walkRules((rule) => {
    renameClasses(rule.selector, (className) => {
      if (filter(className))
        classes.add(className)

      return undefined
    })
  })

  return [...classes].sort()
}

/** Rename the classes in the selectors of a CSS file */
export function renameCssClasses(css: string, names: Map<string, string>): string {
  const root = postcss.parse(css)
  let changed = false

  root.walkRules((rule) => {
    const selector = renameClasses(rule.selector, className => names.get(className))

    if (selector !== rule.selector) {
      rule.selector = selector
      changed = true
    }
  })

  return changed
    ? root.toString()
    : css
}

/** Rename the classes in the strings of a JavaScript file */
export function renameCodeClasses(code: string, names: Map<string, string>, pattern = classPattern([...names.keys()])): string {
  return code.replace(pattern, className => names.get(className)!)
}

/**
 * The short names of the classes `classes`. A class of `registry` keeps its name; a new class takes the next free name,
 * the shortest to the new classes the code uses the most. A name is never given twice: the names stay the same from one
 * version to the next, and the registry keeps the classes removed since.
 */
export function createShortNames(classes: string[], code: string, registry: Record<string, string> = {}): { names: Map<string, string>, registry: Record<string, string>, added: string[] } {
  const added = classes.filter(className => !Object.hasOwn(registry, className))
  const counts = new Map(added.map(className => [className, 0]))

  if (added.length > 0) {
    for (const match of code.matchAll(classPattern(added)))
      counts.set(match[0], counts.get(match[0])! + 1)
  }

  added.sort((a, b) => counts.get(b)! - counts.get(a)! || (a < b
    ? -1
    : 1))

  const next = Object.keys(registry).length
  const updated = { ...registry, ...Object.fromEntries(added.map((className, index) => [className, shortClassName(next + index)])) }

  return {
    names: new Map(classes.map(className => [className, updated[className]!])),
    registry: updated,
    added,
  }
}

function listFiles(directory: string, extensions: string[]): string[] {
  return readdirSync(directory, { recursive: true, encoding: 'utf8' })
    .filter(file => extensions.some(extension => file.endsWith(extension)))
    .map(file => join(directory, file))
}

export interface MangleResult {
  /** The short names, keyed by the classes of the sources */
  names: Map<string, string>
  /** The registry of the names, with the classes of this build that it did not have (`added`) */
  registry: Record<string, string>
  added: string[]
  /** The `maz:` classes of the JavaScript files without CSS: a typo, or a utility that Tailwind CSS does not know */
  unknown: string[]
}

/**
 * Give short names to the `maz:` classes in the build of `maz-ui` (`maz:flex` becomes `maz:a`): in the selectors of
 * its CSS files and in the strings of its JavaScript files. `registry` holds the names of the previous builds.
 */
export function mangleClasses(distDir: string, registry: Record<string, string> = {}): MangleResult {
  const classes = collectAllClasses(readFileSync(join(distDir, 'css/main.css'), 'utf8'), className => className.startsWith(PREFIX))
  const scripts = listFiles(distDir, ['.js', '.mjs'])
  const code = scripts.map(file => readFileSync(file, 'utf8'))
  const { names, registry: updated, added } = createShortNames(classes, code.join('\n'), registry)
  const pattern = classPattern(classes)

  const shortNames = new Set(names.values())
  const unknown = new Set<string>()

  scripts.forEach((file, index) => {
    const renamed = renameCodeClasses(code[index]!, names, pattern)
    if (renamed !== code[index])
      writeFileSync(file, renamed)

    for (const [token] of renamed.matchAll(UNKNOWN_CLASS)) {
      if (!shortNames.has(token))
        unknown.add(token)
    }
  })

  for (const file of listFiles(distDir, ['.css'])) {
    const css = readFileSync(file, 'utf8')
    const renamed = renameCssClasses(css, names)
    if (renamed !== css)
      writeFileSync(file, renamed)
  }

  return { names, registry: updated, added, unknown: [...unknown].sort() }
}
