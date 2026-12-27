import type { Logger, Plugin, Rollup } from 'vite'
import type { EsbuildPlugin } from '../optimizer.ts'
import { rmSync } from 'node:fs'
import { join } from 'node:path'
import { build } from 'vite'
import { MazUiIcons } from '../plugin.ts'
import { createProject, write } from './fixtures.ts'

type Handler = (...args: any[]) => any

const roots: string[] = []

function project(...args: Parameters<typeof createProject>) {
  const root = createProject(...args)
  roots.push(root)
  return root
}

afterAll(() => {
  for (const root of roots)
    rmSync(root, { recursive: true, force: true })
})

const KIT_CODE = 'export default { icon: "x-mark" }'

function createLogger() {
  return { warn: vi.fn(), info: vi.fn(), error: vi.fn() } as unknown as Logger & { warn: ReturnType<typeof vi.fn> }
}

function setup(options: Parameters<typeof MazUiIcons>[0], root: string, { config = {}, context }: { config?: Record<string, unknown>, context?: unknown } = {}) {
  const plugin = MazUiIcons({ dts: false, ...options })
  const userConfig = (plugin.config as Handler).call(context, config)
  const logger = createLogger()
  ;(plugin.configResolved as Handler)({ root, logger, command: 'serve', ...config })
  return { plugin, userConfig, logger }
}

const ROLLDOWN_CONTEXT = { meta: { rolldownVersion: '1.0.0' } }

describe('given the packages to scan', () => {
  let root: string

  beforeAll(() => {
    root = project()
  })

  describe('when the app does not set their server rendering', () => {
    it('then they are processed by Vite on the server', () => {
      const { userConfig } = setup({ scan: { packages: ['@acme/ui-kit'] } }, root)

      expect(userConfig.ssr).toEqual({ noExternal: ['@acme/ui-kit'] })
      expect(userConfig.optimizeDeps.exclude).toEqual(['@maz-ui/icons'])
    })
  })

  describe('when the app already sets their server rendering', () => {
    it('then its config is kept', () => {
      expect(setup({ scan: { packages: ['a', 'b', 'c'] } }, root, {
        config: { ssr: { noExternal: ['a'], external: ['b'] } },
      }).userConfig.ssr).toEqual({ noExternal: ['c'] })
      expect(setup({ scan: { packages: ['a'] } }, root, {
        config: { ssr: { noExternal: 'a' } },
      }).userConfig.ssr).toBeUndefined()
      expect(setup({ scan: { packages: ['a'] } }, root, {
        config: { ssr: { noExternal: true } },
      }).userConfig.ssr).toBeUndefined()
    })
  })

  describe('when one of them is a subpath', () => {
    it('then the plugin warns that it matches no module', () => {
      const { logger } = setup({ scan: { packages: ['@acme/ui-kit/button', 'ui-kit', '@acme/ui-kit'] } }, root)

      expect(logger.warn).toHaveBeenCalledOnce()
      expect(logger.warn).toHaveBeenCalledWith(expect.stringContaining('not subpaths: @acme/ui-kit/button match no module'), expect.anything())
    })
  })

  describe('when the app already sets the pre-bundle of @maz-ui/icons', () => {
    it('then only the plugin of the pre-bundle is added', () => {
      const { userConfig } = setup({ scan: { packages: ['@acme/ui-kit'] } }, root, {
        config: { optimizeDeps: { include: ['@maz-ui/icons'] } },
      })

      expect(userConfig.optimizeDeps.exclude).toBeUndefined()
      expect(userConfig.optimizeDeps.esbuildOptions.plugins).toHaveLength(1)
    })
  })

  describe('when a module of one of them is transformed', () => {
    it('then its names are registered, and the other dependencies are skipped', () => {
      const transform = (setup({ scan: { packages: ['@acme/ui-kit'] } }, root).plugin.transform as { handler: Handler }).handler

      expect(transform(KIT_CODE, '/app/node_modules/.pnpm/@acme+ui-kit@1.0.0/node_modules/@acme/ui-kit/dist/index.js').code).toContain('virtual:maz-icon/x-mark')
      expect(transform(KIT_CODE, '/app/node_modules/other/index.js')).toBeUndefined()
    })
  })

  describe('when a module of one of them is in CommonJS', () => {
    it('then it is kept as it is, and the plugin warns once', () => {
      const { plugin, logger } = setup({ scan: { packages: ['@acme/ui-kit'] } }, root)
      const transform = (plugin.transform as { handler: Handler }).handler

      expect(transform('module.exports = { icon: "x-mark" }', '/app/node_modules/@acme/ui-kit/cjs/index.js')).toBeUndefined()
      expect(transform('exports.close = { icon: "x-mark" }', '/app/node_modules/@acme/ui-kit/cjs/close.cjs?v=1')).toBeUndefined()
      expect(logger.warn).toHaveBeenCalledWith(expect.stringContaining('@acme/ui-kit has modules in CommonJS (index.js)'), expect.anything())
      expect(logger.warn).toHaveBeenCalledTimes(2)
    })
  })

  describe('when a module of the app looks like CommonJS', () => {
    it('then it is transformed as before', () => {
      const transform = (setup({ scan: { packages: ['@acme/ui-kit'] } }, root).plugin.transform as { handler: Handler }).handler

      expect(transform('const icon = "x-mark"; require("./a")', '/app/src/page.js').code).toContain('virtual:maz-icon/x-mark')
    })
  })
})

