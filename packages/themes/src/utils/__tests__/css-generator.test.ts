import { isServer } from '@maz-ui/utils/helpers/isServer'
import { DEFAULT_LIGHT_SHADOW } from '../../presets/_defaults.ts'
import { mazUi } from '../../presets/mazUi.ts'
import { CSS_ID, generateCSS, injectCSS, removeCSS } from '../css-generator.ts'

vi.mock('@maz-ui/utils/helpers/isServer', () => ({
  isServer: vi.fn(() => false),
}))

describe('given generateCSS function', () => {
  describe('when generating with mode=both and darkSelectorStrategy=class', () => {
    const css = generateCSS(mazUi, {
      prefix: 'maz',
      mode: 'both',
      darkSelectorStrategy: 'class',
      darkClass: 'dark',
      lightClass: 'light',
    })

    it('then wraps the output in @layer theme', () => {
      expect(css).toMatch(/^@layer theme \{/)
      expect(css.trim().endsWith('}')).toBe(true)
    })

    it('then emits color-scheme: light on :root so the class is the source of truth', () => {
      expect(css).toContain('color-scheme: light;')
      expect(css).not.toContain('color-scheme: light dark')
    })

    it('then emits a single :root block', () => {
      const rootMatches = css.match(/:root\s*\{/g) ?? []
      expect(rootMatches).toHaveLength(1)
    })

    it('then emits each base color as light-dark()', () => {
      expect(css).toMatch(/--maz-primary: light-dark\(/)
      expect(css).toMatch(/--maz-surface: light-dark\(/)
      expect(css).toMatch(/--maz-foreground: light-dark\(/)
    })

    it('then never emits @media prefers-color-scheme dark', () => {
      expect(css).not.toContain('@media (prefers-color-scheme: dark)')
    })

    it('then emits .dark and .light overrides forcing color-scheme', () => {
      expect(css).toContain('.dark { color-scheme: only dark; }')
      expect(css).toContain('.light { color-scheme: only light; }')
    })

    it('then never emits per-step scale palette vars', () => {
      expect(css).not.toMatch(/--maz-primary-\d+:/)
      expect(css).not.toMatch(/--maz-surface-\d+:/)
      expect(css).not.toMatch(/--maz-foreground-\d+:/)
    })

    it('then never emits per-step scale palette derivations on color tokens', () => {
      // Per-step palette derivation lives in Tailwind's @theme block, not in the
      // runtime CSS. Component-level defaults (e.g. input-bg dark) MAY still use
      // relative color syntax — that's intentional and out of scope here.
      expect(css).not.toMatch(/--maz-(?:primary|secondary|accent|destructive|success|warning|info|contrast|surface|foreground|divider|muted|overlay|shadow)-\d+:\s*oklch\(from /)
    })

    it('then matches the snapshot', () => {
      expect(css).toMatchSnapshot()
    })
  })

  describe('when generating with mode=both and darkSelectorStrategy=media', () => {
    const css = generateCSS({ ...mazUi, scales: { ...mazUi.scales, shadow: DEFAULT_LIGHT_SHADOW } }, {
      prefix: 'maz',
      mode: 'both',
      darkSelectorStrategy: 'media',
      darkClass: 'dark',
      lightClass: 'light',
    })

    it('then still emits color-scheme: light dark on :root', () => {
      expect(css).toContain('color-scheme: light dark')
    })

    it('then never emits .dark or .light overrides', () => {
      expect(css).not.toContain('.dark { color-scheme:')
      expect(css).not.toContain('.light { color-scheme:')
    })

    it('then never emits @media prefers-color-scheme dark', () => {
      expect(css).not.toContain('@media (prefers-color-scheme: dark)')
    })

    it('then wraps base colors in light-dark()', () => {
      expect(css).toMatch(/--maz-primary: light-dark\(/)
    })
  })

  describe('when generating with mode=light only', () => {
    const css = generateCSS(mazUi, {
      prefix: 'maz',
      mode: 'light',
      darkSelectorStrategy: 'class',
      darkClass: 'dark',
      lightClass: 'light',
    })

    it('then emits color-scheme: only light on :root', () => {
      expect(css).toContain('color-scheme: only light')
    })

    it('then never wraps colors in light-dark()', () => {
      expect(css).not.toContain('light-dark(')
    })

    it('then never emits .dark or .light overrides', () => {
      expect(css).not.toContain('.dark { color-scheme:')
      expect(css).not.toContain('.light { color-scheme:')
    })

    it('then emits the light color value directly', () => {
      expect(css).toContain('--maz-primary: oklch(0.5645 0.1773 253.63);')
    })

    it('then emits the rounded scale (xs..3xl)', () => {
      for (const key of [
        'xs',
        'sm',
        'md',
        'lg',
        'xl',
        '2xl',
        '3xl',
      ]) {
        expect(css).toContain(`--maz-rounded-${key}:`)
      }
    })
  })

  describe('when generating with mode=dark only', () => {
    const css = generateCSS(mazUi, {
      prefix: 'maz',
      mode: 'dark',
      darkSelectorStrategy: 'class',
      darkClass: 'dark',
      lightClass: 'light',
    })

    it('then emits color-scheme: only dark on :root', () => {
      expect(css).toContain('color-scheme: only dark')
    })

    it('then never wraps colors in light-dark()', () => {
      expect(css).not.toContain('light-dark(')
    })

    it('then emits the dark color value directly', () => {
      expect(css).toContain('--maz-surface: oklch(0.2524 0.0212 280.69);')
    })

    it('then emits a single :root block', () => {
      const rootMatches = css.match(/:root\s*\{/g) ?? []
      expect(rootMatches).toHaveLength(1)
    })

    it('then never emits .dark or .light overrides', () => {
      expect(css).not.toContain('.dark { color-scheme:')
      expect(css).not.toContain('.light { color-scheme:')
    })
  })

  describe('given foundation tokens', () => {
    describe('when generating CSS with the default preset', () => {
      const css = generateCSS(mazUi, {
        prefix: 'maz',
        mode: 'light',
        darkSelectorStrategy: 'class',
        darkClass: 'dark',
      })

      it('then emits the space token', () => {
        expect(css).toContain('--maz-space:')
      })

      it('then emits the base-font-size token', () => {
        expect(css).toContain('--maz-base-font-size:')
      })

      it('then emits the border-width token', () => {
        expect(css).toContain('--maz-border-width:')
      })

      it('then emits the font-family token', () => {
        expect(css).toContain('--maz-font-family:')
      })

      it('then the focus border width is 2px by default', () => {
        expect(css).toContain('--maz-focus-border-width: 2px;')
      })
    })

    describe('when the preset sets the focus border width', () => {
      const css = generateCSS(
        { ...mazUi, foundation: { ...mazUi.foundation, 'focus-border-width': '3px' } },
        { prefix: 'maz', mode: 'light', darkSelectorStrategy: 'class', darkClass: 'dark' },
      )

      it('then emits the given width', () => {
        expect(css).toContain('--maz-focus-border-width: 3px;')
      })

      it('then the default is not emitted', () => {
        expect(css).not.toContain('--maz-focus-border-width: 2px;')
      })
    })

    describe('when foundation is undefined', () => {
      const css = generateCSS({ ...mazUi, foundation: undefined as any }, {
        prefix: 'maz',
        mode: 'light',
        darkSelectorStrategy: 'class',
        darkClass: 'dark',
      })

      it('then no foundation vars are emitted', () => {
        expect(css).not.toContain('--maz-border-width:')
        expect(css).not.toContain('--maz-base-font-size:')
      })
    })

    describe('when a foundation entry is falsy', () => {
      const css = generateCSS(
        {
          ...mazUi,
          foundation: { ...mazUi.foundation, 'border-width': '' as any },
        },
        {
          prefix: 'maz',
          mode: 'light',
          darkSelectorStrategy: 'class',
          darkClass: 'dark',
        },
      )

      it('then the falsy token is skipped', () => {
        expect(css).not.toContain('--maz-border-width:')
        expect(css).toContain('--maz-base-font-size:')
      })
    })
  })

  describe('given the rounded scale', () => {
    describe('when only md is set in the preset', () => {
      const css = generateCSS(mazUi, {
        prefix: 'maz',
        mode: 'light',
        darkSelectorStrategy: 'class',
        darkClass: 'dark',
      })

      it('then the md anchor is emitted as a literal value', () => {
        expect(css).toContain('--maz-rounded-md: 0.7rem;')
      })

      it('then other keys fall back to calc(var(--maz-rounded-md) * ratio)', () => {
        expect(css).toContain('--maz-rounded-xs: calc(var(--maz-rounded-md) * 0.25);')
        expect(css).toContain('--maz-rounded-sm: calc(var(--maz-rounded-md) * 0.5);')
        expect(css).toContain('--maz-rounded-lg: calc(var(--maz-rounded-md) * 1.5);')
        expect(css).toContain('--maz-rounded-xl: calc(var(--maz-rounded-md) * 2);')
        expect(css).toContain('--maz-rounded-2xl: calc(var(--maz-rounded-md) * 3);')
        expect(css).toContain('--maz-rounded-3xl: calc(var(--maz-rounded-md) * 4);')
      })
    })

    describe('when a literal value is set on a non-md key', () => {
      const css = generateCSS(
        {
          ...mazUi,
          scales: {
            ...mazUi.scales,
            rounded: { md: '1rem' as const, xs: '0.1rem' as const },
          },
        },
        {
          prefix: 'maz',
          mode: 'light',
          darkSelectorStrategy: 'class',
          darkClass: 'dark',
        },
      )

      it('then the literal value wins over the calc fallback', () => {
        expect(css).toContain('--maz-rounded-md: 1rem;')
        expect(css).toContain('--maz-rounded-xs: 0.1rem;')
        expect(css).not.toContain('--maz-rounded-xs: calc(')
        expect(css).toContain('--maz-rounded-sm: calc(var(--maz-rounded-md) * 0.5);')
      })
    })

    describe('when the rounded.md anchor itself is missing from the preset', () => {
      const css = generateCSS(
        {
          ...mazUi,
          scales: { ...mazUi.scales, rounded: {} as any },
        },
        {
          prefix: 'maz',
          mode: 'light',
          darkSelectorStrategy: 'class',
          darkClass: 'dark',
        },
      )

      it('then no --maz-rounded-md declaration is emitted (no implicit calc, no literal)', () => {
        expect(css).not.toMatch(/--maz-rounded-md:/)
      })

      it('then the other rounded keys still emit their calc fallback off md', () => {
        expect(css).toContain('--maz-rounded-xs: calc(var(--maz-rounded-md) * 0.25);')
        expect(css).toContain('--maz-rounded-sm: calc(var(--maz-rounded-md) * 0.5);')
      })
    })

    describe('when the preset has no scales block', () => {
      const css = generateCSS({ ...mazUi, scales: undefined as any }, {
        prefix: 'maz',
        mode: 'light',
        darkSelectorStrategy: 'class',
        darkClass: 'dark',
      })

      it('then no rounded or shadow style vars are emitted', () => {
        expect(css).not.toMatch(/--maz-rounded-/)
        expect(css).not.toMatch(/--maz-shadow-style-/)
      })
    })
  })

  describe('given the shadow scale', () => {
    describe('when the preset ships the default shadow values', () => {
      const css = generateCSS(mazUi, {
        prefix: 'maz',
        mode: 'light',
        darkSelectorStrategy: 'class',
        darkClass: 'dark',
      })

      it('then sm/md/lg/xl/elevation shadow-style vars are emitted', () => {
        for (const key of ['sm', 'md', 'lg', 'xl', 'elevation']) {
          expect(css).toContain(`--maz-shadow-style-${key}:`)
        }
      })
    })

    describe('when a shadow entry is empty', () => {
      const css = generateCSS(
        {
          ...mazUi,
          scales: {
            ...mazUi.scales,
            shadow: { ...mazUi.scales.shadow, sm: '' },
          },
        } as any,
        {
          prefix: 'maz',
          mode: 'light',
          darkSelectorStrategy: 'class',
          darkClass: 'dark',
        },
      )

      it('then the empty shadow is skipped', () => {
        expect(css).not.toContain('--maz-shadow-style-sm:')
        expect(css).toContain('--maz-shadow-style-md:')
      })
    })
  })

  describe('given typography', () => {
    describe('when generating CSS', () => {
      const css = generateCSS(mazUi, {
        prefix: 'maz',
        mode: 'light',
        darkSelectorStrategy: 'class',
        darkClass: 'dark',
      })

      it('then no fontSize scale is emitted', () => {
        expect(css).not.toMatch(/--maz-text-(?:mini|xs|sm|md|lg|xl):/)
      })
    })
  })

  describe('given renamed color tokens', () => {
    describe('when generating CSS', () => {
      const css = generateCSS(mazUi, {
        prefix: 'maz',
        mode: 'both',
        darkSelectorStrategy: 'class',
        darkClass: 'dark',
      })

      it('then --maz-surface and --maz-divider are emitted', () => {
        expect(css).toContain('--maz-surface:')
        expect(css).toContain('--maz-divider:')
      })

      it('then --maz-background is never emitted', () => {
        expect(css).not.toMatch(/--maz-background\b/)
      })

      it('then --maz-border: (the color) is never emitted, only --maz-border-width:', () => {
        expect(css).not.toMatch(/--maz-border:[^-]/)
        expect(css).toContain('--maz-border-width:')
      })
    })
  })

  describe('given system colors', () => {
    describe('when two roles share a keyword and another role has its own', () => {
      const preset = {
        ...mazUi,
        systemColors: {
          primary: '-apple-system-control-accent',
          accent: '-apple-system-control-accent',
          foreground: '-apple-system-label',
        },
      }
      const css = generateCSS(preset, {
        prefix: 'maz',
        mode: 'both',
        darkSelectorStrategy: 'class',
        darkClass: 'dark',
      })

      it('then the preset colors stay the fallback', () => {
        expect(css).toContain(`--maz-primary: light-dark(${mazUi.colors.light.primary}, ${mazUi.colors.dark.primary});`)
      })

      it('then one @supports block groups the roles of each keyword', () => {
        expect(css).toContain('@supports (color: -apple-system-control-accent) {\n    :root {\n      --maz-primary: -apple-system-control-accent;\n      --maz-accent: -apple-system-control-accent;\n    }\n  }')
        expect(css).toContain('@supports (color: -apple-system-label) {\n    :root {\n      --maz-foreground: -apple-system-label;\n    }\n  }')
      })

      it('then the system colors come after the preset colors', () => {
        expect(css.indexOf('@supports')).toBeGreaterThan(css.indexOf('--maz-primary: light-dark('))
      })
    })

    describe('when the preset has no system colors', () => {
      it('then no @supports block is emitted', () => {
        const css = generateCSS(mazUi, {
          prefix: 'maz',
          mode: 'both',
          darkSelectorStrategy: 'class',
          darkClass: 'dark',
        })

        expect(css).not.toContain('@supports')
      })
    })

    describe('when a role has no keyword', () => {
      it('then only the roles with a keyword are emitted', () => {
        const css = generateCSS({
          ...mazUi,
          systemColors: {
            primary: undefined,
            foreground: '-apple-system-label',
          },
        }, {
          prefix: 'maz',
          mode: 'both',
          darkSelectorStrategy: 'class',
          darkClass: 'dark',
        })

        expect(css).toContain('@supports (color: -apple-system-label) {\n    :root {\n      --maz-foreground: -apple-system-label;\n    }\n  }')
        expect(css).not.toContain('--maz-primary: undefined')
      })
    })
  })

  describe('given the glass material', () => {
    describe('when components.glass is set and mode=both', () => {
      const preset = {
        ...mazUi,
        components: {
          glass: {
            bg: { light: 'rgb(255 255 255 / 0.7)', dark: 'rgb(40 40 40 / 0.6)' },
            border: { light: 'rgb(0 0 0 / 0.08)' },
            blur: '20px' as const,
            saturate: '1.5',
          },
        },
      }
      const css = generateCSS(preset, {
        prefix: 'maz',
        mode: 'both',
        darkSelectorStrategy: 'class',
        darkClass: 'dark',
      })

      it('then --maz-glass-bg is wrapped in light-dark()', () => {
        expect(css).toContain('--maz-glass-bg: light-dark(rgb(255 255 255 / 0.7), rgb(40 40 40 / 0.6));')
      })

      it('then --maz-glass-border reuses its only value for both modes', () => {
        expect(css).toContain('--maz-glass-border: rgb(0 0 0 / 0.08);')
      })

      it('then the blur and the saturation are emitted', () => {
        expect(css).toContain('--maz-glass-blur: 20px;')
        expect(css).toContain('--maz-glass-saturate: 1.5;')
      })
    })

    describe('when components.glass is not set', () => {
      it('then no glass variable is emitted', () => {
        const css = generateCSS(mazUi, {
          prefix: 'maz',
          mode: 'both',
          darkSelectorStrategy: 'class',
          darkClass: 'dark',
        })

        expect(css).not.toContain('--maz-glass')
      })
    })
  })

  describe('given per-component bg vars', () => {
    describe('when components.container.bg and components.input.bg are set and mode=both', () => {
      const preset = {
        ...mazUi,
        components: {
          container: {
            bg: { light: 'oklch(0.9 0 0)', dark: 'oklch(0.3 0 0)' },
          },
          input: {
            bg: { light: 'oklch(0.95 0 0)', dark: 'oklch(0.25 0 0)' },
          },
        },
      }
      const css = generateCSS(preset, {
        prefix: 'maz',
        mode: 'both',
        darkSelectorStrategy: 'class',
        darkClass: 'dark',
      })

      it('then --maz-container-bg is wrapped in light-dark()', () => {
        expect(css).toContain('--maz-container-bg: light-dark(oklch(0.9 0 0), oklch(0.3 0 0));')
      })

      it('then --maz-input-bg is wrapped in light-dark()', () => {
        expect(css).toContain('--maz-input-bg: light-dark(oklch(0.95 0 0), oklch(0.25 0 0));')
      })
    })

    describe('when mode=light only and component bg is set per-mode', () => {
      const preset = {
        ...mazUi,
        components: {
          container: {
            bg: { light: 'oklch(0.9 0 0)', dark: 'oklch(0.3 0 0)' },
          },
          input: {
            bg: { light: 'oklch(0.95 0 0)', dark: 'oklch(0.25 0 0)' },
          },
        },
      }
      const css = generateCSS(preset, {
        prefix: 'maz',
        mode: 'light',
        darkSelectorStrategy: 'class',
        darkClass: 'dark',
      })

      it('then --maz-container-bg uses only the light value', () => {
        expect(css).toContain('--maz-container-bg: oklch(0.9 0 0);')
        expect(css).not.toContain('light-dark(')
      })

      it('then --maz-input-bg uses only the light value', () => {
        expect(css).toContain('--maz-input-bg: oklch(0.95 0 0);')
      })
    })

    describe('when mode=dark only and component bg is set per-mode', () => {
      const preset = {
        ...mazUi,
        components: {
          container: {
            bg: { light: 'oklch(0.9 0 0)', dark: 'oklch(0.3 0 0)' },
          },
          input: {
            bg: { light: 'oklch(0.95 0 0)', dark: 'oklch(0.25 0 0)' },
          },
        },
      }
      const css = generateCSS(preset, {
        prefix: 'maz',
        mode: 'dark',
        darkSelectorStrategy: 'class',
        darkClass: 'dark',
      })

      it('then --maz-container-bg uses only the dark value', () => {
        expect(css).toContain('--maz-container-bg: oklch(0.3 0 0);')
      })

      it('then --maz-input-bg uses only the dark value', () => {
        expect(css).toContain('--maz-input-bg: oklch(0.25 0 0);')
      })
    })

    describe('when mode=light only and component bg has only the dark side', () => {
      const preset = {
        ...mazUi,
        components: {
          container: {
            bg: { dark: 'oklch(0.3 0 0)' } as any,
          },
        },
      }
      const css = generateCSS(preset, {
        prefix: 'maz',
        mode: 'light',
        darkSelectorStrategy: 'class',
        darkClass: 'dark',
      })

      it('then no container-bg variable is emitted', () => {
        expect(css).not.toContain('--maz-container-bg:')
      })
    })

    describe('when mode=dark only and component bg has only the light side', () => {
      const preset = {
        ...mazUi,
        components: {
          container: {
            bg: { light: 'oklch(0.9 0 0)' } as any,
          },
        },
      }
      const css = generateCSS(preset, {
        prefix: 'maz',
        mode: 'dark',
        darkSelectorStrategy: 'class',
        darkClass: 'dark',
      })

      it('then no container-bg variable is emitted', () => {
        expect(css).not.toContain('--maz-container-bg:')
      })
    })

    describe('when components.container.bg.light equals bg.dark and mode=both', () => {
      const preset = {
        ...mazUi,
        components: {
          container: {
            bg: { light: 'var(--maz-surface)', dark: 'var(--maz-surface)' },
          },
        },
      }
      const css = generateCSS(preset, {
        prefix: 'maz',
        mode: 'both',
        darkSelectorStrategy: 'class',
        darkClass: 'dark',
        lightClass: 'light',
      })

      it('then it emits the value directly without light-dark wrapping', () => {
        expect(css).toContain('--maz-container-bg: var(--maz-surface);')
        expect(css).not.toMatch(/--maz-container-bg: light-dark\(/)
      })
    })

    describe('when components.container.bg has neither light nor dark and mode=both', () => {
      const preset = {
        ...mazUi,
        components: {
          container: { bg: {} as any },
        },
      }
      const css = generateCSS(preset, {
        prefix: 'maz',
        mode: 'both',
        darkSelectorStrategy: 'class',
        darkClass: 'dark',
        lightClass: 'light',
      })

      it('then no container-bg variable is emitted', () => {
        expect(css).not.toContain('--maz-container-bg:')
      })
    })

    describe('when components.btn.font-weight is provided', () => {
      const preset = {
        ...mazUi,
        components: {
          btn: { 'font-weight': '600' },
        },
      }
      const css = generateCSS(preset, {
        prefix: 'maz',
        mode: 'light',
        darkSelectorStrategy: 'class',
        darkClass: 'dark',
      })

      it('then --maz-btn-font-weight is emitted', () => {
        expect(css).toContain('--maz-btn-font-weight: 600')
      })
    })

    describe('when components.dialog max-width and min-width are provided', () => {
      const preset = {
        ...mazUi,
        components: {
          dialog: { 'max-width': '40rem', 'min-width': '30rem' } as any,
        },
      }
      const css = generateCSS(preset, {
        prefix: 'maz',
        mode: 'both',
        darkSelectorStrategy: 'class',
        darkClass: 'dark',
      })

      it('then --maz-dialog-max-width is emitted', () => {
        expect(css).toContain('--maz-dialog-max-width: 40rem;')
      })

      it('then --maz-dialog-min-width is emitted', () => {
        expect(css).toContain('--maz-dialog-min-width: 30rem;')
      })

      it('then the dialog vars are not wrapped per-mode', () => {
        expect(css).not.toContain('--maz-dialog-max-width: light-dark(')
      })
    })

    describe('when components.dialog has only max-width', () => {
      const preset = {
        ...mazUi,
        components: {
          dialog: { 'max-width': '50rem' } as any,
        },
      }
      const css = generateCSS(preset, {
        prefix: 'maz',
        mode: 'light',
        darkSelectorStrategy: 'class',
        darkClass: 'dark',
      })

      it('then only --maz-dialog-max-width is emitted', () => {
        expect(css).toContain('--maz-dialog-max-width: 50rem;')
        expect(css).not.toContain('--maz-dialog-min-width:')
      })
    })

    describe('when components is provided without dialog sizing', () => {
      const preset = {
        ...mazUi,
        components: {
          btn: { 'font-weight': '500' },
        },
      }
      const css = generateCSS(preset, {
        prefix: 'maz',
        mode: 'light',
        darkSelectorStrategy: 'class',
        darkClass: 'dark',
      })

      it('then no dialog vars are emitted', () => {
        expect(css).not.toContain('--maz-dialog-max-width:')
        expect(css).not.toContain('--maz-dialog-min-width:')
      })
    })

    describe('when components is provided without container or input bg', () => {
      const preset = {
        ...mazUi,
        components: {
          btn: { 'font-weight': '700' },
        },
      }
      const css = generateCSS(preset, {
        prefix: 'maz',
        mode: 'light',
        darkSelectorStrategy: 'class',
        darkClass: 'dark',
      })

      it('then only the available component vars are emitted', () => {
        expect(css).toContain('--maz-btn-font-weight: 700')
        expect(css).not.toContain('--maz-container-bg:')
        expect(css).not.toContain('--maz-input-bg:')
      })
    })

    describe('when the preset has no components block at all', () => {
      const preset = { ...mazUi, components: undefined as any }
      const css = generateCSS(preset, {
        prefix: 'maz',
        mode: 'light',
        darkSelectorStrategy: 'class',
        darkClass: 'dark',
      })

      it('then no component vars are emitted', () => {
        expect(css).not.toContain('--maz-btn-font-weight')
        expect(css).not.toContain('--maz-container-bg:')
        expect(css).not.toContain('--maz-input-bg:')
      })
    })
  })

  describe('given no prefix is provided', () => {
    describe('when generateCSS is called without options.prefix', () => {
      const css = generateCSS(mazUi, {
        mode: 'light',
        darkSelectorStrategy: 'class',
        darkClass: 'dark',
      })

      it('then it defaults the prefix to "maz"', () => {
        expect(css).toContain('--maz-primary:')
      })
    })
  })

  describe('given a preset where dark side has a missing color and mode=dark', () => {
    describe('when --maz-key is emitted in dark mode and dark color is undefined', () => {
      const preset = {
        ...mazUi,
        colors: {
          ...mazUi.colors,
          dark: { ...mazUi.colors.dark, primary: undefined as any },
        },
      }
      const css = generateCSS(preset, {
        prefix: 'maz',
        mode: 'dark',
        darkSelectorStrategy: 'class',
        darkClass: 'dark',
      })

      it('then it falls back to the light value', () => {
        expect(css).toContain(`--maz-primary: ${mazUi.colors.light.primary};`)
      })
    })

    describe('when --maz-key is emitted in mode=both and dark color is undefined', () => {
      const preset = {
        ...mazUi,
        colors: {
          ...mazUi.colors,
          dark: { ...mazUi.colors.dark, accent: undefined as any },
        },
      }
      const css = generateCSS(preset, {
        prefix: 'maz',
        mode: 'both',
        darkSelectorStrategy: 'class',
        darkClass: 'dark',
      })

      it('then light-dark falls back to the light value on the dark side', () => {
        expect(css).toContain(`--maz-accent: light-dark(${mazUi.colors.light.accent}, ${mazUi.colors.light.accent});`)
      })
    })
  })

  describe('given a preset with no shadow scales', () => {
    describe('when scales has no shadow block', () => {
      const preset = {
        ...mazUi,
        scales: { rounded: mazUi.scales.rounded } as any,
      }
      const css = generateCSS(preset, {
        prefix: 'maz',
        mode: 'light',
        darkSelectorStrategy: 'class',
        darkClass: 'dark',
      })

      it('then no shadow-style vars are emitted', () => {
        expect(css).not.toMatch(/--maz-shadow-style-/)
      })
    })
  })

  describe('given a preset with only one side of component bg defined', () => {
    describe('when mode=both and container.bg.light is set but bg.dark is missing', () => {
      const preset = {
        ...mazUi,
        components: {
          container: {
            bg: { light: 'oklch(0.9 0 0)' },
          },
        },
      }
      const css = generateCSS(preset, {
        prefix: 'maz',
        mode: 'both',
        darkSelectorStrategy: 'class',
        darkClass: 'dark',
      })

      it('then the short-circuit emits the light value directly (light === dark via fallback)', () => {
        expect(css).toContain('--maz-container-bg: oklch(0.9 0 0);')
      })
    })

    describe('when mode=both and container.bg.dark is set but bg.light is missing', () => {
      const preset = {
        ...mazUi,
        components: {
          container: {
            bg: { dark: 'oklch(0.3 0 0)' },
          },
        },
      }
      const css = generateCSS(preset, {
        prefix: 'maz',
        mode: 'both',
        darkSelectorStrategy: 'class',
        darkClass: 'dark',
      })

      it('then the short-circuit emits the dark value directly (light === dark via fallback)', () => {
        expect(css).toContain('--maz-container-bg: oklch(0.3 0 0);')
      })
    })
  })

  describe('given a preset with a falsy color value on the light side', () => {
    describe('when a key is explicitly set to undefined', () => {
      const preset = {
        ...mazUi,
        colors: {
          ...mazUi.colors,
          light: { ...mazUi.colors.light, primary: undefined as any },
        },
      }
      const css = generateCSS(preset, {
        prefix: 'maz',
        mode: 'both',
        darkSelectorStrategy: 'class',
        darkClass: 'dark',
      })

      it('then the falsy key is skipped (no --maz-primary line)', () => {
        expect(css).not.toMatch(/--maz-primary:\s/)
      })
    })
  })

  describe('given legacy HSL color input', () => {
    describe('when a raw HSL channel string is provided', () => {
      const preset = {
        ...mazUi,
        colors: {
          ...mazUi.colors,
          light: { ...mazUi.colors.light, primary: '210 100% 50%' as any },
        },
      }
      const css = generateCSS(preset, {
        prefix: 'maz',
        mode: 'light',
        darkSelectorStrategy: 'class',
        darkClass: 'dark',
      })

      it('then the raw HSL is wrapped in hsl()', () => {
        expect(css).toContain('--maz-primary: hsl(210 100% 50%);')
      })
    })
  })

  describe('given hex color input', () => {
    describe('when a hex color is provided', () => {
      const preset = {
        ...mazUi,
        colors: {
          ...mazUi.colors,
          light: { ...mazUi.colors.light, primary: '#ff00ff' },
          dark: { ...mazUi.colors.dark, primary: '#00ffff' },
        },
      }
      const css = generateCSS(preset, {
        prefix: 'maz',
        mode: 'light',
        darkSelectorStrategy: 'class',
        darkClass: 'dark',
      })

      it('then the hex value is emitted as-is', () => {
        expect(css).toContain('--maz-primary: #ff00ff;')
      })
    })
  })

  describe('given a falsy base color', () => {
    describe('when one color entry is empty', () => {
      const preset = {
        ...mazUi,
        colors: {
          ...mazUi.colors,
          light: { ...mazUi.colors.light, accent: '' as any },
        },
      }
      const css = generateCSS(preset, {
        prefix: 'maz',
        mode: 'light',
        darkSelectorStrategy: 'class',
        darkClass: 'dark',
      })

      it('then the falsy color is skipped and other colors are emitted', () => {
        expect(css).not.toMatch(/--maz-accent:\s/)
        expect(css).toContain('--maz-primary:')
      })
    })
  })

  describe('given no @property blocks ever emitted', () => {
    const css = generateCSS(mazUi, {
      prefix: 'maz',
      mode: 'both',
      darkSelectorStrategy: 'class',
      darkClass: 'dark',
    })

    it('then no @property blocks are emitted', () => {
      expect(css).not.toContain('@property --maz-')
    })

    it('then no transition rule is emitted', () => {
      expect(css).not.toMatch(/transition:\s*--maz-/)
    })
  })
})

function withoutAdoptedSheets(run: () => void) {
  const descriptor = Object.getOwnPropertyDescriptor(Document.prototype, 'adoptedStyleSheets')!
  // @ts-expect-error - removed to emulate a browser without adopted sheets
  delete Document.prototype.adoptedStyleSheets
  try {
    run()
  }
  finally {
    Object.defineProperty(Document.prototype, 'adoptedStyleSheets', descriptor)
  }
}

function adoptedCss(): string[] {
  return document.adoptedStyleSheets.map(sheet => [...sheet.cssRules].map(rule => rule.cssText).join(''))
}

describe('given injectCSS function', () => {
  afterEach(() => {
    removeCSS(CSS_ID)
    document.querySelectorAll('style').forEach(el => el.remove())
    vi.mocked(isServer).mockReturnValue(false)
  })

  describe('when running on the server', () => {
    it('then it returns early without touching the DOM', () => {
      vi.mocked(isServer).mockReturnValue(true)
      const initialChildren = document.head.children.length

      injectCSS(CSS_ID, ':root { --test: 1; }')

      expect(document.head.children).toHaveLength(initialChildren)
      expect(document.adoptedStyleSheets).toHaveLength(0)
    })
  })

  describe('when no style element exists', () => {
    it('then the CSS goes in a sheet adopted by the document, without a style element', () => {
      injectCSS(CSS_ID, ':root { --test: 1; }')

      expect(document.querySelector(`#${CSS_ID}`)).toBeNull()
      expect(adoptedCss()).toEqual([':root { --test: 1; }'])
    })
  })

  describe('when the server rendered a style element with the same CSS', () => {
    it('then it keeps the element untouched and adopts no sheet', () => {
      const style = document.createElement('style')
      style.id = CSS_ID
      style.textContent = ':root { --test: 1; }'
      document.head.appendChild(style)
      const observer = new MutationObserver(() => {})
      observer.observe(style, { childList: true, characterData: true, subtree: true })

      injectCSS(CSS_ID, ':root { --test: 1; }')

      expect(observer.takeRecords()).toHaveLength(0)
      expect(style.isConnected).toBe(true)
      expect(document.adoptedStyleSheets).toHaveLength(0)
      observer.disconnect()
    })
  })

  describe('when the server rendered a style element with another CSS', () => {
    it('then the adopted sheet replaces the element', () => {
      const style = document.createElement('style')
      style.id = CSS_ID
      style.textContent = ':root { --old: 1; }'
      document.head.appendChild(style)

      injectCSS(CSS_ID, ':root { --new: 1; }')

      expect(document.querySelector(`#${CSS_ID}`)).toBeNull()
      expect(adoptedCss()).toEqual([':root { --new: 1; }'])
    })
  })

  describe('when the CSS is injected again', () => {
    it('then it updates the same adopted sheet', () => {
      injectCSS(CSS_ID, ':root { --a: 1; }')
      injectCSS(CSS_ID, ':root { --b: 1; }')
      injectCSS(CSS_ID, ':root { --b: 1; }')

      expect(adoptedCss()).toEqual([':root { --b: 1; }'])
    })
  })

  describe('when multiple style elements with the same id exist', () => {
    it('then it removes the duplicates', () => {
      for (let i = 0; i < 3; i++) {
        const style = document.createElement('style')
        style.id = CSS_ID
        style.textContent = 'a { color: red; }'
        document.head.appendChild(style)
      }

      injectCSS(CSS_ID, 'a { color: red; }')

      expect(document.querySelectorAll(`#${CSS_ID}`)).toHaveLength(1)
    })
  })

  describe('when the browser has no adopted sheets', () => {
    it('then it creates a style element, then updates it', () => {
      withoutAdoptedSheets(() => {
        injectCSS(CSS_ID, ':root { --test: 1; }')
        injectCSS(CSS_ID, ':root { --test: 2; }')
      })

      const elements = document.querySelectorAll(`#${CSS_ID}`)
      expect(elements).toHaveLength(1)
      expect(elements[0]!.textContent).toBe(':root { --test: 2; }')
    })
  })
})

describe('given removeCSS function', () => {
  afterEach(() => {
    removeCSS(CSS_ID)
    document.querySelectorAll('style').forEach(el => el.remove())
    vi.mocked(isServer).mockReturnValue(false)
  })

  describe('when running on the server', () => {
    it('then it returns early without touching the DOM', () => {
      const style = document.createElement('style')
      style.id = CSS_ID
      document.head.appendChild(style)

      vi.mocked(isServer).mockReturnValue(true)

      removeCSS(CSS_ID)

      expect(document.querySelector(`#${CSS_ID}`)).not.toBeNull()
    })
  })

  describe('when the CSS is in an adopted sheet', () => {
    it('then it removes the sheet from the document', () => {
      injectCSS(CSS_ID, ':root { --test: 1; }')

      removeCSS(CSS_ID)

      expect(document.adoptedStyleSheets).toHaveLength(0)
    })
  })

  describe('when style element exists', () => {
    it('then it removes the style element', () => {
      const style = document.createElement('style')
      style.id = CSS_ID
      document.head.appendChild(style)

      removeCSS(CSS_ID)

      expect(document.querySelector(`#${CSS_ID}`)).toBeNull()
    })
  })

  describe('when no style element exists', () => {
    it('then it does nothing', () => {
      expect(() => removeCSS(CSS_ID)).not.toThrow()
    })
  })

  describe('when multiple style elements exist', () => {
    it('then it removes all of them', () => {
      for (let i = 0; i < 3; i++) {
        const style = document.createElement('style')
        style.id = CSS_ID
        document.head.appendChild(style)
      }

      removeCSS(CSS_ID)

      expect(document.querySelectorAll(`#${CSS_ID}`)).toHaveLength(0)
    })
  })
})

describe('given a preset typography', () => {
  describe('when generating CSS', () => {
    const css = generateCSS({
      ...mazUi,
      typography: {
        'title-1': { size: '2.5rem', weight: '800', leading: '', style: 'italic' },
        'caption': { color: 'var(--maz-foreground)' },
        'body': undefined,
      },
    }, {
      prefix: 'maz',
      mode: 'both',
      darkSelectorStrategy: 'class',
      darkClass: 'dark',
    })

    it('then emits one variable per level and key that is set', () => {
      expect(css).toContain('--maz-typography-title-1-size: 2.5rem;')
      expect(css).toContain('--maz-typography-title-1-weight: 800;')
      expect(css).toContain('--maz-typography-title-1-style: italic;')
      expect(css).toContain('--maz-typography-caption-color: var(--maz-foreground);')
      expect(css).not.toContain('--maz-typography-title-1-leading')
      expect(css).not.toContain('--maz-typography-body-')
    })
  })

  describe('when the preset has no typography', () => {
    it('then no typography variable is emitted', () => {
      const css = generateCSS({ ...mazUi, typography: undefined }, {
        prefix: 'maz',
        mode: 'both',
        darkSelectorStrategy: 'class',
        darkClass: 'dark',
      })

      expect(css).not.toContain('--maz-typography-')
    })
  })
})
