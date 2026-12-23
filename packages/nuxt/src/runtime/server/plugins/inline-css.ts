import styles from '#maz-ui/inline-css.mjs'
import { createCssInliner } from '../utils/inline-css'

interface NitroApp {
  hooks: {
    hook: (name: 'render:html', callback: (html: { head: string[] }) => void) => void
  }
}

export default (nitroApp: NitroApp) => {
  const inlineCss = createCssInliner(styles)

  nitroApp.hooks.hook('render:html', (html) => {
    html.head = html.head.map(inlineCss)
  })
}
