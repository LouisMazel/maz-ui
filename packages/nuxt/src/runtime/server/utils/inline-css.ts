const LINK_TAG = /<link\s[^>]*>/gi
const ATTRIBUTE = /([\w:-]+)(?:=(?:"([^"]*)"|'([^']*)'|([^\s"'>]+)))?/g
/** `url(` before a path relative to the CSS file: not a root path, a URL with a protocol, an anchor nor a nested `url(%23a)` */
const RELATIVE_URL = /url\((\s*["']?)(?![\s"'/#%)]|[a-z][a-z\d+.-]*:)/gi
/** `image-set()` also takes paths without `url()`, which is how Lightning CSS writes them */
const IMAGE_SET = /image-set\((?:[^()]|\([^()]*\))*\)/gi
const RELATIVE_IMAGE = /((?:image-set\(|,)\s*["'])(?![/#%]|[a-z][a-z\d+.-]*:)/gi
const STYLE_END = /<\/(?=style)/gi

function parseAttributes(tag: string) {
  const attributes = new Map<string, string>()

  for (const [, name = '', double, single, bare] of tag.slice('<link'.length, -1).matchAll(ATTRIBUTE))
    attributes.set(name.toLowerCase(), double ?? single ?? bare ?? '')

  return attributes
}

/**
 * Replaces the links of the CSS files of the build by their content.
 * @param styles content of the CSS files, by their path in the public folder
 */
export function createCssInliner(styles: Record<string, string>) {
  const files = Object.keys(styles)
  const inlined = new Map<string, string>()

  function getCss(href: string) {
    const cached = inlined.get(href)
    if (cached !== undefined)
      return cached

    const path = href.split(/[?#]/, 1)[0] as string
    const file = files.find(file => path === file || path.endsWith(`/${file}`))
    if (file === undefined)
      return undefined

    const folder = path.slice(0, path.lastIndexOf('/') + 1)
    const css = (styles[file] as string)
      .replace(RELATIVE_URL, (_, start: string) => `url(${start}${folder}`)
      .replace(IMAGE_SET, images => images.replace(RELATIVE_IMAGE, (_, start: string) => `${start}${folder}`))
      .replace(STYLE_END, String.raw`<\/`)

    inlined.set(href, css)
    return css
  }

  return (html: string) => {
    const hrefs = new Set<string>()

    const inlinedHtml = html.replace(LINK_TAG, (tag) => {
      const attributes = parseAttributes(tag)
      if (attributes.get('rel') !== 'stylesheet' || attributes.has('disabled'))
        return tag

      const href = attributes.get('href') ?? ''
      const css = getCss(href)
      if (css === undefined)
        return tag

      hrefs.add(href)

      const styleAttributes = ['media', 'nonce']
        .filter(name => attributes.has(name))
        .map(name => ` ${name}="${attributes.get(name)}"`)
        .join('')

      // The disabled link is not downloaded: it tells Vite that the file is already there, when a chunk that needs it loads
      return `<style${styleAttributes}>${css}</style>${tag.slice(0, tag.endsWith('/>') ? -2 : -1).trimEnd()} disabled>`
    })

    // The other preloads stay: a route without server rendering preloads the CSS of its page
    return inlinedHtml.replace(LINK_TAG, (tag) => {
      const attributes = parseAttributes(tag)
      return attributes.get('rel') === 'preload' && hrefs.has(attributes.get('href') ?? '') ? '' : tag
    })
  }
}
