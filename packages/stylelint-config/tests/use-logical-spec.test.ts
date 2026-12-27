import stylelint from 'stylelint'
import { defineConfig } from '../src/index.ts'

function lint(code: string, rule: unknown = ['always'], fix = false) {
  const config = defineConfig({ logical: true, order: false, vue: false, tailwind: false, scss: false })
  return stylelint.lint({
    code,
    fix,
    config: {
      plugins: config.plugins,
      rules: { 'liberty/use-logical-spec': rule as never },
    },
  })
}

async function warnings(code: string, rule?: unknown): Promise<string[]> {
  const result = await lint(code, rule)
  return result.results.flatMap(r => r.warnings.map(w => w.text))
}

async function fixed(code: string, rule?: unknown): Promise<string> {
  const result = await lint(code, rule, true)
  return result.code ?? ''
}

describe('liberty/use-logical-spec', () => {
  describe('given a physical property', () => {
    describe('when linting', () => {
      it('reports the logical property to use', async () => {
        expect(await warnings('a { margin-left: 1px; }')).toEqual([
          'Unexpected "margin-left" property. Use "margin-inline-start". (liberty/use-logical-spec)',
        ])
      })

      it('reports every physical property', async () => {
        const result = await warnings('a { top: 0; padding-right: 1px; width: 1px; border-top-left-radius: 1px; }')
        expect(result).toHaveLength(4)
      })

      it('does not report logical properties', async () => {
        expect(await warnings('a { margin-inline-start: 1px; inset: 0; }')).toEqual([])
      })
    })

    describe('when fixing', () => {
      it('renames the property', async () => {
        expect(await fixed('a { margin-left: 1px; }')).toBe('a { margin-inline-start: 1px; }')
      })

      it('merges opposite properties into a logical shorthand', async () => {
        expect(await fixed('a { margin-left: 1px; margin-right: 2px; }')).toBe('a { margin-inline: 1px 2px; }')
      })

      it('merges the four sides into one shorthand when the values are equal', async () => {
        expect(await fixed('a { top: 0; right: 0; bottom: 0; left: 0; }')).toBe('a { inset: 0; }')
      })

      it('splits a multi-value shorthand into block and inline', async () => {
        expect(await fixed('a { padding: 1px 2px 3px 4px; }')).toBe('a { padding-block: 1px 3px; padding-inline: 4px 2px; }')
      })

      it('migrates the non-standard start and end properties', async () => {
        expect(await fixed('a { margin-start: 1px; }')).toBe('a { margin-block-start: 1px; margin-inline-start: 1px; }')
      })
    })
  })

  describe('given a physical value', () => {
    describe('when linting', () => {
      it('reports float left', async () => {
        expect(await warnings('a { float: left; }')).toEqual([
          'Unexpected "left" value in "float" property. Use "inline-start". (liberty/use-logical-spec)',
        ])
      })

      it('reports text-align right', async () => {
        expect(await warnings('a { text-align: right; }')).toEqual([
          'Unexpected "right" value in "text-align" property. Use "end". (liberty/use-logical-spec)',
        ])
      })

      it('reports physical properties inside transition', async () => {
        expect(await warnings('a { transition: margin-left 1s; }')).toHaveLength(1)
      })
    })

    describe('when fixing', () => {
      it('replaces the value', async () => {
        expect(await fixed('a { float: left; text-align: right; clear: both; }')).toBe('a { float: inline-start; text-align: end; clear: both; }')
      })

      it('replaces the properties of a transition', async () => {
        expect(await fixed('a { transition: margin-left 1s; }')).toBe('a { transition: margin-inline-start 1s; }')
      })
    })
  })

  describe('given a shorthand', () => {
    describe.each([
      ['margin: 1px 2px', 'margin-block: 1px; margin-inline: 2px'],
      ['margin: 1px  2px', 'margin-block: 1px; margin-inline: 2px'],
      ['margin: 1px 2px 3px', 'margin-block: 1px 3px; margin-inline: 2px'],
      ['margin: 1px 2px 1px 2px', 'margin-block: 1px; margin-inline: 2px'],
      ['margin: 1px 2px 3px 4px', 'margin-block: 1px 3px; margin-inline: 4px 2px'],
    ])('when fixing %s', (input, output) => {
      it('splits it into block and inline', async () => {
        expect(await fixed(`a { ${input}; }`)).toBe(`a { ${output}; }`)
      })
    })

    describe('when fixing with the rtl direction', () => {
      it('swaps the inline values', async () => {
        expect(await fixed('a { margin: 1px 2px 3px 4px; }', ['always', { direction: 'rtl' }])).toBe('a { margin-block: 1px 3px; margin-inline: 2px 4px; }')
      })
    })

    describe('when linting a single value', () => {
      it('reports nothing', async () => {
        expect(await warnings('a { margin: 1px; }')).toEqual([])
      })
    })

    describe('when linting several values', () => {
      it('reports the block and inline properties to use', async () => {
        expect(await warnings('a { margin: 1px 2px; }')).toEqual([
          'Unexpected "margin" property. Use "margin-block and margin-inline". (liberty/use-logical-spec)',
        ])
      })
    })

    describe('when the values contain functions, quotes, escapes and brackets', () => {
      it('keeps each value whole', async () => {
        expect(await fixed('a { margin: calc(1px + 2px) "a b" [c d] x; }')).toBe('a { margin-block: calc(1px + 2px) [c d]; margin-inline: x "a b"; }')
      })

      it('keeps an escaped space inside a value', async () => {
        expect(await fixed('a { margin: a\\ b 1px; }')).toBe('a { margin-block: a\\ b; margin-inline: 1px; }')
      })
    })
  })

  describe('given four physical sides', () => {
    describe('when linting', () => {
      it('reports the shorthand once', async () => {
        expect(await warnings('a { top: 0; right: 0; bottom: 0; left: 0; }')).toEqual([
          'Unexpected "top" property. Use "inset". (liberty/use-logical-spec)',
        ])
      })
    })

    describe('when the values differ', () => {
      it('reports the pairs instead', async () => {
        const result = await warnings('a { top: 0; right: 1px; bottom: 0; left: 2px; }')
        expect(result.some(text => text.includes('"inset"'))).toBe(false)
        expect(result).toHaveLength(2)
      })
    })

    describe('when a side is an exception', () => {
      it('does not merge them', async () => {
        expect(await fixed('a { top: 0; right: 0; bottom: 0; left: 0; }', ['always', { except: ['left'] }])).toContain('left: 0')
      })
    })
  })

  describe('given opposite sides with an exception', () => {
    describe('when fixing', () => {
      it('keeps both properties', async () => {
        expect(await fixed('a { margin-left: 1px; margin-right: 2px; }', ['always', { except: ['margin-right'] }])).toBe('a { margin-inline-start: 1px; margin-right: 2px; }')
      })
    })
  })

  describe('given a transition with exceptions', () => {
    describe('when the property of the declaration is an exception', () => {
      it('ignores it', async () => {
        expect(await warnings('a { transition: margin-left 1s; }', ['always', { except: ['transition'] }])).toEqual([])
      })
    })

    describe('when a physical property in the value is an exception', () => {
      it('ignores it', async () => {
        expect(await warnings('a { transition: margin-left 1s; }', ['always', { except: ['margin-left'] }])).toEqual([])
      })
    })

    describe('when the value has no physical property', () => {
      it('reports nothing', async () => {
        expect(await warnings('a { transition: opacity 1s; will-change: opacity; }')).toEqual([])
      })
    })
  })

  describe('given an empty rule and a value without logical equivalent', () => {
    describe('when linting', () => {
      it('reports nothing', async () => {
        expect(await warnings('a {} b { float: none; text-align: center; }')).toEqual([])
      })
    })
  })

  describe('given a non-standard start or end property', () => {
    describe('when linting', () => {
      it('reports the two logical properties to use', async () => {
        expect(await warnings('a { padding-end: 1px; }')).toEqual([
          '"padding-end" is not part of CSS specs. Use "padding-block-end" and "padding-inline-end". (liberty/use-logical-spec)',
        ])
      })
    })
  })

  describe('given a selector with :dir()', () => {
    describe('when linting', () => {
      it('ignores its declarations', async () => {
        expect(await warnings('a:dir(ltr) { margin-left: 1px; }')).toEqual([])
      })
    })
  })

  describe('given a selector that only contains rtl in a name', () => {
    describe('when linting', () => {
      it('reports its physical properties', async () => {
        expect(await warnings('.rtl-x { margin-left: 1px; }')).toHaveLength(1)
      })
    })
  })

  describe('given the except option', () => {
    describe('when the exception is a string', () => {
      it('ignores the property case-insensitively', async () => {
        expect(await warnings('a { margin-left: 1px; float: left; }', ['always', { except: ['Float'] }])).toHaveLength(1)
      })
    })

    describe('when the exception is a regular expression', () => {
      it('ignores the matching properties', async () => {
        expect(await warnings('a { margin-left: 1px; margin-top: 1px; padding-left: 1px; }', ['always', { except: [/^margin/i] }])).toHaveLength(1)
      })

      it('keeps the matching properties when fixing', async () => {
        expect(await fixed('a { margin-left: 1px; width: 1px; }', ['always', { except: [/^margin/i] }])).toBe('a { margin-left: 1px; inline-size: 1px; }')
      })
    })
  })

  describe('given the direction option', () => {
    describe('when the direction is rtl', () => {
      it('maps right to the start of the inline axis', async () => {
        expect(await fixed('a { margin-right: 1px; }', ['always', { direction: 'rtl' }])).toBe('a { margin-inline-start: 1px; }')
      })
    })
  })

  describe('given the rule is disabled', () => {
    describe.each([['ignore'], [false], [null]])('when the option is %s', (option) => {
      it('reports nothing', async () => {
        expect(await warnings('a { margin-left: 1px; float: left; }', option)).toEqual([])
      })
    })

    describe('when logical is false in defineConfig', () => {
      it('has no plugin and no rule', () => {
        const config = defineConfig({ logical: false })
        expect(config.plugins).toBeUndefined()
        expect(config.rules?.['liberty/use-logical-spec']).toBeUndefined()
      })
    })
  })

  describe('given an invalid primary option', () => {
    describe('when linting', () => {
      it('reports an invalid option warning', async () => {
        const result = await lint('a { margin-left: 1px; }', 'sometimes')
        expect(result.results[0]?.invalidOptionWarnings).toHaveLength(1)
      })
    })
  })
})
