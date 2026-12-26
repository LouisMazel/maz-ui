# Change Log

## v5.9.0-beta.18 (2026-12-26)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.9.0-beta.17...v5.9.0-beta.18)

No relevant changes since last release

## v5.9.0-beta.17 (2026-12-26)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.9.0-beta.16...v5.9.0-beta.17)

No relevant changes since last release

## v5.9.0-beta.16 (2026-12-26)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.9.0-beta.15...v5.9.0-beta.16)

No relevant changes since last release

## v5.9.0-beta.15 (2026-12-24)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.9.0-beta.14...v5.9.0-beta.15)

No relevant changes since last release

## v5.9.0-beta.14 (2026-12-23)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.9.0-beta.13...v5.9.0-beta.14)

No relevant changes since last release

## v5.9.0-beta.13 (2026-12-23)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.9.0-beta.12...v5.9.0-beta.13)

No relevant changes since last release

## v5.9.0-beta.12 (2026-12-21)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.9.0-beta.11...v5.9.0-beta.12)

No relevant changes since last release

## v5.9.0-beta.11 (2026-12-21)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.9.0-beta.10...v5.9.0-beta.11)

No relevant changes since last release

## v5.9.0-beta.10 (2026-12-16)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.9.0-beta.9...v5.9.0-beta.10)

No relevant changes since last release

## v5.9.0-beta.9 (2026-12-15)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.9.0-beta.8...v5.9.0-beta.9)

### 🚀 Features

