/**
 * Port of `stylelint-use-logical-spec` 5.0.1 (CC0-1.0, Jordan Hall, itself a
 * fork of `stylelint-use-logical` by Jonathan Neal), kept under the same rule
 * name so consumers can still configure it by name.
 *
 * @see https://github.com/Jordan-Hall/stylelint-use-logical-spec
 */
import type { Plugin } from 'stylelint'
import stylelint from 'stylelint'

export const USE_LOGICAL_SPEC_RULE_NAME = 'liberty/use-logical-spec'

type Direction = 'ltr' | 'rtl'
type Exception = string | RegExp

interface UseLogicalSpecSecondaryOptions {
  except?: Exception | Exception[]
  direction?: Direction | 'LTR' | 'RTL'
}

interface CssNode {
  type: string
  prop?: string
  value?: string
  selector?: string
  nodes?: CssNode[]
  cloneBefore: (props: { prop: string, value: string }) => CssNode
  cloneAfter: (props: { prop: string, value: string }) => CssNode
  remove: () => void
}

interface Decl extends CssNode {
  prop: string
  value: string
}

type PropMapping = [string[], string]

const INLINE = {
  start: { ltr: 'left', rtl: 'right' },
  end: { ltr: 'right', rtl: 'left' },
} as const

const PROPS_THAT_CONTAIN_PROPS_IN_VALUE = /^(?:transition(?:-property)?|will-change)$/i

const PHYSICAL_4_PROP: PropMapping[] = [
  [['top', 'left', 'bottom', 'right'], 'inset'],
  [['margin-top', 'margin-left', 'margin-bottom', 'margin-right'], 'margin'],
  [['padding-top', 'padding-left', 'padding-bottom', 'padding-right'], 'padding'],
]

const PHYSICAL_SHORTHAND_PROP = ['inset', 'margin', 'padding']

const MIGRATION_NONE_SPEC: [string, [string, string]][] = [
  ['margin-start', ['margin-block-start', 'margin-inline-start']],
  ['margin-end', ['margin-block-end', 'margin-inline-end']],
  ['padding-start', ['padding-block-start', 'padding-inline-start']],
  ['padding-end', ['padding-block-end', 'padding-inline-end']],
  ['inset-start', ['inset-inline-start', 'inset-block-start']],
  ['inset-end', ['inset-inline-end', 'inset-block-end']],
]

function physical2Prop(dir: Direction): PropMapping[] {
  const start = INLINE.start[dir]
  const end = INLINE.end[dir]
  return [
    [['top', 'bottom'], 'inset-block'],
    [[start, end], 'inset-inline'],
    [['margin-top', 'margin-bottom'], 'margin-block'],
    [[`margin-${start}`, `margin-${end}`], 'margin-inline'],
    [['padding-top', 'padding-bottom'], 'padding-block'],
    [[`padding-${start}`, `padding-${end}`], 'padding-inline'],
  ]
}

function physicalProp(dir: Direction): PropMapping[] {
  const start = INLINE.start[dir]
  const end = INLINE.end[dir]
  return [
    [['top'], 'inset-block-start'],
    [['bottom'], 'inset-block-end'],
    [[start], 'inset-inline-start'],
    [[end], 'inset-inline-end'],
    [['margin-top'], 'margin-block-start'],
    [['margin-bottom'], 'margin-block-end'],
    [[`margin-${start}`], 'margin-inline-start'],
    [[`margin-${end}`], 'margin-inline-end'],
    [['padding-top'], 'padding-block-start'],
    [['padding-bottom'], 'padding-block-end'],
    [[`padding-${start}`], 'padding-inline-start'],
    [[`padding-${end}`], 'padding-inline-end'],
    [['border-top'], 'border-block-start'],
    [['border-bottom'], 'border-block-end'],
    [[`border-${start}`], 'border-inline-start'],
    [[`border-${end}`], 'border-inline-end'],
    [['border-top-color'], 'border-block-start-color'],
    [['border-top-style'], 'border-block-start-style'],
    [['border-top-width'], 'border-block-start-width'],
    [['border-bottom-color'], 'border-block-end-color'],
    [['border-bottom-style'], 'border-block-end-style'],
    [['border-bottom-width'], 'border-block-end-width'],
    [[`border-${start}-color`], 'border-inline-start-color'],
    [[`border-${start}-style`], 'border-inline-start-style'],
    [[`border-${start}-width`], 'border-inline-start-width'],
    [[`border-${end}-color`], 'border-inline-end-color'],
    [[`border-${end}-style`], 'border-inline-end-style'],
    [[`border-${end}-width`], 'border-inline-end-width'],
    [[`border-top-${start}-radius`], 'border-start-start-radius'],
    [[`border-bottom-${start}-radius`], 'border-end-start-radius'],
    [[`border-top-${end}-radius`], 'border-start-end-radius'],
    [[`border-bottom-${end}-radius`], 'border-end-end-radius'],
    [['height'], 'block-size'],
    [['min-height'], 'min-block-size'],
    [['max-height'], 'max-block-size'],
    [['width'], 'inline-size'],
    [['min-width'], 'min-inline-size'],
    [['max-width'], 'max-inline-size'],
  ]
}

