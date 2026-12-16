import { createExcludedPattern, createIncludedPattern, getPackageName, isCommonJs } from '../packages.ts'

const SCANNED_PATHS = {
  'npm, yarn classic and bun hoisted': '/app/node_modules/ui-kit/dist/button.js',
  'npm nested': '/app/node_modules/a/node_modules/ui-kit/dist/button.js',
  'a scoped package': '/app/node_modules/@acme/ui-kit/dist/button.mjs',
  'a scoped package nested': '/app/node_modules/a/node_modules/@acme/ui-kit/dist/button.cjs',
  'pnpm isolated': '/app/node_modules/.pnpm/ui-kit@1.0.0/node_modules/ui-kit/dist/button.js',
  'pnpm isolated with a scope': '/app/node_modules/.pnpm/@acme+ui-kit@1.0.0_vue@3.5.0/node_modules/@acme/ui-kit/dist/button.js',
  'pnpm without resolving the symlinks': '/app/node_modules/@acme/ui-kit/dist/button.js',
  'bun isolated': '/app/node_modules/.bun/ui-kit@1.0.0/node_modules/ui-kit/dist/button.js',
  'yarn PnP': '/app/.yarn/cache/ui-kit-npm-1.0.0-0123456789.zip/node_modules/ui-kit/dist/button.js',
  'yarn PnP virtual': '/app/.yarn/__virtual__/@acme-ui-kit-virtual-0123456789/0/cache/@acme-ui-kit-npm-1.0.0-0123456789.zip/node_modules/@acme/ui-kit/dist/button.js',
  'yarn PnP unplugged': '/app/.yarn/unplugged/ui-kit-npm-1.0.0-0123456789/node_modules/ui-kit/dist/button.js',
  'the root of a monorepo': '/repo/node_modules/@acme/ui-kit/dist/button.js',
  'Windows': 'C:\\repo\\node_modules\\@acme\\ui-kit\\dist\\button.js',
  'Windows with pnpm': 'C:\\repo\\node_modules\\.pnpm\\ui-kit@1.0.0\\node_modules\\ui-kit\\dist\\button.js',
  'Vite on Windows': 'C:/repo/node_modules/@acme/ui-kit/dist/button.js',
  'a query of Vite': '/app/node_modules/ui-kit/dist/button.js?v=0123abcd',
  'a subpath export': '/app/node_modules/@acme/ui-kit/dist/button/index.js',
}

const SKIPPED_PATHS = {
  'another package': '/app/node_modules/other/dist/index.js',
  'a package with the same prefix': '/app/node_modules/ui-kit-icons/dist/index.js',
  'a package with the same scope': '/app/node_modules/@acme/ui-kit-icons/dist/index.js',
  'a dependency of a scanned package': '/app/node_modules/ui-kit/node_modules/lodash/index.js',
  'a dependency of a scanned package with pnpm': '/app/node_modules/.pnpm/ui-kit@1.0.0/node_modules/lodash/index.js',
  'a package with the same name in another scope': '/app/node_modules/@other/ui-kit/dist/index.js',
  'a virtual module': '\0virtual:maz-icon-runtime',
  'a style': '/app/node_modules/ui-kit/dist/button.vue?vue&type=style&index=0&lang.css',
}

describe('given the packages to scan', () => {
  const pattern = createExcludedPattern(['ui-kit', '@acme/ui-kit'])

  const included = createIncludedPattern(['ui-kit', '@acme/ui-kit'])

  describe.each(Object.entries(SCANNED_PATHS))('when a module of one of them is installed by %s', (_, path) => {
    it('then the module is scanned, in the app and in the pre-bundle', () => {
      expect(pattern.test(path)).toBe(false)
      expect(included.test(path)).toBe(true)
      expect(getPackageName(path)).toMatch(/^(?:ui-kit|@acme\/ui-kit)$/)
    })
  })

  describe.each(Object.entries(SKIPPED_PATHS))('when a module is %s', (_, path) => {
    it('then the module is skipped', () => {
      expect(pattern.test(path)).toBe(true)
      expect(included.test(path) && !path.includes('type=style')).toBe(false)
    })
  })

  describe('when a module is out of node_modules', () => {
    it('then the module is scanned, as a package linked from the workspace, but not in the pre-bundle', () => {
      expect(pattern.test('/repo/packages/ui-kit/dist/button.js')).toBe(false)
      expect(pattern.test('/repo/apps/web/src/App.vue')).toBe(false)
      expect(included.test('/repo/apps/web/src/App.vue')).toBe(false)
      expect(getPackageName('/repo/apps/web/src/App.vue')).toBeUndefined()
    })
  })

  describe('when a name has characters of a regular expression', () => {
    it('then they are matched as they are', () => {
      const dotted = createExcludedPattern(['ui.kit'])

      expect(dotted.test('/app/node_modules/ui.kit/index.js')).toBe(false)
      expect(dotted.test('/app/node_modules/uiXkit/index.js')).toBe(true)
    })
  })
})

describe('given no package to scan', () => {
  describe('when a module is in node_modules', () => {
    it('then the module is skipped', () => {
      const pattern = createExcludedPattern([])

      expect(pattern.test('/app/node_modules/.pnpm/ui-kit@1.0.0/node_modules/ui-kit/dist/button.js')).toBe(true)
      expect(pattern.test('/app/src/App.vue')).toBe(false)
    })
  })
})

describe('given the code of a module', () => {
  describe('when it is an ES module', () => {
    it('then it is not CommonJS, even with a require', () => {
      expect(isCommonJs('import { h } from "vue"\nexport default {}', '/a/index.js')).toBe(false)
      expect(isCommonJs('var a=1;export{a as default}', '/a/index.cjs')).toBe(false)
      expect(isCommonJs('export * from "./b"', '/a/index.js')).toBe(false)
      expect(isCommonJs('import"./style.css";const r = require', '/a/index.js')).toBe(false)
    })
  })

  describe('when it is CommonJS', () => {
    it('then it is detected by its code or its extension', () => {
      expect(isCommonJs('module.exports = { icon: "x" }', '/a/index.js')).toBe(true)
      expect(isCommonJs('exports.icon = "x"', '/a/index.js')).toBe(true)
      expect(isCommonJs('const vue = require("vue")', '/a/index.js')).toBe(true)
      expect(isCommonJs('const icon = "x"', '/a/index.cjs?v=1')).toBe(true)
      expect(isCommonJs('const a = import("./b")', '/a/index.js')).toBe(false)
    })
  })
})
