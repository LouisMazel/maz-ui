import type { Plugin } from 'vite'
import { MazUiComponentsLayer, wrapComponentsLayer } from '../index.ts'

const COMPONENT_ID = '/app/node_modules/maz-ui/dist/assets/MazBtn.BOB4p8De.css'
const SOURCE_STYLE_ID = '/repo/packages/maz-ui/src/components/MazBtn.vue?vue&type=style&index=0&scoped=1a2b3c&lang.css'

function compact(css: string): string {
  return css.replace(/\s+/g, ' ').trim()
}

function transform(plugin: Plugin, code: string, id: string): { code: string } | undefined {
  const hook = plugin.transform as (code: string, id: string) => { code: string } | undefined
  return hook.call({}, code, id)
}

describe('given wrapComponentsLayer', () => {
  describe('when the CSS has rules and global at-rules', () => {
    it('then the rules go in the components layer and the global at-rules stay at the root', () => {
      expect(compact(wrapComponentsLayer('@reference "../tailwind.css";\n@property --x { syntax: "*"; inherits: false; }\n.m-btn { color: red; }\n@media (hover: hover) { .m-btn:hover { color: blue; } }\n@keyframes spin { to { rotate: 1turn; } }\n.m-btn.--a { color: green; }')))
        .toBe('@layer theme, base, components, utilities; @reference "../tailwind.css"; @property --x { syntax: "*"; inherits: false; } @layer components { .m-btn { color: red; } @media (hover: hover) { .m-btn:hover { color: blue; } } .m-btn.--a { color: green; } } @keyframes spin { to { rotate: 1turn; } }')
    })
  })

  describe('when the CSS starts with a charset', () => {
    it('then the order of the layers comes after it', () => {
      expect(compact(wrapComponentsLayer('@charset "UTF-8";\n.m-btn { color: red; }'))).toBe('@charset "UTF-8"; @layer theme, base, components, utilities; @layer components { .m-btn { color: red; } }')
    })
  })

  describe('when the CSS has only global at-rules', () => {
    it('then it is left as is', () => {
      const css = '@keyframes spin { to { rotate: 1turn; } }'

      expect(wrapComponentsLayer(css)).toBe(css)
    })
  })
})

describe('given the MazUiComponentsLayer plugin', () => {
  describe('when it transforms the CSS of a component of maz-ui', () => {
    it('then its rules go in the components layer', () => {
      expect(compact(transform(MazUiComponentsLayer(), '.m-btn { color: red; }', COMPONENT_ID)!.code)).toBe('@layer theme, base, components, utilities; @layer components { .m-btn { color: red; } }')
    })
  })

  describe('when it transforms a style block of a source component of maz-ui', () => {
    it('then its rules go in the components layer', () => {
      expect(compact(transform(MazUiComponentsLayer(), '.m-btn { color: red; }', SOURCE_STYLE_ID)!.code)).toBe('@layer theme, base, components, utilities; @layer components { .m-btn { color: red; } }')
    })
  })

  describe('when the CSS of a component has only global at-rules', () => {
    it('then it leaves it as is', () => {
      expect(transform(MazUiComponentsLayer(), '@keyframes spin { to { rotate: 1turn; } }', COMPONENT_ID)).toBeUndefined()
    })
  })

  describe('when it transforms another CSS file', () => {
    it('then it leaves it as is', () => {
      const plugin = MazUiComponentsLayer()

      expect(transform(plugin, '.card { color: red; }', '/app/src/main.css')).toBeUndefined()
      expect(transform(plugin, '.x { color: red; }', '/app/node_modules/maz-ui/dist/css/main.css')).toBeUndefined()
      expect(transform(plugin, '.x { color: red; }', '/app/src/components/MyCard.vue?vue&type=style&index=0&lang.css')).toBeUndefined()
    })
  })
})
