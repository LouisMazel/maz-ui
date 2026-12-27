import type { Plugin } from 'vite'
import { readFile } from 'node:fs/promises'
import { dirname } from 'node:path'

type Loader = 'js' | 'jsx' | 'ts' | 'tsx'

type Transform = (code: string, id: string) => { code: string } | undefined

/** The part of an esbuild plugin it uses: esbuild is not a dependency, Vite 6 and 7 pre-bundle with it */
export interface EsbuildPlugin {
  name: string
  setup: (build: {
    onResolve: (options: { filter: RegExp }, callback: (args: { path: string }) => { path: string, external: boolean }) => void
    onLoad: (options: { filter: RegExp, namespace?: string }, callback: (args: { path: string }) => Promise<{ contents: string, loader: Loader, resolveDir: string } | undefined>) => void
  }) => void
}

export interface OptimizerPluginOptions {
  /** Read by Vite once the config is resolved, in the hash of the pre-bundle */
  getName: () => string
  /** The ids of the modules of the plugin, kept as imports in the pre-bundle: Vite resolves them in the browser */
  virtual: RegExp
  /** The modules to scan: the ones of the packages to scan, not the code of the app nor the other dependencies */
  included: RegExp
  transform: Transform
}

const SCRIPT_FILE_PATTERN = /\.[cm]?[jt]sx?$/

/** `button.mjs` is `js`, `button.cts` is `ts` */
function getLoader(path: string): Loader {
  return path.replace(/^.*\.[cm]?/, '') as Loader
}

/** Vite 8 (and `rolldown-vite`): the modules of the packages to scan, transformed while Rolldown pre-bundles them */
export function createRolldownOptimizerPlugin({ getName, virtual, included, transform }: OptimizerPluginOptions): Plugin {
  return {
    get name() {
      return getName()
    },
    resolveId: {
      filter: { id: virtual },
      handler(id) {
        return virtual.test(id)
          ? { id, external: true }
          : undefined
      },
    },
    transform: {
      filter: { id: { include: [included] } },
      handler(code, id) {
        if (!SCRIPT_FILE_PATTERN.test(id) || !included.test(id))
          return undefined
        return transform(code, id)
      },
    },
  }
}

/** Vite 6 and 7: the modules of the packages to scan, transformed while esbuild pre-bundles them */
export function createEsbuildOptimizerPlugin({ getName, virtual, included, transform }: OptimizerPluginOptions): EsbuildPlugin {
  return {
    get name() {
      return getName()
    },
    setup(build) {
      build.onResolve({ filter: virtual }, ({ path }) => ({ path, external: true }))
      build.onLoad({ filter: SCRIPT_FILE_PATTERN, namespace: 'file' }, async ({ path }) => {
        if (!included.test(path))
          return undefined

        const result = transform(await readFile(path, 'utf8'), path)
        return result && {
          contents: result.code,
          loader: getLoader(path),
          resolveDir: dirname(path),
        }
      })
    },
  }
}