- **themes:** Feedbacks of Throw and exit of the sliding panels ([#1797](https://github.com/LouisMazel/maz-ui/pull/1797))

  The `typography` block of a preset takes a `style` per level (`'title-1': { style: 'italic' }`), written as `--maz-typography-<level>-style`.

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v5.9.0-beta.8 (2026-12-14)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.9.0-beta.7...v5.9.0-beta.8)

No relevant changes since last release

## v5.9.0-beta.7 (2026-12-08)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.9.0-beta.6...v5.9.0-beta.7)

No relevant changes since last release

## v5.9.0-beta.6 (2026-12-04)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.9.0-beta.5...v5.9.0-beta.6)

### 🩹 Fixes

- **themes:** Lighter and faster maz-ui (purge, theme, lazy loading, short class names) ([#1781](https://github.com/LouisMazel/maz-ui/pull/1781))

  - The plugin keeps the `<style>` of the theme rendered by the server (SSR, `@maz-ui/nuxt`) when its CSS is the same: the page is no longer restyled at startup.
  - The CSS of the theme applied in the browser goes in a stylesheet adopted by the document: a strict CSP allows it, `style-src` needs no `'unsafe-inline'`. See [Strict Content Security Policy](https://maz-ui.com/ecosystem/themes#strict-content-security-policy).

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v5.9.0-beta.5 (2026-12-01)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.9.0-beta.4...v5.9.0-beta.5)

### 🩹 Fixes

- **themes:** Apply the `colorMode` option before the first paint ([5b318fcb1](https://github.com/LouisMazel/maz-ui/commit/5b318fcb1))

  With `colorMode: 'dark'` or `'light'`, a visitor who has not chosen a color mode gets this mode: the blocking script no longer replaces it with the system preference, which also broke the hydration. `auto` still follows the system.

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v5.9.0-beta.4 (2026-11-29)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.9.0-beta.3...v5.9.0-beta.4)

No relevant changes since last release

## v5.9.0-beta.3 (2026-11-29)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.9.0-beta.2...v5.9.0-beta.3)

No relevant changes since last release

## v5.9.0-beta.2 (2026-11-29)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.9.0-beta.1...v5.9.0-beta.2)

No relevant changes since last release

## v5.9.0-beta.1 (2026-11-28)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.9.0-beta.0...v5.9.0-beta.1)

### 🚀 Features

- **themes:** Add a focus ring, shadows per color mode and a neutral color ([ab58049f6](https://github.com/LouisMazel/maz-ui/commit/ab58049f6))

  - `components.focusRing` sets the color (per mode), width and offset of the focus ring, as `--maz-focus-ring-*` variables.
  - Each entry of `scales.shadow` accepts `{ light, dark }`.
  - The optional `neutral` and `neutral-foreground` colors give the grey push button of the `macos`, `windows` and `linux` presets (`MazBtn color="neutral"`).

- **themes:** Give every preset a neutral color, in light and dark mode ([1341b54a7](https://github.com/LouisMazel/maz-ui/commit/1341b54a7))

  Every built-in preset sets `neutral` and `neutral-foreground`: the measured grey of the push buttons on `macos`, `windows` and `linux`, a grey a bit darker than the page (light) or lighter than the cards (dark) on the others. A custom preset without them gets a grey mixed from `surface` and `foreground`, so `--maz-neutral` always exists.

  `resolvePreset` reads `color-mix()` and gives the `neutral` scale.

- **themes:** Add the instant, slower, scale, spring and bounce motion tokens ([145660876](https://github.com/LouisMazel/maz-ui/commit/145660876))

  Every preset gets `motion-instant` (press, hover), `motion-slower` (large transitions), `motion-scale` (multiplies every duration) and two springs, `easing-spring` (no bounce) and `easing-bounce` (a small bounce), bridged to Tailwind as `duration-(--duration-instant)`, `ease-spring` and `ease-bounce`. The presets keep their own fast, normal and slow durations.

  Build your own springs with `springEasing({ stiffness, damping })` of `@maz-ui/themes/utils`, which returns a CSS `linear()` easing. The `easing-in-out` of the `maz-ui` preset is now a real in-out curve.

- **themes:** Make the shadows of the presets visible in dark mode ([73c35d648](https://github.com/LouisMazel/maz-ui/commit/73c35d648))

  The shadows of the `maz-ui`, `ocean`, `nova`, `obsidian` and `folio` presets were black at 5 to 10% in dark mode too, invisible on a dark background. In dark mode they are now deeper, and the large ones get a hairline light edge. The light shadows do not change.

- **themes:** Add the focus-border-width token, 2px by default ([6ec9ca8a5](https://github.com/LouisMazel/maz-ui/commit/6ec9ca8a5))
- **themes:** Add three elevation levels to every preset, readable in dark mode ([803aace54](https://github.com/LouisMazel/maz-ui/commit/803aace54))

### 🩹 Fixes

- **themes:** Align the macos, windows and linux presets with the official platform values ([6c3224995](https://github.com/LouisMazel/maz-ui/commit/6c3224995))

  - macos: neutral grays and colors measured on macOS 26 (window #1e1e1e, label and separator flattened), #007aff accent in both modes, the macOS 26 purple, red, teal, green and orange, regular weight titles on the macOS text style scale, larger lg and 3xl radii. `primary` is no longer a system color: browsers and WebKit views always return a fixed blue for the user accent, override `primary` to follow it. `muted` stays AA and no longer follows the system secondary label.
  - linux: colors of libadwaita 1.8 (the computed standalone steps of the accent and status colors), 11pt body (14.67px), 9px controls and 12px cards.
  - windows: Fluent 2 purple, magenta and teal, muted and divider of WinUI in dark mode.

### 🧪 Tests

- **themes:** Lower the branches coverage threshold to 99 and drop autoUpdate ([7ca11611e](https://github.com/LouisMazel/maz-ui/commit/7ca11611e))

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v5.9.0-beta.0 (2026-11-24)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.8.1...v5.9.0-beta.0)

No relevant changes since last release

## v5.8.1 (2026-11-21)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.8.0...v5.8.1)

No relevant changes since last release

## v5.8.0 (2026-11-20)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.7.0...v5.8.0)

### 🩹 Fixes

- **ecosystem:** Emit extensioned relative imports in published declarations ([30c9bb6f1](https://github.com/LouisMazel/maz-ui/commit/30c9bb6f1))
- **ecosystem:** Resolve the published types in node16 and nodenext ([88f7cd83c](https://github.com/LouisMazel/maz-ui/commit/88f7cd83c))

  The declarations of `maz-ui`, `@maz-ui/utils`, `@maz-ui/themes` and `@maz-ui/translations` are now `.d.mts` files whose relative imports carry their extension: with `moduleResolution` `node16` or `nodenext`, the re-exports resolve to their real types instead of missing exports or `any`.

### 💅 Refactors

- **ecosystem:** Move the declaration extension helper into @maz-ui/vite-config ([4ddc0212b](https://github.com/LouisMazel/maz-ui/commit/4ddc0212b))

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))
- Abderrahmane Messaadi <abderrahmane8@yandex.com>

## v5.8.0-beta.2 (2026-11-19)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.8.0-beta.1...v5.8.0-beta.2)

No relevant changes since last release

## v5.8.0-beta.1 (2026-11-19)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.8.0-beta.0...v5.8.0-beta.1)

No relevant changes since last release

## v5.8.0-beta.0 (2026-11-19)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.7.0...v5.8.0-beta.0)

### 🩹 Fixes

- **ecosystem:** Emit extensioned relative imports in published declarations ([30c9bb6f1](https://github.com/LouisMazel/maz-ui/commit/30c9bb6f1))
- **ecosystem:** Resolve the published types in node16 and nodenext ([88f7cd83c](https://github.com/LouisMazel/maz-ui/commit/88f7cd83c))

  The declarations of `maz-ui`, `@maz-ui/utils`, `@maz-ui/themes` and `@maz-ui/translations` are now `.d.mts` files whose relative imports carry their extension: with `moduleResolution` `node16` or `nodenext`, the re-exports resolve to their real types instead of missing exports or `any`.

### 💅 Refactors

- **ecosystem:** Move the declaration extension helper into @maz-ui/vite-config ([4ddc0212b](https://github.com/LouisMazel/maz-ui/commit/4ddc0212b))

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))
- Abderrahmane Messaadi <abderrahmane8@yandex.com>

## v5.7.0 (2026-11-18)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.6.0...v5.7.0)

### 🚀 Features

- **themes:** Add the macos, windows and linux presets, the type scale, the glass material and the system colors ([1924acec0](https://github.com/LouisMazel/maz-ui/commit/1924acec0))

  - `macos`, `windows` and `linux` presets: the look of a native desktop app (system fonts, 13px or 14px root font size, platform colors, arrow cursor on the controls), from `@maz-ui/themes/presets` or by name with `getPreset('macos')`
  - `typography` option: the type scale by level (`display`, `title-1` to `title-4`, `body`, `label`, `caption`, `overline`, `code`...), emitted as `--maz-typography-*` variables. The bundled presets ship their own scale
  - `components.glass` option: translucent material of the floating surfaces (`bg`, `border`, `blur`, `saturate`)
  - `systemColors` option: system color keywords by role (`AccentColor`...), applied with `@supports` so the preset color stays the fallback
  - `foundation['interactive-cursor']` token: the cursor of the interactive controls (default `pointer`)
  - Preset colors accept the color keywords (`transparent`, `currentColor`, system colors), `hwb()`, `color-mix()` and `light-dark()`
  - `resolvePreset(preset)`: every color of a preset per mode, as hex and oklch, with `getContrastRatio` and `getColorDistance`

### 🔥 Performance

- **themes:** The named presets loaded from a registry the build can replace ([3609bc6a3](https://github.com/LouisMazel/maz-ui/commit/3609bc6a3))

  getPreset reads the loaders of the named presets from utils/preset-loaders, which MazUiThemePresets (@maz-ui/vite-plugin) replaces at build time to keep only the presets of the app. Loading a preset out of this list throws an error naming the option, and a maz-preset cookie that names it falls back to the configured preset with a warning.

### 🩹 Fixes

- Publish the exports without the monorepo:dev condition ([61fd61c82](https://github.com/LouisMazel/maz-ui/commit/61fd61c82))

  The published package.json no longer has the monorepo:dev condition of the monorepo, which pointed to sources that are not published.

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v5.7.0-beta.8 (2026-11-18)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.7.0-beta.7...v5.7.0-beta.8)

No relevant changes since last release

## v5.7.0-beta.7 (2026-11-18)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.7.0-beta.6...v5.7.0-beta.7)

### 🔥 Performance

- **themes:** The named presets loaded from a registry the build can replace ([3609bc6a3](https://github.com/LouisMazel/maz-ui/commit/3609bc6a3))

  getPreset reads the loaders of the named presets from utils/preset-loaders, which MazUiThemePresets (@maz-ui/vite-plugin) replaces at build time to keep only the presets of the app. Loading a preset out of this list throws an error naming the option, and a maz-preset cookie that names it falls back to the configured preset with a warning.

### 🩹 Fixes

- Publish the exports without the monorepo:dev condition ([61fd61c82](https://github.com/LouisMazel/maz-ui/commit/61fd61c82))

  The published package.json no longer has the monorepo:dev condition of the monorepo, which pointed to sources that are not published.

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v5.7.0-beta.6 (2026-11-13)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.7.0-beta.5...v5.7.0-beta.6)

No relevant changes since last release

## v5.7.0-beta.5 (2026-11-13)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.7.0-beta.4...v5.7.0-beta.5)

No relevant changes since last release

## v5.7.0-beta.4 (2026-11-13)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.7.0-beta.3...v5.7.0-beta.4)

No relevant changes since last release

## v5.7.0-beta.3 (2026-11-13)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.7.0-beta.2...v5.7.0-beta.3)

No relevant changes since last release

## v5.7.0-beta.2 (2026-11-12)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.7.0-beta.1...v5.7.0-beta.2)

No relevant changes since last release

## v5.7.0-beta.1 (2026-11-11)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.7.0-beta.0...v5.7.0-beta.1)

### 🚀 Features

- **themes:** Add the macos, windows and linux presets, the type scale, the glass material and the system colors ([1924acec0](https://github.com/LouisMazel/maz-ui/commit/1924acec0))

  - `macos`, `windows` and `linux` presets: the look of a native desktop app (system fonts, 13px or 14px root font size, platform colors, arrow cursor on the controls), from `@maz-ui/themes/presets` or by name with `getPreset('macos')`
  - `typography` option: the type scale by level (`display`, `title-1` to `title-4`, `body`, `label`, `caption`, `overline`, `code`...), emitted as `--maz-typography-*` variables. The bundled presets ship their own scale
  - `components.glass` option: translucent material of the floating surfaces (`bg`, `border`, `blur`, `saturate`)
  - `systemColors` option: system color keywords by role (`AccentColor`...), applied with `@supports` so the preset color stays the fallback
  - `foundation['interactive-cursor']` token: the cursor of the interactive controls (default `pointer`)
  - Preset colors accept the color keywords (`transparent`, `currentColor`, system colors), `hwb()`, `color-mix()` and `light-dark()`
  - `resolvePreset(preset)`: every color of a preset per mode, as hex and oklch, with `getContrastRatio` and `getColorDistance`

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v5.7.0-beta.0 (2026-11-09)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.6.0...v5.7.0-beta.0)

No relevant changes since last release

## v5.6.0 (2026-11-08)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.5.0...v5.6.0)

### 🚀 Features

- **themes:** Ship the agent docs of the package ([5e88e378c](https://github.com/LouisMazel/maz-ui/commit/5e88e378c))

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v5.5.0 (2026-11-07)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.4.0...v5.5.0)

### 🚀 Features

- **themes:** Render the theme of the user on the server and follow the theme cookies ([c26bc8cfd](https://github.com/LouisMazel/maz-ui/commit/c26bc8cfd))

  `getThemeHead()` resolves the preset and the color mode of the user from the request (cookies and `Sec-CH-Prefers-Color-Scheme` client hint) and returns the class of `<html>`, the CSS, the `color-scheme` meta and a blocking script, for any SSR or SSG server. See [server rendering](https://maz-ui.com/ecosystem/themes#server-rendering-ssr-and-ssg).

  With the Cookie Store API, a change of the `maz-color-mode` or `maz-preset` cookie (another tab, the server) applies without a reload. The color mode now lives in a single `maz-color-mode` cookie: the saved color mode is reset once.

  Also fixes the color mode when a host toggles the classes (VitePress), with the `buildtime` and `media` strategies, and `useTheme()` sharing its state between SSR requests.

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v5.4.0 (2026-11-07)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.3.0...v5.4.0)

### 🚀 Features

- **themes:** Add the folio preset ([65bef26c3](https://github.com/LouisMazel/maz-ui/commit/65bef26c3))

  Folio is an electric preset: an electric blue `primary`, a magenta `secondary` and a cyan `accent`, a violet-tinted ink and night, with Inter for the text and Fraunces for the titles. Use it with `preset: 'folio'` or `import { folio } from '@maz-ui/themes/presets/folio'`.

- **themes:** Add an opt-in perceptual color scale ([a424aebc5](https://github.com/LouisMazel/maz-ui/commit/a424aebc5))

  The `-50` to `-950` steps of the brand colors can keep their order and their hue with a very dark or very light base color, where the default scale collapses to black or white. Opt in from a preset:

  ```ts
  import { definePreset } from '@maz-ui/themes'
  import { mazUi } from '@maz-ui/themes/presets/mazUi'

  export const brand = definePreset({
    base: mazUi,
    overrides: {
      scales: { color: 'perceptual' },
    },
  })
  ```

  The default stays `relative` and the classes do not change. See [Color scales](https://maz-ui.com/ecosystem/themes#color-scales).

### 🩹 Fixes

- **themes:** Raise the contrast of the presets to WCAG AA ([13ae6abef](https://github.com/LouisMazel/maz-ui/commit/13ae6abef))

  The colors of the presets meet the WCAG AA contrast (4.5:1) against their foreground and against the surface, in light and dark mode. `primary`, `accent`, `info`, `destructive` and `muted` are a bit darker in some presets: if you override them, your values are unchanged.

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v5.3.1-beta.0 (2026-11-06)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.3.0...v5.3.1-beta.0)

No relevant changes since last release

## v5.3.0 (2026-11-06)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.2.0...v5.3.0)

### 📦 Build

- **deps:** Upgrade minor and patch dependencies ([ac04f8577](https://github.com/LouisMazel/maz-ui/commit/ac04f8577))

  - `marked` from 18.1.1 to 18.1.3 (hardening against quadratic emphasis scans and ReDoS-class backtracking)
  - `@tanstack/vue-virtual` from 3.13.47 to 3.13.52
  - `chart.js` from 4.5.1 to 4.6.1
  - `@nuxt/kit` from 4.6.2 to 4.6.4
  - `eslint-plugin-vuejs-accessibility` from 2.6.2 to 2.6.3
  - `stylelint-config-recess-order` from 7.8.2 to 7.10.0
  - `stylelint-order` from 8.1.2 to 8.1.3

- Require Node.js releases with the October 2026 security fixes ([9db85d136](https://github.com/LouisMazel/maz-ui/commit/9db85d136))

  All the published packages now declare `engines.node` as `^22.23.4 || ^24.22.1 || >=26.12.1`: the Node.js releases of October 21, 2026 fix 10 vulnerabilities, including a remote code execution in the Brotli decoder (CVE-2026-111497) and TLS hostname verification bypasses. Upgrade to Node.js 22.23.4, 24.22.1 or 26.12.1 or later. Node.js 23 and 25 are end-of-life and no longer accepted.

- **deps:** Upgrade @antfu/eslint-config to v10, nx to v24, glob to v14 and @types/node to v26 ([2364673d9](https://github.com/LouisMazel/maz-ui/commit/2364673d9))

  `@maz-ui/eslint-config` now uses `@antfu/eslint-config` v10, which adds new formatting rules: multiline ternaries, arrays and objects. Your lint may report new errors on existing code, run `eslint --fix` to apply them.

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v5.2.0 (2026-11-01)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.1.1...v5.2.0)

### 📦 Build

- **deps:** Publish the internal dependencies with caret ranges ([aa5baf40a](https://github.com/LouisMazel/maz-ui/commit/aa5baf40a))

  `workspace:*` is published as the exact version: a project that installs another version of an internal package (`@maz-ui/utils`...) gets two copies. `workspace:^` is published as `^<version>`, so the package managers deduplicate them.

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v5.2.0-beta.0 (2026-11-01)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.1.1...v5.2.0-beta.0)

### 📦 Build

- **deps:** Publish the internal dependencies with caret ranges ([4994c255c](https://github.com/LouisMazel/maz-ui/commit/4994c255c))

  `workspace:*` is published as the exact version: a project that installs another version of an internal package (`@maz-ui/utils`...) gets two copies. `workspace:^` is published as `^<version>`, so the package managers deduplicate them.

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v5.0.0 (2026-10-21)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.9.3...v5.0.0)

### 🚀 Features

- ⚠️ Maz-ui v5 — theming overhaul, RTL-native components, ~8% lighter ([b7dc0cea](https://github.com/LouisMazel/maz-ui/commit/b7dc0cea))

  Maz-UI v5 is a focused major: a theming overhaul on top of Tailwind v4,
  RTL-correct components, a lighter chart, a simpler icon API, and a one-shot
  CLI to make the upgrade itself painless.
  **Highlights**
  - **Theming, top to bottom** — OKLCh color system for perceptually uniform
    scales, honest token names (`background` → `surface`, `border` → `divider`),
    a real radius scale, a `components` block to override per-component tokens,
    the new `nova` preset, and preset persistence across reloads.
  - **Logical direction by default** — every `left`/`right` prop, slot and CSS
    hook is now `start`/`end`. Set `dir="rtl"` and components mirror correctly.
  - **Lighter chart** — `MazChart` drops `vue-chartjs`, lazy-loads `chart.js`,
    and only registers the modules the chart `type` actually needs.
  - **Simpler icons** — one `icon` prop instead of four. New
    `@maz-ui/icons/raw/*` subpath for raw SVG inlining without a Vue component.
  - **Standardized sizes** — `MazBadge` joins the rest of the library on the
    `MazSize` keyword scale.
  - **~8% lighter library bundle** thanks to the chart, icon and theming
    refactors.
  - Modern browsers required (Chromium 111+, Safari 16.4+, Firefox 128+).
    **Migration**
  - **Mechanical part:** `npx @maz-ui/upgrade ./` rewrites your code, bumps
    every `maz-ui` / `@maz-ui/*` entry in `package.json` to `^5.0.0`, and runs
    the right `pnpm`/`yarn`/`bun`/`npm install` for you.
  - **Judgment calls** (icon paths, theme preset reshape, chart animation
    default): connect [`@maz-ui/mcp`](https://maz-ui.com/guide/mcp) to your AI
    assistant and walk the guide section by section.
    **Links**
  - [Announcement](https://maz-ui.com/blog/v5)
  - [Migration guide](https://maz-ui.com/guide/migration-v5)
  - [`@maz-ui/upgrade` CLI](https://github.com/LouisMazel/maz-ui/tree/master/packages/upgrade)
  - [`@maz-ui/mcp` server](https://maz-ui.com/guide/mcp)

  > **Solo maintainer note:** v4 will receive no further support after v5
  > stable — no security fixes, no backports.

- ⚠️ Maz-ui v5 — theming overhaul, RTL-native components, ~8% lighter ([3b4b37ac](https://github.com/LouisMazel/maz-ui/commit/3b4b37ac))

  Maz-UI v5 is a focused major: a theming overhaul on top of Tailwind v4,
  RTL-correct components, a lighter chart, a simpler icon API, and a one-shot
  CLI to make the upgrade itself painless.
  **Highlights**
  - **Theming, top to bottom** — OKLCh color system for perceptually uniform
    scales, honest token names (`background` → `surface`, `border` → `divider`),
    a real radius scale, a `components` block to override per-component tokens,
    the new `nova` preset, and preset persistence across reloads.
  - **Logical direction by default** — every `left`/`right` prop, slot and CSS
    hook is now `start`/`end`. Set `dir="rtl"` and components mirror correctly.
  - **Lighter chart** — `MazChart` drops `vue-chartjs`, lazy-loads `chart.js`,
    and only registers the modules the chart `type` actually needs.
  - **Simpler icons** — one `icon` prop instead of four. New
    `@maz-ui/icons/raw/*` subpath for raw SVG inlining without a Vue component.
  - **Standardized sizes** — `MazBadge` joins the rest of the library on the
    `MazSize` keyword scale.
  - **~8% lighter library bundle** thanks to the chart, icon and theming
    refactors.
  - Modern browsers required (Chromium 111+, Safari 16.4+, Firefox 128+).
    **Migration**
  - **Mechanical part:** `npx @maz-ui/upgrade ./` rewrites your code, bumps
    every `maz-ui` / `@maz-ui/*` entry in `package.json` to `^5.0.0`, and runs
    the right `pnpm`/`yarn`/`bun`/`npm install` for you.
  - **Judgment calls** (icon paths, theme preset reshape, chart animation
    default): connect [`@maz-ui/mcp`](https://maz-ui.com/guide/mcp) to your AI
    assistant and walk the guide section by section.
    **Links**
  - [Announcement](https://maz-ui.com/blog/v5)
  - [Migration guide](https://maz-ui.com/guide/migration-v5)
  - [`@maz-ui/upgrade` CLI](https://github.com/LouisMazel/maz-ui/tree/master/packages/upgrade)
  - [`@maz-ui/mcp` server](https://maz-ui.com/guide/mcp)

  > **Solo maintainer note:** v4 will receive no further support after v5
  > stable — no security fixes, no backports.

- **maz-ui:** Inputs - top label and assistive text ([d8e6401a](https://github.com/LouisMazel/maz-ui/commit/d8e6401a))
- **@maz-ui/themes:** Modernize CSS generator with light-dark, color-scheme, color-mix ([#1572](https://github.com/LouisMazel/maz-ui/pull/1572))
- **maz-ui:** MazSidebar - close/open persistent on SSR ([cde8b931](https://github.com/LouisMazel/maz-ui/commit/cde8b931))
- Move cookie utils from themes to utils ([62766a6e](https://github.com/LouisMazel/maz-ui/commit/62766a6e))
- **@maz-ui/themes:** MazDialog - configurable max/min-width via preset ([#1594](https://github.com/LouisMazel/maz-ui/pull/1594))

  `MazDialog` width is now driven by the active theme preset, while staying
  overridable per instance through the existing `max-width` / `min-width` props.

  ## What changed
  - New `components.dialog` knobs on the preset contract (`max-width` /
    `min-width`), emitted by the CSS generator as `--maz-dialog-max-width` /
    `--maz-dialog-min-width`.
  - `MazDialog` now reads those vars with a sensible fallback:
    `var(--maz-dialog-max-width, 38rem)` / `var(--maz-dialog-min-width, 32rem)`.
  - All bundled presets ship the defaults. Values are in `rem`, so `ocean`
    (16px base) uses scaled rem (`33.25rem` / `28rem`) to keep the same rendered
    pixel width as the 14px presets (≈532px / ≈448px).
  - `mergePresets` now merges `components.dialog` (and stops dropping
    `input.top-label-font-weight`), so `definePreset` overrides are preserved.

  ## Usage

  ```ts
  import { definePreset } from '@maz-ui/themes'
  // Global default for every dialog, via the preset
  const theme = definePreset({
    base: 'maz-ui',
    overrides: {
      components: {
        dialog: { 'max-width': '48rem', 'min-width': '36rem' },
      },
    },
  })
  ```

  ```vue
  <!-- Per-instance override still wins over the preset -->
  <MazDialog v-model="open" max-width="50rem" min-width="40rem" />
  ```

### 🩹 Fixes

- Add default condition to exports for CJS resolver fallback ([3d078772](https://github.com/LouisMazel/maz-ui/commit/3d078772))
- **@maz-ui/themes:** Auto color-scheme issue ([b7d3c2ba](https://github.com/LouisMazel/maz-ui/commit/b7d3c2ba))
- **@maz-ui/themes:** Make the configured preset authoritative over a stale cookie ([dd8b4767](https://github.com/LouisMazel/maz-ui/commit/dd8b4767))

  The `maz-preset` cookie is now scoped as a `base:active` pair tied to the preset declared in config. A runtime switch is only restored when it belongs to that preset, so a stale cookie - or one written by another app on the same host - can no longer override the preset your app declares. Legacy plain-name cookies are ignored and healed.

### 💅 Refactors

- **@maz-ui/themes:** Simplify the configured preset name helper ([1f358e16](https://github.com/LouisMazel/maz-ui/commit/1f358e16))

### 📦 Build

- Upgrade dependencies ([#1583](https://github.com/LouisMazel/maz-ui/pull/1583))

  - build: upgrade dependencies
  - build: update pnpm-workspace.yaml
  - chore: add eslint-config dep to root package.json
  - build: upgrade major dependencies (#1584)

- **deps:** Upgrade dependencies ([#1639](https://github.com/LouisMazel/maz-ui/pull/1639))
- Require Node.js 22.12 or later ([8135bc29](https://github.com/LouisMazel/maz-ui/commit/8135bc29))

  All the published packages now declare `engines.node` as `>=22.12.0`. Node.js 18 and 20 are no longer supported: upgrade to Node.js 22.12 or later (24 recommended).

#### ⚠️ Breaking Changes

- ⚠️ Maz-ui v5 — theming overhaul, RTL-native components, ~8% lighter ([b7dc0cea](https://github.com/LouisMazel/maz-ui/commit/b7dc0cea))

  Maz-UI v5 is a focused major: a theming overhaul on top of Tailwind v4,
  RTL-correct components, a lighter chart, a simpler icon API, and a one-shot
  CLI to make the upgrade itself painless.
  **Highlights**
  - **Theming, top to bottom** — OKLCh color system for perceptually uniform
    scales, honest token names (`background` → `surface`, `border` → `divider`),
    a real radius scale, a `components` block to override per-component tokens,
    the new `nova` preset, and preset persistence across reloads.
  - **Logical direction by default** — every `left`/`right` prop, slot and CSS
    hook is now `start`/`end`. Set `dir="rtl"` and components mirror correctly.
  - **Lighter chart** — `MazChart` drops `vue-chartjs`, lazy-loads `chart.js`,
    and only registers the modules the chart `type` actually needs.
  - **Simpler icons** — one `icon` prop instead of four. New
    `@maz-ui/icons/raw/*` subpath for raw SVG inlining without a Vue component.
  - **Standardized sizes** — `MazBadge` joins the rest of the library on the
    `MazSize` keyword scale.
  - **~8% lighter library bundle** thanks to the chart, icon and theming
    refactors.
  - Modern browsers required (Chromium 111+, Safari 16.4+, Firefox 128+).
    **Migration**
  - **Mechanical part:** `npx @maz-ui/upgrade ./` rewrites your code, bumps
    every `maz-ui` / `@maz-ui/*` entry in `package.json` to `^5.0.0`, and runs
    the right `pnpm`/`yarn`/`bun`/`npm install` for you.
  - **Judgment calls** (icon paths, theme preset reshape, chart animation
    default): connect [`@maz-ui/mcp`](https://maz-ui.com/guide/mcp) to your AI
    assistant and walk the guide section by section.
    **Links**
  - [Announcement](https://maz-ui.com/blog/v5)
  - [Migration guide](https://maz-ui.com/guide/migration-v5)
  - [`@maz-ui/upgrade` CLI](https://github.com/LouisMazel/maz-ui/tree/master/packages/upgrade)
  - [`@maz-ui/mcp` server](https://maz-ui.com/guide/mcp)

  > **Solo maintainer note:** v4 will receive no further support after v5
  > stable — no security fixes, no backports.

- ⚠️ Maz-ui v5 — theming overhaul, RTL-native components, ~8% lighter ([3b4b37ac](https://github.com/LouisMazel/maz-ui/commit/3b4b37ac))

  Maz-UI v5 is a focused major: a theming overhaul on top of Tailwind v4,
  RTL-correct components, a lighter chart, a simpler icon API, and a one-shot
  CLI to make the upgrade itself painless.
  **Highlights**
  - **Theming, top to bottom** — OKLCh color system for perceptually uniform
    scales, honest token names (`background` → `surface`, `border` → `divider`),
    a real radius scale, a `components` block to override per-component tokens,
    the new `nova` preset, and preset persistence across reloads.
  - **Logical direction by default** — every `left`/`right` prop, slot and CSS
    hook is now `start`/`end`. Set `dir="rtl"` and components mirror correctly.
  - **Lighter chart** — `MazChart` drops `vue-chartjs`, lazy-loads `chart.js`,
    and only registers the modules the chart `type` actually needs.
  - **Simpler icons** — one `icon` prop instead of four. New
    `@maz-ui/icons/raw/*` subpath for raw SVG inlining without a Vue component.
  - **Standardized sizes** — `MazBadge` joins the rest of the library on the
    `MazSize` keyword scale.
  - **~8% lighter library bundle** thanks to the chart, icon and theming
    refactors.
  - Modern browsers required (Chromium 111+, Safari 16.4+, Firefox 128+).
    **Migration**
  - **Mechanical part:** `npx @maz-ui/upgrade ./` rewrites your code, bumps
    every `maz-ui` / `@maz-ui/*` entry in `package.json` to `^5.0.0`, and runs
    the right `pnpm`/`yarn`/`bun`/`npm install` for you.
  - **Judgment calls** (icon paths, theme preset reshape, chart animation
    default): connect [`@maz-ui/mcp`](https://maz-ui.com/guide/mcp) to your AI
    assistant and walk the guide section by section.
    **Links**
  - [Announcement](https://maz-ui.com/blog/v5)
  - [Migration guide](https://maz-ui.com/guide/migration-v5)
  - [`@maz-ui/upgrade` CLI](https://github.com/LouisMazel/maz-ui/tree/master/packages/upgrade)
  - [`@maz-ui/mcp` server](https://maz-ui.com/guide/mcp)

  > **Solo maintainer note:** v4 will receive no further support after v5
  > stable — no security fixes, no backports.

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))
- Mazel ([@LouisMazel](https://github.com/LouisMazel))
- Mazel (Loïc Mazuel) ([@LouisMazel](https://github.com/LouisMazel))

## v5.0.0-beta.46 (2026-10-05)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.0.0-beta.45...v5.0.0-beta.46)

### 🩹 Fixes

- **@maz-ui/themes:** Make the configured preset authoritative over a stale cookie ([dd8b4767](https://github.com/LouisMazel/maz-ui/commit/dd8b4767))

  The `maz-preset` cookie is now scoped as a `base:active` pair tied to the preset declared in config. A runtime switch is only restored when it belongs to that preset, so a stale cookie - or one written by another app on the same host - can no longer override the preset your app declares. Legacy plain-name cookies are ignored and healed.

### 💅 Refactors

- **@maz-ui/themes:** Simplify the configured preset name helper ([1f358e16](https://github.com/LouisMazel/maz-ui/commit/1f358e16))

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v5.0.0-beta.44 (2026-09-29)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.0.0-beta.43...v5.0.0-beta.44)

### 📦 Build

- **deps:** Upgrade dependencies ([#1639](https://github.com/LouisMazel/maz-ui/pull/1639))

### ❤️ Contributors

- Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v5.0.0-beta.39 (2026-06-22)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.0.0-beta.38...v5.0.0-beta.39)

No relevant changes since last release

## v5.0.0-beta.28 (2026-06-10)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.0.0-beta.27...v5.0.0-beta.28)

No relevant changes since last release

## v5.0.0-beta.25 (2026-06-09)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.0.0-beta.24...v5.0.0-beta.25)

### 🚀 Features

- ⚠️ Maz-ui v5 — theming overhaul, RTL-native components, ~8% lighter ([76af016e0](https://github.com/LouisMazel/maz-ui/commit/76af016e0))

  Maz-UI v5 is a focused major: a theming overhaul on top of Tailwind v4,
  RTL-correct components, a lighter chart, a simpler icon API, and a one-shot
  CLI to make the upgrade itself painless.
  **Highlights**
  - **Theming, top to bottom** — OKLCh color system for perceptually uniform
    scales, honest token names (`background` → `surface`, `border` → `divider`),
    a real radius scale, a `components` block to override per-component tokens,
    the new `nova` preset, and preset persistence across reloads.
  - **Logical direction by default** — every `left`/`right` prop, slot and CSS
    hook is now `start`/`end`. Set `dir="rtl"` and components mirror correctly.
  - **Lighter chart** — `MazChart` drops `vue-chartjs`, lazy-loads `chart.js`,
    and only registers the modules the chart `type` actually needs.
  - **Simpler icons** — one `icon` prop instead of four. New
    `@maz-ui/icons/raw/*` subpath for raw SVG inlining without a Vue component.
  - **Standardized sizes** — `MazBadge` joins the rest of the library on the
    `MazSize` keyword scale.
  - **~8% lighter library bundle** thanks to the chart, icon and theming
    refactors.
  - Modern browsers required (Chromium 111+, Safari 16.4+, Firefox 128+).
    **Migration**
  - **Mechanical part:** `npx @maz-ui/upgrade ./` rewrites your code, bumps
    every `maz-ui` / `@maz-ui/*` entry in `package.json` to `^5.0.0`, and runs
    the right `pnpm`/`yarn`/`bun`/`npm install` for you.
  - **Judgment calls** (icon paths, theme preset reshape, chart animation
    default): connect [`@maz-ui/mcp`](https://maz-ui.com/guide/mcp) to your AI
    assistant and walk the guide section by section.
    **Links**
  - [Announcement](https://maz-ui.com/blog/v5)
  - [Migration guide](https://maz-ui.com/guide/migration-v5)
  - [`@maz-ui/upgrade` CLI](https://github.com/LouisMazel/maz-ui/tree/master/packages/upgrade)
  - [`@maz-ui/mcp` server](https://maz-ui.com/guide/mcp)
    > **Solo maintainer note:** v4 will receive no further support after v5
    > stable — no security fixes, no backports.

- ⚠️ Maz-ui v5 — theming overhaul, RTL-native components, ~8% lighter ([ab834af76](https://github.com/LouisMazel/maz-ui/commit/ab834af76))

  Maz-UI v5 is a focused major: a theming overhaul on top of Tailwind v4,
  RTL-correct components, a lighter chart, a simpler icon API, and a one-shot
  CLI to make the upgrade itself painless.
  **Highlights**
  - **Theming, top to bottom** — OKLCh color system for perceptually uniform
    scales, honest token names (`background` → `surface`, `border` → `divider`),
    a real radius scale, a `components` block to override per-component tokens,
    the new `nova` preset, and preset persistence across reloads.
  - **Logical direction by default** — every `left`/`right` prop, slot and CSS
    hook is now `start`/`end`. Set `dir="rtl"` and components mirror correctly.
  - **Lighter chart** — `MazChart` drops `vue-chartjs`, lazy-loads `chart.js`,
    and only registers the modules the chart `type` actually needs.
  - **Simpler icons** — one `icon` prop instead of four. New
    `@maz-ui/icons/raw/*` subpath for raw SVG inlining without a Vue component.
  - **Standardized sizes** — `MazBadge` joins the rest of the library on the
    `MazSize` keyword scale.
  - **~8% lighter library bundle** thanks to the chart, icon and theming
    refactors.
  - Modern browsers required (Chromium 111+, Safari 16.4+, Firefox 128+).
    **Migration**
  - **Mechanical part:** `npx @maz-ui/upgrade ./` rewrites your code, bumps
    every `maz-ui` / `@maz-ui/*` entry in `package.json` to `^5.0.0`, and runs
    the right `pnpm`/`yarn`/`bun`/`npm install` for you.
  - **Judgment calls** (icon paths, theme preset reshape, chart animation
    default): connect [`@maz-ui/mcp`](https://maz-ui.com/guide/mcp) to your AI
    assistant and walk the guide section by section.
    **Links**
  - [Announcement](https://maz-ui.com/blog/v5)
  - [Migration guide](https://maz-ui.com/guide/migration-v5)
  - [`@maz-ui/upgrade` CLI](https://github.com/LouisMazel/maz-ui/tree/master/packages/upgrade)
  - [`@maz-ui/mcp` server](https://maz-ui.com/guide/mcp)
    > **Solo maintainer note:** v4 will receive no further support after v5
    > stable — no security fixes, no backports.

- **maz-ui:** Inputs - top label and assistive text ([9e659112a](https://github.com/LouisMazel/maz-ui/commit/9e659112a))
- **@maz-ui/themes:** Modernize CSS generator with light-dark, color-scheme, color-mix ([#1572](https://github.com/LouisMazel/maz-ui/pull/1572))
- **maz-ui:** MazSidebar - close/open persistent on SSR ([2cdfe37df](https://github.com/LouisMazel/maz-ui/commit/2cdfe37df))
- Move cookie utils from themes to utils ([4f711709d](https://github.com/LouisMazel/maz-ui/commit/4f711709d))
- **@maz-ui/themes:** MazDialog - configurable max/min-width via preset ([#1594](https://github.com/LouisMazel/maz-ui/pull/1594))

  `MazDialog` width is now driven by the active theme preset, while staying
  overridable per instance through the existing `max-width` / `min-width` props.

  ## What changed
  - New `components.dialog` knobs on the preset contract (`max-width` /
    `min-width`), emitted by the CSS generator as `--maz-dialog-max-width` /
    `--maz-dialog-min-width`.
  - `MazDialog` now reads those vars with a sensible fallback:
    `var(--maz-dialog-max-width, 38rem)` / `var(--maz-dialog-min-width, 32rem)`.
  - All bundled presets ship the defaults. Values are in `rem`, so `ocean`
    (16px base) uses scaled rem (`33.25rem` / `28rem`) to keep the same rendered
    pixel width as the 14px presets (≈532px / ≈448px).
  - `mergePresets` now merges `components.dialog` (and stops dropping
    `input.top-label-font-weight`), so `definePreset` overrides are preserved.

  ## Usage

  ```ts
  import { definePreset } from '@maz-ui/themes'
  // Global default for every dialog, via the preset
  const theme = definePreset({
    base: 'maz-ui',
    overrides: {
      components: {
        dialog: { 'max-width': '48rem', 'min-width': '36rem' },
      },
    },
  })
  ```

  ```vue
  <!-- Per-instance override still wins over the preset -->
  <MazDialog v-model="open" max-width="50rem" min-width="40rem" />
  ```

- ⚠️ Maz-ui v5 — theming overhaul, RTL-native components, ~8% lighter ([b7dc0cea9](https://github.com/LouisMazel/maz-ui/commit/b7dc0cea9))

  Maz-UI v5 is a focused major: a theming overhaul on top of Tailwind v4,
  RTL-correct components, a lighter chart, a simpler icon API, and a one-shot
  CLI to make the upgrade itself painless.
  **Highlights**
  - **Theming, top to bottom** — OKLCh color system for perceptually uniform
    scales, honest token names (`background` → `surface`, `border` → `divider`),
    a real radius scale, a `components` block to override per-component tokens,
    the new `nova` preset, and preset persistence across reloads.
  - **Logical direction by default** — every `left`/`right` prop, slot and CSS
    hook is now `start`/`end`. Set `dir="rtl"` and components mirror correctly.
  - **Lighter chart** — `MazChart` drops `vue-chartjs`, lazy-loads `chart.js`,
    and only registers the modules the chart `type` actually needs.
  - **Simpler icons** — one `icon` prop instead of four. New
    `@maz-ui/icons/raw/*` subpath for raw SVG inlining without a Vue component.
  - **Standardized sizes** — `MazBadge` joins the rest of the library on the
    `MazSize` keyword scale.
  - **~8% lighter library bundle** thanks to the chart, icon and theming
    refactors.
  - Modern browsers required (Chromium 111+, Safari 16.4+, Firefox 128+).
    **Migration**
  - **Mechanical part:** `npx @maz-ui/upgrade ./` rewrites your code, bumps
    every `maz-ui` / `@maz-ui/*` entry in `package.json` to `^5.0.0`, and runs
    the right `pnpm`/`yarn`/`bun`/`npm install` for you.
  - **Judgment calls** (icon paths, theme preset reshape, chart animation
    default): connect [`@maz-ui/mcp`](https://maz-ui.com/guide/mcp) to your AI
    assistant and walk the guide section by section.
    **Links**
  - [Announcement](https://maz-ui.com/blog/v5)
  - [Migration guide](https://maz-ui.com/guide/migration-v5)
  - [`@maz-ui/upgrade` CLI](https://github.com/LouisMazel/maz-ui/tree/master/packages/upgrade)
  - [`@maz-ui/mcp` server](https://maz-ui.com/guide/mcp)
    > **Solo maintainer note:** v4 will receive no further support after v5
    > stable — no security fixes, no backports.

- ⚠️ Maz-ui v5 — theming overhaul, RTL-native components, ~8% lighter ([3b4b37ac5](https://github.com/LouisMazel/maz-ui/commit/3b4b37ac5))

  Maz-UI v5 is a focused major: a theming overhaul on top of Tailwind v4,
  RTL-correct components, a lighter chart, a simpler icon API, and a one-shot
  CLI to make the upgrade itself painless.
  **Highlights**
  - **Theming, top to bottom** — OKLCh color system for perceptually uniform
    scales, honest token names (`background` → `surface`, `border` → `divider`),
    a real radius scale, a `components` block to override per-component tokens,
    the new `nova` preset, and preset persistence across reloads.
  - **Logical direction by default** — every `left`/`right` prop, slot and CSS
    hook is now `start`/`end`. Set `dir="rtl"` and components mirror correctly.
  - **Lighter chart** — `MazChart` drops `vue-chartjs`, lazy-loads `chart.js`,
    and only registers the modules the chart `type` actually needs.
  - **Simpler icons** — one `icon` prop instead of four. New
    `@maz-ui/icons/raw/*` subpath for raw SVG inlining without a Vue component.
  - **Standardized sizes** — `MazBadge` joins the rest of the library on the
    `MazSize` keyword scale.
  - **~8% lighter library bundle** thanks to the chart, icon and theming
    refactors.
  - Modern browsers required (Chromium 111+, Safari 16.4+, Firefox 128+).
    **Migration**
  - **Mechanical part:** `npx @maz-ui/upgrade ./` rewrites your code, bumps
    every `maz-ui` / `@maz-ui/*` entry in `package.json` to `^5.0.0`, and runs
    the right `pnpm`/`yarn`/`bun`/`npm install` for you.
  - **Judgment calls** (icon paths, theme preset reshape, chart animation
    default): connect [`@maz-ui/mcp`](https://maz-ui.com/guide/mcp) to your AI
    assistant and walk the guide section by section.
    **Links**
  - [Announcement](https://maz-ui.com/blog/v5)
  - [Migration guide](https://maz-ui.com/guide/migration-v5)
  - [`@maz-ui/upgrade` CLI](https://github.com/LouisMazel/maz-ui/tree/master/packages/upgrade)
  - [`@maz-ui/mcp` server](https://maz-ui.com/guide/mcp)
    > **Solo maintainer note:** v4 will receive no further support after v5
    > stable — no security fixes, no backports.

- **maz-ui:** Inputs - top label and assistive text ([d8e6401a8](https://github.com/LouisMazel/maz-ui/commit/d8e6401a8))
- **@maz-ui/themes:** Modernize CSS generator with light-dark, color-scheme, color-mix ([#1572](https://github.com/LouisMazel/maz-ui/pull/1572))
- **maz-ui:** MazSidebar - close/open persistent on SSR ([cde8b9312](https://github.com/LouisMazel/maz-ui/commit/cde8b9312))
- Move cookie utils from themes to utils ([62766a6ee](https://github.com/LouisMazel/maz-ui/commit/62766a6ee))
- **@maz-ui/themes:** MazDialog - configurable max/min-width via preset ([#1594](https://github.com/LouisMazel/maz-ui/pull/1594))

  `MazDialog` width is now driven by the active theme preset, while staying
  overridable per instance through the existing `max-width` / `min-width` props.

  ## What changed
  - New `components.dialog` knobs on the preset contract (`max-width` /
    `min-width`), emitted by the CSS generator as `--maz-dialog-max-width` /
    `--maz-dialog-min-width`.
  - `MazDialog` now reads those vars with a sensible fallback:
    `var(--maz-dialog-max-width, 38rem)` / `var(--maz-dialog-min-width, 32rem)`.
  - All bundled presets ship the defaults. Values are in `rem`, so `ocean`
    (16px base) uses scaled rem (`33.25rem` / `28rem`) to keep the same rendered
    pixel width as the 14px presets (≈532px / ≈448px).
  - `mergePresets` now merges `components.dialog` (and stops dropping
    `input.top-label-font-weight`), so `definePreset` overrides are preserved.

  ## Usage

  ```ts
  import { definePreset } from '@maz-ui/themes'
  // Global default for every dialog, via the preset
  const theme = definePreset({
    base: 'maz-ui',
    overrides: {
      components: {
        dialog: { 'max-width': '48rem', 'min-width': '36rem' },
      },
    },
  })
  ```

  ```vue
  <!-- Per-instance override still wins over the preset -->
  <MazDialog v-model="open" max-width="50rem" min-width="40rem" />
  ```

### 🩹 Fixes

- Add default condition to exports for CJS resolver fallback ([d63f00ae2](https://github.com/LouisMazel/maz-ui/commit/d63f00ae2))
- **@maz-ui/themes:** Auto color-scheme issue ([e9cc995af](https://github.com/LouisMazel/maz-ui/commit/e9cc995af))
- Add default condition to exports for CJS resolver fallback ([3d078772a](https://github.com/LouisMazel/maz-ui/commit/3d078772a))
- **@maz-ui/themes:** Auto color-scheme issue ([b7d3c2baa](https://github.com/LouisMazel/maz-ui/commit/b7d3c2baa))

### 📦 Build

- Upgrade dependencies ([#1583](https://github.com/LouisMazel/maz-ui/pull/1583))
  - build: upgrade dependencies
  - build: update pnpm-workspace.yaml
  - chore: add eslint-config dep to root package.json
  - build: upgrade major dependencies (#1584)

- Upgrade dependencies ([#1583](https://github.com/LouisMazel/maz-ui/pull/1583))
  - build: upgrade dependencies
  - build: update pnpm-workspace.yaml
  - chore: add eslint-config dep to root package.json
  - build: upgrade major dependencies (#1584)

#### ⚠️ Breaking Changes

- ⚠️ Maz-ui v5 — theming overhaul, RTL-native components, ~8% lighter ([76af016e0](https://github.com/LouisMazel/maz-ui/commit/76af016e0))

  Maz-UI v5 is a focused major: a theming overhaul on top of Tailwind v4,
  RTL-correct components, a lighter chart, a simpler icon API, and a one-shot
  CLI to make the upgrade itself painless.
  **Highlights**
  - **Theming, top to bottom** — OKLCh color system for perceptually uniform
    scales, honest token names (`background` → `surface`, `border` → `divider`),
    a real radius scale, a `components` block to override per-component tokens,
    the new `nova` preset, and preset persistence across reloads.
  - **Logical direction by default** — every `left`/`right` prop, slot and CSS
    hook is now `start`/`end`. Set `dir="rtl"` and components mirror correctly.
  - **Lighter chart** — `MazChart` drops `vue-chartjs`, lazy-loads `chart.js`,
    and only registers the modules the chart `type` actually needs.
  - **Simpler icons** — one `icon` prop instead of four. New
    `@maz-ui/icons/raw/*` subpath for raw SVG inlining without a Vue component.
  - **Standardized sizes** — `MazBadge` joins the rest of the library on the
    `MazSize` keyword scale.
  - **~8% lighter library bundle** thanks to the chart, icon and theming
    refactors.
  - Modern browsers required (Chromium 111+, Safari 16.4+, Firefox 128+).
    **Migration**
  - **Mechanical part:** `npx @maz-ui/upgrade ./` rewrites your code, bumps
    every `maz-ui` / `@maz-ui/*` entry in `package.json` to `^5.0.0`, and runs
    the right `pnpm`/`yarn`/`bun`/`npm install` for you.
  - **Judgment calls** (icon paths, theme preset reshape, chart animation
    default): connect [`@maz-ui/mcp`](https://maz-ui.com/guide/mcp) to your AI
    assistant and walk the guide section by section.
    **Links**
  - [Announcement](https://maz-ui.com/blog/v5)
  - [Migration guide](https://maz-ui.com/guide/migration-v5)
  - [`@maz-ui/upgrade` CLI](https://github.com/LouisMazel/maz-ui/tree/master/packages/upgrade)
  - [`@maz-ui/mcp` server](https://maz-ui.com/guide/mcp)
    > **Solo maintainer note:** v4 will receive no further support after v5
    > stable — no security fixes, no backports.

- ⚠️ Maz-ui v5 — theming overhaul, RTL-native components, ~8% lighter ([ab834af76](https://github.com/LouisMazel/maz-ui/commit/ab834af76))

  Maz-UI v5 is a focused major: a theming overhaul on top of Tailwind v4,
  RTL-correct components, a lighter chart, a simpler icon API, and a one-shot
  CLI to make the upgrade itself painless.
  **Highlights**
  - **Theming, top to bottom** — OKLCh color system for perceptually uniform
    scales, honest token names (`background` → `surface`, `border` → `divider`),
    a real radius scale, a `components` block to override per-component tokens,
    the new `nova` preset, and preset persistence across reloads.
  - **Logical direction by default** — every `left`/`right` prop, slot and CSS
    hook is now `start`/`end`. Set `dir="rtl"` and components mirror correctly.
  - **Lighter chart** — `MazChart` drops `vue-chartjs`, lazy-loads `chart.js`,
    and only registers the modules the chart `type` actually needs.
  - **Simpler icons** — one `icon` prop instead of four. New
    `@maz-ui/icons/raw/*` subpath for raw SVG inlining without a Vue component.
  - **Standardized sizes** — `MazBadge` joins the rest of the library on the
    `MazSize` keyword scale.
  - **~8% lighter library bundle** thanks to the chart, icon and theming
    refactors.
  - Modern browsers required (Chromium 111+, Safari 16.4+, Firefox 128+).
    **Migration**
  - **Mechanical part:** `npx @maz-ui/upgrade ./` rewrites your code, bumps
    every `maz-ui` / `@maz-ui/*` entry in `package.json` to `^5.0.0`, and runs
    the right `pnpm`/`yarn`/`bun`/`npm install` for you.
  - **Judgment calls** (icon paths, theme preset reshape, chart animation
    default): connect [`@maz-ui/mcp`](https://maz-ui.com/guide/mcp) to your AI
    assistant and walk the guide section by section.
    **Links**
  - [Announcement](https://maz-ui.com/blog/v5)
  - [Migration guide](https://maz-ui.com/guide/migration-v5)
  - [`@maz-ui/upgrade` CLI](https://github.com/LouisMazel/maz-ui/tree/master/packages/upgrade)
  - [`@maz-ui/mcp` server](https://maz-ui.com/guide/mcp)
    > **Solo maintainer note:** v4 will receive no further support after v5
    > stable — no security fixes, no backports.

- ⚠️ Maz-ui v5 — theming overhaul, RTL-native components, ~8% lighter ([b7dc0cea9](https://github.com/LouisMazel/maz-ui/commit/b7dc0cea9))

  Maz-UI v5 is a focused major: a theming overhaul on top of Tailwind v4,
  RTL-correct components, a lighter chart, a simpler icon API, and a one-shot
  CLI to make the upgrade itself painless.
  **Highlights**
  - **Theming, top to bottom** — OKLCh color system for perceptually uniform
    scales, honest token names (`background` → `surface`, `border` → `divider`),
    a real radius scale, a `components` block to override per-component tokens,
    the new `nova` preset, and preset persistence across reloads.
  - **Logical direction by default** — every `left`/`right` prop, slot and CSS
    hook is now `start`/`end`. Set `dir="rtl"` and components mirror correctly.
  - **Lighter chart** — `MazChart` drops `vue-chartjs`, lazy-loads `chart.js`,
    and only registers the modules the chart `type` actually needs.
  - **Simpler icons** — one `icon` prop instead of four. New
    `@maz-ui/icons/raw/*` subpath for raw SVG inlining without a Vue component.
  - **Standardized sizes** — `MazBadge` joins the rest of the library on the
    `MazSize` keyword scale.
  - **~8% lighter library bundle** thanks to the chart, icon and theming
    refactors.
  - Modern browsers required (Chromium 111+, Safari 16.4+, Firefox 128+).
    **Migration**
  - **Mechanical part:** `npx @maz-ui/upgrade ./` rewrites your code, bumps
    every `maz-ui` / `@maz-ui/*` entry in `package.json` to `^5.0.0`, and runs
    the right `pnpm`/`yarn`/`bun`/`npm install` for you.
  - **Judgment calls** (icon paths, theme preset reshape, chart animation
    default): connect [`@maz-ui/mcp`](https://maz-ui.com/guide/mcp) to your AI
    assistant and walk the guide section by section.
    **Links**
  - [Announcement](https://maz-ui.com/blog/v5)
  - [Migration guide](https://maz-ui.com/guide/migration-v5)
  - [`@maz-ui/upgrade` CLI](https://github.com/LouisMazel/maz-ui/tree/master/packages/upgrade)
  - [`@maz-ui/mcp` server](https://maz-ui.com/guide/mcp)
    > **Solo maintainer note:** v4 will receive no further support after v5
    > stable — no security fixes, no backports.

- ⚠️ Maz-ui v5 — theming overhaul, RTL-native components, ~8% lighter ([3b4b37ac5](https://github.com/LouisMazel/maz-ui/commit/3b4b37ac5))

  Maz-UI v5 is a focused major: a theming overhaul on top of Tailwind v4,
  RTL-correct components, a lighter chart, a simpler icon API, and a one-shot
  CLI to make the upgrade itself painless.
  **Highlights**
  - **Theming, top to bottom** — OKLCh color system for perceptually uniform
    scales, honest token names (`background` → `surface`, `border` → `divider`),
    a real radius scale, a `components` block to override per-component tokens,
    the new `nova` preset, and preset persistence across reloads.
  - **Logical direction by default** — every `left`/`right` prop, slot and CSS
    hook is now `start`/`end`. Set `dir="rtl"` and components mirror correctly.
  - **Lighter chart** — `MazChart` drops `vue-chartjs`, lazy-loads `chart.js`,
    and only registers the modules the chart `type` actually needs.
  - **Simpler icons** — one `icon` prop instead of four. New
    `@maz-ui/icons/raw/*` subpath for raw SVG inlining without a Vue component.
  - **Standardized sizes** — `MazBadge` joins the rest of the library on the
    `MazSize` keyword scale.
  - **~8% lighter library bundle** thanks to the chart, icon and theming
    refactors.
  - Modern browsers required (Chromium 111+, Safari 16.4+, Firefox 128+).
    **Migration**
  - **Mechanical part:** `npx @maz-ui/upgrade ./` rewrites your code, bumps
    every `maz-ui` / `@maz-ui/*` entry in `package.json` to `^5.0.0`, and runs
    the right `pnpm`/`yarn`/`bun`/`npm install` for you.
  - **Judgment calls** (icon paths, theme preset reshape, chart animation
    default): connect [`@maz-ui/mcp`](https://maz-ui.com/guide/mcp) to your AI
    assistant and walk the guide section by section.
    **Links**
  - [Announcement](https://maz-ui.com/blog/v5)
  - [Migration guide](https://maz-ui.com/guide/migration-v5)
  - [`@maz-ui/upgrade` CLI](https://github.com/LouisMazel/maz-ui/tree/master/packages/upgrade)
  - [`@maz-ui/mcp` server](https://maz-ui.com/guide/mcp)
    > **Solo maintainer note:** v4 will receive no further support after v5
    > stable — no security fixes, no backports.

### ❤️ Contributors

- Mazel ([@LouisMazel](https://github.com/LouisMazel))
- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))
- Mazel (Loïc Mazuel) ([@LouisMazel](https://github.com/LouisMazel))

## v5.0.0-beta.24 (2026-06-05)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.0.0-beta.23...v5.0.0-beta.24)

### 🚀 Features

- ⚠️ Maz-ui v5 — theming overhaul, RTL-native components, ~8% lighter ([61883c03c](https://github.com/LouisMazel/maz-ui/commit/61883c03c))

  Maz-UI v5 is a focused major: a theming overhaul on top of Tailwind v4,
  RTL-correct components, a lighter chart, a simpler icon API, and a one-shot
  CLI to make the upgrade itself painless.
  **Highlights**
  - **Theming, top to bottom** — OKLCh color system for perceptually uniform
    scales, honest token names (`background` → `surface`, `border` → `divider`),
    a real radius scale, a `components` block to override per-component tokens,
    the new `nova` preset, and preset persistence across reloads.
  - **Logical direction by default** — every `left`/`right` prop, slot and CSS
    hook is now `start`/`end`. Set `dir="rtl"` and components mirror correctly.
  - **Lighter chart** — `MazChart` drops `vue-chartjs`, lazy-loads `chart.js`,
    and only registers the modules the chart `type` actually needs.
  - **Simpler icons** — one `icon` prop instead of four. New
    `@maz-ui/icons/raw/*` subpath for raw SVG inlining without a Vue component.
  - **Standardized sizes** — `MazBadge` joins the rest of the library on the
    `MazSize` keyword scale.
  - **~8% lighter library bundle** thanks to the chart, icon and theming
    refactors.
  - Modern browsers required (Chromium 111+, Safari 16.4+, Firefox 128+).
    **Migration**
  - **Mechanical part:** `npx @maz-ui/upgrade ./` rewrites your code, bumps
    every `maz-ui` / `@maz-ui/*` entry in `package.json` to `^5.0.0`, and runs
    the right `pnpm`/`yarn`/`bun`/`npm install` for you.
  - **Judgment calls** (icon paths, theme preset reshape, chart animation
    default): connect [`@maz-ui/mcp`](https://maz-ui.com/guide/mcp) to your AI
    assistant and walk the guide section by section.
    **Links**
  - [Announcement](https://maz-ui.com/blog/v5)
  - [Migration guide](https://maz-ui.com/guide/migration-v5)
  - [`@maz-ui/upgrade` CLI](https://github.com/LouisMazel/maz-ui/tree/master/packages/upgrade)
  - [`@maz-ui/mcp` server](https://maz-ui.com/guide/mcp)
    > **Solo maintainer note:** v4 will receive no further support after v5
    > stable — no security fixes, no backports.

- ⚠️ Maz-ui v5 — theming overhaul, RTL-native components, ~8% lighter ([78659718a](https://github.com/LouisMazel/maz-ui/commit/78659718a))

  Maz-UI v5 is a focused major: a theming overhaul on top of Tailwind v4,
  RTL-correct components, a lighter chart, a simpler icon API, and a one-shot
  CLI to make the upgrade itself painless.
  **Highlights**
  - **Theming, top to bottom** — OKLCh color system for perceptually uniform
    scales, honest token names (`background` → `surface`, `border` → `divider`),
    a real radius scale, a `components` block to override per-component tokens,
    the new `nova` preset, and preset persistence across reloads.
  - **Logical direction by default** — every `left`/`right` prop, slot and CSS
    hook is now `start`/`end`. Set `dir="rtl"` and components mirror correctly.
  - **Lighter chart** — `MazChart` drops `vue-chartjs`, lazy-loads `chart.js`,
    and only registers the modules the chart `type` actually needs.
  - **Simpler icons** — one `icon` prop instead of four. New
    `@maz-ui/icons/raw/*` subpath for raw SVG inlining without a Vue component.
  - **Standardized sizes** — `MazBadge` joins the rest of the library on the
    `MazSize` keyword scale.
  - **~8% lighter library bundle** thanks to the chart, icon and theming
    refactors.
  - Modern browsers required (Chromium 111+, Safari 16.4+, Firefox 128+).
    **Migration**
  - **Mechanical part:** `npx @maz-ui/upgrade ./` rewrites your code, bumps
    every `maz-ui` / `@maz-ui/*` entry in `package.json` to `^5.0.0`, and runs
    the right `pnpm`/`yarn`/`bun`/`npm install` for you.
  - **Judgment calls** (icon paths, theme preset reshape, chart animation
    default): connect [`@maz-ui/mcp`](https://maz-ui.com/guide/mcp) to your AI
    assistant and walk the guide section by section.
    **Links**
  - [Announcement](https://maz-ui.com/blog/v5)
  - [Migration guide](https://maz-ui.com/guide/migration-v5)
  - [`@maz-ui/upgrade` CLI](https://github.com/LouisMazel/maz-ui/tree/master/packages/upgrade)
  - [`@maz-ui/mcp` server](https://maz-ui.com/guide/mcp)
    > **Solo maintainer note:** v4 will receive no further support after v5
    > stable — no security fixes, no backports.

- **maz-ui:** Inputs - top label and assistive text ([51c9f6f25](https://github.com/LouisMazel/maz-ui/commit/51c9f6f25))
- **@maz-ui/themes:** Modernize CSS generator with light-dark, color-scheme, color-mix ([#1572](https://github.com/LouisMazel/maz-ui/pull/1572))
- **maz-ui:** MazSidebar - close/open persistent on SSR ([6839d8276](https://github.com/LouisMazel/maz-ui/commit/6839d8276))
- Move cookie utils from themes to utils ([352083972](https://github.com/LouisMazel/maz-ui/commit/352083972))
- **@maz-ui/themes:** MazDialog - configurable max/min-width via preset ([#1594](https://github.com/LouisMazel/maz-ui/pull/1594))

  `MazDialog` width is now driven by the active theme preset, while staying
  overridable per instance through the existing `max-width` / `min-width` props.

  ## What changed
  - New `components.dialog` knobs on the preset contract (`max-width` /
    `min-width`), emitted by the CSS generator as `--maz-dialog-max-width` /
    `--maz-dialog-min-width`.
  - `MazDialog` now reads those vars with a sensible fallback:
    `var(--maz-dialog-max-width, 38rem)` / `var(--maz-dialog-min-width, 32rem)`.
  - All bundled presets ship the defaults. Values are in `rem`, so `ocean`
    (16px base) uses scaled rem (`33.25rem` / `28rem`) to keep the same rendered
    pixel width as the 14px presets (≈532px / ≈448px).
  - `mergePresets` now merges `components.dialog` (and stops dropping
    `input.top-label-font-weight`), so `definePreset` overrides are preserved.

  ## Usage

  ```ts
  import { definePreset } from '@maz-ui/themes'
  // Global default for every dialog, via the preset
  const theme = definePreset({
    base: 'maz-ui',
    overrides: {
      components: {
        dialog: { 'max-width': '48rem', 'min-width': '36rem' },
      },
    },
  })
  ```

  ```vue
  <!-- Per-instance override still wins over the preset -->
  <MazDialog v-model="open" max-width="50rem" min-width="40rem" />
  ```

- ⚠️ Maz-ui v5 — theming overhaul, RTL-native components, ~8% lighter ([76af016e0](https://github.com/LouisMazel/maz-ui/commit/76af016e0))

  Maz-UI v5 is a focused major: a theming overhaul on top of Tailwind v4,
  RTL-correct components, a lighter chart, a simpler icon API, and a one-shot
  CLI to make the upgrade itself painless.
  **Highlights**
  - **Theming, top to bottom** — OKLCh color system for perceptually uniform
    scales, honest token names (`background` → `surface`, `border` → `divider`),
    a real radius scale, a `components` block to override per-component tokens,
    the new `nova` preset, and preset persistence across reloads.
  - **Logical direction by default** — every `left`/`right` prop, slot and CSS
    hook is now `start`/`end`. Set `dir="rtl"` and components mirror correctly.
  - **Lighter chart** — `MazChart` drops `vue-chartjs`, lazy-loads `chart.js`,
    and only registers the modules the chart `type` actually needs.
  - **Simpler icons** — one `icon` prop instead of four. New
    `@maz-ui/icons/raw/*` subpath for raw SVG inlining without a Vue component.
  - **Standardized sizes** — `MazBadge` joins the rest of the library on the
    `MazSize` keyword scale.
  - **~8% lighter library bundle** thanks to the chart, icon and theming
    refactors.
  - Modern browsers required (Chromium 111+, Safari 16.4+, Firefox 128+).
    **Migration**
  - **Mechanical part:** `npx @maz-ui/upgrade ./` rewrites your code, bumps
    every `maz-ui` / `@maz-ui/*` entry in `package.json` to `^5.0.0`, and runs
    the right `pnpm`/`yarn`/`bun`/`npm install` for you.
  - **Judgment calls** (icon paths, theme preset reshape, chart animation
    default): connect [`@maz-ui/mcp`](https://maz-ui.com/guide/mcp) to your AI
    assistant and walk the guide section by section.
    **Links**
  - [Announcement](https://maz-ui.com/blog/v5)
  - [Migration guide](https://maz-ui.com/guide/migration-v5)
  - [`@maz-ui/upgrade` CLI](https://github.com/LouisMazel/maz-ui/tree/master/packages/upgrade)
  - [`@maz-ui/mcp` server](https://maz-ui.com/guide/mcp)
    > **Solo maintainer note:** v4 will receive no further support after v5
    > stable — no security fixes, no backports.

- ⚠️ Maz-ui v5 — theming overhaul, RTL-native components, ~8% lighter ([ab834af76](https://github.com/LouisMazel/maz-ui/commit/ab834af76))

  Maz-UI v5 is a focused major: a theming overhaul on top of Tailwind v4,
  RTL-correct components, a lighter chart, a simpler icon API, and a one-shot
  CLI to make the upgrade itself painless.
  **Highlights**
  - **Theming, top to bottom** — OKLCh color system for perceptually uniform
    scales, honest token names (`background` → `surface`, `border` → `divider`),
    a real radius scale, a `components` block to override per-component tokens,
    the new `nova` preset, and preset persistence across reloads.
  - **Logical direction by default** — every `left`/`right` prop, slot and CSS
    hook is now `start`/`end`. Set `dir="rtl"` and components mirror correctly.
  - **Lighter chart** — `MazChart` drops `vue-chartjs`, lazy-loads `chart.js`,
    and only registers the modules the chart `type` actually needs.
  - **Simpler icons** — one `icon` prop instead of four. New
    `@maz-ui/icons/raw/*` subpath for raw SVG inlining without a Vue component.
  - **Standardized sizes** — `MazBadge` joins the rest of the library on the
    `MazSize` keyword scale.
  - **~8% lighter library bundle** thanks to the chart, icon and theming
    refactors.
  - Modern browsers required (Chromium 111+, Safari 16.4+, Firefox 128+).
    **Migration**
  - **Mechanical part:** `npx @maz-ui/upgrade ./` rewrites your code, bumps
    every `maz-ui` / `@maz-ui/*` entry in `package.json` to `^5.0.0`, and runs
    the right `pnpm`/`yarn`/`bun`/`npm install` for you.
  - **Judgment calls** (icon paths, theme preset reshape, chart animation
    default): connect [`@maz-ui/mcp`](https://maz-ui.com/guide/mcp) to your AI
    assistant and walk the guide section by section.
    **Links**
  - [Announcement](https://maz-ui.com/blog/v5)
  - [Migration guide](https://maz-ui.com/guide/migration-v5)
  - [`@maz-ui/upgrade` CLI](https://github.com/LouisMazel/maz-ui/tree/master/packages/upgrade)
  - [`@maz-ui/mcp` server](https://maz-ui.com/guide/mcp)
    > **Solo maintainer note:** v4 will receive no further support after v5
    > stable — no security fixes, no backports.

- **maz-ui:** Inputs - top label and assistive text ([9e659112a](https://github.com/LouisMazel/maz-ui/commit/9e659112a))
- **@maz-ui/themes:** Modernize CSS generator with light-dark, color-scheme, color-mix ([#1572](https://github.com/LouisMazel/maz-ui/pull/1572))
- **maz-ui:** MazSidebar - close/open persistent on SSR ([2cdfe37df](https://github.com/LouisMazel/maz-ui/commit/2cdfe37df))
- Move cookie utils from themes to utils ([4f711709d](https://github.com/LouisMazel/maz-ui/commit/4f711709d))
- **@maz-ui/themes:** MazDialog - configurable max/min-width via preset ([#1594](https://github.com/LouisMazel/maz-ui/pull/1594))

  `MazDialog` width is now driven by the active theme preset, while staying
  overridable per instance through the existing `max-width` / `min-width` props.

  ## What changed
  - New `components.dialog` knobs on the preset contract (`max-width` /
    `min-width`), emitted by the CSS generator as `--maz-dialog-max-width` /
    `--maz-dialog-min-width`.
  - `MazDialog` now reads those vars with a sensible fallback:
    `var(--maz-dialog-max-width, 38rem)` / `var(--maz-dialog-min-width, 32rem)`.
  - All bundled presets ship the defaults. Values are in `rem`, so `ocean`
    (16px base) uses scaled rem (`33.25rem` / `28rem`) to keep the same rendered
    pixel width as the 14px presets (≈532px / ≈448px).
  - `mergePresets` now merges `components.dialog` (and stops dropping
    `input.top-label-font-weight`), so `definePreset` overrides are preserved.

  ## Usage

  ```ts
  import { definePreset } from '@maz-ui/themes'
  // Global default for every dialog, via the preset
  const theme = definePreset({
    base: 'maz-ui',
    overrides: {
      components: {
        dialog: { 'max-width': '48rem', 'min-width': '36rem' },
      },
    },
  })
  ```

  ```vue
  <!-- Per-instance override still wins over the preset -->
  <MazDialog v-model="open" max-width="50rem" min-width="40rem" />
  ```

### 🩹 Fixes

- Add default condition to exports for CJS resolver fallback ([5f6c6f683](https://github.com/LouisMazel/maz-ui/commit/5f6c6f683))
- **@maz-ui/themes:** Auto color-scheme issue ([58faa8e0e](https://github.com/LouisMazel/maz-ui/commit/58faa8e0e))
- Add default condition to exports for CJS resolver fallback ([d63f00ae2](https://github.com/LouisMazel/maz-ui/commit/d63f00ae2))
- **@maz-ui/themes:** Auto color-scheme issue ([e9cc995af](https://github.com/LouisMazel/maz-ui/commit/e9cc995af))

### 📦 Build

- Upgrade dependencies ([#1583](https://github.com/LouisMazel/maz-ui/pull/1583))
  - build: upgrade dependencies
  - build: update pnpm-workspace.yaml
  - chore: add eslint-config dep to root package.json
  - build: upgrade major dependencies (#1584)

- Upgrade dependencies ([#1583](https://github.com/LouisMazel/maz-ui/pull/1583))
  - build: upgrade dependencies
  - build: update pnpm-workspace.yaml
  - chore: add eslint-config dep to root package.json
  - build: upgrade major dependencies (#1584)

#### ⚠️ Breaking Changes

- ⚠️ Maz-ui v5 — theming overhaul, RTL-native components, ~8% lighter ([61883c03c](https://github.com/LouisMazel/maz-ui/commit/61883c03c))

  Maz-UI v5 is a focused major: a theming overhaul on top of Tailwind v4,
  RTL-correct components, a lighter chart, a simpler icon API, and a one-shot
  CLI to make the upgrade itself painless.
  **Highlights**
  - **Theming, top to bottom** — OKLCh color system for perceptually uniform
    scales, honest token names (`background` → `surface`, `border` → `divider`),
    a real radius scale, a `components` block to override per-component tokens,
    the new `nova` preset, and preset persistence across reloads.
  - **Logical direction by default** — every `left`/`right` prop, slot and CSS
    hook is now `start`/`end`. Set `dir="rtl"` and components mirror correctly.
  - **Lighter chart** — `MazChart` drops `vue-chartjs`, lazy-loads `chart.js`,
    and only registers the modules the chart `type` actually needs.
  - **Simpler icons** — one `icon` prop instead of four. New
    `@maz-ui/icons/raw/*` subpath for raw SVG inlining without a Vue component.
  - **Standardized sizes** — `MazBadge` joins the rest of the library on the
    `MazSize` keyword scale.
  - **~8% lighter library bundle** thanks to the chart, icon and theming
    refactors.
  - Modern browsers required (Chromium 111+, Safari 16.4+, Firefox 128+).
    **Migration**
  - **Mechanical part:** `npx @maz-ui/upgrade ./` rewrites your code, bumps
    every `maz-ui` / `@maz-ui/*` entry in `package.json` to `^5.0.0`, and runs
    the right `pnpm`/`yarn`/`bun`/`npm install` for you.
  - **Judgment calls** (icon paths, theme preset reshape, chart animation
    default): connect [`@maz-ui/mcp`](https://maz-ui.com/guide/mcp) to your AI
    assistant and walk the guide section by section.
    **Links**
  - [Announcement](https://maz-ui.com/blog/v5)
  - [Migration guide](https://maz-ui.com/guide/migration-v5)
  - [`@maz-ui/upgrade` CLI](https://github.com/LouisMazel/maz-ui/tree/master/packages/upgrade)
  - [`@maz-ui/mcp` server](https://maz-ui.com/guide/mcp)
    > **Solo maintainer note:** v4 will receive no further support after v5
    > stable — no security fixes, no backports.

- ⚠️ Maz-ui v5 — theming overhaul, RTL-native components, ~8% lighter ([78659718a](https://github.com/LouisMazel/maz-ui/commit/78659718a))

  Maz-UI v5 is a focused major: a theming overhaul on top of Tailwind v4,
  RTL-correct components, a lighter chart, a simpler icon API, and a one-shot
  CLI to make the upgrade itself painless.
  **Highlights**
  - **Theming, top to bottom** — OKLCh color system for perceptually uniform
    scales, honest token names (`background` → `surface`, `border` → `divider`),
    a real radius scale, a `components` block to override per-component tokens,
    the new `nova` preset, and preset persistence across reloads.
  - **Logical direction by default** — every `left`/`right` prop, slot and CSS
    hook is now `start`/`end`. Set `dir="rtl"` and components mirror correctly.
  - **Lighter chart** — `MazChart` drops `vue-chartjs`, lazy-loads `chart.js`,
    and only registers the modules the chart `type` actually needs.
  - **Simpler icons** — one `icon` prop instead of four. New
    `@maz-ui/icons/raw/*` subpath for raw SVG inlining without a Vue component.
  - **Standardized sizes** — `MazBadge` joins the rest of the library on the
    `MazSize` keyword scale.
  - **~8% lighter library bundle** thanks to the chart, icon and theming
    refactors.
  - Modern browsers required (Chromium 111+, Safari 16.4+, Firefox 128+).
    **Migration**
  - **Mechanical part:** `npx @maz-ui/upgrade ./` rewrites your code, bumps
    every `maz-ui` / `@maz-ui/*` entry in `package.json` to `^5.0.0`, and runs
    the right `pnpm`/`yarn`/`bun`/`npm install` for you.
  - **Judgment calls** (icon paths, theme preset reshape, chart animation
    default): connect [`@maz-ui/mcp`](https://maz-ui.com/guide/mcp) to your AI
    assistant and walk the guide section by section.
    **Links**
  - [Announcement](https://maz-ui.com/blog/v5)
  - [Migration guide](https://maz-ui.com/guide/migration-v5)
  - [`@maz-ui/upgrade` CLI](https://github.com/LouisMazel/maz-ui/tree/master/packages/upgrade)
  - [`@maz-ui/mcp` server](https://maz-ui.com/guide/mcp)
    > **Solo maintainer note:** v4 will receive no further support after v5
    > stable — no security fixes, no backports.

- ⚠️ Maz-ui v5 — theming overhaul, RTL-native components, ~8% lighter ([76af016e0](https://github.com/LouisMazel/maz-ui/commit/76af016e0))

  Maz-UI v5 is a focused major: a theming overhaul on top of Tailwind v4,
  RTL-correct components, a lighter chart, a simpler icon API, and a one-shot
  CLI to make the upgrade itself painless.
  **Highlights**
  - **Theming, top to bottom** — OKLCh color system for perceptually uniform
    scales, honest token names (`background` → `surface`, `border` → `divider`),
    a real radius scale, a `components` block to override per-component tokens,
    the new `nova` preset, and preset persistence across reloads.
  - **Logical direction by default** — every `left`/`right` prop, slot and CSS
    hook is now `start`/`end`. Set `dir="rtl"` and components mirror correctly.
  - **Lighter chart** — `MazChart` drops `vue-chartjs`, lazy-loads `chart.js`,
    and only registers the modules the chart `type` actually needs.
  - **Simpler icons** — one `icon` prop instead of four. New
    `@maz-ui/icons/raw/*` subpath for raw SVG inlining without a Vue component.
  - **Standardized sizes** — `MazBadge` joins the rest of the library on the
    `MazSize` keyword scale.
  - **~8% lighter library bundle** thanks to the chart, icon and theming
    refactors.
  - Modern browsers required (Chromium 111+, Safari 16.4+, Firefox 128+).
    **Migration**
  - **Mechanical part:** `npx @maz-ui/upgrade ./` rewrites your code, bumps
    every `maz-ui` / `@maz-ui/*` entry in `package.json` to `^5.0.0`, and runs
    the right `pnpm`/`yarn`/`bun`/`npm install` for you.
  - **Judgment calls** (icon paths, theme preset reshape, chart animation
    default): connect [`@maz-ui/mcp`](https://maz-ui.com/guide/mcp) to your AI
    assistant and walk the guide section by section.
    **Links**
  - [Announcement](https://maz-ui.com/blog/v5)
  - [Migration guide](https://maz-ui.com/guide/migration-v5)
  - [`@maz-ui/upgrade` CLI](https://github.com/LouisMazel/maz-ui/tree/master/packages/upgrade)
  - [`@maz-ui/mcp` server](https://maz-ui.com/guide/mcp)
    > **Solo maintainer note:** v4 will receive no further support after v5
    > stable — no security fixes, no backports.

- ⚠️ Maz-ui v5 — theming overhaul, RTL-native components, ~8% lighter ([ab834af76](https://github.com/LouisMazel/maz-ui/commit/ab834af76))

  Maz-UI v5 is a focused major: a theming overhaul on top of Tailwind v4,
  RTL-correct components, a lighter chart, a simpler icon API, and a one-shot
  CLI to make the upgrade itself painless.
  **Highlights**
  - **Theming, top to bottom** — OKLCh color system for perceptually uniform
    scales, honest token names (`background` → `surface`, `border` → `divider`),
    a real radius scale, a `components` block to override per-component tokens,
    the new `nova` preset, and preset persistence across reloads.
  - **Logical direction by default** — every `left`/`right` prop, slot and CSS
    hook is now `start`/`end`. Set `dir="rtl"` and components mirror correctly.
  - **Lighter chart** — `MazChart` drops `vue-chartjs`, lazy-loads `chart.js`,
    and only registers the modules the chart `type` actually needs.
  - **Simpler icons** — one `icon` prop instead of four. New
    `@maz-ui/icons/raw/*` subpath for raw SVG inlining without a Vue component.
  - **Standardized sizes** — `MazBadge` joins the rest of the library on the
    `MazSize` keyword scale.
  - **~8% lighter library bundle** thanks to the chart, icon and theming
    refactors.
  - Modern browsers required (Chromium 111+, Safari 16.4+, Firefox 128+).
    **Migration**
  - **Mechanical part:** `npx @maz-ui/upgrade ./` rewrites your code, bumps
    every `maz-ui` / `@maz-ui/*` entry in `package.json` to `^5.0.0`, and runs
    the right `pnpm`/`yarn`/`bun`/`npm install` for you.
  - **Judgment calls** (icon paths, theme preset reshape, chart animation
    default): connect [`@maz-ui/mcp`](https://maz-ui.com/guide/mcp) to your AI
    assistant and walk the guide section by section.
    **Links**
  - [Announcement](https://maz-ui.com/blog/v5)
  - [Migration guide](https://maz-ui.com/guide/migration-v5)
  - [`@maz-ui/upgrade` CLI](https://github.com/LouisMazel/maz-ui/tree/master/packages/upgrade)
  - [`@maz-ui/mcp` server](https://maz-ui.com/guide/mcp)
    > **Solo maintainer note:** v4 will receive no further support after v5
    > stable — no security fixes, no backports.

### ❤️ Contributors

- Mazel ([@LouisMazel](https://github.com/LouisMazel))
- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))
- Mazel (Loïc Mazuel) ([@LouisMazel](https://github.com/LouisMazel))

## v5.0.0-beta.22 (2026-06-04)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.0.0-beta.21...v5.0.0-beta.22)

### 🚀 Features

- **@maz-ui/themes:** MazDialog - configurable max/min-width via preset ([#1594](https://github.com/LouisMazel/maz-ui/pull/1594))

  `MazDialog` width is now driven by the active theme preset, while staying
  overridable per instance through the existing `max-width` / `min-width` props.

  ## What changed
  - New `components.dialog` knobs on the preset contract (`max-width` /
    `min-width`), emitted by the CSS generator as `--maz-dialog-max-width` /
    `--maz-dialog-min-width`.
  - `MazDialog` now reads those vars with a sensible fallback:
    `var(--maz-dialog-max-width, 38rem)` / `var(--maz-dialog-min-width, 32rem)`.
  - All bundled presets ship the defaults. Values are in `rem`, so `ocean`
    (16px base) uses scaled rem (`33.25rem` / `28rem`) to keep the same rendered
    pixel width as the 14px presets (≈532px / ≈448px).
  - `mergePresets` now merges `components.dialog` (and stops dropping
    `input.top-label-font-weight`), so `definePreset` overrides are preserved.

  ## Usage

  ```ts
  import { definePreset } from '@maz-ui/themes'
  // Global default for every dialog, via the preset
  const theme = definePreset({
    base: 'maz-ui',
    overrides: {
      components: {
        dialog: { 'max-width': '48rem', 'min-width': '36rem' },
      },
    },
  })
  ```

  ```vue
  <!-- Per-instance override still wins over the preset -->
  <MazDialog v-model="open" max-width="50rem" min-width="40rem" />
  ```

### ❤️ Contributors

- Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v5.0.0-beta.20 (2026-05-20)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.0.0-beta.19...v5.0.0-beta.20)

### 🩹 Fixes

- **@maz-ui/themes:** Auto color-scheme issue ([58faa8e0e](https://github.com/LouisMazel/maz-ui/commit/58faa8e0e))

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v5.0.0-beta.18 (2026-05-19)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.0.0-beta.17...v5.0.0-beta.18)

### 📦 Build

- Upgrade dependencies ([#1583](https://github.com/LouisMazel/maz-ui/pull/1583))
  - build: upgrade dependencies
  - build: update pnpm-workspace.yaml
  - chore: add eslint-config dep to root package.json
  - build: upgrade major dependencies (#1584)

### ❤️ Contributors

- Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v5.0.0-beta.17 (2026-05-18)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.0.0-beta.16...v5.0.0-beta.17)

### 🚀 Features

- Move cookie utils from themes to utils ([352083972](https://github.com/LouisMazel/maz-ui/commit/352083972))

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v5.0.0-beta.16 (2026-05-18)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.0.0-beta.15...v5.0.0-beta.16)

### 🚀 Features

- **maz-ui:** MazSidebar - close/open persistent on SSR ([6839d8276](https://github.com/LouisMazel/maz-ui/commit/6839d8276))

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v5.0.0-beta.11 (2026-05-15)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.0.0-beta.10...v5.0.0-beta.11)

No relevant changes since last release

## v5.0.0-beta.8 (2026-05-12)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.0.0-beta.7...v5.0.0-beta.8)

### 🩹 Fixes

- Add default condition to exports for CJS resolver fallback ([5f6c6f683](https://github.com/LouisMazel/maz-ui/commit/5f6c6f683))

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v5.0.0-beta.7 (2026-05-12)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.0.0-beta.6...v5.0.0-beta.7)

### 🚀 Features

- **@maz-ui/themes:** Modernize CSS generator with light-dark, color-scheme, color-mix ([#1572](https://github.com/LouisMazel/maz-ui/pull/1572))

### ❤️ Contributors

- Mazel (Loïc Mazuel) ([@LouisMazel](https://github.com/LouisMazel))

## v5.0.0-beta.6 (2026-05-11)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.0.0-beta.5...v5.0.0-beta.6)

No relevant changes since last release

## v5.0.0-beta.5 (2026-05-07)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.0.0-beta.4...v5.0.0-beta.5)

No relevant changes since last release

## v5.0.0-beta.4 (2026-05-07)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.0.0-beta.3...v5.0.0-beta.4)

### 🚀 Features

- **maz-ui:** Inputs - top label and assistive text ([51c9f6f25](https://github.com/LouisMazel/maz-ui/commit/51c9f6f25))

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v5.0.0-beta.3 (2026-05-06)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.0.0-beta.2...v5.0.0-beta.3)

No relevant changes since last release

## v5.0.0-beta.2 (2026-05-06)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.0.0-beta.1...v5.0.0-beta.2)

No relevant changes since last release

## v5.0.0-beta.1 (2026-05-06)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.0.0-beta.0...v5.0.0-beta.1)

### 🚀 Features

- ⚠️ Maz-ui v5 — theming overhaul, RTL-native components, ~8% lighter ([78659718a](https://github.com/LouisMazel/maz-ui/commit/78659718a))

  Maz-UI v5 is a focused major: a theming overhaul on top of Tailwind v4,
  RTL-correct components, a lighter chart, a simpler icon API, and a one-shot
  CLI to make the upgrade itself painless.
  **Highlights**
  - **Theming, top to bottom** — OKLCh color system for perceptually uniform
    scales, honest token names (`background` → `surface`, `border` → `divider`),
    a real radius scale, a `components` block to override per-component tokens,
    the new `nova` preset, and preset persistence across reloads.
  - **Logical direction by default** — every `left`/`right` prop, slot and CSS
    hook is now `start`/`end`. Set `dir="rtl"` and components mirror correctly.
  - **Lighter chart** — `MazChart` drops `vue-chartjs`, lazy-loads `chart.js`,
    and only registers the modules the chart `type` actually needs.
  - **Simpler icons** — one `icon` prop instead of four. New
    `@maz-ui/icons/raw/*` subpath for raw SVG inlining without a Vue component.
  - **Standardized sizes** — `MazBadge` joins the rest of the library on the
    `MazSize` keyword scale.
  - **~8% lighter library bundle** thanks to the chart, icon and theming
    refactors.
  - Modern browsers required (Chromium 111+, Safari 16.4+, Firefox 128+).
    **Migration**
  - **Mechanical part:** `npx @maz-ui/upgrade ./` rewrites your code, bumps
    every `maz-ui` / `@maz-ui/*` entry in `package.json` to `^5.0.0`, and runs
    the right `pnpm`/`yarn`/`bun`/`npm install` for you.
  - **Judgment calls** (icon paths, theme preset reshape, chart animation
    default): connect [`@maz-ui/mcp`](https://maz-ui.com/guide/mcp) to your AI
    assistant and walk the guide section by section.
    **Links**
  - [Announcement](https://maz-ui.com/blog/v5)
  - [Migration guide](https://maz-ui.com/guide/migration-v5)
  - [`@maz-ui/upgrade` CLI](https://github.com/LouisMazel/maz-ui/tree/master/packages/upgrade)
  - [`@maz-ui/mcp` server](https://maz-ui.com/guide/mcp)
    > **Solo maintainer note:** v4 will receive no further support after v5
    > stable — no security fixes, no backports.

#### ⚠️ Breaking Changes

- ⚠️ Maz-ui v5 — theming overhaul, RTL-native components, ~8% lighter ([78659718a](https://github.com/LouisMazel/maz-ui/commit/78659718a))

  Maz-UI v5 is a focused major: a theming overhaul on top of Tailwind v4,
  RTL-correct components, a lighter chart, a simpler icon API, and a one-shot
  CLI to make the upgrade itself painless.
  **Highlights**
  - **Theming, top to bottom** — OKLCh color system for perceptually uniform
    scales, honest token names (`background` → `surface`, `border` → `divider`),
    a real radius scale, a `components` block to override per-component tokens,
    the new `nova` preset, and preset persistence across reloads.
  - **Logical direction by default** — every `left`/`right` prop, slot and CSS
    hook is now `start`/`end`. Set `dir="rtl"` and components mirror correctly.
  - **Lighter chart** — `MazChart` drops `vue-chartjs`, lazy-loads `chart.js`,
    and only registers the modules the chart `type` actually needs.
  - **Simpler icons** — one `icon` prop instead of four. New
    `@maz-ui/icons/raw/*` subpath for raw SVG inlining without a Vue component.
  - **Standardized sizes** — `MazBadge` joins the rest of the library on the
    `MazSize` keyword scale.
  - **~8% lighter library bundle** thanks to the chart, icon and theming
    refactors.
  - Modern browsers required (Chromium 111+, Safari 16.4+, Firefox 128+).
    **Migration**
  - **Mechanical part:** `npx @maz-ui/upgrade ./` rewrites your code, bumps
    every `maz-ui` / `@maz-ui/*` entry in `package.json` to `^5.0.0`, and runs
    the right `pnpm`/`yarn`/`bun`/`npm install` for you.
  - **Judgment calls** (icon paths, theme preset reshape, chart animation
    default): connect [`@maz-ui/mcp`](https://maz-ui.com/guide/mcp) to your AI
    assistant and walk the guide section by section.
    **Links**
  - [Announcement](https://maz-ui.com/blog/v5)
  - [Migration guide](https://maz-ui.com/guide/migration-v5)
  - [`@maz-ui/upgrade` CLI](https://github.com/LouisMazel/maz-ui/tree/master/packages/upgrade)
  - [`@maz-ui/mcp` server](https://maz-ui.com/guide/mcp)
    > **Solo maintainer note:** v4 will receive no further support after v5
    > stable — no security fixes, no backports.

### ❤️ Contributors

- Mazel (Loïc Mazuel) ([@LouisMazel](https://github.com/LouisMazel))

## v5.0.0-beta.0 (2026-05-05)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.9.3...v5.0.0-beta.0)

### 🚀 Features

- ⚠️ Maz-ui v5 — theming overhaul, RTL-native components, ~8% lighter ([61883c03](https://github.com/LouisMazel/maz-ui/commit/61883c03))

  Maz-UI v5 is a focused major: a theming overhaul on top of Tailwind v4,
  RTL-correct components, a lighter chart, a simpler icon API, and a one-shot
  CLI to make the upgrade itself painless.
  **Highlights**
  - **Theming, top to bottom** — OKLCh color system for perceptually uniform
    scales, honest token names (`background` → `surface`, `border` → `divider`),
    a real radius scale, a `components` block to override per-component tokens,
    the new `nova` preset, and preset persistence across reloads.
  - **Logical direction by default** — every `left`/`right` prop, slot and CSS
    hook is now `start`/`end`. Set `dir="rtl"` and components mirror correctly.
  - **Lighter chart** — `MazChart` drops `vue-chartjs`, lazy-loads `chart.js`,
    and only registers the modules the chart `type` actually needs.
  - **Simpler icons** — one `icon` prop instead of four. New
    `@maz-ui/icons/raw/*` subpath for raw SVG inlining without a Vue component.
  - **Standardized sizes** — `MazBadge` joins the rest of the library on the
    `MazSize` keyword scale.
  - **~8% lighter library bundle** thanks to the chart, icon and theming
    refactors.
  - Modern browsers required (Chromium 111+, Safari 16.4+, Firefox 128+).
    **Migration**
  - **Mechanical part:** `npx @maz-ui/upgrade ./` rewrites your code, bumps
    every `maz-ui` / `@maz-ui/*` entry in `package.json` to `^5.0.0`, and runs
    the right `pnpm`/`yarn`/`bun`/`npm install` for you.
  - **Judgment calls** (icon paths, theme preset reshape, chart animation
    default): connect [`@maz-ui/mcp`](https://maz-ui.com/guide/mcp) to your AI
    assistant and walk the guide section by section.
    **Links**
  - [Announcement](https://maz-ui.com/blog/v5)
  - [Migration guide](https://maz-ui.com/guide/migration-v5)
  - [`@maz-ui/upgrade` CLI](https://github.com/LouisMazel/maz-ui/tree/master/packages/upgrade)
  - [`@maz-ui/mcp` server](https://maz-ui.com/guide/mcp)
    > **Solo maintainer note:** v4 will receive no further support after v5
    > stable — no security fixes, no backports.

#### ⚠️ Breaking Changes

- ⚠️ Maz-ui v5 — theming overhaul, RTL-native components, ~8% lighter ([61883c03](https://github.com/LouisMazel/maz-ui/commit/61883c03))

  Maz-UI v5 is a focused major: a theming overhaul on top of Tailwind v4,
  RTL-correct components, a lighter chart, a simpler icon API, and a one-shot
  CLI to make the upgrade itself painless.
  **Highlights**
  - **Theming, top to bottom** — OKLCh color system for perceptually uniform
    scales, honest token names (`background` → `surface`, `border` → `divider`),
    a real radius scale, a `components` block to override per-component tokens,
    the new `nova` preset, and preset persistence across reloads.
  - **Logical direction by default** — every `left`/`right` prop, slot and CSS
    hook is now `start`/`end`. Set `dir="rtl"` and components mirror correctly.
  - **Lighter chart** — `MazChart` drops `vue-chartjs`, lazy-loads `chart.js`,
    and only registers the modules the chart `type` actually needs.
  - **Simpler icons** — one `icon` prop instead of four. New
    `@maz-ui/icons/raw/*` subpath for raw SVG inlining without a Vue component.
  - **Standardized sizes** — `MazBadge` joins the rest of the library on the
    `MazSize` keyword scale.
  - **~8% lighter library bundle** thanks to the chart, icon and theming
    refactors.
  - Modern browsers required (Chromium 111+, Safari 16.4+, Firefox 128+).
    **Migration**
  - **Mechanical part:** `npx @maz-ui/upgrade ./` rewrites your code, bumps
    every `maz-ui` / `@maz-ui/*` entry in `package.json` to `^5.0.0`, and runs
    the right `pnpm`/`yarn`/`bun`/`npm install` for you.
  - **Judgment calls** (icon paths, theme preset reshape, chart animation
    default): connect [`@maz-ui/mcp`](https://maz-ui.com/guide/mcp) to your AI
    assistant and walk the guide section by section.
    **Links**
  - [Announcement](https://maz-ui.com/blog/v5)
  - [Migration guide](https://maz-ui.com/guide/migration-v5)
  - [`@maz-ui/upgrade` CLI](https://github.com/LouisMazel/maz-ui/tree/master/packages/upgrade)
  - [`@maz-ui/mcp` server](https://maz-ui.com/guide/mcp)
    > **Solo maintainer note:** v4 will receive no further support after v5
    > stable — no security fixes, no backports.

### ❤️ Contributors

- Mazel (Loïc Mazuel) ([@LouisMazel](https://github.com/LouisMazel))

## v4.9.2 (2026-04-22)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.9.1...v4.9.2)

### 📦 Build

- Reset correctly vue peer dependencies versions ([23112bd2](https://github.com/LouisMazel/maz-ui/commit/23112bd2))

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.9.2-beta.0 (2026-04-21)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.9.1...v4.9.2-beta.0)

### 📦 Build

- Reset correctly vue peer dependencies versions ([23112bd2](https://github.com/LouisMazel/maz-ui/commit/23112bd2))

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.9.0 (2026-03-19)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.8.0...v4.9.0)

### 🚀 Features

- **@maz-ui/themes:** Persist resolved color mode in cookie for SSR dark mode detection ([abfb1bb8](https://github.com/LouisMazel/maz-ui/commit/abfb1bb8))

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.8.0 (2026-03-18)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.7.9...v4.8.0)

### 📦 Build

- **@maz-ui/eslint-config:** Upggrade @antfu/eslint-config to v7.7.2 ([4014c0a56](https://github.com/LouisMazel/maz-ui/commit/4014c0a56))

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.7.10-beta.0 (2026-03-16)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.7.9...v4.7.10-beta.0)

### 📦 Build

- **@maz-ui/eslint-config:** Upggrade @antfu/eslint-config to v7.7.2 ([4b959a8a](https://github.com/LouisMazel/maz-ui/commit/4b959a8a))

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.7.9 (2026-03-15)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.7.8...v4.7.9)

### 🩹 Fixes

- Replace internal barrel imports by selective imports ([4c9a8a1b](https://github.com/LouisMazel/maz-ui/commit/4c9a8a1b))

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.7.6 (2026-03-14)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.7.5...v4.7.6)

### 📦 Build

- Migrate vite to v8 ([a49418c5](https://github.com/LouisMazel/maz-ui/commit/a49418c5))

  Migrate build toolchain from Rollup + esbuild to Rolldown + Oxc.
  For library consumers:
  - ~8% smaller bundle size
  - More efficient treeshaking, less dead code shipped to your app
  - Better ES module output

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.7.5...v4.7.6-beta.0

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.7.5...v4.7.6-beta.0)

### 📦 Build

- Migrate vite to v8 ([771199de](https://github.com/LouisMazel/maz-ui/commit/771199de))

  Migrate build toolchain from Rollup + esbuild to Rolldown + Oxc.
  For library consumers:
  - ~8% smaller bundle size
  - More efficient treeshaking, less dead code shipped to your app
  - Better ES module output

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.7.3...v4.7.4

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.7.3...v4.7.4)

No relevant changes since last release

## v4.7.2...v4.7.3

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.7.2...v4.7.3)

No relevant changes since last release

## v4.7.1...v4.7.2

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.7.1...v4.7.2)

### 📦 Build

- Upgrade dependencies ([#1476](https://github.com/LouisMazel/maz-ui/pull/1476))

### ❤️ Contributors

- Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.7.0...v4.7.1

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.7.0...v4.7.1)

### 🩹 Fixes

- **@maz-ui/themes:** Make setupTheme always return synchronously to fix plugin state injection ([86b98e81](https://github.com/LouisMazel/maz-ui/commit/86b98e81))

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.6.2...v4.7.0

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.6.2...v4.7.0)

### 🚀 Features

- **maz-ui:** MazUiProvider - alternative to MazUi plugin ([aa9f599b](https://github.com/LouisMazel/maz-ui/commit/aa9f599b))

### 💅 Refactors

- **@maz-ui/themes:** Extract theme setup into modular utilities ([c803cd73](https://github.com/LouisMazel/maz-ui/commit/c803cd73))

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.7.0-beta.0...v4.7.0-beta.1

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.7.0-beta.0...v4.7.0-beta.1)

No relevant changes since last release

## v4.6.2...v4.7.0-beta.0

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.6.2...v4.7.0-beta.0)

### 🚀 Features

- **maz-ui:** MazUiProvider - alternative to MazUi plugin ([3a2018cc](https://github.com/LouisMazel/maz-ui/commit/3a2018cc))

### 💅 Refactors

- **@maz-ui/themes:** Extract theme setup into modular utilities ([cc2b8924](https://github.com/LouisMazel/maz-ui/commit/cc2b8924))

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.6.0...v4.6.1

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.6.0...v4.6.1)

### 📦 Build

- Upgrade dependencies ([5dd041ed6](https://github.com/LouisMazel/maz-ui/commit/5dd041ed6))

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.3.3...v4.4.0

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.3.3...v4.4.0)

### 💅 Refactors

- **@maz-ui/themes:** MazUi & pristine - increase border-width from 0.5px to 1px ([e0a8c1c7](https://github.com/LouisMazel/maz-ui/commit/e0a8c1c7))

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.3.3...v4.4.0-beta.1

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.3.3...v4.4.0-beta.1)

### 💅 Refactors

- **@maz-ui/themes:** MazUi & pristine - increase border-width from 0.5px to 1px ([1151a7baf](https://github.com/LouisMazel/maz-ui/commit/1151a7baf))

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.2.1...v4.3.0

No relevant changes since last release

## v4.3.0-beta.0...v4.3.0-rc.0

No relevant changes since last release

## v4.3.0-alpha.0...v4.3.0-alpha.1

No relevant changes since last release

## v4.2.0...v4.2.1

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.2.0...v4.2.1)

### 🩹 Fixes

- **@maz-ui/themes:** Safari issue with requestIdleCallback - fix #1361 ([#1361](https://github.com/LouisMazel/maz-ui/issues/1361))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.2.1-beta.0...v4.2.1-beta.2

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.2.1-beta.0...v4.2.1-beta.2)

### 🩹 Fixes

- **@maz-ui/themes:** Safari issue with requestIdleCallback - fix #1361 ([#1361](https://github.com/LouisMazel/maz-ui/issues/1361))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.2.1-alpha.16...v4.2.1-beta.0

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.2.1-alpha.16...v4.2.1-beta.0)

No relevant changes since last release

## v4.2.1-alpha.9...v4.2.1-alpha.10

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.2.1-alpha.9...v4.2.1-alpha.10)

No relevant changes for this release

## v4.2.1-alpha.8...v4.2.1-alpha.9

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.2.1-alpha.8...v4.2.1-alpha.9)

No relevant changes for this release

## v4.1.8-beta.2...v4.1.8-beta.3

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.1.8-beta.2...v4.1.8-beta.3)

**Note:** No relevant commits found

## v4.1.8-beta.1...v4.1.8-beta.2

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.1.8-beta.1...v4.1.8-beta.2)

**Note:** No relevant commits found

## v4.1.8-beta.0...v4.1.8-beta.1

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.1.8-beta.0...v4.1.8-beta.1)

**Note:** No relevant commits found

## v4.1.7-beta.8...v4.1.8-beta.0

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.1.7-beta.8...v4.1.8-beta.0)

### 🔥 Performance

- Tree-shaking improvements of packages ([4dd42ba4](https://github.com/LouisMazel/maz-ui/commit/4dd42ba4))

### 💅 Refactors

- **@maz-ui/themes:** Introduce darkClass option & fix some bugs with current colorMode and auto update theme when browser color scheme changes ([58e973eb](https://github.com/LouisMazel/maz-ui/commit/58e973eb))
- **@maz-ui/themes:** Introduce darkClass option & fix some bugs with current colorMode and auto update theme when browser color scheme changes ([ba0a1a28](https://github.com/LouisMazel/maz-ui/commit/ba0a1a28))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.1.6...v4.1.7

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.1.6...v4.1.7)

### 🔥 Performance

- Tree-shaking improvements of packages ([4dd42ba4](https://github.com/LouisMazel/maz-ui/commit/4dd42ba4))

### 💅 Refactors

- **@maz-ui/themes:** Introduce darkClass option & fix some bugs with current colorMode and auto update theme when browser color scheme changes ([ba0a1a28](https://github.com/LouisMazel/maz-ui/commit/ba0a1a28))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.1.7-beta.7...v4.1.7-beta.8

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.1.7-beta.7...v4.1.7-beta.8)

**Note:** No relevant commits found

## v4.1.7-beta.6...v4.1.7-beta.7

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.1.7-beta.6...v4.1.7-beta.7)

**Note:** No relevant commits found

## v4.1.7-beta.5...v4.1.7-beta.6

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.1.7-beta.5...v4.1.7-beta.6)

**Note:** No relevant commits found

## v4.1.7-beta.4...v4.1.7-beta.5

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.1.7-beta.4...v4.1.7-beta.5)

### 💅 Refactors

- **@maz-ui/themes:** Introduce darkClass option & fix some bugs with current colorMode and auto update theme when browser color scheme changes ([58e973eb](https://github.com/LouisMazel/maz-ui/commit/58e973eb))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.1.7-beta.3...v4.1.7-beta.4

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.1.7-beta.3...v4.1.7-beta.4)

**Note:** No relevant commits found

## v4.1.7-beta.2...v4.1.7-beta.3

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.1.7-beta.2...v4.1.7-beta.3)

**Note:** No relevant commits found

## v4.1.7-beta.1...v4.1.7-beta.2

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.1.7-beta.1...v4.1.7-beta.2)

**Note:** No relevant commits found

## v4.1.7-beta.0...v4.1.7-beta.1

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.1.7-beta.0...v4.1.7-beta.1)

**Note:** No relevant commits found

## v4.1.6...v4.1.7-beta.0

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.1.6...v4.1.7-beta.0)

**Note:** No relevant commits found

## v4.1.5...v4.1.6

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.1.5...v4.1.6)

**Note:** No relevant commits found

## v4.1.4...v4.1.5

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.1.4...v4.1.5)

### 🩹 Fixes

- **@maz-ui/themes:** Infinite loop when html class changed during the color mode switching ([d919e5225](https://github.com/LouisMazel/maz-ui/commit/d919e5225))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.1.3...v4.1.4

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.1.3...v4.1.4)

### 💅 Refactors

- **@maz-ui/themes:** UseTheme expose currentPreset ([80b4274a0](https://github.com/LouisMazel/maz-ui/commit/80b4274a0))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.1.2...v4.1.3

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.1.2...v4.1.3)

**Note:** No relevant commits found

## v4.1.1-beta.1...v4.1.2

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.1.1-beta.1...v4.1.2)

### 💅 Refactors

- **@maz-ui/themes:** Preset is only required when strategy is runtime or hybrid ([a1585f765](https://github.com/LouisMazel/maz-ui/commit/a1585f765))
- **@maz-ui/themes:** Preset is only required when strategy is runtime or hybrid ([f4c0d1ecf](https://github.com/LouisMazel/maz-ui/commit/f4c0d1ecf))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.1.1-beta.0...v4.1.1

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.1.1-beta.0...v4.1.1)

### 💅 Refactors

- **@maz-ui/themes:** Preset is only required when strategy is runtime or hybrid ([a1585f765](https://github.com/LouisMazel/maz-ui/commit/a1585f765))
- **@maz-ui/themes:** Preset is only required when strategy is runtime or hybrid ([f4c0d1ecf](https://github.com/LouisMazel/maz-ui/commit/f4c0d1ecf))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.1.1-beta.0...v4.1.1-beta.1

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.1.1-beta.0...v4.1.1-beta.1)

**Note:** No relevant commits found

## v4.1.0...v4.1.1-beta.0

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.1.0...v4.1.1-beta.0)

### 💅 Refactors

- **@maz-ui/themes:** Preset is only required when strategy is runtime or hybrid ([a1585f765](https://github.com/LouisMazel/maz-ui/commit/a1585f765))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.0.1...v4.1.0

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.0.1...v4.1.0)

### 🚀 Features

- **@maz-ui/nuxt:** State of isDark is automatically updated when dark class is added on the html element ([c244721b9](https://github.com/LouisMazel/maz-ui/commit/c244721b9))

### 🩹 Fixes

- **@maz-ui/themes:** Theme switching when multiples style element existing ([aa7d8d3e4](https://github.com/LouisMazel/maz-ui/commit/aa7d8d3e4))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.0.0-beta.39...v4.0.1

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.0.0-beta.39...v4.0.1)

### 💅 Refactors

- **@maz-ui/themes:** Preset can be optional for buildtime strategie ([55d124287](https://github.com/LouisMazel/maz-ui/commit/55d124287))
- **maz-ui:** Adjust destructive color to be darker ([f9bef9710](https://github.com/LouisMazel/maz-ui/commit/f9bef9710))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.0.0-beta.39...v4.0.0

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.0.0-beta.39...v4.0.0)

**Note:** No relevant commits found

## v4.0.0-beta.37...v4.0.0-beta.38

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.0.0-beta.37...v4.0.0-beta.38)

**Note:** No relevant commits found

## v4.0.0-beta.36...v4.0.0-beta.37

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.0.0-beta.36...v4.0.0-beta.37)

**Note:** No relevant commits found

## v4.0.0-beta.35...v4.0.0-beta.36

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.0.0-beta.35...v4.0.0-beta.36)

**Note:** No relevant commits found

## v4.0.0-beta.34...v4.0.0-beta.35

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.0.0-beta.34...v4.0.0-beta.35)

### 💅 Refactors

- **@maz-ui/themes:** Adjust color generation with min max color luminosity ([d26a0f17b](https://github.com/LouisMazel/maz-ui/commit/d26a0f17b))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.0.0-beta.33...v4.0.0-beta.34

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.0.0-beta.33...v4.0.0-beta.34)

**Note:** No relevant commits found

## v4.0.0-beta.32...v4.0.0-beta.33

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.0.0-beta.32...v4.0.0-beta.33)

**Note:** No relevant commits found

## v4.0.0-beta.31...v4.0.0-beta.32

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.0.0-beta.31...v4.0.0-beta.32)

**Note:** No relevant commits found

## v4.0.0-beta.30...v4.0.0-beta.31

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.0.0-beta.30...v4.0.0-beta.31)

**Note:** No relevant commits found

## v4.0.0-beta.29...v4.0.0-beta.30

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.0.0-beta.29...v4.0.0-beta.30)

**Note:** No relevant commits found

## v4.0.0-beta.28...v4.0.0-beta.29

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.0.0-beta.28...v4.0.0-beta.29)

**Note:** No relevant commits found

## v4.0.0-beta.27...v4.0.0-beta.28

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.0.0-beta.27...v4.0.0-beta.28)

**Note:** No relevant commits found

## v4.0.0-beta.26...v4.0.0-beta.27

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.0.0-beta.26...v4.0.0-beta.27)

**Note:** No relevant commits found

## v4.0.0-beta.25...v4.0.0-beta.26

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.0.0-beta.25...v4.0.0-beta.26)

**Note:** No relevant commits found

## v4.0.0-beta.24...v4.0.0-beta.25

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.0.0-beta.24...v4.0.0-beta.25)

**Note:** No relevant commits found

## v4.0.0-beta.23...v4.0.0-beta.24

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.0.0-beta.23...v4.0.0-beta.24)

**Note:** No relevant commits found

## v4.0.0-beta.22...v4.0.0-beta.23

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.0.0-beta.22...v4.0.0-beta.23)

**Note:** No relevant commits found

## v4.0.0-beta.21...v4.0.0-beta.22

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.0.0-beta.21...v4.0.0-beta.22)

### 💅 Refactors

- **@maz-ui/themes:** Update theme system and improve color mode handling ([034d009e9](https://github.com/LouisMazel/maz-ui/commit/034d009e9))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.0.0-beta.20...v4.0.0-beta.21

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.0.0-beta.20...v4.0.0-beta.21)

**Note:** No relevant commits found

## v4.0.0-beta.19...v4.0.0-beta.20

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.0.0-beta.19...v4.0.0-beta.20)

**Note:** No relevant commits found

## v4.0.0-beta.18...v4.0.0-beta.19

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.0.0-beta.18...v4.0.0-beta.19)

### 🚀 Features

- **@maz-ui/themes:** New package - create and manage theme with maz-ui ([d81463fc0](https://github.com/LouisMazel/maz-ui/commit/d81463fc0))
- **@maz-ui/nuxt:** Implemente @maz-ui/themes - set and manage themes with nuxt ([0dc3d8656](https://github.com/LouisMazel/maz-ui/commit/0dc3d8656))
- **maz-ui:** Implement new theme manager provided by @maz-ui/themes ([f6978f418](https://github.com/LouisMazel/maz-ui/commit/f6978f418))
- **@maz-ui/themes:** New package - create and manage theme with maz-ui ([41516f9af](https://github.com/LouisMazel/maz-ui/commit/41516f9af))
- **@maz-ui/themes:** Adding new theme named obsidian ([3337ba6aa](https://github.com/LouisMazel/maz-ui/commit/3337ba6aa))
- **maz-ui:** MazInputPhoneNumber, MazSelect, MazDropdown and vTooltip display the content in a popover ([d92eed803](https://github.com/LouisMazel/maz-ui/commit/d92eed803))
- **@maz-ui/translations:** New packages to manage maz-ui's translations easily ([05f936be9](https://github.com/LouisMazel/maz-ui/commit/05f936be9))
- **maz-ui:** MazSelectCountry - new form component to select country and languages ([c04555fa1](https://github.com/LouisMazel/maz-ui/commit/c04555fa1))
- **@maz-ui/themes:** Use cookie to store color mode ([e9853bec1](https://github.com/LouisMazel/maz-ui/commit/e9853bec1))
- **@maz-ui/themes:** Add new option to choose the color modes supported ([2bdde86e0](https://github.com/LouisMazel/maz-ui/commit/2bdde86e0))
- **@maz-ui/themes:** New package - create and manage theme with maz-ui ([5c5a8f4f4](https://github.com/LouisMazel/maz-ui/commit/5c5a8f4f4))
- **@maz-ui/nuxt:** Implemente @maz-ui/themes - set and manage themes with nuxt ([7915d1e73](https://github.com/LouisMazel/maz-ui/commit/7915d1e73))
- **maz-ui:** Implement new theme manager provided by @maz-ui/themes ([58344db69](https://github.com/LouisMazel/maz-ui/commit/58344db69))
- **@maz-ui/themes:** New package - create and manage theme with maz-ui ([a1cdaf475](https://github.com/LouisMazel/maz-ui/commit/a1cdaf475))
- **@maz-ui/themes:** Adding new theme named obsidian ([f697d2bf8](https://github.com/LouisMazel/maz-ui/commit/f697d2bf8))
- **maz-ui:** MazInputPhoneNumber, MazSelect, MazDropdown and vTooltip display the content in a popover ([9ec5e3a99](https://github.com/LouisMazel/maz-ui/commit/9ec5e3a99))
- **@maz-ui/translations:** New packages to manage maz-ui's translations easily ([edebcbf3d](https://github.com/LouisMazel/maz-ui/commit/edebcbf3d))
- **maz-ui:** MazSelectCountry - new form component to select country and languages ([38111a052](https://github.com/LouisMazel/maz-ui/commit/38111a052))
- **@maz-ui/themes:** Use cookie to store color mode ([f20621394](https://github.com/LouisMazel/maz-ui/commit/f20621394))
- **@maz-ui/themes:** Add new option to choose the color modes supported ([f516e9eeb](https://github.com/LouisMazel/maz-ui/commit/f516e9eeb))

### 🩹 Fixes

- **@maz-ui/themes:** Correct bad typing of definePreset method ([dbddb3627](https://github.com/LouisMazel/maz-ui/commit/dbddb3627))
- **@maz-ui/icons:** Export svg files correctly ([5ede33435](https://github.com/LouisMazel/maz-ui/commit/5ede33435))
- Package config to be published on npm ([c4569ba86](https://github.com/LouisMazel/maz-ui/commit/c4569ba86))
- **@maz-ui/themes:** Force dark or light mode with colorMode config ([4fda941c4](https://github.com/LouisMazel/maz-ui/commit/4fda941c4))
- **@maz-ui/themes:** Correct bad typing of definePreset method ([f13148edd](https://github.com/LouisMazel/maz-ui/commit/f13148edd))
- **@maz-ui/icons:** Export svg files correctly ([eb654c44c](https://github.com/LouisMazel/maz-ui/commit/eb654c44c))
- Package config to be published on npm ([64f4c6740](https://github.com/LouisMazel/maz-ui/commit/64f4c6740))
- **@maz-ui/themes:** Force dark or light mode with colorMode config ([d7ce92f61](https://github.com/LouisMazel/maz-ui/commit/d7ce92f61))

### 💅 Refactors

- **maz-ui:** Apply default border color to components ([98566be9c](https://github.com/LouisMazel/maz-ui/commit/98566be9c))
- **@maz-ui/themes:** Compatibility with vue and nuxt improvements ([53ccfd3c9](https://github.com/LouisMazel/maz-ui/commit/53ccfd3c9))
- **maz-ui:** Apply default border color to components ([99d7956a9](https://github.com/LouisMazel/maz-ui/commit/99d7956a9))
- **@maz-ui/themes:** Compatibility with vue and nuxt improvements ([7201434c3](https://github.com/LouisMazel/maz-ui/commit/7201434c3))

### 📖 Documentation

- **docs:** @maz-ui/nuxt - new documentation ([47ebb0a99](https://github.com/LouisMazel/maz-ui/commit/47ebb0a99))
- **docs:** @maz-ui/nuxt - new documentation ([4294d5f9a](https://github.com/LouisMazel/maz-ui/commit/4294d5f9a))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.0.0-beta.17...v4.0.0-beta.18

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.0.0-beta.17...v4.0.0-beta.18)

### 🚀 Features

- **@maz-ui/themes:** New package - create and manage theme with maz-ui ([d81463fc0](https://github.com/LouisMazel/maz-ui/commit/d81463fc0))
- **@maz-ui/nuxt:** Implemente @maz-ui/themes - set and manage themes with nuxt ([0dc3d8656](https://github.com/LouisMazel/maz-ui/commit/0dc3d8656))
- **maz-ui:** Implement new theme manager provided by @maz-ui/themes ([f6978f418](https://github.com/LouisMazel/maz-ui/commit/f6978f418))
- **@maz-ui/themes:** New package - create and manage theme with maz-ui ([41516f9af](https://github.com/LouisMazel/maz-ui/commit/41516f9af))
- **@maz-ui/themes:** Adding new theme named obsidian ([3337ba6aa](https://github.com/LouisMazel/maz-ui/commit/3337ba6aa))
- **maz-ui:** MazInputPhoneNumber, MazSelect, MazDropdown and vTooltip display the content in a popover ([d92eed803](https://github.com/LouisMazel/maz-ui/commit/d92eed803))
- **@maz-ui/translations:** New packages to manage maz-ui's translations easily ([05f936be9](https://github.com/LouisMazel/maz-ui/commit/05f936be9))
- **maz-ui:** MazSelectCountry - new form component to select country and languages ([c04555fa1](https://github.com/LouisMazel/maz-ui/commit/c04555fa1))
- **@maz-ui/themes:** Use cookie to store color mode ([e9853bec1](https://github.com/LouisMazel/maz-ui/commit/e9853bec1))
- **@maz-ui/themes:** New package - create and manage theme with maz-ui ([5c5a8f4f4](https://github.com/LouisMazel/maz-ui/commit/5c5a8f4f4))
- **@maz-ui/nuxt:** Implemente @maz-ui/themes - set and manage themes with nuxt ([7915d1e73](https://github.com/LouisMazel/maz-ui/commit/7915d1e73))
- **maz-ui:** Implement new theme manager provided by @maz-ui/themes ([58344db69](https://github.com/LouisMazel/maz-ui/commit/58344db69))
- **@maz-ui/themes:** New package - create and manage theme with maz-ui ([a1cdaf475](https://github.com/LouisMazel/maz-ui/commit/a1cdaf475))
- **@maz-ui/themes:** Adding new theme named obsidian ([f697d2bf8](https://github.com/LouisMazel/maz-ui/commit/f697d2bf8))
- **maz-ui:** MazInputPhoneNumber, MazSelect, MazDropdown and vTooltip display the content in a popover ([9ec5e3a99](https://github.com/LouisMazel/maz-ui/commit/9ec5e3a99))
- **@maz-ui/translations:** New packages to manage maz-ui's translations easily ([edebcbf3d](https://github.com/LouisMazel/maz-ui/commit/edebcbf3d))
- **maz-ui:** MazSelectCountry - new form component to select country and languages ([38111a052](https://github.com/LouisMazel/maz-ui/commit/38111a052))
- **@maz-ui/themes:** Use cookie to store color mode ([f20621394](https://github.com/LouisMazel/maz-ui/commit/f20621394))
- **@maz-ui/themes:** Add new option to choose the color modes supported ([f516e9eeb](https://github.com/LouisMazel/maz-ui/commit/f516e9eeb))

### 🩹 Fixes

- **@maz-ui/themes:** Correct bad typing of definePreset method ([dbddb3627](https://github.com/LouisMazel/maz-ui/commit/dbddb3627))
- **@maz-ui/icons:** Export svg files correctly ([5ede33435](https://github.com/LouisMazel/maz-ui/commit/5ede33435))
- Package config to be published on npm ([c4569ba86](https://github.com/LouisMazel/maz-ui/commit/c4569ba86))
- **@maz-ui/themes:** Force dark or light mode with colorMode config ([4fda941c4](https://github.com/LouisMazel/maz-ui/commit/4fda941c4))
- **@maz-ui/themes:** Correct bad typing of definePreset method ([f13148edd](https://github.com/LouisMazel/maz-ui/commit/f13148edd))
- **@maz-ui/icons:** Export svg files correctly ([eb654c44c](https://github.com/LouisMazel/maz-ui/commit/eb654c44c))
- Package config to be published on npm ([64f4c6740](https://github.com/LouisMazel/maz-ui/commit/64f4c6740))
- **@maz-ui/themes:** Force dark or light mode with colorMode config ([d7ce92f61](https://github.com/LouisMazel/maz-ui/commit/d7ce92f61))

### 💅 Refactors

- **maz-ui:** Apply default border color to components ([98566be9c](https://github.com/LouisMazel/maz-ui/commit/98566be9c))
- **@maz-ui/themes:** Compatibility with vue and nuxt improvements ([53ccfd3c9](https://github.com/LouisMazel/maz-ui/commit/53ccfd3c9))
- **maz-ui:** Apply default border color to components ([99d7956a9](https://github.com/LouisMazel/maz-ui/commit/99d7956a9))
- **@maz-ui/themes:** Compatibility with vue and nuxt improvements ([7201434c3](https://github.com/LouisMazel/maz-ui/commit/7201434c3))

### 📖 Documentation

- **docs:** @maz-ui/nuxt - new documentation ([47ebb0a99](https://github.com/LouisMazel/maz-ui/commit/47ebb0a99))
- **docs:** @maz-ui/nuxt - new documentation ([4294d5f9a](https://github.com/LouisMazel/maz-ui/commit/4294d5f9a))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.0.0-beta.16...v4.0.0-beta.17

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.0.0-beta.16...v4.0.0-beta.17)

**Note:** No relevant commits found

## v4.0.0-beta.15...v4.0.0-beta.16

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.0.0-beta.15...v4.0.0-beta.16)

### 🚀 Features

- **@maz-ui/themes:** New package - create and manage theme with maz-ui ([7726ff8e7](https://github.com/LouisMazel/maz-ui/commit/7726ff8e7))
- **@maz-ui/nuxt:** Implemente @maz-ui/themes - set and manage themes with nuxt ([d369b1f62](https://github.com/LouisMazel/maz-ui/commit/d369b1f62))
- **maz-ui:** Implement new theme manager provided by @maz-ui/themes ([bc23c6a66](https://github.com/LouisMazel/maz-ui/commit/bc23c6a66))
- **@maz-ui/themes:** New package - create and manage theme with maz-ui ([a6ce6e642](https://github.com/LouisMazel/maz-ui/commit/a6ce6e642))
- **@maz-ui/themes:** Adding new theme named obsidian ([ffa642146](https://github.com/LouisMazel/maz-ui/commit/ffa642146))
- **maz-ui:** MazInputPhoneNumber, MazSelect, MazDropdown and vTooltip display the content in a popover ([44406d094](https://github.com/LouisMazel/maz-ui/commit/44406d094))
- **@maz-ui/translations:** New packages to manage maz-ui's translations easily ([f8c2518f0](https://github.com/LouisMazel/maz-ui/commit/f8c2518f0))
- **maz-ui:** MazSelectCountry - new form component to select country and languages ([97fedf75e](https://github.com/LouisMazel/maz-ui/commit/97fedf75e))
- **@maz-ui/themes:** Use cookie to store color mode ([780157cd7](https://github.com/LouisMazel/maz-ui/commit/780157cd7))
- **@maz-ui/themes:** New package - create and manage theme with maz-ui ([d81463fc0](https://github.com/LouisMazel/maz-ui/commit/d81463fc0))
- **@maz-ui/nuxt:** Implemente @maz-ui/themes - set and manage themes with nuxt ([0dc3d8656](https://github.com/LouisMazel/maz-ui/commit/0dc3d8656))
- **maz-ui:** Implement new theme manager provided by @maz-ui/themes ([f6978f418](https://github.com/LouisMazel/maz-ui/commit/f6978f418))
- **@maz-ui/themes:** New package - create and manage theme with maz-ui ([41516f9af](https://github.com/LouisMazel/maz-ui/commit/41516f9af))
- **@maz-ui/themes:** Adding new theme named obsidian ([3337ba6aa](https://github.com/LouisMazel/maz-ui/commit/3337ba6aa))
- **maz-ui:** MazInputPhoneNumber, MazSelect, MazDropdown and vTooltip display the content in a popover ([d92eed803](https://github.com/LouisMazel/maz-ui/commit/d92eed803))
- **@maz-ui/translations:** New packages to manage maz-ui's translations easily ([05f936be9](https://github.com/LouisMazel/maz-ui/commit/05f936be9))
- **maz-ui:** MazSelectCountry - new form component to select country and languages ([c04555fa1](https://github.com/LouisMazel/maz-ui/commit/c04555fa1))
- **@maz-ui/themes:** Use cookie to store color mode ([e9853bec1](https://github.com/LouisMazel/maz-ui/commit/e9853bec1))

### 🩹 Fixes

- **@maz-ui/themes:** Correct bad typing of definePreset method ([e2324fe3b](https://github.com/LouisMazel/maz-ui/commit/e2324fe3b))
- **@maz-ui/icons:** Export svg files correctly ([dd760f3d0](https://github.com/LouisMazel/maz-ui/commit/dd760f3d0))
- Package config to be published on npm ([ceb1f68f2](https://github.com/LouisMazel/maz-ui/commit/ceb1f68f2))
- **@maz-ui/themes:** Force dark or light mode with colorMode config ([6b333d206](https://github.com/LouisMazel/maz-ui/commit/6b333d206))
- **@maz-ui/themes:** Correct bad typing of definePreset method ([dbddb3627](https://github.com/LouisMazel/maz-ui/commit/dbddb3627))
- **@maz-ui/icons:** Export svg files correctly ([5ede33435](https://github.com/LouisMazel/maz-ui/commit/5ede33435))
- Package config to be published on npm ([c4569ba86](https://github.com/LouisMazel/maz-ui/commit/c4569ba86))
- **@maz-ui/themes:** Force dark or light mode with colorMode config ([4fda941c4](https://github.com/LouisMazel/maz-ui/commit/4fda941c4))

### 💅 Refactors

- **maz-ui:** Apply default border color to components ([9254573d0](https://github.com/LouisMazel/maz-ui/commit/9254573d0))
- **@maz-ui/themes:** Compatibility with vue and nuxt improvements ([cd369d2f0](https://github.com/LouisMazel/maz-ui/commit/cd369d2f0))
- **maz-ui:** Apply default border color to components ([98566be9c](https://github.com/LouisMazel/maz-ui/commit/98566be9c))
- **@maz-ui/themes:** Compatibility with vue and nuxt improvements ([53ccfd3c9](https://github.com/LouisMazel/maz-ui/commit/53ccfd3c9))

### 📖 Documentation

- **docs:** @maz-ui/nuxt - new documentation ([275746bcc](https://github.com/LouisMazel/maz-ui/commit/275746bcc))
- **docs:** @maz-ui/nuxt - new documentation ([47ebb0a99](https://github.com/LouisMazel/maz-ui/commit/47ebb0a99))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.0.0-beta.14...v4.0.0-beta.15

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.0.0-beta.14...v4.0.0-beta.15)

**Note:** No relevant commits found

## v4.0.0-beta.13...v4.0.0-beta.14

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.0.0-beta.13...v4.0.0-beta.14)

**Note:** No relevant commits found

## v4.0.0-beta.12...v4.0.0-beta.13

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.0.0-beta.12...v4.0.0-beta.13)

**Note:** No relevant commits found

## v4.0.0-beta.11...v4.0.0-beta.12

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.0.0-beta.11...v4.0.0-beta.12)

**Note:** No relevant commits found

## v4.0.0-beta.10...v4.0.0-beta.11

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.0.0-beta.10...v4.0.0-beta.11)

**Note:** Version bump only to follow ecosystem versioning

## v4.0.0-beta.9...v4.0.0-beta.10

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.0.0-beta.9...v4.0.0-beta.10)

**Note:** Version bump only to follow ecosystem versioning

## v4.0.0-beta.8...v4.0.0-beta.9

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.0.0-beta.8...v4.0.0-beta.9)

**Note:** Version bump only to follow ecosystem versioning

## v4.0.0-beta.7...v4.0.0-beta.8

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.0.0-beta.7...v4.0.0-beta.8)

**Note:** Version bump only to follow ecosystem versioning

## v4.0.0-beta.6...v4.0.0-beta.7

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.0.0-beta.6...v4.0.0-beta.7)

**Note:** Version bump only to follow ecosystem versioning

## v4.0.0-beta.5...v4.0.0-beta.6

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.0.0-beta.5...v4.0.0-beta.6)

**Note:** Version bump only to follow ecosystem versioning

## [4.0.0-beta.4](https://github.com/LouisMazel/maz-ui/compare/v4.0.0-beta.3...v4.0.0-beta.4) (2025-07-10)

### Bug Fixes

- **@maz-ui/themes:** force dark or light mode with colorMode config ([6b333d2](https://github.com/LouisMazel/maz-ui/commit/6b333d206b0340828e621e52047cb92362641e44))

## 4.0.0-beta.3 (2025-07-10)

- chore: remove catalog feature from pnpm workspace ([0176319](https://github.com/LouisMazel/maz-ui/commit/0176319))

## 4.0.0-beta.1 (2025-07-09)

- chore: implement changesets to manage versions and releases ([65fcca2](https://github.com/LouisMazel/maz-ui/commit/65fcca2))
- chore: upgrade dependencies ([a03114e](https://github.com/LouisMazel/maz-ui/commit/a03114e))
- chore: use lerna x nx to cache flows ([b2bcc47](https://github.com/LouisMazel/maz-ui/commit/b2bcc47))
- chore: use lerna x nx to cache flows ([de1bd9b](https://github.com/LouisMazel/maz-ui/commit/de1bd9b))
- chore(maz-ui): separate formatters and utility methods ([0468ddd](https://github.com/LouisMazel/maz-ui/commit/0468ddd))
- chore(release): version packages 4.0.0-beta.0 ([531325a](https://github.com/LouisMazel/maz-ui/commit/531325a))
- fix: package config to be published on npm ([ceb1f68](https://github.com/LouisMazel/maz-ui/commit/ceb1f68))
- feat(@maz-ui/nuxt): implemente @maz-ui/themes - set and manage themes with nuxt ([d369b1f](https://github.com/LouisMazel/maz-ui/commit/d369b1f))
- feat(@maz-ui/themes): adding new theme named obsidian ([ffa6421](https://github.com/LouisMazel/maz-ui/commit/ffa6421))
- feat(@maz-ui/themes): new package - create and manage theme with maz-ui ([a6ce6e6](https://github.com/LouisMazel/maz-ui/commit/a6ce6e6))
- feat(@maz-ui/themes): new package - create and manage theme with maz-ui ([7726ff8](https://github.com/LouisMazel/maz-ui/commit/7726ff8))
- feat(@maz-ui/themes): use cookie to store color mode ([780157c](https://github.com/LouisMazel/maz-ui/commit/780157c))
- feat(@maz-ui/translations): new packages to manage maz-ui's translations easily ([f8c2518](https://github.com/LouisMazel/maz-ui/commit/f8c2518))
- fix(@maz-ui/icons): export svg files correctly ([dd760f3](https://github.com/LouisMazel/maz-ui/commit/dd760f3))
- fix(@maz-ui/themes): correct bad typing of definePreset method ([e2324fe](https://github.com/LouisMazel/maz-ui/commit/e2324fe))
- refactor(@maz-ui/themes): compatibility with vue and nuxt improvements ([cd369d2](https://github.com/LouisMazel/maz-ui/commit/cd369d2))
- feat(maz-ui): implement new theme manager provided by @maz-ui/themes ([bc23c6a](https://github.com/LouisMazel/maz-ui/commit/bc23c6a))
- feat(maz-ui): MazInputPhoneNumber, MazSelect, MazDropdown and vTooltip display the content in a popo ([44406d0](https://github.com/LouisMazel/maz-ui/commit/44406d0))
- feat(maz-ui): MazSelectCountry - new form component to select country and languages ([97fedf7](https://github.com/LouisMazel/maz-ui/commit/97fedf7))
- refactor(maz-ui): apply default border color to components ([9254573](https://github.com/LouisMazel/maz-ui/commit/9254573))
- docs(docs): @maz-ui/nuxt - new documentation ([275746b](https://github.com/LouisMazel/maz-ui/commit/275746b))

## 4.0.0-beta.0 (2025-07-09)

- fix: package config to be published on npm ([ceb1f68](https://github.com/LouisMazel/maz-ui/commit/ceb1f68))
- feat(@maz-ui/nuxt): implemente @maz-ui/themes - set and manage themes with nuxt ([d369b1f](https://github.com/LouisMazel/maz-ui/commit/d369b1f))
- feat(@maz-ui/themes): adding new theme named obsidian ([ffa6421](https://github.com/LouisMazel/maz-ui/commit/ffa6421))
- feat(@maz-ui/themes): new package - create and manage theme with maz-ui ([a6ce6e6](https://github.com/LouisMazel/maz-ui/commit/a6ce6e6))
- feat(@maz-ui/themes): new package - create and manage theme with maz-ui ([7726ff8](https://github.com/LouisMazel/maz-ui/commit/7726ff8))
- feat(@maz-ui/themes): use cookie to store color mode ([780157c](https://github.com/LouisMazel/maz-ui/commit/780157c))
- feat(@maz-ui/translations): new packages to manage maz-ui's translations easily ([f8c2518](https://github.com/LouisMazel/maz-ui/commit/f8c2518))
- fix(@maz-ui/icons): export svg files correctly ([dd760f3](https://github.com/LouisMazel/maz-ui/commit/dd760f3))
- fix(@maz-ui/themes): correct bad typing of definePreset method ([e2324fe](https://github.com/LouisMazel/maz-ui/commit/e2324fe))
- refactor(@maz-ui/themes): compatibility with vue and nuxt improvements ([cd369d2](https://github.com/LouisMazel/maz-ui/commit/cd369d2))
- chore: implement changesets to manage versions and releases ([65fcca2](https://github.com/LouisMazel/maz-ui/commit/65fcca2))
- chore: upgrade dependencies ([a03114e](https://github.com/LouisMazel/maz-ui/commit/a03114e))
- chore: use lerna x nx to cache flows ([b2bcc47](https://github.com/LouisMazel/maz-ui/commit/b2bcc47))
- chore: use lerna x nx to cache flows ([de1bd9b](https://github.com/LouisMazel/maz-ui/commit/de1bd9b))
- chore(maz-ui): separate formatters and utility methods ([0468ddd](https://github.com/LouisMazel/maz-ui/commit/0468ddd))
- feat(maz-ui): implement new theme manager provided by @maz-ui/themes ([bc23c6a](https://github.com/LouisMazel/maz-ui/commit/bc23c6a))
- feat(maz-ui): MazInputPhoneNumber, MazSelect, MazDropdown and vTooltip display the content in a popo ([44406d0](https://github.com/LouisMazel/maz-ui/commit/44406d0))
- feat(maz-ui): MazSelectCountry - new form component to select country and languages ([97fedf7](https://github.com/LouisMazel/maz-ui/commit/97fedf7))
- refactor(maz-ui): apply default border color to components ([9254573](https://github.com/LouisMazel/maz-ui/commit/9254573))
- docs(docs): @maz-ui/nuxt - new documentation ([275746b](https://github.com/LouisMazel/maz-ui/commit/275746b))