describe('given no package to scan', () => {
  describe('when the config is set', () => {
    it('then the pre-bundle and the server rendering are not changed', () => {
      const { userConfig } = setup({}, createProject())

      expect(userConfig).toEqual({ optimizeDeps: { exclude: ['@maz-ui/icons'] } })
    })
  })
})

describe('given the pre-bundle of Vite 8', () => {
  let plugin: Plugin

  beforeAll(() => {
    const { userConfig } = setup({ scan: { packages: ['ui-kit'] } }, project(), { context: ROLLDOWN_CONTEXT })
    plugin = userConfig.optimizeDeps.rolldownOptions.plugins[0]
  })

  describe('when it bundles a module of a package to scan', () => {
    it('then its names are registered, and the modules of the plugin stay imports', () => {
      const transform = (plugin.transform as { handler: Handler }).handler
      const resolveId = (plugin.resolveId as { handler: Handler }).handler

      expect(transform(KIT_CODE, '/app/node_modules/ui-kit/index.js').code).toContain('virtual:maz-icon/x-mark')
      expect(transform(KIT_CODE, '/app/node_modules/other/index.js')).toBeUndefined()
      expect(transform(KIT_CODE, '/app/node_modules/ui-kit/data.json')).toBeUndefined()
      expect(transform(KIT_CODE, '/app/src/page.js')).toBeUndefined()
      expect(resolveId('virtual:maz-icon/x-mark')).toEqual({ id: 'virtual:maz-icon/x-mark', external: true })
      expect(resolveId('vue')).toBeUndefined()
    })
  })
})

describe('given the pre-bundle of Vite 6 and 7', () => {
  let root: string
  let onResolve: Handler
  let onLoad: Handler

  beforeAll(() => {
    root = project({
      files: {
        'node_modules/ui-kit/index.js': KIT_CODE,
        'node_modules/ui-kit/button.ts': 'export const button: object = { icon: "home" }',
        'node_modules/ui-kit/field.mjs': 'export const field = { icon: "home" }',
        'node_modules/ui-kit/plain.js': 'export default 1',
        'node_modules/other/index.js': KIT_CODE,
      },
    })
    const { userConfig } = setup({ scan: { packages: ['ui-kit'] } }, root)
    const plugin = userConfig.optimizeDeps.esbuildOptions.plugins[0] as EsbuildPlugin
    plugin.setup({
      onResolve: (_, callback) => {
        onResolve = callback
      },
      onLoad: (_, callback) => {
        onLoad = callback
      },
    })
  })

  describe('when it bundles a module of a package to scan', () => {
    it('then its names are registered, with the loader of its extension', async () => {
      const result = await onLoad({ path: join(root, 'node_modules/ui-kit/index.js') })
      const typescript = await onLoad({ path: join(root, 'node_modules/ui-kit/button.ts') })

      expect(result).toEqual({
        contents: expect.stringContaining('virtual:maz-icon/x-mark'),
        loader: 'js',
        resolveDir: join(root, 'node_modules/ui-kit'),
      })
      expect(typescript.loader).toBe('ts')
      expect((await onLoad({ path: join(root, 'node_modules/ui-kit/field.mjs') })).loader).toBe('js')
    })
  })

  describe('when it bundles another module', () => {
    it('then esbuild loads it', async () => {
      await expect(onLoad({ path: join(root, 'node_modules/other/index.js') })).resolves.toBeUndefined()
      await expect(onLoad({ path: join(root, 'node_modules/ui-kit/plain.js') })).resolves.toBeUndefined()
      await expect(onLoad({ path: join(root, 'src/page.js') })).resolves.toBeUndefined()
    })
  })

  describe('when a module imports a module of the plugin', () => {
    it('then it stays an import', () => {
      expect(onResolve({ path: 'virtual:maz-icon-runtime' })).toEqual({ path: 'virtual:maz-icon-runtime', external: true })
    })
  })
})

