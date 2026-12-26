import type { Knowledge } from '../knowledge/load.ts'
import type { Finding, Framework, IconNames, Severity } from './types.ts'

import { existsSync, readFileSync, statSync } from 'node:fs'
import { dirname, isAbsolute, join, relative, resolve } from 'node:path'
import { findWorkspaceDirs } from '@maz-ui/node'
import { glob } from 'tinyglobby'
import { loadProjectComponents } from './components.ts'
import { loadIconNames } from './icons.ts'
import { filterBySeverity, reviewCode } from './index.ts'

export const REVIEWABLE_EXTENSIONS = [
  'vue',
  'ts',
  'tsx',
  'js',
  'jsx',
  'mjs',
  'mts',
  'css',
  'scss',
  'pcss',
  'postcss',
]
export const MAX_REVIEWED_FILES = 200

const IGNORED_DIRECTORIES = [
  'node_modules',
  'dist',
  '.nuxt',
  '.output',
  'coverage',
]

/** A file of a dependency or of a build output (`node_modules`, `dist`, `coverage`...) */
export function isIgnoredPath(path: string): boolean {
  return path.split(/[\\/]/).some(segment => IGNORED_DIRECTORIES.includes(segment))
}

export interface FileReview {
  file: string
  findings: Finding[]
}

const NUXT_CONFIGS = ['nuxt.config.ts', 'nuxt.config.js', 'nuxt.config.mjs']

/** The closest directory with a `package.json` or a Nuxt config, walking up from a directory */
export function findProjectRoot(fromDirectory: string): string | undefined {
  let directory = fromDirectory

  for (;;) {
    if ([...NUXT_CONFIGS, 'package.json'].some(file => existsSync(join(directory, file))))
      return directory

    const parent = dirname(directory)

    if (parent === directory)
      return undefined

    directory = parent
  }
}

const DEPENDENCY_FIELDS = ['dependencies', 'devDependencies', 'peerDependencies', 'optionalDependencies']

type PackageJson = Record<string, Record<string, string> | string | undefined>

/** The closest `package.json` of a directory, `undefined` without one or when it cannot be parsed */
function closestPackageJson(fromDirectory: string): PackageJson | undefined {
  for (let directory = fromDirectory; ; directory = dirname(directory)) {
    const file = join(directory, 'package.json')

    if (existsSync(file)) {
      try {
        return JSON.parse(readFileSync(file, 'utf8')) as PackageJson
      }
      catch {
        return undefined
      }
    }

    if (dirname(directory) === directory)
      return undefined
  }
}

/** The version range of a dependency of a `package.json`, in any dependency field */
function dependencyRange(pkg: PackageJson, name: string): string | undefined {
  for (const field of DEPENDENCY_FIELDS) {
    const dependencies = pkg[field]
    const range = typeof dependencies === 'object'
      ? dependencies[name]
      : undefined

    if (range !== undefined)
      return range
  }

  return undefined
}

/** `true` when the closest `package.json` of a directory depends on one of the packages (`maz-ui`, `@maz-ui/utils`...) */
export function dependsOnPackages(fromDirectory: string, packages: string[]): boolean {
  const pkg = closestPackageJson(fromDirectory)

  return !!pkg && packages.some(name => dependencyRange(pkg, name) !== undefined)
}

/**
 * `true` in the maz-ui repository: the library itself, or a project of its monorepo that uses it from the workspace
 * (docs, demo apps). Its code uses the internal `maz:` prefix of the library, a project that installs maz-ui never does.
 */
export function isMazUiSource(fromDirectory: string): boolean {
  const pkg = closestPackageJson(fromDirectory)

  return !!pkg && (pkg.name === 'maz-ui' || ['maz-ui', '@maz-ui/nuxt'].some(name => dependencyRange(pkg, name)?.startsWith('workspace:')))
}

/** Detects a Nuxt project by walking up from a directory to the closest `package.json` */
export function detectFramework(fromDirectory: string): Framework {
  const root = findProjectRoot(fromDirectory)

  return root && NUXT_CONFIGS.some(file => existsSync(join(root, file)))
    ? 'nuxt'
    : 'vue'
}