function physicalValue(dir: Direction): [RegExp, Record<string, string>][] {
  const inlineValues = {
    [INLINE.start[dir]]: 'inline-start',
    [INLINE.end[dir]]: 'inline-end',
  }
  return [
    [/^clear$/i, inlineValues],
    [/^float$/i, inlineValues],
    [/^text-align$/i, {
      [INLINE.start[dir]]: 'start',
      [INLINE.end[dir]]: 'end',
    }],
  ]
}

const OPENING_TO_CLOSING: Record<string, string> = { '(': ')', '{': '}', '[': ']' }

function cssValueSplit(value: string): string[] {
  const parts: string[] = []
  const stack: string[] = []
  let part = ''
  let escaped = false
  let quote = ''

  for (const char of value) {
    if (escaped) {
      escaped = false
    }
    else if (char === '\\') {
      escaped = true
    }
    else if (quote) {
      if (char === quote)
        quote = ''
    }
    else if (char === '\'' || char === '"') {
      quote = char
    }
    else if (char === ' ' && stack.length === 0) {
      if (part)
        parts.push(part)
      part = ''
      continue
    }
    else if (char in OPENING_TO_CLOSING) {
      stack.push(OPENING_TO_CLOSING[char]!)
    }
    else if (stack.length > 0 && char === stack.at(-1)) {
      stack.pop()
    }

    part += char
  }

  parts.push(part)

  return parts
}

function optimizeCssValues(value: string): string {
  const values = cssValueSplit(value)
  return values.length === 2 && values[0] === values[1]
    ? values[0]!
    : value
}

function shorthandValueShorten(values: string[]): string[] {
  const map = [[1, 0], [0, 2], [1, 3]] as const

  for (let x = values.length - 2; x >= 0; x--) {
    const [a, b] = map[x]!
    if (values[a] !== values[b])
      break
    values.pop()
  }

  return values
}

function convertShorthandValues(input: string[], dir: Direction): { block: string, inline: string } {
  let block = input[0]!
  let inline: string

  if (input.length === 2) {
    inline = input[1]!
  }
  else if (input.length === 3) {
    block = `${input[0]} ${input[2]}`
    inline = input[1]!
  }
  else {
    block = `${input[0]} ${input[2]}`
    inline = dir === 'ltr'
      ? `${input[3]} ${input[1]}`
      : `${input[1]} ${input[3]}`
  }

  return { block: optimizeCssValues(block), inline: optimizeCssValues(inline) }
}

const DIR_SELECTOR = /:dir\((?:ltr|rtl)\)/i

function isDirRule(node: CssNode): boolean {
  return node.type === 'rule' && DIR_SELECTOR.test(node.selector as string)
}

function walk(node: CssNode, fn: (child: CssNode) => void): void {
  if (!node.nodes?.length)
    return

  for (const child of node.nodes.slice()) {
    if (!isDirRule(child)) {
      fn(child)
      walk(child, fn)
    }
  }
}

function isDecl(node: CssNode): node is Decl {
  return node.type === 'decl'
}