describe('given the pre-bundle kept by Vite between two starts', () => {
  describe('when a SVG is added to the project', () => {
    it('then the name of the plugin of the pre-bundle changes, so Vite pre-bundles again', () => {
      const root = project()
      const first = setup({ scan: { packages: ['ui-kit'] } }, root).userConfig.optimizeDeps.esbuildOptions.plugins[0].name
      write(join(root, 'src/icons/logo.svg'), '<svg/>')
      const second = setup({ scan: { packages: ['ui-kit'] } }, root).userConfig.optimizeDeps.esbuildOptions.plugins[0].name

      expect(first).toMatch(/^maz-ui:icons:optimize-deps:[\da-f]{8}$/)
      expect(second).not.toBe(first)
    })
  })

  describe('when an option that changes the pre-bundle changes', () => {
    it('then the name of the plugin of the pre-bundle changes', () => {
      const root = project()
      const name = (options: Parameters<typeof MazUiIcons>[0]) => setup(options, root).userConfig.optimizeDeps.esbuildOptions.plugins[0].name

      expect(name({ scan: { packages: ['ui-kit'] } })).toBe(name({ scan: { packages: ['ui-kit'] } }))
      expect(name({ scan: { packages: ['ui-kit', 'other'] } })).not.toBe(name({ scan: { packages: ['ui-kit'] } }))
      expect(name({ scan: { packages: ['ui-kit'], keys: ['name'] } })).not.toBe(name({ scan: { packages: ['ui-kit'] } }))
      expect(name({ scan: { packages: ['ui-kit'] }, safelist: ['home'] })).not.toBe(name({ scan: { packages: ['ui-kit'] } }))
    })
  })
})

describe('given the dev server of an app that scans packages', () => {
  describe('when a SVG is added to the project', () => {
    it('then the server restarts, so Vite pre-bundles the packages again with the new name', () => {
      const root = project()
      const { plugin } = setup({ scan: { packages: ['ui-kit'] } }, root)
      const handlers: Record<string, Handler> = {}
      const server = {
        watcher: { add: vi.fn(), on: (event: string, handler: Handler) => {
          handlers[event] = handler
        } },
        ws: { send: vi.fn() },
        environments: {},
        restart: vi.fn(() => Promise.resolve()),
        config: { server: { middlewareMode: false } },
      }
      ;(plugin.configureServer as Handler)(server)
      write(join(root, 'src/icons/logo.svg'), '<svg/>')
      handlers.add(join(root, 'src/icons/logo.svg'))

      expect(server.restart).toHaveBeenCalledOnce()
      expect(server.ws.send).not.toHaveBeenCalled()
    })
  })

  describe('when a SVG is added to the project of a framework (middleware mode)', () => {
    it('then the page reloads and the plugin asks to restart, as the framework owns the server', () => {
      const root = project()
      const { plugin, logger } = setup({ scan: { packages: ['ui-kit'] } }, root)
      const handlers: Record<string, Handler> = {}
      const server = {
        watcher: { add: vi.fn(), on: (event: string, handler: Handler) => {
          handlers[event] = handler
        } },
        ws: { send: vi.fn() },
        environments: {},
        restart: vi.fn(() => Promise.resolve()),
        config: { server: { middlewareMode: true } },
      }
      ;(plugin.configureServer as Handler)(server)
      write(join(root, 'src/icons/logo.svg'), '<svg/>')
      handlers.add(join(root, 'src/icons/logo.svg'))

      expect(server.restart).not.toHaveBeenCalled()
      expect(server.ws.send).toHaveBeenCalledWith({ type: 'full-reload' })
      expect(logger.warn).toHaveBeenCalledWith(expect.stringContaining('restart the dev server to use the new names in the packages of `scan.packages`'), expect.anything())
    })
  })
})

describe('given a vite build of an app that uses a package to scan', () => {
  let chunks: Rollup.OutputChunk[]

  beforeAll(async () => {
    const root = project({
      files: {
        'node_modules/.pnpm/ui-kit@1.0.0/node_modules/ui-kit/package.json': '{"name":"ui-kit","type":"module","main":"index.js"}',
        'node_modules/.pnpm/ui-kit@1.0.0/node_modules/ui-kit/index.js': 'export const close = { icon: "x-mark" }\n',
        'node_modules/other/package.json': '{"name":"other","type":"module","main":"index.js"}',
        'node_modules/other/index.js': 'export const home = { icon: "home" }\n',
        'src/entry.js': 'import { close } from "../node_modules/.pnpm/ui-kit@1.0.0/node_modules/ui-kit/index.js"\nimport { home } from "other"\nconsole.log(close, home)\n',
      },
    })

    const output = await build({
      root,
      configFile: false,
      logLevel: 'silent',
      plugins: [MazUiIcons({ dts: false, scan: { packages: ['ui-kit'] } })],
      build: {
        write: false,
        minify: false,
        rollupOptions: { input: join(root, 'src/entry.js') },
      },
    }) as Rollup.RollupOutput
    chunks = output.output.filter((file): file is Rollup.OutputChunk => file.type === 'chunk')
  })

  describe('when the app is built', () => {
    it('then the names of the package are bundled, not the ones of the other dependencies', () => {
      const code = chunks.map(chunk => chunk.code).join('\n')

      expect(code).toContain('M6 18 18 6')
      expect(code).toMatch(/\{\s*"x-mark":/)
      expect(code).not.toMatch(/"home":/)
    })
  })
})
