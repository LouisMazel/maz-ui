import type { Nuxt } from 'nuxt/schema'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { addServerTemplate } from '@nuxt/kit'

export const INLINE_CSS_TEMPLATE = '#maz-ui/inline-css.mjs'

/** The CSS files of the client build, by their path in the public folder (`_nuxt/entry.abc.css`) */
export function readBuiltCss(clientDir: string): Record<string, string> {
  if (!existsSync(clientDir))
    return {}

  return Object.fromEntries(
    readdirSync(clientDir, { recursive: true, encoding: 'utf8' })
      .filter(file => file.endsWith('.css'))
      .map(file => [file.replaceAll('\\', '/'), readFileSync(join(clientDir, file), 'utf8')]),
  )
}

/**
 * The server replaces the links of the CSS files of a page by their content: the browser renders the page without
 * waiting for them. The files are embedded in the server, which has no access to the public folder on the edge.
 */
export function setupInlineCss(nuxt: Nuxt, plugin: string) {
  addServerTemplate({
    filename: INLINE_CSS_TEMPLATE,
    // Called by the build of the server, after the one of the client
    getContents: () => `export default ${JSON.stringify(readBuiltCss(join(nuxt.options.buildDir, 'dist/client')))}\n`,
  })

  // First, to let the plugins of the app add the nonce or the hash of the CSP on the final tags
  nuxt.options.nitro.plugins = [plugin, ...(nuxt.options.nitro.plugins ?? [])]
}