function matchesException(value: string, exceptions: Exception[]): boolean {
  return exceptions.some(match => match instanceof RegExp
    ? match.test(value)
    : match.toLowerCase() === value.toLowerCase())
}

function findDecls(container: CssNode, props: string[]): { decls: Decl[], indexes: number[] } | undefined {
  const nodes = container.nodes ?? [container]
  if (nodes.length === 0)
    return undefined

  const decls: Decl[] = []
  const indexes: number[] = []

  for (const prop of props) {
    const index = nodes.findIndex(child => isDecl(child) && child.prop === prop)
    const decl = nodes[index]
    if (!decl || !isDecl(decl))
      return undefined
    decls.push(decl)
    indexes.push(index)
  }

  return { decls, indexes }
}

const messages = stylelint.utils.ruleMessages(USE_LOGICAL_SPEC_RULE_NAME, {
  unexpectedProp: (physicalProperty: string, logicalProperty: string) =>
    `Unexpected "${physicalProperty}" property. Use "${logicalProperty}".`,
  unexpectedValue: (property: string, physical: string, logical: string) =>
    `Unexpected "${physical}" value in "${property}" property. Use "${logical}".`,
  unsupportedProp: (physicalProperty: string, logicalProperties: string[]) =>
    `"${physicalProperty}" is not part of CSS specs. Use "${logicalProperties[0]}" and "${logicalProperties[1]}".`,
})

const reportedDecls = new WeakSet<CssNode>()

function isIgnoreMethod(method: unknown): boolean {
  return method === 'ignore' || method === false || method === null
}

function isAlwaysMethod(method: unknown): boolean {
  return method === 'always' || method === true
}

interface RuleContext {
  dir: Direction
  exceptions: Exception[]
  flag: (reportNode: Decl, decls: Decl[], message: string, fix: () => void) => void
}

function isException(rc: RuleContext, decl: Decl): boolean {
  return matchesException(decl.prop, rc.exceptions)
}

function checkMigrationNone(rc: RuleContext, node: CssNode): void {
  for (const [prop, [first, second]] of MIGRATION_NONE_SPEC) {
    const found = findDecls(node, [prop])
    if (!found)
      continue
    const outDated = found.decls[0]!
    rc.flag(outDated, [outDated], messages.unsupportedProp(outDated.prop, [first, second] as never) as string, () => {
      outDated.cloneBefore({ prop: first, value: outDated.value })
      outDated.cloneAfter({ prop: second, value: outDated.value })
      outDated.remove()
    })
  }
}

function checkFourSides(rc: RuleContext, node: CssNode): void {
  for (const [props, prop] of PHYSICAL_4_PROP) {
    const found = findDecls(node, props)
    if (!found)
      continue
    const decls = found.decls
    const values = shorthandValueShorten(decls.map(decl => decl.value))
    if (decls.some(decl => isException(rc, decl)) || values.length !== 1)
      continue

    rc.flag(decls[0]!, decls, messages.unexpectedProp(decls[0]!.prop, prop), () => {
      decls[0]!.cloneBefore({ prop, value: values.join(' ') })
      for (const decl of decls)
        decl.remove()
    })
  }
}

function checkShorthands(rc: RuleContext, node: CssNode): void {
  for (const prop of PHYSICAL_SHORTHAND_PROP) {
    const found = findDecls(node, [prop])
    if (!found)
      continue
    const decl = found.decls[0]!
    const inputValues = cssValueSplit(decl.value)
    if (isException(rc, decl) || inputValues.length === 1)
      continue

    rc.flag(decl, [decl], messages.unexpectedProp(decl.prop, `${prop}-block and ${prop}-inline`), () => {
      const outputValues = convertShorthandValues(inputValues, rc.dir)
      for (const type of ['block', 'inline'] as const)
        decl.cloneBefore({ prop: `${prop}-${type}`, value: outputValues[type] })
      decl.remove()
    })
  }
}