/** The icon names of the project of a directory, `undefined` outside of a project */
export function projectIconNames(fromDirectory: string, knowledge: Knowledge, cache = new Map<string, IconNames>()): IconNames | undefined {
  const root = findProjectRoot(fromDirectory)

  if (!root)
    return undefined
  if (!cache.has(root))
    cache.set(root, loadIconNames(root, detectFramework(root), knowledge))

  return cache.get(root)
}

/** The `Maz*` components of the project of a directory (cached by project), `undefined` outside of a project */
export function projectComponentNames(fromDirectory: string, knowledge: Knowledge, cache = new Map<string, Set<string>>()): ReadonlySet<string> | undefined {
  const root = findProjectRoot(fromDirectory)

  if (!root)
    return undefined
  if (!cache.has(root))
    cache.set(root, loadProjectComponents(root, knowledge))

  return cache.get(root)
}

async function expandPattern(pattern: string, base: string): Promise<string[]> {
  const absolute = isAbsolute(pattern)
    ? pattern
    : resolve(base, pattern)

  if (existsSync(absolute) && statSync(absolute).isFile())
    return [absolute]

  const globPattern = existsSync(absolute) && statSync(absolute).isDirectory()
    ? `${relative(base, absolute) || '.'}/**/*.{${REVIEWABLE_EXTENSIONS.join(',')}}`
    : pattern
  const matches = await glob(globPattern, {
    cwd: base,
    absolute: true,
    ignore: IGNORED_DIRECTORIES.map(directory => `**/${directory}/**`),
  })

  // the ignore patterns do not apply to the patterns outside of the base (`../app`)
  return matches.filter(entry => !isIgnoredPath(relative(base, entry)))
}

/** The workspaces of a monorepo that use maz-ui: an agent gives the paths of a file relative to its app (`src/App.vue`) */
export function mazUiWorkspaces(cwd: string): string[] {
  return findWorkspaceDirs(cwd).filter(directory => dependsOnPackages(directory, ['maz-ui', '@maz-ui/nuxt']))
}

/** The reviewable files of the paths, folders or globs, relative to `cwd`, else to the workspaces that use maz-ui */
export async function expandPaths(patterns: string[], cwd: string): Promise<string[]> {
  const files = new Set<string>()
  let workspaces: string[] | undefined

  for (const pattern of patterns) {
    let matches = await expandPattern(pattern, cwd)

    if (matches.length === 0 && !isAbsolute(pattern)) {
      workspaces ??= mazUiWorkspaces(cwd)
      matches = (await Promise.all(workspaces.map(workspace => expandPattern(pattern, workspace)))).flat()
    }

    for (const match of matches) files.add(match)
  }

  return [...files].filter(file => REVIEWABLE_EXTENSIONS.includes(file.split('.').pop() ?? '')).sort()
}

/** Path relative to the working directory, or absolute for a file outside of it */
export function displayPath(cwd: string, file: string): string {
  const path = relative(cwd, file)

  return path && !path.startsWith('..') && !isAbsolute(path)
    ? path
    : file
}

export interface ReviewFilesOptions {
  knowledge: Knowledge
  cwd: string
  framework?: Framework
  minSeverity?: Severity
}

export async function reviewFiles(patterns: string[], { knowledge, cwd, framework, minSeverity = 'info' }: ReviewFilesOptions): Promise<{ reviews: FileReview[], truncated: boolean, skipped: number }> {
  const files = await expandPaths(patterns, cwd)
  const icons = new Map<string, IconNames>()
  const components = new Map<string, Set<string>>()
  const internalSources = new Map<string, boolean>()
  const isInternal = (directory: string) => {
    if (!internalSources.has(directory))
      internalSources.set(directory, isMazUiSource(directory))

    return internalSources.get(directory)!
  }

  return {
    truncated: files.length > MAX_REVIEWED_FILES,
    skipped: Math.max(0, files.length - MAX_REVIEWED_FILES),
    reviews: files.slice(0, MAX_REVIEWED_FILES).map(file => ({
      file: displayPath(cwd, file),
      findings: filterBySeverity(
        reviewCode(readFileSync(file, 'utf8'), {
          knowledge,
          filename: file,
          framework: framework ?? detectFramework(dirname(file)),
          icons: projectIconNames(dirname(file), knowledge, icons),
          projectComponents: projectComponentNames(dirname(file), knowledge, components),
          internalSource: isInternal(dirname(file)),
        }),
        minSeverity,
      ),
    })),
  }
}
