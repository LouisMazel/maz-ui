import type { ChildNode } from 'postcss'
import type { Plugin } from 'vite'
import postcss from 'postcss'

/**
 * The CSS of the components of maz-ui: one file per component in `maz-ui/dist/assets`, the style blocks of the sources in
 * the monorepo of maz-ui
 */
const COMPONENT_CSS = /[\\/]maz-ui[\\/](?:dist[\\/]assets[\\/][^\\/?]+\.css(?:$|\?)|src[\\/]components[\\/][^?]+\.vue\?(?:.*&)?type=style)/
const COMPONENTS_LAYER = 'components'
/** The order of the layers of Tailwind CSS, declared before any layer: the CSS of a component can load before the one of Tailwind */
const LAYER_ORDER = 'theme, base, components, utilities'
/** At-rules that stay at the root: the imports come first, the others are global (`@property`, `@keyframes`, the layers) */
const FIRST_AT_RULES = new Set(['charset', 'import', 'reference'])
const ROOT_AT_RULES = new Set(['property', 'keyframes', '-webkit-keyframes', 'layer', 'font-face'])

function staysAtRoot(node: ChildNode): boolean {
  return node.type === 'atrule' && (FIRST_AT_RULES.has(node.name) || ROOT_AT_RULES.has(node.name))
}

/** Moves the rules of the CSS into a `@layer components` block, in their order, after the order of the layers */
export function wrapComponentsLayer(css: string): string {
  const root = postcss.parse(css)
  const rules = root.nodes.filter(node => node.type !== 'comment' && !staysAtRoot(node))

  if (rules.length === 0)
    return css

  const layer = postcss.atRule({ name: 'layer', params: COMPONENTS_LAYER, raws: { afterName: ' ', between: ' ' } })
  rules[0]!.before(layer)
  layer.append(rules)

  const order = postcss.atRule({ name: 'layer', params: LAYER_ORDER })
  const charset = root.nodes.find(node => node.type === 'atrule' && node.name === 'charset')

  if (charset)
    charset.after(order)
  else
    root.prepend(order)

  return root.toString()
}

/**
 * Puts the styles of the components of maz-ui in the `components` cascade layer: the utility classes of the app win over
 * them (`<MazBtn class="bg-destructive">` without `!`), but the unlayered CSS of the app (a reset on `button`, a CSS
 * framework) wins over them too.
 */
export function MazUiComponentsLayer(): Plugin {
  return {
    name: 'maz-ui:components-layer',
    enforce: 'pre',

    transform(code, id) {
      if (!COMPONENT_CSS.test(id))
        return

      const css = wrapComponentsLayer(code)

      return css === code
        ? undefined
        : { code: css, map: null }
    },
  }
}
