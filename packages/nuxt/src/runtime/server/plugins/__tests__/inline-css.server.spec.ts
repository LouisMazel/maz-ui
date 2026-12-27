import { describe, expect, it, vi } from 'vitest'
import plugin from '../inline-css'

describe('inline-css server plugin', () => {
  describe('given a page that links a CSS file of the build', () => {
    describe('when the server renders it', () => {
      it('then its head contains the CSS of the file', () => {
        const hook = vi.fn()
        plugin({ hooks: { hook } })
        const html = { head: ['<title>Home</title>', '<link rel="stylesheet" href="/_nuxt/entry.abc.css" crossorigin>'] }
        hook.mock.calls[0]?.[1](html)

        expect(hook).toHaveBeenCalledWith('render:html', expect.any(Function))
        expect(html.head).toEqual([
          '<title>Home</title>',
          '<style>.m-btn{color:red}</style><link rel="stylesheet" href="/_nuxt/entry.abc.css" crossorigin disabled>',
        ])
      })
    })
  })
})
