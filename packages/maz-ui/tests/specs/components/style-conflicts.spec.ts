import type { SFCDescriptor } from 'vue/compiler-sfc'
import { readdirSync, readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { basename, dirname, join, resolve } from 'node:path'
import postcss from 'postcss'
import { compile } from 'tailwindcss'
import { parse } from 'vue/compiler-sfc'

type RootNode = NonNullable<NonNullable<SFCDescriptor['template']>['ast']>
type TemplateChildNode = RootNode['children'][number]
type ElementNode = Extract<TemplateChildNode, { tag: string }>

const require = createRequire(import.meta.url)
const componentsDir = join(__dirname, '../../../src/components')
const tailwindEntry = join(__dirname, '../../../src/tailwindcss/tailwind.css')

const ELEMENT = 1
const ATTRIBUTE = 6
const DIRECTIVE = 7

function vueFiles(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap(entry => entry.isDirectory()
    ? vueFiles(join(dir, entry.name))
    : entry.name.endsWith('.vue')
      ? [join(dir, entry.name)]
      : [])
}

function propertyGroups(property: string): string[] {
  const name = property.replace(/^-webkit-/, '')

  if (name.startsWith('--') || name === 'transition' || name.startsWith('transition-'))
    return []
  if (/^(?:padding|margin)(?:-|$)/.test(name))
    return [name.split('-')[0]!]
  if (/^(?:inset|top|right|bottom|left)(?:-|$)/.test(name))
    return ['inset']
  if (/radius/.test(name))
    return ['border-radius']
  if (/^border(?:-(?:top|right|bottom|left|block|inline)(?:-(?:start|end))?)?$/.test(name))
    return ['border-width', 'border-style', 'border-color']
  if (/^border-.*(?:width|style|color)$/.test(name))
    return [`border-${/(width|style|color)$/.exec(name)![1]}`]
  if (name.startsWith('overflow'))
    return ['overflow']
  if (name === 'background')
    return ['background-color', 'background-image']
  if (/^(?:gap|row-gap|column-gap)$/.test(name))
    return ['gap']
  if (name === 'inline-size')
    return ['width']
  if (name === 'block-size')
    return ['height']
  if (name === 'flex')
    return ['flex-grow', 'flex-shrink', 'flex-basis']
  if (name === 'outline')
    return ['outline-style', 'outline-color', 'outline-width']

  return [name]
}

async function utilityProperties(candidates: string[]): Promise<Map<string, Set<string>>> {
  const compiler = await compile(readFileSync(tailwindEntry, 'utf8'), {
    base: dirname(tailwindEntry),
    loadStylesheet(id: string, base: string) {
      const path = id === 'tailwindcss'
        ? require.resolve('tailwindcss/index.css')
        : id.startsWith('tailwindcss/')
          ? require.resolve(id.endsWith('.css') ? id : `${id}.css`)
          : resolve(base, id)

      return Promise.resolve({ path, base: dirname(path), content: readFileSync(path, 'utf8') })
    },
  })
  const properties = new Map<string, Set<string>>()

  postcss.parse(compiler.build(candidates)).walkRules((rule) => {
    const match = /^\.(maz\\:(?:\\.|[^\s.:,>+~[(])+)$/.exec(rule.selector.trim())

    if (!match)
      return

    const name = match[1]!.replaceAll(/\\(.)/g, '$1')
    const groups = properties.get(name) ?? new Set<string>()

    rule.each((node) => {
      if (node.type === 'decl')
        propertyGroups(node.prop).forEach(group => groups.add(group))
    })
    properties.set(name, groups)
  })

  return properties
}

function isBaseUtility(token: string): boolean {
  let depth = 0

  for (const char of token.slice(4)) {
    if (char === '[' || char === '(')
      depth++
    else if (char === ']' || char === ')')
      depth--
    else if (char === ':' && depth === 0)
      return false
  }

  return true
}

function mazTokens(text: string): string[] {
  return text.split(/[\s'"`{}]+/).map(token => token.replace(/[,:]$/, '')).filter(token => token.startsWith('maz:'))
}

function declarations(script: string): Map<string, string> {
  const chunks = new Map<string, string>()
  let name: string | undefined
  let body = ''

  for (const line of script.split('\n')) {
    if (/^\S/.test(line)) {
      if (name)
        chunks.set(name, body)
      name = /^(?:export\s+)?(?:const|let|function)\s+(\w+)/.exec(line)?.[1]
      body = ''
    }
    body += `${line}\n`
  }

  if (name)
    chunks.set(name, body)

  return chunks
}

function classText(element: ElementNode, chunks: Map<string, string>): string {
  const parts: string[] = []

  for (const prop of element.props) {
    if (prop.type === ATTRIBUTE && prop.name === 'class')
      parts.push(prop.value?.content ?? '')
    if (prop.type === DIRECTIVE && prop.name === 'bind' && prop.arg?.type === 4 && prop.arg.content === 'class' && prop.exp?.type === 4) {
      const expression = prop.exp.content
      const used = [...chunks].filter(([name]) => new RegExp(`\\b${name}\\b`).test(expression))
      parts.push(expression, ...used.map(([, chunk]) => chunk))
    }
  }

  return parts.join(' ')
}

interface TemplateElement { component: string, tag: string, classes: string[], utilities: string[] }

function templateElements(component: string, source: string): TemplateElement[] {
  const { descriptor } = parse(source)
  const chunks = declarations(`${descriptor.script?.content ?? ''}\n${descriptor.scriptSetup?.content ?? ''}`)
  const elements: TemplateElement[] = []

  function visit(node: RootNode | TemplateChildNode): void {
    if (node.type === ELEMENT) {
      const element = node as ElementNode
      const text = classText(element, chunks)

      elements.push({
        component,
        tag: element.tag,
        classes: [...new Set(text.match(/(?<![\w:-])m-[a-z][\w-]*/g) ?? [])],
        utilities: [...new Set(mazTokens(text).filter(isBaseUtility))],
      })
    }

    if ('children' in node && Array.isArray(node.children)) {
      for (const child of node.children)
        visit(child as TemplateChildNode)
    }
  }

  if (descriptor.template?.ast)
    visit(descriptor.template.ast as unknown as RootNode)

  return elements
}

interface StyleRule { component: string, selector: string, groups: Set<string>, applied: string[] }

function styleRules(component: string, source: string): StyleRule[] {
  const { descriptor } = parse(source)
  const rules: StyleRule[] = []

  for (const style of descriptor.styles) {
    postcss.parse(style.content.replaceAll(/@reference[^;]*;/g, '')).walkRules((rule) => {
      let parent = rule.parent

      while (parent && parent.type !== 'root') {
        if (parent.type === 'atrule' && (parent as postcss.AtRule).name.endsWith('keyframes'))
          return
        parent = parent.parent
      }

      const chain: string[][] = []
      let node: postcss.Container | undefined = rule

      while (node && node.type !== 'root') {
        if (node.type === 'rule')
          chain.unshift((node as postcss.Rule).selectors)
        node = node.parent as postcss.Container | undefined
      }

      let selectors = ['']

      for (const level of chain) {
        selectors = selectors.flatMap(prefix => level.map(selector => selector.includes('&')
          ? selector.replaceAll('&', prefix)
          : `${prefix} ${selector}`))
      }

      const groups = new Set<string>()
      const applied: string[] = []

      rule.each((child) => {
        if (child.type === 'decl')
          propertyGroups(child.prop).forEach(group => groups.add(group))
        if (child.type === 'atrule' && child.name === 'apply')
          applied.push(...child.params.split(/\s+/).filter(Boolean).map(name => name.replace(/!$/, '')))
      })

      for (const selector of selectors)
        rules.push({ component, selector: selector.trim(), groups, applied })
    })
  }

  return rules
}

function targetClasses(selector: string): string[] {
  const last = selector.replaceAll(/:deep\(([^)]*)\)/g, '$1').trim().split(/\s*[\s>+~]\s*/).pop() ?? ''

  return /:{1,2}(?:before|after)\b|::(?:placeholder|backdrop|marker|selection|file-selector-button|-webkit-|-moz-)/.test(last)
    ? []
    : (last.match(/\.(m-[a-z][\w-]*)/g) ?? []).map(name => name.slice(1))
}

describe('given the styles and the templates of the components', async () => {
  const sources = vueFiles(componentsDir).map(file => ({ component: basename(file, '.vue'), source: readFileSync(file, 'utf8') }))
  const elements = sources.flatMap(({ component, source }) => templateElements(component, source))
  const rules = sources.flatMap(({ component, source }) => styleRules(component, source))
  const rootUtilities = new Map<string, string[]>()

  for (const element of elements) {
    if (!rootUtilities.has(element.component))
      rootUtilities.set(element.component, element.utilities)
  }

  const utilitiesByClass = new Map<string, Set<string>>()

  for (const element of elements) {
    const utilities = [...element.utilities, ...(/^Maz[A-Z]/.test(element.tag) ? rootUtilities.get(element.tag) ?? [] : [])]

    for (const name of element.classes) {
      const set = utilitiesByClass.get(name) ?? new Set<string>()
      utilities.forEach(utility => set.add(utility))
      utilitiesByClass.set(name, set)
    }
  }

  const candidates = [...new Set([...[...utilitiesByClass.values()].flatMap(set => [...set]), ...rules.flatMap(rule => rule.applied)])]
  const properties = await utilityProperties(candidates)

  describe('when a rule of a style styles an element of a template', () => {
    it('then it does not set a property of a base utility of this element (the utility would win in the components layer)', () => {
      const conflicts = new Set(rules.flatMap((rule) => {
        const groups = new Set([...rule.groups, ...rule.applied.flatMap(name => [...properties.get(name) ?? []])])

        return targetClasses(rule.selector)
          .flatMap(name => [...utilitiesByClass.get(name) ?? []])
          .flatMap(utility => [...properties.get(utility) ?? []].filter(group => groups.has(group)).map(group => `${rule.component} | ${rule.selector} | ${group} (${utility})`))
      }))

      expect([...conflicts]).toEqual([])
    })
  })
})
