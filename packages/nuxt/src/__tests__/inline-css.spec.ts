import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { INLINE_CSS_TEMPLATE, readBuiltCss, setupInlineCss } from '../inline-css'

const { addServerTemplate } = vi.hoisted(() => ({ addServerTemplate: vi.fn() }))

vi.mock('@nuxt/kit', () => ({ addServerTemplate }))

describe('inline-css', () => {
  let buildDir: string

  beforeEach(() => {
    vi.clearAllMocks()
    buildDir = mkdtempSync(join(tmpdir(), 'maz-ui-inline-css-'))
    mkdirSync(join(buildDir, 'dist/client/_nuxt'), { recursive: true })
    writeFileSync(join(buildDir, 'dist/client/_nuxt/entry.css'), '.a{color:red}')
    writeFileSync(join(buildDir, 'dist/client/_nuxt/entry.js'), '')
  })

  afterEach(() => {
    rmSync(buildDir, { recursive: true })
  })

  describe('given a client build', () => {
    describe('when its CSS is read', () => {
      it('then only the CSS files are returned, by their public path', () => {
        expect(readBuiltCss(join(buildDir, 'dist/client'))).toEqual({ '_nuxt/entry.css': '.a{color:red}' })
      })
    })
  })

  describe('given no client build', () => {
    describe('when its CSS is read', () => {
      it('then there is no file', () => {
        expect(readBuiltCss(join(buildDir, 'missing'))).toEqual({})
      })
    })
  })

  describe('given an app with server plugins', () => {
    describe('when the inline is set up', () => {
      it('then its plugin runs first, with the CSS of the build', () => {
        const nuxt = { options: { buildDir, nitro: { plugins: ['csp'] } } }
        setupInlineCss(nuxt as any, 'inline-css')
        const template = addServerTemplate.mock.calls[0]?.[0]

        expect(nuxt.options.nitro.plugins).toEqual(['inline-css', 'csp'])
        expect(template.filename).toBe(INLINE_CSS_TEMPLATE)
        expect(template.getContents()).toBe('export default {"_nuxt/entry.css":".a{color:red}"}\n')
      })
    })
  })

  describe('given an app without server plugin', () => {
    describe('when the inline is set up', () => {
      it('then its plugin is the only one', () => {
        const nuxt = { options: { buildDir, nitro: {} as { plugins?: string[] } } }
        setupInlineCss(nuxt as any, 'inline-css')

        expect(nuxt.options.nitro.plugins).toEqual(['inline-css'])
      })
    })
  })
})
