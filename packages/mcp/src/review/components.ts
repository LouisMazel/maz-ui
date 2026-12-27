import type { Knowledge } from '../knowledge/load.ts'

import { existsSync, readFileSync } from 'node:fs'
import { basename, join } from 'node:path'
import { globSync } from 'tinyglobby'

/** The types of the components written by Nuxt (`export const Name: typeof import("path")`) and by unplugin-vue-components (`Name: typeof import('path')`) */
const COMPONENT_TYPES_FILES = [
  '.nuxt/components.d.ts',
  'components.d.ts',
  'src/components.d.ts',
  'app/components.d.ts',
]
const COMPONENT_DECLARATION = /^\s*(?:export const\s+)?(\w+):\s*(?:Lazy\w+<\s*)?typeof import\(\s*["']([^"']+)["']\s*\)/gm
const FROM_MAZ_UI = [/^@?maz-ui\//, /packages\/maz-ui\//, /node_modules\/@?maz-ui\//]
const IGNORED = ['**/node_modules/**', '**/dist/**', '**/.nuxt/**', '**/.output/**', '**/coverage/**', '**/.git/**']

/**
 * The components of the project whose name starts with `Maz`, auto-imported without an import: the ones of the generated
 * types (Nuxt, unplugin-vue-components) that do not come from maz-ui, else the `Maz*.vue` files of the project.
 */
export function loadProjectComponents(root: string, knowledge: Knowledge): Set<string> {
  const names = new Set<string>()
  const file = COMPONENT_TYPES_FILES.find(path => existsSync(join(root, path)))

  if (file) {
    for (const [, name, source] of readFileSync(join(root, file), 'utf8').matchAll(COMPONENT_DECLARATION)) {
      if (/^Maz[A-Z\d]/.test(name) && !FROM_MAZ_UI.some(pattern => pattern.test(source)))
        names.add(name.replace(/^Lazy(?=Maz)/, ''))
    }

    return names
  }

  for (const path of globSync('**/Maz*.vue', { cwd: root, ignore: IGNORED })) {
    const name = basename(path, '.vue')

    if (/^Maz[A-Z\d]/.test(name) && !knowledge.componentsByName.has(name))
      names.add(name)
  }

  return names
}