function checkTwoSides(rc: RuleContext, node: CssNode): void {
  for (const [props, prop] of physical2Prop(rc.dir)) {
    const found = findDecls(node, props)
    if (!found)
      continue
    const [startDecl, endDecl] = found.decls as [Decl, Decl]
    const [startIndex, endIndex] = found.indexes as [number, number]
    const firstDecl = startIndex < endIndex ? startDecl : endDecl
    if (isException(rc, startDecl) || isException(rc, endDecl))
      continue

    rc.flag(firstDecl, [startDecl, endDecl], messages.unexpectedProp(firstDecl.prop, prop), () => {
      firstDecl.cloneBefore({
        prop,
        value: startDecl.value === endDecl.value
          ? startDecl.value
          : [startDecl.value, endDecl.value].join(' '),
      })
      startDecl.remove()
      endDecl.remove()
    })
  }
}

function checkProperties(rc: RuleContext, node: CssNode): void {
  for (const [props, prop] of physicalProp(rc.dir)) {
    const found = findDecls(node, props)
    if (!found)
      continue
    const decl = found.decls[0]!
    if (isException(rc, decl))
      continue

    rc.flag(decl, [decl], messages.unexpectedProp(decl.prop, prop), () => {
      decl.prop = prop
    })
  }
}

function checkValues(rc: RuleContext, node: Decl): void {
  for (const [regexp, values] of physicalValue(rc.dir)) {
    if (!regexp.test(node.prop) || isException(rc, node))
      continue
    const key = node.value.toLowerCase()
    if (!Object.hasOwn(values, key))
      continue
    const logicalValue = values[key]!

    rc.flag(node, [node], messages.unexpectedValue(node.prop, node.value, logicalValue), () => {
      node.value = logicalValue
    })
  }
}

function checkPropertiesInValue(rc: RuleContext, node: Decl): void {
  if (!PROPS_THAT_CONTAIN_PROPS_IN_VALUE.test(node.prop) || isException(rc, node))
    return

  const originalValue = node.value.toLowerCase()
  let value = originalValue
  for (const [props, prop] of physicalProp(rc.dir)) {
    for (const searchProp of props) {
      if (!matchesException(searchProp, rc.exceptions))
        value = value.replace(new RegExp(`(?<!-)${searchProp}(?!-)`, 'g'), prop)
    }
  }

  if (value === originalValue)
    return

  rc.flag(node, [node], messages.unexpectedValue(node.prop, node.value, value), () => {
    node.value = value
  })
}

function ruleFunction(method: unknown, options: UseLogicalSpecSecondaryOptions | undefined) {
  return (root: CssNode, result: stylelint.PostcssResult): void => {
    const isMethodValid = stylelint.utils.validateOptions(
      result,
      USE_LOGICAL_SPEC_RULE_NAME,
      { actual: method, possible: () => isIgnoreMethod(method) || isAlwaysMethod(method) },
    )

    if (!isMethodValid || !isAlwaysMethod(method))
      return

    const rc: RuleContext = {
      dir: /^rtl$/i.test(options?.direction ?? '')
        ? 'rtl'
        : 'ltr',
      exceptions: ([] as Exception[]).concat(options?.except ?? []),
      flag: (reportNode, decls, message, fix) => {
        if (decls.some(decl => reportedDecls.has(decl)))
          return
        stylelint.utils.report({
          message,
          node: reportNode as never,
          result,
          ruleName: USE_LOGICAL_SPEC_RULE_NAME,
          fix,
        })
        for (const decl of decls)
          reportedDecls.add(decl)
      },
    }

    walk(root, (node) => {
      checkMigrationNone(rc, node)
      checkFourSides(rc, node)
      checkShorthands(rc, node)
      checkTwoSides(rc, node)
      checkProperties(rc, node)
      if (isDecl(node)) {
        checkValues(rc, node)
        checkPropertiesInValue(rc, node)
      }
    })
  }
}

ruleFunction.ruleName = USE_LOGICAL_SPEC_RULE_NAME
ruleFunction.messages = messages
ruleFunction.meta = { fixable: true }

export const useLogicalSpec: Plugin = stylelint.createPlugin(
  USE_LOGICAL_SPEC_RULE_NAME,
  ruleFunction as never,
)
