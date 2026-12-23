import { describe, expect, it } from 'vitest'
import { createCssInliner } from '../inline-css'

describe('createCssInliner', () => {
  const inline = createCssInliner({
    '_nuxt/entry.css': '.a{color:red}',
    '_nuxt/MazBtn.css': '.b{color:$&}',
    '_nuxt/empty.css': '',
  })

  describe('given the links of a page', () => {
    describe('when they are CSS files of the build', () => {
      it('then each one becomes a style at its place, with a disabled link', () => {
        expect(inline('<link rel="stylesheet" href="/_nuxt/entry.css" crossorigin><meta charset="utf-8"><link rel="stylesheet" href="/_nuxt/MazBtn.css" crossorigin>')).toBe(
          '<style>.a{color:red}</style><link rel="stylesheet" href="/_nuxt/entry.css" crossorigin disabled><meta charset="utf-8"><style>.b{color:$&}</style><link rel="stylesheet" href="/_nuxt/MazBtn.css" crossorigin disabled>',
        )
      })
    })

    describe('when their attributes have another order, other quotes or a closing slash', () => {
      it('then they are inlined', () => {
        expect(inline(`<link href='/_nuxt/entry.css' rel=stylesheet />`)).toBe(`<style>.a{color:red}</style><link href='/_nuxt/entry.css' rel=stylesheet disabled>`)
      })
    })

    describe('when they have a media and a nonce', () => {
      it('then the style keeps them', () => {
        expect(inline('<link rel="stylesheet" media="print" nonce="r4nd0m" href="/_nuxt/entry.css">')).toContain('<style media="print" nonce="r4nd0m">.a{color:red}</style>')
      })
    })

    describe('when the file is empty', () => {
      it('then the style is empty', () => {
        expect(inline('<link rel="stylesheet" href="/_nuxt/empty.css">')).toBe('<style></style><link rel="stylesheet" href="/_nuxt/empty.css" disabled>')
      })
    })

    describe('when the build is served from a base URL, a CDN, a relative path or with a query', () => {
      it.each(['/app/_nuxt/entry.css', 'https://cdn.test/_nuxt/entry.css', '_nuxt/entry.css', '/_nuxt/entry.css?v=1'])('then %s is inlined', (href) => {
        expect(inline(`<link rel="stylesheet" href="${href}">`)).toContain('<style>.a{color:red}</style>')
      })
    })

    describe('when an inlined file is also preloaded', () => {
      it('then the preload is removed', () => {
        expect(inline('<link rel="preload" as="style" href="/_nuxt/entry.css"><link rel="stylesheet" href="/_nuxt/entry.css">')).toBe(
          '<style>.a{color:red}</style><link rel="stylesheet" href="/_nuxt/entry.css" disabled>',
        )
      })
    })

    describe('when a file is only preloaded, for a page without server rendering', () => {
      it('then the preload stays', () => {
        const preload = '<link rel="preload" as="style" href="/_nuxt/entry.css">'
        expect(inline(preload)).toBe(preload)
      })
    })

    describe('when they are not CSS files of the build to load', () => {
      it.each([
        '<link rel="stylesheet" href="/_nuxt/entry.css" disabled>',
        '<link rel="stylesheet" href="https://fonts.test/entry.css">',
        '<link rel="preload" as="style" href="https://fonts.test/entry.css">',
        '<link rel="stylesheet">',
        '<link rel="preload">',
        '<link rel="prefetch" as="style" href="/_nuxt/entry.css">',
        '<link rel="preload" as="font" href="/_nuxt/font.woff2">',
      ])('then %s does not change', (tag) => {
        expect(inline(tag)).toBe(tag)
      })
    })
  })

  describe('given a CSS file with URLs', () => {
    const inlineUrl = (url: string, href = '/app/_nuxt/entry.css') =>
      createCssInliner({ '_nuxt/entry.css': `a{background:${url}}` })(`<link rel="stylesheet" href="${href}">`)

    describe('when they are relative to the file', () => {
      it.each([
        ['url(./img.png)', 'url(/app/_nuxt/./img.png)'],
        ['url("img.png")', 'url("/app/_nuxt/img.png")'],
        ['image-set("./a.png" 1x, "b.png" 2x type("image/png"))', 'image-set("/app/_nuxt/./a.png" 1x, "/app/_nuxt/b.png" 2x type("image/png"))'],
        ['image-set(url(./a.png) 1x, "https://img.test/b.png" 2x)', 'image-set(url(/app/_nuxt/./a.png) 1x, "https://img.test/b.png" 2x)'],
        [`url( '../img.png' )`, `url( '/app/_nuxt/../img.png' )`],
      ])('then %s becomes %s', (url, expected) => {
        expect(inlineUrl(url)).toContain(`a{background:${expected}}`)
      })
    })

    describe('when the file comes from a CDN', () => {
      it('then they target the CDN', () => {
        expect(inlineUrl('url(./img.png)', 'https://cdn.test/_nuxt/entry.css')).toContain('url(https://cdn.test/_nuxt/./img.png)')
      })
    })

    describe('when they do not depend on the file', () => {
      it.each([
        'url(/img.png)',
        'url(https://img.test/a.png)',
        'url(//img.test/a.png)',
        'url(#mask)',
        `url("data:image/svg+xml,%3Csvg fill='url(%23a)'/%3E")`,
        'url()',
      ])('then %s does not change', (url) => {
        expect(inlineUrl(url)).toContain(`a{background:${url}}`)
      })
    })
  })

  describe('given a CSS file that contains the end of a style tag', () => {
    describe('when it is inlined', () => {
      it('then the text does not close the style', () => {
        const html = createCssInliner({ 'a.css': 'a{content:"</style>"}' })('<link rel="stylesheet" href="/a.css">')

        expect(html).toContain(String.raw`<style>a{content:"<\/style>"}</style>`)
      })
    })
  })
})
