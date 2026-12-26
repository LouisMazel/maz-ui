# Change Log

## v5.9.0-beta.18 (2026-12-26)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.9.0-beta.17...v5.9.0-beta.18)

### 🚀 Features

- **nuxt:** Auto-import `useWakeLock` ([058e89436](https://github.com/LouisMazel/maz-ui/commit/058e89436))

  Turn it off with `composables: { useWakeLock: false }` in the `mazUi` options.

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v5.9.0-beta.17 (2026-12-26)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.9.0-beta.16...v5.9.0-beta.17)

### 📦 Build

- **deps:** Update 10 dependencies ([#1808](https://github.com/LouisMazel/maz-ui/pull/1808))

  - @nuxt/devtools-kit ^4.3.0 -> ^4.4.0
  - figlet ^1.13.0 -> ^1.13.2
  - marked ^18.4.2 -> ^18.4.4
  - shiki ^4.7.0 -> ^4.8.2
  - stylelint-plugin-tailwindcss ^3.2.8 -> ^3.2.9

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v5.9.0-beta.16 (2026-12-26)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.9.0-beta.15...v5.9.0-beta.16)

No relevant changes since last release

## v5.9.0-beta.15 (2026-12-24)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.9.0-beta.14...v5.9.0-beta.15)

No relevant changes since last release

## v5.9.0-beta.14 (2026-12-23)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.9.0-beta.13...v5.9.0-beta.14)

### 🚀 Features

- **nuxt:** Put the CSS of each page in its HTML with `css.inline` ([9a68e67f3](https://github.com/LouisMazel/maz-ui/commit/9a68e67f3))

  A page shows up as soon as its HTML is there, without waiting for its CSS files: useful for the first visit of a public site. Only the CSS the page already links is inlined, on the prerendered and server rendered pages. The option is off by default:

  ```ts
  export default defineNuxtConfig({
    modules: ['@maz-ui/nuxt'],
    mazUi: {
      css: { inline: true },
    },
  })
  ```

  The HTML gets heavier: see [when to use it](https://maz-ui.com/ecosystem/nuxt#css-in-the-html).

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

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

No relevant changes since last release

## v5.9.0-beta.8 (2026-12-14)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.9.0-beta.7...v5.9.0-beta.8)

No relevant changes since last release

## v5.9.0-beta.7 (2026-12-08)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.9.0-beta.6...v5.9.0-beta.7)

### 📦 Build

- **deps:** Update 26 dependencies ([#1787](https://github.com/LouisMazel/maz-ui/pull/1787))

  - @nuxt/devtools-kit ^4.2.0 -> ^4.3.0
  - @nuxt/kit ^4.6.4 -> ^4.7.1
  - @tanstack/vue-virtual ^3.13.52 -> ^3.13.58
  - chart.js ^4.6.1 -> ^4.6.2
  - eslint-plugin-sonarjs ^4.2.2 -> ^4.2.3
  - figlet ^1.12.0 -> ^1.13.0
  - libphonenumber-js ^1.13.17 -> ^1.13.18
  - marked ^18.2.1 -> ^18.4.0
  - postcss ^8.5.33 -> ^8.5.34
  - stylelint-plugin-tailwindcss ^3.2.4 -> ^3.2.7
  - valibot ^1.5.0 -> ^1.6.0
  - vue-router ^5.5.1 -> ^5.6.1

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v5.9.0-beta.6 (2026-12-04)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.9.0-beta.5...v5.9.0-beta.6)

### 🚀 Features

- **nuxt:** Opt-in cascade layer of the components and their styles in Tailwind classes ([#1780](https://github.com/LouisMazel/maz-ui/pull/1780))

  With `css: { componentsLayer: true }`, the styles of the maz-ui components go in the `components` cascade layer: the utility classes of your app override them without `!`. It is off by default: the CSS of your app without layer would override the components too. See [Override the styles of the components](https://maz-ui.com/guide/tailwind#override-the-styles-of-the-components).

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v5.9.0-beta.5 (2026-12-01)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.9.0-beta.4...v5.9.0-beta.5)

No relevant changes since last release

## v5.9.0-beta.4 (2026-11-29)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.9.0-beta.3...v5.9.0-beta.4)

### 🩹 Fixes

- **nuxt:** Inject the CSS of maz-ui before the Tailwind CSS of the app ([ae5c86077](https://github.com/LouisMazel/maz-ui/commit/ae5c86077))

  With `@nuxtjs/tailwindcss`, `maz-ui/style.css`, `maz-ui/utilities.css` and `maz-ui/aos.css` were loaded after the CSS of the app, whatever the order of the modules: the components won over your Tailwind utilities (`<MazBtn class="hidden">` stayed visible).

  They now always come first. A file that you list yourself in the `css` option of Nuxt keeps its place.

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v5.9.0-beta.3 (2026-11-29)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.9.0-beta.2...v5.9.0-beta.3)

No relevant changes since last release

## v5.9.0-beta.2 (2026-11-29)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.9.0-beta.1...v5.9.0-beta.2)

No relevant changes since last release

## v5.9.0-beta.1 (2026-11-28)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.9.0-beta.0...v5.9.0-beta.1)

### 🚀 Features

- **nuxt:** Add the openExternal option ([f57c71bff](https://github.com/LouisMazel/maz-ui/commit/f57c71bff))

  `mazUi: { openExternal: '~/utils/open-external' }` points to a file whose default export opens the external links outside of the WebView (Tauri, Electron), for every maz-ui component with a link.

- **nuxt:** Add the motion option, rendered by the server ([9e4753c8d](https://github.com/LouisMazel/maz-ui/commit/9e4753c8d))

  `mazUi.motion` (`'auto'`, `'reduced'`, `'full'`, or `{ scope: 'page' }`) gives the motion option to maz-ui, and the server renders its classes in `<html>`: no animation plays before the hydration.

- **nuxt:** Add the density option, rendered by the server ([60505d620](https://github.com/LouisMazel/maz-ui/commit/60505d620))

  `mazUi.density: 'compact'` makes the controls denser, the server renders its class in `<html>`.

- **nuxt:** Add the vReveal directive ([cb5d04129](https://github.com/LouisMazel/maz-ui/commit/cb5d04129))

  `mazUi: { directives: { vReveal: true } }` installs the directive. The `aos` option is deprecated.

- **nuxt:** Add the vPress, vRipple, vMagnetic, vTilt and vDraw directives ([bdb929bc6](https://github.com/LouisMazel/maz-ui/commit/bdb929bc6))

### 🩹 Fixes

- **nuxt:** Auto-import only the composables of maz-ui, not the helpers exported next to them ([b011f0030](https://github.com/LouisMazel/maz-ui/commit/b011f0030))

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v5.9.0-beta.0 (2026-11-24)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.8.1...v5.9.0-beta.0)

### 🚀 Features

- **nuxt:** Auto-import useClipboard ([2470b09f8](https://github.com/LouisMazel/maz-ui/commit/2470b09f8))
- **nuxt:** Add the vIntersect directive and the scroll composables options ([cb450b7d0](https://github.com/LouisMazel/maz-ui/commit/cb450b7d0))
- **nuxt:** Add the useResizeObserver option ([570176706](https://github.com/LouisMazel/maz-ui/commit/570176706))
- **nuxt:** Install maz-ui with the MazUi plugin and add the toast, dialog and aos options ([e9967eff8](https://github.com/LouisMazel/maz-ui/commit/e9967eff8))

  `useToast`, `useDialog` and `useWait` are always auto-imported. Their global options go in `mazUi.toast` and `mazUi.dialog`, the animations on scroll in `mazUi.aos`.

  `mazUi.plugins` is deprecated and removed in v6: it still works, with a warning at build time, and its options go to the new ones.

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v5.8.1 (2026-11-21)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.8.0...v5.8.1)

### 📦 Build

- **deps:** Update 7 dependencies (patch and minor) ([12d93088f](https://github.com/LouisMazel/maz-ui/commit/12d93088f))

  - @nuxt/devtools-kit ^4.1.0 -> ^4.2.0
  - dompurify ^3.4.17 -> ^3.4.18
  - libphonenumber-js ^1.13.16 -> ^1.13.17
  - marked ^18.2.0 -> ^18.2.1
  - postcss-html ^2.0.0 -> ^2.0.1
  - stylelint-config-recess-order ^7.10.0 -> ^7.10.1
  - stylelint-plugin-tailwindcss ^3.2.2 -> ^3.2.4

  Code adapted to the new versions by an AI agent (Claude Code), then checked by the project's checks.

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v5.8.0 (2026-11-20)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.7.0...v5.8.0)

### 🚀 Features

- **nuxt:** Auto-import MazIconPrimitive ([cdd60bea9](https://github.com/LouisMazel/maz-ui/commit/cdd60bea9))

  `MazIconPrimitive` is auto-imported, and `icons.defaultIcons` keeps some sets of `@maz-ui/icons`.

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v5.8.0-beta.2 (2026-11-19)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.8.0-beta.1...v5.8.0-beta.2)

No relevant changes since last release

## v5.8.0-beta.1 (2026-11-19)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.8.0-beta.0...v5.8.0-beta.1)

No relevant changes since last release

## v5.8.0-beta.0 (2026-11-19)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.7.0...v5.8.0-beta.0)

### 🚀 Features

- **nuxt:** Auto-import MazIconPrimitive ([cdd60bea9](https://github.com/LouisMazel/maz-ui/commit/cdd60bea9))

  `MazIconPrimitive` is auto-imported, and `icons.defaultIcons` keeps some sets of `@maz-ui/icons`.

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v5.7.0 (2026-11-18)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.6.0...v5.7.0)

### 🚀 Features

- **nuxt:** Auto-import the useRelativeTime composable ([f636e114c](https://github.com/LouisMazel/maz-ui/commit/f636e114c))
- **nuxt:** Purge the unused CSS of maz-ui and auto-import the new components ([3278e4bd7](https://github.com/LouisMazel/maz-ui/commit/3278e4bd7))

  - `css.purge` (default `true`) adds `MazUiPurgeCss` of `@maz-ui/vite-plugin` to the production builds, with the enabled plugins and directives as entries. Set `false` to disable it, or an object for its options (`safelist`, `entries`) when components are resolved at runtime from strings
  - `css.injectUtilities` (default `false`) injects `maz-ui/utilities.css`
  - Auto-import of `MazInputAutocomplete`, `MazColorPicker`, `MazIndicator`, `MazList`, `MazListItem`, `MazProgressBar`, `MazSegmented` and `useFuzzySearch`

- **nuxt:** Auto-import MazBtnDropdown ([534a71a8e](https://github.com/LouisMazel/maz-ui/commit/534a71a8e))
- **nuxt:** Icons by name with the `icons` option ([3eaf4e252](https://github.com/LouisMazel/maz-ui/commit/3eaf4e252))

  Every icon of @maz-ui/icons and every SVG of `<srcDir>/icons` (`app/icons` with Nuxt 4) is available by name in the icon props, `<MazBtn start-icon="moon">`, enabled by default. Only the icons of each page are bundled, and in the HTML of the server. The types of the names are generated in `.nuxt/types/maz-icons.d.ts`. Options: `dir`, `prefix`, `safelist`, `strict`, `svgoConfig`, or `icons: false`.

- **nuxt:** The theme presets never prefetched, theme.presets keeps only the ones loaded by name ([4c3bdb0f1](https://github.com/LouisMazel/maz-ui/commit/4c3bdb0f1))

  The pages no longer prefetch the chunks of the named presets of @maz-ui/themes: they are downloaded when the app loads them. The new theme.presets option keeps only the listed presets in the build (with theme.preset when it is a name), through MazUiThemePresets of @maz-ui/vite-plugin.

- **nuxt:** Auto-import MazPageSection ([ef94342fd](https://github.com/LouisMazel/maz-ui/commit/ef94342fd))

### 💅 Refactors

- **nuxt:** Let setupAgents resolve the agents, the rules and the MCP version of the app ([0ce969446](https://github.com/LouisMazel/maz-ui/commit/0ce969446))
- **nuxt:** Read the components and composables to auto-import from maz-ui/exports.json ([63b11acaa](https://github.com/LouisMazel/maz-ui/commit/63b11acaa))

### 📦 Build

- **deps:** Update 3 dependencies (major) ([13e9990eb](https://github.com/LouisMazel/maz-ui/commit/13e9990eb))

  - @nuxt/devtools ^3.4.4 -> ^4.1.0
  - @nuxt/devtools-kit ^3.4.4 -> ^4.1.0
  - jsdom ^30.1.3 -> ^31.0.0

  Code adapted to the new versions by an AI agent (Claude Code), then checked by the project's checks.

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v5.7.0-beta.8 (2026-11-18)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.7.0-beta.7...v5.7.0-beta.8)

No relevant changes since last release

## v5.7.0-beta.7 (2026-11-18)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.7.0-beta.6...v5.7.0-beta.7)

### 🚀 Features

- **nuxt:** Auto-import MazBtnDropdown ([534a71a8e](https://github.com/LouisMazel/maz-ui/commit/534a71a8e))
- **nuxt:** Icons by name with the `icons` option ([3eaf4e252](https://github.com/LouisMazel/maz-ui/commit/3eaf4e252))

  Every icon of @maz-ui/icons and every SVG of `<srcDir>/icons` (`app/icons` with Nuxt 4) is available by name in the icon props, `<MazBtn start-icon="moon">`, enabled by default. Only the icons of each page are bundled, and in the HTML of the server. The types of the names are generated in `.nuxt/types/maz-icons.d.ts`. Options: `dir`, `prefix`, `safelist`, `strict`, `svgoConfig`, or `icons: false`.

- **nuxt:** The theme presets never prefetched, theme.presets keeps only the ones loaded by name ([4c3bdb0f1](https://github.com/LouisMazel/maz-ui/commit/4c3bdb0f1))

  The pages no longer prefetch the chunks of the named presets of @maz-ui/themes: they are downloaded when the app loads them. The new theme.presets option keeps only the listed presets in the build (with theme.preset when it is a name), through MazUiThemePresets of @maz-ui/vite-plugin.

- **nuxt:** Auto-import MazPageSection ([ef94342fd](https://github.com/LouisMazel/maz-ui/commit/ef94342fd))

### 💅 Refactors

- **nuxt:** Read the components and composables to auto-import from maz-ui/exports.json ([63b11acaa](https://github.com/LouisMazel/maz-ui/commit/63b11acaa))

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

### 📦 Build

- **deps:** Update 3 dependencies (major) ([13e9990eb](https://github.com/LouisMazel/maz-ui/commit/13e9990eb))

  - @nuxt/devtools ^3.4.4 -> ^4.1.0
  - @nuxt/devtools-kit ^3.4.4 -> ^4.1.0
  - jsdom ^30.1.3 -> ^31.0.0

  Code adapted to the new versions by an AI agent (Claude Code), then checked by the project's checks.

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v5.7.0-beta.2 (2026-11-12)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.7.0-beta.1...v5.7.0-beta.2)

### 💅 Refactors

- **nuxt:** Let setupAgents resolve the agents, the rules and the MCP version of the app ([0ce969446](https://github.com/LouisMazel/maz-ui/commit/0ce969446))

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v5.7.0-beta.1 (2026-11-11)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.7.0-beta.0...v5.7.0-beta.1)

### 🚀 Features

- **nuxt:** Purge the unused CSS of maz-ui and auto-import the new components ([3278e4bd7](https://github.com/LouisMazel/maz-ui/commit/3278e4bd7))

  - `css.purge` (default `true`) adds `MazUiPurgeCss` of `@maz-ui/vite-plugin` to the production builds, with the enabled plugins and directives as entries. Set `false` to disable it, or an object for its options (`safelist`, `entries`) when components are resolved at runtime from strings
  - `css.injectUtilities` (default `false`) injects `maz-ui/utilities.css`
  - Auto-import of `MazInputAutocomplete`, `MazColorPicker`, `MazIndicator`, `MazList`, `MazListItem`, `MazProgressBar`, `MazSegmented` and `useFuzzySearch`

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v5.7.0-beta.0 (2026-11-09)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.6.0...v5.7.0-beta.0)

### 🚀 Features

- **nuxt:** Auto-import the useRelativeTime composable ([f636e114c](https://github.com/LouisMazel/maz-ui/commit/f636e114c))

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v5.6.0 (2026-11-08)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.5.0...v5.6.0)

### 🚀 Features

- **nuxt:** Read the agent docs from agent-docs and ship its own ([13cd2209b](https://github.com/LouisMazel/maz-ui/commit/13cd2209b))

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v5.5.0 (2026-11-07)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.4.0...v5.5.0)

### 🚀 Features

- **nuxt:** Load the translation messages from files ([92a536b60](https://github.com/LouisMazel/maz-ui/commit/92a536b60))

  The `translations.messages` option now accepts a file path per locale (aliases allowed, so it works from a layer). The file is loaded on demand, the messages no longer go into the payload of every page, and the server renders the page in the right language.

  ```ts
  export default defineNuxtConfig({
    mazUi: {
      translations: {
        locale: 'fr',
        messages: { fr: '~/locales/fr.ts' },
      },
    },
  })
  ```

### 🩹 Fixes

- **nuxt:** Keep the preset and the color mode of the user across reloads ([892e52640](https://github.com/LouisMazel/maz-ui/commit/892e52640))

  A preset switched with `updateTheme()` no longer goes back to the configured one on the second reload, the first paint follows the live system preference, and deleting the `maz-color-mode` cookie restores the configured `colorMode`.

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v5.4.0 (2026-11-07)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.3.0...v5.4.0)

### 🩹 Fixes

- **@maz-ui/nuxt:** Declare the packages imported by its declarations ([51f1d144e](https://github.com/LouisMazel/maz-ui/commit/51f1d144e))
- **@maz-ui/nuxt:** Warn when the app and the module load two versions of maz-ui ([5d7841682](https://github.com/LouisMazel/maz-ui/commit/5d7841682))

### 📖 Documentation

- **nuxt:** List the folio preset ([e952ca789](https://github.com/LouisMazel/maz-ui/commit/e952ca789))

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v5.3.1-beta.0 (2026-11-06)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.3.0...v5.3.1-beta.0)

### 🩹 Fixes

- **@maz-ui/nuxt:** Declare the packages imported by its declarations ([51f1d144e](https://github.com/LouisMazel/maz-ui/commit/51f1d144e))
- **@maz-ui/nuxt:** Warn when the app and the module load two versions of maz-ui ([5d7841682](https://github.com/LouisMazel/maz-ui/commit/5d7841682))

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v5.3.0 (2026-11-06)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.2.0...v5.3.0)

### 🚀 Features

- **@maz-ui/node:** Load the Claude Code rule only for the files that use maz-ui ([fbca64ec3](https://github.com/LouisMazel/maz-ui/commit/fbca64ec3))

  The generated `.claude/rules/maz-ui.md` now starts with a `paths:` frontmatter listing the workspaces that depend on maz-ui (e.g. `apps/pwa/**/*.{vue,ts,tsx,css,scss}`), so Claude Code loads it when it reads or edits one of these files instead of at every turn. The rule is also cut to its core (about 2.9 KB instead of 6.3 KB); the rest is served on demand by the MCP tools.

  Set `paths: 'all'` or a list of globs in `setupAgents`, `--paths` in `npx @maz-ui/mcp init`, or `mazUi.agents.paths` in Nuxt. Rules generated before are updated, unless you edited them. See [setupAgents](https://maz-ui.com/ecosystem/node/setup-agents).

- **@maz-ui/nuxt:** Stop registering the maz-ui MCP server by default ([eba8f1b24](https://github.com/LouisMazel/maz-ui/commit/eba8f1b24))

  The `agents` option now defaults to `{ rules: false, mcp: false }`: the module writes nothing unless you enable it. Set `agents: { mcp: true }` to register the maz-ui MCP server, or `agents: true` to also write the rules.

### 🩹 Fixes

- **@maz-ui/nuxt:** Warn when the configuration of the AI agents fails ([cdad28aaa](https://github.com/LouisMazel/maz-ui/commit/cdad28aaa))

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

### 🚀 Features

- **@maz-ui/nuxt:** Pin the maz-ui MCP server and explain how to start it faster ([f65a0558d](https://github.com/LouisMazel/maz-ui/commit/f65a0558d))

  The `agents` option pins the version of the `@maz-ui/mcp` installed for the app in the MCP configs, and starts it through your package manager when the project root installs it. Its log suggests adding `@maz-ui/mcp` to the dev dependencies of the root, and adding `agents-md` to `agents.targets` when `AGENTS.md` is not written.

### 📦 Build

- **deps:** Publish the internal dependencies with caret ranges ([aa5baf40a](https://github.com/LouisMazel/maz-ui/commit/aa5baf40a))

  `workspace:*` is published as the exact version: a project that installs another version of an internal package (`@maz-ui/utils`...) gets two copies. `workspace:^` is published as `^<version>`, so the package managers deduplicate them.

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v5.2.0-beta.0 (2026-11-01)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.1.1...v5.2.0-beta.0)

### 🚀 Features

- **@maz-ui/nuxt:** Pin the maz-ui MCP server and explain how to start it faster ([f65a0558d](https://github.com/LouisMazel/maz-ui/commit/f65a0558d))

  The `agents` option pins the version of the `@maz-ui/mcp` installed for the app in the MCP configs, and starts it through your package manager when the project root installs it. Its log suggests adding `@maz-ui/mcp` to the dev dependencies of the root, and adding `agents-md` to `agents.targets` when `AGENTS.md` is not written.

### 📦 Build

- **deps:** Publish the internal dependencies with caret ranges ([4994c255c](https://github.com/LouisMazel/maz-ui/commit/4994c255c))

  `workspace:*` is published as the exact version: a project that installs another version of an internal package (`@maz-ui/utils`...) gets two copies. `workspace:^` is published as `^<version>`, so the package managers deduplicate them.

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v5.1.1 (2026-10-28)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.1.0...v5.1.1)

No relevant changes since last release

## v5.1.0 (2026-10-27)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.0.0...v5.1.0)

### 🚀 Features

- **@maz-ui/nuxt:** Connect the AI coding agents of the project to the maz-ui MCP server ([d64d740e0](https://github.com/LouisMazel/maz-ui/commit/d64d740e0))

  In development, the module registers the maz-ui MCP server in the MCP config of the agents detected in the project (`.mcp.json`, `.cursor/mcp.json`, `.vscode/mcp.json`), so they get the docs and rules of the installed maz-ui. It writes nothing when no agent is detected and never overwrites the files you own.

  Also write the rule files (`.claude/rules/maz-ui.md`, an `AGENTS.md` section) with `mazUi.agents: { rules: true }`, choose the agents with `mazUi.agents: { targets: ['claude', 'cursor'] }`, or disable it with `mazUi.agents: false`.

### 🩹 Fixes

- **@maz-ui/nuxt:** Write the AI agents files at the root of the workspace ([9f8bda1da](https://github.com/LouisMazel/maz-ui/commit/9f8bda1da))

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v5.1.0-beta.1 (2026-10-27)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.1.0-beta.0...v5.1.0-beta.1)

### 🩹 Fixes

- **@maz-ui/nuxt:** Write the AI agents files at the root of the workspace ([9f8bda1da](https://github.com/LouisMazel/maz-ui/commit/9f8bda1da))

### ❤️ Contributors

- LouisMazel <me@loicmazuel.com>

## v5.1.0-beta.0 (2026-10-27)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.0.1-beta.0...v5.1.0-beta.0)

### 🚀 Features

- **@maz-ui/nuxt:** Connect the AI coding agents of the project to the maz-ui MCP server ([d64d740e0](https://github.com/LouisMazel/maz-ui/commit/d64d740e0))

  In development, the module registers the maz-ui MCP server in the MCP config of the agents detected in the project (`.mcp.json`, `.cursor/mcp.json`, `.vscode/mcp.json`), so they get the docs and rules of the installed maz-ui. It writes nothing when no agent is detected and never overwrites the files you own.

  Also write the rule files (`.claude/rules/maz-ui.md`, an `AGENTS.md` section) with `mazUi.agents: { rules: true }`, choose the agents with `mazUi.agents: { targets: ['claude', 'cursor'] }`, or disable it with `mazUi.agents: false`.

### ❤️ Contributors

- LouisMazel <me@loicmazuel.com>

## v5.0.1-beta.0 (2026-10-27)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.0.0...v5.0.1-beta.0)

No relevant changes since last release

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

- **@maz-ui/themes:** Modernize CSS generator with light-dark, color-scheme, color-mix ([#1572](https://github.com/LouisMazel/maz-ui/pull/1572))
- **maz-ui:** Add MazSidebar component system ([#1574](https://github.com/LouisMazel/maz-ui/pull/1574))

  - feat(maz-ui): add MazSidebar component with sub-components and composable
    Implements a fully accessible, composable sidebar system for dashboard,
    admin, and SaaS applications. State is shared via provide/inject from
    the root MazSidebar component.
    Components added:
  * MazSidebar: root container (push/overlay modes, offcanvas/icon/none collapsible)
  * MazSidebarHeader, MazSidebarContent, MazSidebarFooter: layout zones
  * MazSidebarGroup: grouping with optional label (sr-only in icon mode)
  * MazSidebarSeparator: visual HR divider
  * MazSidebarMenu / MazSidebarMenuItem: ul/li with ARIA roles
  * MazSidebarMenuButton: link/button with icon, label, badge, tooltip auto-show
  * MazSidebarMenuSub: collapsible sub-menu with ArrowRight/ArrowLeft keyboard support
  * MazSidebarTrigger: toggle button with aria-expanded and aria-controls
    Composable added:
  * useMazSidebar: typed inject for open state, toggle, setOpen, state
    Closes #1573
  - refactor(maz-ui): polish MazSidebar to align with project conventions
  * Rename `useMazSidebar` composable to `useSidebar` (kept Maz-prefixed types)
  * Drop all scoped CSS in favour of Tailwind utilities and add `m-reset-css` on every sub-component root so theming and tree-shaking work as expected
  * MazSidebarMenuButton: `icon` accepts `MazIconLike`, `badge` accepts `MazBadgeProps`, tooltip via `v-tooltip` directive
  * MazSidebarMenuSub: smooth grid-rows expand/collapse via `MazExpandAnimation`, accepts `MazIconLike` icon
  * MazSidebarTrigger: replace inline SVG with `MazIcon` + `MazBars3`
  * Overlay mode delegated to `MazBackdrop` (reuses scroll-lock, focus trap, escape, click-outside)
  * Fix offcanvas-collapsed border leak and the icon-centering jump during collapse via `min(calc((var(--maz-sidebar-icon-width)-1.25rem)/2), calc((100%-1.25rem)/2))` — icons stay centred regardless of any padding applied to `MazSidebarContent`
  * Split the monolithic spec into one file per component (11 specs, 121 tests)
  * Doc: replace inline `style` with Tailwind classes and document the new prop shapes
  * Wire MazSidebar components and `useSidebar` into the Nuxt module auto-imports

- **maz-ui:** Add MazCodeHighlight and MazWindowMockup components ([#1569](https://github.com/LouisMazel/maz-ui/pull/1569))

  - feat(maz-ui): add MazCodeHighlight component with shiki syntax highlighting
  * Add MazCodeHighlight component with code/language/theme props
  * Support default slot text extraction as fallback for code prop
  * Auto-detect dark/light mode via MutationObserver on html element
  * Lazy-load shiki via dynamic import to keep bundle lean
  * Add shiki ^3.0.0 to lib dependencies
  * Export from components/index.ts
  - feat(maz-ui): add MazWindowMockup component with browser/terminal/editor variants
  * Three macOS-style traffic light buttons in all variant title bars
  * Browser variant: address bar with url prop (default 'localhost')
  * Editor variant: filename tab with filename prop (default 'index.vue')
  * Terminal variant: centered title with title prop (default 'zsh'), $ prompt
  * showPrompt prop and #prompt slot for terminal prompt customization
  * minHeight prop for CSS-based content area height control
  * code + language props trigger integrated MazCodeHighlight rendering
  * Default slot for free content when code prop is not set
  * Dark/light mode compatible via maz-ui CSS vars
  * Export from components/index.ts
  - feat(@maz-ui/nuxt): register MazCodeHighlight and MazWindowMockup in Nuxt module
    Add MazCodeHighlight and MazWindowMockup to COMPONENT_NAMES in the Nuxt module
    for auto-import support. MazComponentsResolver already resolves all Maz-prefixed
    components via regex pattern.
  - test(maz-ui): add unit tests for MazCodeHighlight and MazWindowMockup
  * MazCodeHighlight: tests for code prop, slot fallback, language prop,
    theme prop, empty state, and shiki error fallback
  * MazWindowMockup: tests for all three variants (browser/terminal/editor),
    url/filename/title props, showPrompt prop, prompt slot, default slot
  * MazCodeHighlight stubbed in MazWindowMockup tests to avoid async teardown issues
  - docs(maz-ui): add documentation pages for MazCodeHighlight and MazWindowMockup
  * Add maz-code-highlight.md with basic usage, slot fallback, language,
    and custom theme examples
  * Add maz-window-mockup.md with browser, terminal (with custom prompt),
    and editor variant examples
  * Add both to the sidebar under a new 'Display' section in components.mts

- **maz-ui:** Global component default props via MazUi plugin & Nuxt module ([#1596](https://github.com/LouisMazel/maz-ui/pull/1596))

  - refactor(maz-ui): add shared MazRoundedSize type
  - feat(maz-ui): add useGlobalConfig composable for global component defaults
  - feat(maz-ui): accept global component defaults in MazUi plugin
  - feat(maz-ui): MazBtn support global default props (size, roundedSize)
  - feat(maz-ui): MazContainer & MazCard support global default props
  - feat(maz-ui): support global default props on display components
  - feat(maz-ui): support global default props on form components
  - feat(@maz-ui/nuxt): support global component defaults
  - docs: document global component defaults
  - perf(maz-ui): resolve global component defaults once at setup
  - chore(docs): wire docs app to MazUi plugin with global defaults
  - test(@maz-ui/nuxt): cover global defaults plugin registration
  - test(@maz-ui/mcp): account for the global-defaults guide

- **maz-ui:** MazMarkdownEditor - markdown editor ([#1602](https://github.com/LouisMazel/maz-ui/pull/1602))
- **@maz-ui/nuxt:** Register useDrag composable for auto-import ([073c0e9b](https://github.com/LouisMazel/maz-ui/commit/073c0e9b))
- **@maz-ui/nuxt:** Auto-import usePullToRefresh ([1c60e5fc](https://github.com/LouisMazel/maz-ui/commit/1c60e5fc))

  New composables.usePullToRefresh option, enabled by default like the other
  composables.

- **@maz-ui/nuxt:** Add flags option for the country flags ([9d461e2f](https://github.com/LouisMazel/maz-ui/commit/9d461e2f))

  `mazUi.flags`: 'cdn' (default), 'local' (loadCountryFlag of maz-ui/country-flags, imported on demand by a plugin added only with this value) or a URL template set as `defaults.global.flagSrc`.

- **@maz-ui/nuxt:** Add preventIosInputZoom option ([4aa212da](https://github.com/LouisMazel/maz-ui/commit/4aa212da))

  Opt-in general.preventIosInputZoom option that adds a client plugin setting maximum-scale=1 on the viewport on iOS. The viewport goes through useHead, since unhead overwrites a direct DOM change on hydration.

### 🩹 Fixes

- Add default condition to exports for CJS resolver fallback ([3d078772](https://github.com/LouisMazel/maz-ui/commit/3d078772))
- **@maz-ui/nuxt:** Color mode reverts to dark on client navigation ([#1587](https://github.com/LouisMazel/maz-ui/pull/1587))
- **@maz-ui/nuxt:** Silence postcss calc warnings on relative oklch colors ([d47cd75c](https://github.com/LouisMazel/maz-ui/commit/d47cd75c))

  Nuxt production builds no longer emit the many harmless postcss `Lexical error` warnings triggered by maz-ui's relative OKLCh color values. Only cssnano's `calc` optimization is disabled; the rest of the minification is untouched, and the behavior is skipped when cssnano is explicitly disabled.

- **@maz-ui/nuxt:** Rework theme cookie and color-mode resolution ([d13933cd](https://github.com/LouisMazel/maz-ui/commit/d13933cd))

  The `maz-preset` cookie uses the same `base:active` scoping on the server, so a stale or foreign cookie can no longer override the configured preset. In `auto` mode, the color mode now follows the live system preference again on every reload instead of freezing on a previously resolved value.

- **@maz-ui/nuxt:** Align nuxt compatibility range and pin devtools to v3 ([be87d973](https://github.com/LouisMazel/maz-ui/commit/be87d973))
- **@maz-ui/nuxt:** Fix the NUXT_E1001 server error when the theme preset is persisted ([00c6dfca](https://github.com/LouisMazel/maz-ui/commit/00c6dfca))

  Since 5.0.0-beta.46, every SSR request failed with `NUXT_E1001` when the theme preset is set by name and `persistPreset` is enabled (the default).

### 💅 Refactors

- **maz-ui:** Drop unused marker classes from MazContainer ([bd5b44a8](https://github.com/LouisMazel/maz-ui/commit/bd5b44a8))

### 📦 Build

- Upgrade dependencies ([#1583](https://github.com/LouisMazel/maz-ui/pull/1583))

  - build: upgrade dependencies
  - build: update pnpm-workspace.yaml
  - chore: add eslint-config dep to root package.json
  - build: upgrade major dependencies (#1584)

- **deps:** Upgrade dependencies ([82851e19](https://github.com/LouisMazel/maz-ui/commit/82851e19))
- **deps:** Upgrade dependencies ([#1639](https://github.com/LouisMazel/maz-ui/pull/1639))
- **deps:** Upgrade dependencies ([a47a6aeb](https://github.com/LouisMazel/maz-ui/commit/a47a6aeb))
- **deps:** Upgrade minor and patch dependencies ([7665e43f](https://github.com/LouisMazel/maz-ui/commit/7665e43f))

  - `dompurify` from 3.4.16 to 3.4.17 (fixes 3 security advisories)
  - `marked` from 18.0.14 to 18.1.1
  - `@tanstack/vue-virtual` from 3.13.39 to 3.13.47
  - `libphonenumber-js` from 1.13.14 to 1.13.15
  - `@nuxt/kit` from 4.5.2 to 4.6.2
  - `@nuxt/devtools-kit` from 3.2.3 to 3.4.4
  - `@modelcontextprotocol/sdk` from 1.32.0 to 1.32.1
  - `globby` from 16.2.0 to 16.2.4
  - `eslint-plugin-better-tailwindcss` from 4.7.0 to 4.10.0
  - `eslint-plugin-vuejs-accessibility` from 2.6.0 to 2.6.2
  - `stylelint-config-recess-order` from 7.8.0 to 7.8.2
  - `stylelint-order` from 8.1.1 to 8.1.2

- Require Node.js 22.12 or later ([8135bc29](https://github.com/LouisMazel/maz-ui/commit/8135bc29))

  All the published packages now declare `engines.node` as `>=22.12.0`. Node.js 18 and 20 are no longer supported: upgrade to Node.js 22.12 or later (24 recommended).

### 🧪 Tests

- **@maz-ui/nuxt:** Cover the empty-base preset cookie branch ([ca2eecab](https://github.com/LouisMazel/maz-ui/commit/ca2eecab))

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

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))
- Mazel ([@LouisMazel](https://github.com/LouisMazel))
- Mazel (Loïc Mazuel) ([@LouisMazel](https://github.com/LouisMazel))

## v5.0.0-beta.51 (2026-10-13)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.0.0-beta.50...v5.0.0-beta.51)

### 🚀 Features

- **@maz-ui/nuxt:** Add flags option for the country flags ([9d461e2f](https://github.com/LouisMazel/maz-ui/commit/9d461e2f))

  `mazUi.flags`: 'cdn' (default), 'local' (loadCountryFlag of maz-ui/country-flags, imported on demand by a plugin added only with this value) or a URL template set as `defaults.global.flagSrc`.

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v5.0.0-beta.50 (2026-10-09)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.0.0-beta.49...v5.0.0-beta.50)

### 🚀 Features

- **@maz-ui/nuxt:** Auto-import usePullToRefresh ([1c60e5fc](https://github.com/LouisMazel/maz-ui/commit/1c60e5fc))

  New composables.usePullToRefresh option, enabled by default like the other
  composables.

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v5.0.0-beta.49 (2026-10-08)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.0.0-beta.48...v5.0.0-beta.49)

### 🩹 Fixes

- **@maz-ui/nuxt:** Fix the NUXT_E1001 server error when the theme preset is persisted ([00c6dfca](https://github.com/LouisMazel/maz-ui/commit/00c6dfca))

  Since 5.0.0-beta.46, every SSR request failed with `NUXT_E1001` when the theme preset is set by name and `persistPreset` is enabled (the default).

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v5.0.0-beta.48 (2026-10-07)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.0.0-beta.47...v5.0.0-beta.48)

No relevant changes since last release

## v5.0.0-beta.47 (2026-10-06)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.0.0-beta.46...v5.0.0-beta.47)

### 💅 Refactors

- **maz-ui:** Drop unused marker classes from MazContainer ([bd5b44a8](https://github.com/LouisMazel/maz-ui/commit/bd5b44a8))

### 📦 Build

- **deps:** Upgrade dependencies ([a47a6aeb](https://github.com/LouisMazel/maz-ui/commit/a47a6aeb))

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v5.0.0-beta.46 (2026-10-05)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.0.0-beta.45...v5.0.0-beta.46)

### 🩹 Fixes

- **@maz-ui/nuxt:** Rework theme cookie and color-mode resolution ([d13933cd](https://github.com/LouisMazel/maz-ui/commit/d13933cd))

  The `maz-preset` cookie uses the same `base:active` scoping on the server, so a stale or foreign cookie can no longer override the configured preset. In `auto` mode, the color mode now follows the live system preference again on every reload instead of freezing on a previously resolved value.

- **@maz-ui/nuxt:** Align nuxt compatibility range and pin devtools to v3 ([be87d973](https://github.com/LouisMazel/maz-ui/commit/be87d973))

### 🧪 Tests

- **@maz-ui/nuxt:** Cover the empty-base preset cookie branch ([ca2eecab](https://github.com/LouisMazel/maz-ui/commit/ca2eecab))

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v5.0.0-beta.45 (2026-10-04)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.0.0-beta.44...v5.0.0-beta.45)

### 🩹 Fixes

- **@maz-ui/nuxt:** Silence postcss calc warnings on relative oklch colors ([d47cd75c](https://github.com/LouisMazel/maz-ui/commit/d47cd75c))

  Nuxt production builds no longer emit the many harmless postcss `Lexical error` warnings triggered by maz-ui's relative OKLCh color values. Only cssnano's `calc` optimization is disabled; the rest of the minification is untouched, and the behavior is skipped when cssnano is explicitly disabled.

### ❤️ Contributors

- LouisMazel <me@loicmazuel.com>

## v5.0.0-beta.44 (2026-09-29)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.0.0-beta.43...v5.0.0-beta.44)

### 📦 Build

- **deps:** Upgrade dependencies ([#1639](https://github.com/LouisMazel/maz-ui/pull/1639))

### ❤️ Contributors

- Mazel <me@loicmazuel.com>

## v5.0.0-beta.42 (2026-07-15)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.0.0-beta.41...v5.0.0-beta.42)

No relevant changes since last release

## v5.0.0-beta.41 (2026-07-08)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.0.0-beta.40...v5.0.0-beta.41)

No relevant changes since last release

## v5.0.0-beta.40 (2026-07-01)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.0.0-beta.39...v5.0.0-beta.40)

No relevant changes since last release

## v5.0.0-beta.39 (2026-06-22)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.0.0-beta.38...v5.0.0-beta.39)

### 🚀 Features

- **@maz-ui/nuxt:** Register useDrag composable for auto-import ([073c0e9b8](https://github.com/LouisMazel/maz-ui/commit/073c0e9b8))

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v5.0.0-beta.38 (2026-06-22)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.0.0-beta.37...v5.0.0-beta.38)

No relevant changes since last release

## v5.0.0-beta.37 (2026-06-22)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.0.0-beta.36...v5.0.0-beta.37)

No relevant changes since last release

## v5.0.0-beta.36 (2026-06-21)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.0.0-beta.35...v5.0.0-beta.36)

No relevant changes since last release

## v5.0.0-beta.35 (2026-06-20)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.0.0-beta.34...v5.0.0-beta.35)

No relevant changes since last release

## v5.0.0-beta.34 (2026-06-20)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.0.0-beta.33...v5.0.0-beta.34)

No relevant changes since last release

## v5.0.0-beta.33 (2026-06-18)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.0.0-beta.32...v5.0.0-beta.33)

No relevant changes since last release

## v5.0.0-beta.32 (2026-06-18)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.0.0-beta.31...v5.0.0-beta.32)

No relevant changes since last release

## v5.0.0-beta.31 (2026-06-15)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.0.0-beta.30...v5.0.0-beta.31)

No relevant changes since last release

## v5.0.0-beta.30 (2026-06-15)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.0.0-beta.29...v5.0.0-beta.30)

No relevant changes since last release

## v5.0.0-beta.29 (2026-06-14)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.0.0-beta.28...v5.0.0-beta.29)

No relevant changes since last release

## v5.0.0-beta.28 (2026-06-10)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.0.0-beta.27...v5.0.0-beta.28)

### 📦 Build

- **deps:** Upgrade dependencies ([82851e195](https://github.com/LouisMazel/maz-ui/commit/82851e195))

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v5.0.0-beta.27 (2026-06-10)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.0.0-beta.26...v5.0.0-beta.27)

No relevant changes since last release

## v5.0.0-beta.26 (2026-06-10)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.0.0-beta.25...v5.0.0-beta.26)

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

- **@maz-ui/themes:** Modernize CSS generator with light-dark, color-scheme, color-mix ([#1572](https://github.com/LouisMazel/maz-ui/pull/1572))
- **maz-ui:** Add MazSidebar component system ([#1574](https://github.com/LouisMazel/maz-ui/pull/1574))
  - feat(maz-ui): add MazSidebar component with sub-components and composable
    Implements a fully accessible, composable sidebar system for dashboard,
    admin, and SaaS applications. State is shared via provide/inject from
    the root MazSidebar component.
    Components added:
  * MazSidebar: root container (push/overlay modes, offcanvas/icon/none collapsible)
  * MazSidebarHeader, MazSidebarContent, MazSidebarFooter: layout zones
  * MazSidebarGroup: grouping with optional label (sr-only in icon mode)
  * MazSidebarSeparator: visual HR divider
  * MazSidebarMenu / MazSidebarMenuItem: ul/li with ARIA roles
  * MazSidebarMenuButton: link/button with icon, label, badge, tooltip auto-show
  * MazSidebarMenuSub: collapsible sub-menu with ArrowRight/ArrowLeft keyboard support
  * MazSidebarTrigger: toggle button with aria-expanded and aria-controls
    Composable added:
  * useMazSidebar: typed inject for open state, toggle, setOpen, state
    Closes #1573
  - refactor(maz-ui): polish MazSidebar to align with project conventions
  * Rename `useMazSidebar` composable to `useSidebar` (kept Maz-prefixed types)
  * Drop all scoped CSS in favour of Tailwind utilities and add `m-reset-css` on every sub-component root so theming and tree-shaking work as expected
  * MazSidebarMenuButton: `icon` accepts `MazIconLike`, `badge` accepts `MazBadgeProps`, tooltip via `v-tooltip` directive
  * MazSidebarMenuSub: smooth grid-rows expand/collapse via `MazExpandAnimation`, accepts `MazIconLike` icon
  * MazSidebarTrigger: replace inline SVG with `MazIcon` + `MazBars3`
  * Overlay mode delegated to `MazBackdrop` (reuses scroll-lock, focus trap, escape, click-outside)
  * Fix offcanvas-collapsed border leak and the icon-centering jump during collapse via `min(calc((var(--maz-sidebar-icon-width)-1.25rem)/2), calc((100%-1.25rem)/2))` — icons stay centred regardless of any padding applied to `MazSidebarContent`
  * Split the monolithic spec into one file per component (11 specs, 121 tests)
  * Doc: replace inline `style` with Tailwind classes and document the new prop shapes
  * Wire MazSidebar components and `useSidebar` into the Nuxt module auto-imports

- **maz-ui:** Add MazCodeHighlight and MazWindowMockup components ([#1569](https://github.com/LouisMazel/maz-ui/pull/1569))
  - feat(maz-ui): add MazCodeHighlight component with shiki syntax highlighting
  * Add MazCodeHighlight component with code/language/theme props
  * Support default slot text extraction as fallback for code prop
  * Auto-detect dark/light mode via MutationObserver on html element
  * Lazy-load shiki via dynamic import to keep bundle lean
  * Add shiki ^3.0.0 to lib dependencies
  * Export from components/index.ts
  - feat(maz-ui): add MazWindowMockup component with browser/terminal/editor variants
  * Three macOS-style traffic light buttons in all variant title bars
  * Browser variant: address bar with url prop (default 'localhost')
  * Editor variant: filename tab with filename prop (default 'index.vue')
  * Terminal variant: centered title with title prop (default 'zsh'), $ prompt
  * showPrompt prop and #prompt slot for terminal prompt customization
  * minHeight prop for CSS-based content area height control
  * code + language props trigger integrated MazCodeHighlight rendering
  * Default slot for free content when code prop is not set
  * Dark/light mode compatible via maz-ui CSS vars
  * Export from components/index.ts
  - feat(@maz-ui/nuxt): register MazCodeHighlight and MazWindowMockup in Nuxt module
    Add MazCodeHighlight and MazWindowMockup to COMPONENT_NAMES in the Nuxt module
    for auto-import support. MazComponentsResolver already resolves all Maz-prefixed
    components via regex pattern.
  - test(maz-ui): add unit tests for MazCodeHighlight and MazWindowMockup
  * MazCodeHighlight: tests for code prop, slot fallback, language prop,
    theme prop, empty state, and shiki error fallback
  * MazWindowMockup: tests for all three variants (browser/terminal/editor),
    url/filename/title props, showPrompt prop, prompt slot, default slot
  * MazCodeHighlight stubbed in MazWindowMockup tests to avoid async teardown issues
  - docs(maz-ui): add documentation pages for MazCodeHighlight and MazWindowMockup
  * Add maz-code-highlight.md with basic usage, slot fallback, language,
    and custom theme examples
  * Add maz-window-mockup.md with browser, terminal (with custom prompt),
    and editor variant examples
  * Add both to the sidebar under a new 'Display' section in components.mts

- **maz-ui:** Global component default props via MazUi plugin & Nuxt module ([#1596](https://github.com/LouisMazel/maz-ui/pull/1596))
  - refactor(maz-ui): add shared MazRoundedSize type
  - feat(maz-ui): add useGlobalConfig composable for global component defaults
  - feat(maz-ui): accept global component defaults in MazUi plugin
  - feat(maz-ui): MazBtn support global default props (size, roundedSize)
  - feat(maz-ui): MazContainer & MazCard support global default props
  - feat(maz-ui): support global default props on display components
  - feat(maz-ui): support global default props on form components
  - feat(@maz-ui/nuxt): support global component defaults
  - docs: document global component defaults
  - perf(maz-ui): resolve global component defaults once at setup
  - chore(docs): wire docs app to MazUi plugin with global defaults
  - test(@maz-ui/nuxt): cover global defaults plugin registration
  - test(@maz-ui/mcp): account for the global-defaults guide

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

- **@maz-ui/themes:** Modernize CSS generator with light-dark, color-scheme, color-mix ([#1572](https://github.com/LouisMazel/maz-ui/pull/1572))
- **maz-ui:** Add MazSidebar component system ([#1574](https://github.com/LouisMazel/maz-ui/pull/1574))
  - feat(maz-ui): add MazSidebar component with sub-components and composable
    Implements a fully accessible, composable sidebar system for dashboard,
    admin, and SaaS applications. State is shared via provide/inject from
    the root MazSidebar component.
    Components added:
  * MazSidebar: root container (push/overlay modes, offcanvas/icon/none collapsible)
  * MazSidebarHeader, MazSidebarContent, MazSidebarFooter: layout zones
  * MazSidebarGroup: grouping with optional label (sr-only in icon mode)
  * MazSidebarSeparator: visual HR divider
  * MazSidebarMenu / MazSidebarMenuItem: ul/li with ARIA roles
  * MazSidebarMenuButton: link/button with icon, label, badge, tooltip auto-show
  * MazSidebarMenuSub: collapsible sub-menu with ArrowRight/ArrowLeft keyboard support
  * MazSidebarTrigger: toggle button with aria-expanded and aria-controls
    Composable added:
  * useMazSidebar: typed inject for open state, toggle, setOpen, state
    Closes #1573
  - refactor(maz-ui): polish MazSidebar to align with project conventions
  * Rename `useMazSidebar` composable to `useSidebar` (kept Maz-prefixed types)
  * Drop all scoped CSS in favour of Tailwind utilities and add `m-reset-css` on every sub-component root so theming and tree-shaking work as expected
  * MazSidebarMenuButton: `icon` accepts `MazIconLike`, `badge` accepts `MazBadgeProps`, tooltip via `v-tooltip` directive
  * MazSidebarMenuSub: smooth grid-rows expand/collapse via `MazExpandAnimation`, accepts `MazIconLike` icon
  * MazSidebarTrigger: replace inline SVG with `MazIcon` + `MazBars3`
  * Overlay mode delegated to `MazBackdrop` (reuses scroll-lock, focus trap, escape, click-outside)
  * Fix offcanvas-collapsed border leak and the icon-centering jump during collapse via `min(calc((var(--maz-sidebar-icon-width)-1.25rem)/2), calc((100%-1.25rem)/2))` — icons stay centred regardless of any padding applied to `MazSidebarContent`
  * Split the monolithic spec into one file per component (11 specs, 121 tests)
  * Doc: replace inline `style` with Tailwind classes and document the new prop shapes
  * Wire MazSidebar components and `useSidebar` into the Nuxt module auto-imports

- **maz-ui:** Add MazCodeHighlight and MazWindowMockup components ([#1569](https://github.com/LouisMazel/maz-ui/pull/1569))
  - feat(maz-ui): add MazCodeHighlight component with shiki syntax highlighting
  * Add MazCodeHighlight component with code/language/theme props
  * Support default slot text extraction as fallback for code prop
  * Auto-detect dark/light mode via MutationObserver on html element
  * Lazy-load shiki via dynamic import to keep bundle lean
  * Add shiki ^3.0.0 to lib dependencies
  * Export from components/index.ts
  - feat(maz-ui): add MazWindowMockup component with browser/terminal/editor variants
  * Three macOS-style traffic light buttons in all variant title bars
  * Browser variant: address bar with url prop (default 'localhost')
  * Editor variant: filename tab with filename prop (default 'index.vue')
  * Terminal variant: centered title with title prop (default 'zsh'), $ prompt
  * showPrompt prop and #prompt slot for terminal prompt customization
  * minHeight prop for CSS-based content area height control
  * code + language props trigger integrated MazCodeHighlight rendering
  * Default slot for free content when code prop is not set
  * Dark/light mode compatible via maz-ui CSS vars
  * Export from components/index.ts
  - feat(@maz-ui/nuxt): register MazCodeHighlight and MazWindowMockup in Nuxt module
    Add MazCodeHighlight and MazWindowMockup to COMPONENT_NAMES in the Nuxt module
    for auto-import support. MazComponentsResolver already resolves all Maz-prefixed
    components via regex pattern.
  - test(maz-ui): add unit tests for MazCodeHighlight and MazWindowMockup
  * MazCodeHighlight: tests for code prop, slot fallback, language prop,
    theme prop, empty state, and shiki error fallback
  * MazWindowMockup: tests for all three variants (browser/terminal/editor),
    url/filename/title props, showPrompt prop, prompt slot, default slot
  * MazCodeHighlight stubbed in MazWindowMockup tests to avoid async teardown issues
  - docs(maz-ui): add documentation pages for MazCodeHighlight and MazWindowMockup
  * Add maz-code-highlight.md with basic usage, slot fallback, language,
    and custom theme examples
  * Add maz-window-mockup.md with browser, terminal (with custom prompt),
    and editor variant examples
  * Add both to the sidebar under a new 'Display' section in components.mts

- **maz-ui:** Global component default props via MazUi plugin & Nuxt module ([#1596](https://github.com/LouisMazel/maz-ui/pull/1596))
  - refactor(maz-ui): add shared MazRoundedSize type
  - feat(maz-ui): add useGlobalConfig composable for global component defaults
  - feat(maz-ui): accept global component defaults in MazUi plugin
  - feat(maz-ui): MazBtn support global default props (size, roundedSize)
  - feat(maz-ui): MazContainer & MazCard support global default props
  - feat(maz-ui): support global default props on display components
  - feat(maz-ui): support global default props on form components
  - feat(@maz-ui/nuxt): support global component defaults
  - docs: document global component defaults
  - perf(maz-ui): resolve global component defaults once at setup
  - chore(docs): wire docs app to MazUi plugin with global defaults
  - test(@maz-ui/nuxt): cover global defaults plugin registration
  - test(@maz-ui/mcp): account for the global-defaults guide

- **maz-ui:** MazMarkdownEditor - markdown editor ([#1602](https://github.com/LouisMazel/maz-ui/pull/1602))

### 🩹 Fixes

- Add default condition to exports for CJS resolver fallback ([d63f00ae2](https://github.com/LouisMazel/maz-ui/commit/d63f00ae2))
- **@maz-ui/nuxt:** Color mode reverts to dark on client navigation ([#1587](https://github.com/LouisMazel/maz-ui/pull/1587))
- Add default condition to exports for CJS resolver fallback ([3d078772a](https://github.com/LouisMazel/maz-ui/commit/3d078772a))
- **@maz-ui/nuxt:** Color mode reverts to dark on client navigation ([#1587](https://github.com/LouisMazel/maz-ui/pull/1587))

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

- **@maz-ui/themes:** Modernize CSS generator with light-dark, color-scheme, color-mix ([#1572](https://github.com/LouisMazel/maz-ui/pull/1572))
- **maz-ui:** Add MazSidebar component system ([#1574](https://github.com/LouisMazel/maz-ui/pull/1574))
  - feat(maz-ui): add MazSidebar component with sub-components and composable
    Implements a fully accessible, composable sidebar system for dashboard,
    admin, and SaaS applications. State is shared via provide/inject from
    the root MazSidebar component.
    Components added:
  * MazSidebar: root container (push/overlay modes, offcanvas/icon/none collapsible)
  * MazSidebarHeader, MazSidebarContent, MazSidebarFooter: layout zones
  * MazSidebarGroup: grouping with optional label (sr-only in icon mode)
  * MazSidebarSeparator: visual HR divider
  * MazSidebarMenu / MazSidebarMenuItem: ul/li with ARIA roles
  * MazSidebarMenuButton: link/button with icon, label, badge, tooltip auto-show
  * MazSidebarMenuSub: collapsible sub-menu with ArrowRight/ArrowLeft keyboard support
  * MazSidebarTrigger: toggle button with aria-expanded and aria-controls
    Composable added:
  * useMazSidebar: typed inject for open state, toggle, setOpen, state
    Closes #1573
  - refactor(maz-ui): polish MazSidebar to align with project conventions
  * Rename `useMazSidebar` composable to `useSidebar` (kept Maz-prefixed types)
  * Drop all scoped CSS in favour of Tailwind utilities and add `m-reset-css` on every sub-component root so theming and tree-shaking work as expected
  * MazSidebarMenuButton: `icon` accepts `MazIconLike`, `badge` accepts `MazBadgeProps`, tooltip via `v-tooltip` directive
  * MazSidebarMenuSub: smooth grid-rows expand/collapse via `MazExpandAnimation`, accepts `MazIconLike` icon
  * MazSidebarTrigger: replace inline SVG with `MazIcon` + `MazBars3`
  * Overlay mode delegated to `MazBackdrop` (reuses scroll-lock, focus trap, escape, click-outside)
  * Fix offcanvas-collapsed border leak and the icon-centering jump during collapse via `min(calc((var(--maz-sidebar-icon-width)-1.25rem)/2), calc((100%-1.25rem)/2))` — icons stay centred regardless of any padding applied to `MazSidebarContent`
  * Split the monolithic spec into one file per component (11 specs, 121 tests)
  * Doc: replace inline `style` with Tailwind classes and document the new prop shapes
  * Wire MazSidebar components and `useSidebar` into the Nuxt module auto-imports

- **maz-ui:** Add MazCodeHighlight and MazWindowMockup components ([#1569](https://github.com/LouisMazel/maz-ui/pull/1569))
  - feat(maz-ui): add MazCodeHighlight component with shiki syntax highlighting
  * Add MazCodeHighlight component with code/language/theme props
  * Support default slot text extraction as fallback for code prop
  * Auto-detect dark/light mode via MutationObserver on html element
  * Lazy-load shiki via dynamic import to keep bundle lean
  * Add shiki ^3.0.0 to lib dependencies
  * Export from components/index.ts
  - feat(maz-ui): add MazWindowMockup component with browser/terminal/editor variants
  * Three macOS-style traffic light buttons in all variant title bars
  * Browser variant: address bar with url prop (default 'localhost')
  * Editor variant: filename tab with filename prop (default 'index.vue')
  * Terminal variant: centered title with title prop (default 'zsh'), $ prompt
  * showPrompt prop and #prompt slot for terminal prompt customization
  * minHeight prop for CSS-based content area height control
  * code + language props trigger integrated MazCodeHighlight rendering
  * Default slot for free content when code prop is not set
  * Dark/light mode compatible via maz-ui CSS vars
  * Export from components/index.ts
  - feat(@maz-ui/nuxt): register MazCodeHighlight and MazWindowMockup in Nuxt module
    Add MazCodeHighlight and MazWindowMockup to COMPONENT_NAMES in the Nuxt module
    for auto-import support. MazComponentsResolver already resolves all Maz-prefixed
    components via regex pattern.
  - test(maz-ui): add unit tests for MazCodeHighlight and MazWindowMockup
  * MazCodeHighlight: tests for code prop, slot fallback, language prop,
    theme prop, empty state, and shiki error fallback
  * MazWindowMockup: tests for all three variants (browser/terminal/editor),
    url/filename/title props, showPrompt prop, prompt slot, default slot
  * MazCodeHighlight stubbed in MazWindowMockup tests to avoid async teardown issues
  - docs(maz-ui): add documentation pages for MazCodeHighlight and MazWindowMockup
  * Add maz-code-highlight.md with basic usage, slot fallback, language,
    and custom theme examples
  * Add maz-window-mockup.md with browser, terminal (with custom prompt),
    and editor variant examples
  * Add both to the sidebar under a new 'Display' section in components.mts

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

- **@maz-ui/themes:** Modernize CSS generator with light-dark, color-scheme, color-mix ([#1572](https://github.com/LouisMazel/maz-ui/pull/1572))
- **maz-ui:** Add MazSidebar component system ([#1574](https://github.com/LouisMazel/maz-ui/pull/1574))
  - feat(maz-ui): add MazSidebar component with sub-components and composable
    Implements a fully accessible, composable sidebar system for dashboard,
    admin, and SaaS applications. State is shared via provide/inject from
    the root MazSidebar component.
    Components added:
  * MazSidebar: root container (push/overlay modes, offcanvas/icon/none collapsible)
  * MazSidebarHeader, MazSidebarContent, MazSidebarFooter: layout zones
  * MazSidebarGroup: grouping with optional label (sr-only in icon mode)
  * MazSidebarSeparator: visual HR divider
  * MazSidebarMenu / MazSidebarMenuItem: ul/li with ARIA roles
  * MazSidebarMenuButton: link/button with icon, label, badge, tooltip auto-show
  * MazSidebarMenuSub: collapsible sub-menu with ArrowRight/ArrowLeft keyboard support
  * MazSidebarTrigger: toggle button with aria-expanded and aria-controls
    Composable added:
  * useMazSidebar: typed inject for open state, toggle, setOpen, state
    Closes #1573
  - refactor(maz-ui): polish MazSidebar to align with project conventions
  * Rename `useMazSidebar` composable to `useSidebar` (kept Maz-prefixed types)
  * Drop all scoped CSS in favour of Tailwind utilities and add `m-reset-css` on every sub-component root so theming and tree-shaking work as expected
  * MazSidebarMenuButton: `icon` accepts `MazIconLike`, `badge` accepts `MazBadgeProps`, tooltip via `v-tooltip` directive
  * MazSidebarMenuSub: smooth grid-rows expand/collapse via `MazExpandAnimation`, accepts `MazIconLike` icon
  * MazSidebarTrigger: replace inline SVG with `MazIcon` + `MazBars3`
  * Overlay mode delegated to `MazBackdrop` (reuses scroll-lock, focus trap, escape, click-outside)
  * Fix offcanvas-collapsed border leak and the icon-centering jump during collapse via `min(calc((var(--maz-sidebar-icon-width)-1.25rem)/2), calc((100%-1.25rem)/2))` — icons stay centred regardless of any padding applied to `MazSidebarContent`
  * Split the monolithic spec into one file per component (11 specs, 121 tests)
  * Doc: replace inline `style` with Tailwind classes and document the new prop shapes
  * Wire MazSidebar components and `useSidebar` into the Nuxt module auto-imports

- **maz-ui:** Add MazCodeHighlight and MazWindowMockup components ([#1569](https://github.com/LouisMazel/maz-ui/pull/1569))
  - feat(maz-ui): add MazCodeHighlight component with shiki syntax highlighting
  * Add MazCodeHighlight component with code/language/theme props
  * Support default slot text extraction as fallback for code prop
  * Auto-detect dark/light mode via MutationObserver on html element
  * Lazy-load shiki via dynamic import to keep bundle lean
  * Add shiki ^3.0.0 to lib dependencies
  * Export from components/index.ts
  - feat(maz-ui): add MazWindowMockup component with browser/terminal/editor variants
  * Three macOS-style traffic light buttons in all variant title bars
  * Browser variant: address bar with url prop (default 'localhost')
  * Editor variant: filename tab with filename prop (default 'index.vue')
  * Terminal variant: centered title with title prop (default 'zsh'), $ prompt
  * showPrompt prop and #prompt slot for terminal prompt customization
  * minHeight prop for CSS-based content area height control
  * code + language props trigger integrated MazCodeHighlight rendering
  * Default slot for free content when code prop is not set
  * Dark/light mode compatible via maz-ui CSS vars
  * Export from components/index.ts
  - feat(@maz-ui/nuxt): register MazCodeHighlight and MazWindowMockup in Nuxt module
    Add MazCodeHighlight and MazWindowMockup to COMPONENT_NAMES in the Nuxt module
    for auto-import support. MazComponentsResolver already resolves all Maz-prefixed
    components via regex pattern.
  - test(maz-ui): add unit tests for MazCodeHighlight and MazWindowMockup
  * MazCodeHighlight: tests for code prop, slot fallback, language prop,
    theme prop, empty state, and shiki error fallback
  * MazWindowMockup: tests for all three variants (browser/terminal/editor),
    url/filename/title props, showPrompt prop, prompt slot, default slot
  * MazCodeHighlight stubbed in MazWindowMockup tests to avoid async teardown issues
  - docs(maz-ui): add documentation pages for MazCodeHighlight and MazWindowMockup
  * Add maz-code-highlight.md with basic usage, slot fallback, language,
    and custom theme examples
  * Add maz-window-mockup.md with browser, terminal (with custom prompt),
    and editor variant examples
  * Add both to the sidebar under a new 'Display' section in components.mts

- **maz-ui:** Global component default props via MazUi plugin & Nuxt module ([#1596](https://github.com/LouisMazel/maz-ui/pull/1596))
  - refactor(maz-ui): add shared MazRoundedSize type
  - feat(maz-ui): add useGlobalConfig composable for global component defaults
  - feat(maz-ui): accept global component defaults in MazUi plugin
  - feat(maz-ui): MazBtn support global default props (size, roundedSize)
  - feat(maz-ui): MazContainer & MazCard support global default props
  - feat(maz-ui): support global default props on display components
  - feat(maz-ui): support global default props on form components
  - feat(@maz-ui/nuxt): support global component defaults
  - docs: document global component defaults
  - perf(maz-ui): resolve global component defaults once at setup
  - chore(docs): wire docs app to MazUi plugin with global defaults
  - test(@maz-ui/nuxt): cover global defaults plugin registration
  - test(@maz-ui/mcp): account for the global-defaults guide

### 🩹 Fixes

- Add default condition to exports for CJS resolver fallback ([5f6c6f683](https://github.com/LouisMazel/maz-ui/commit/5f6c6f683))
- **@maz-ui/nuxt:** Color mode reverts to dark on client navigation ([#1587](https://github.com/LouisMazel/maz-ui/pull/1587))
- Add default condition to exports for CJS resolver fallback ([d63f00ae2](https://github.com/LouisMazel/maz-ui/commit/d63f00ae2))
- **@maz-ui/nuxt:** Color mode reverts to dark on client navigation ([#1587](https://github.com/LouisMazel/maz-ui/pull/1587))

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

### ❤️ Contributors

- Mazel ([@LouisMazel](https://github.com/LouisMazel))
- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))
- Mazel (Loïc Mazuel) ([@LouisMazel](https://github.com/LouisMazel))

## v5.0.0-beta.23 (2026-06-04)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.0.0-beta.22...v5.0.0-beta.23)

No relevant changes since last release

## v5.0.0-beta.22 (2026-06-04)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.0.0-beta.21...v5.0.0-beta.22)

### 🩹 Fixes

- **@maz-ui/nuxt:** Color mode reverts to dark on client navigation ([#1587](https://github.com/LouisMazel/maz-ui/pull/1587))

### ❤️ Contributors

- Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v5.0.0-beta.21 (2026-05-20)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.0.0-beta.20...v5.0.0-beta.21)

No relevant changes since last release

## v5.0.0-beta.20 (2026-05-20)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.0.0-beta.19...v5.0.0-beta.20)

No relevant changes since last release

## v5.0.0-beta.19 (2026-05-19)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.0.0-beta.18...v5.0.0-beta.19)

No relevant changes since last release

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

No relevant changes since last release

## v5.0.0-beta.16 (2026-05-18)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.0.0-beta.15...v5.0.0-beta.16)

No relevant changes since last release

## v5.0.0-beta.15 (2026-05-18)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.0.0-beta.14...v5.0.0-beta.15)

No relevant changes since last release

## v5.0.0-beta.14 (2026-05-18)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.0.0-beta.13...v5.0.0-beta.14)

No relevant changes since last release

## v5.0.0-beta.13 (2026-05-18)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.0.0-beta.12...v5.0.0-beta.13)

No relevant changes since last release

## v5.0.0-beta.12 (2026-05-16)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.0.0-beta.11...v5.0.0-beta.12)

No relevant changes since last release

## v5.0.0-beta.11 (2026-05-15)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.0.0-beta.10...v5.0.0-beta.11)

No relevant changes since last release

## v5.0.0-beta.10 (2026-05-15)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.0.0-beta.9...v5.0.0-beta.10)

No relevant changes since last release

## v5.0.0-beta.9 (2026-05-13)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.0.0-beta.8...v5.0.0-beta.9)

### 🚀 Features

- **maz-ui:** Add MazSidebar component system ([#1574](https://github.com/LouisMazel/maz-ui/pull/1574))
  - feat(maz-ui): add MazSidebar component with sub-components and composable
    Implements a fully accessible, composable sidebar system for dashboard,
    admin, and SaaS applications. State is shared via provide/inject from
    the root MazSidebar component.
    Components added:
  * MazSidebar: root container (push/overlay modes, offcanvas/icon/none collapsible)
  * MazSidebarHeader, MazSidebarContent, MazSidebarFooter: layout zones
  * MazSidebarGroup: grouping with optional label (sr-only in icon mode)
  * MazSidebarSeparator: visual HR divider
  * MazSidebarMenu / MazSidebarMenuItem: ul/li with ARIA roles
  * MazSidebarMenuButton: link/button with icon, label, badge, tooltip auto-show
  * MazSidebarMenuSub: collapsible sub-menu with ArrowRight/ArrowLeft keyboard support
  * MazSidebarTrigger: toggle button with aria-expanded and aria-controls
    Composable added:
  * useMazSidebar: typed inject for open state, toggle, setOpen, state
    Closes #1573
  - refactor(maz-ui): polish MazSidebar to align with project conventions
  * Rename `useMazSidebar` composable to `useSidebar` (kept Maz-prefixed types)
  * Drop all scoped CSS in favour of Tailwind utilities and add `m-reset-css` on every sub-component root so theming and tree-shaking work as expected
  * MazSidebarMenuButton: `icon` accepts `MazIconLike`, `badge` accepts `MazBadgeProps`, tooltip via `v-tooltip` directive
  * MazSidebarMenuSub: smooth grid-rows expand/collapse via `MazExpandAnimation`, accepts `MazIconLike` icon
  * MazSidebarTrigger: replace inline SVG with `MazIcon` + `MazBars3`
  * Overlay mode delegated to `MazBackdrop` (reuses scroll-lock, focus trap, escape, click-outside)
  * Fix offcanvas-collapsed border leak and the icon-centering jump during collapse via `min(calc((var(--maz-sidebar-icon-width)-1.25rem)/2), calc((100%-1.25rem)/2))` — icons stay centred regardless of any padding applied to `MazSidebarContent`
  * Split the monolithic spec into one file per component (11 specs, 121 tests)
  * Doc: replace inline `style` with Tailwind classes and document the new prop shapes
  * Wire MazSidebar components and `useSidebar` into the Nuxt module auto-imports

- **maz-ui:** Add MazCodeHighlight and MazWindowMockup components ([#1569](https://github.com/LouisMazel/maz-ui/pull/1569))
  - feat(maz-ui): add MazCodeHighlight component with shiki syntax highlighting
  * Add MazCodeHighlight component with code/language/theme props
  * Support default slot text extraction as fallback for code prop
  * Auto-detect dark/light mode via MutationObserver on html element
  * Lazy-load shiki via dynamic import to keep bundle lean
  * Add shiki ^3.0.0 to lib dependencies
  * Export from components/index.ts
  - feat(maz-ui): add MazWindowMockup component with browser/terminal/editor variants
  * Three macOS-style traffic light buttons in all variant title bars
  * Browser variant: address bar with url prop (default 'localhost')
  * Editor variant: filename tab with filename prop (default 'index.vue')
  * Terminal variant: centered title with title prop (default 'zsh'), $ prompt
  * showPrompt prop and #prompt slot for terminal prompt customization
  * minHeight prop for CSS-based content area height control
  * code + language props trigger integrated MazCodeHighlight rendering
  * Default slot for free content when code prop is not set
  * Dark/light mode compatible via maz-ui CSS vars
  * Export from components/index.ts
  - feat(@maz-ui/nuxt): register MazCodeHighlight and MazWindowMockup in Nuxt module
    Add MazCodeHighlight and MazWindowMockup to COMPONENT_NAMES in the Nuxt module
    for auto-import support. MazComponentsResolver already resolves all Maz-prefixed
    components via regex pattern.
  - test(maz-ui): add unit tests for MazCodeHighlight and MazWindowMockup
  * MazCodeHighlight: tests for code prop, slot fallback, language prop,
    theme prop, empty state, and shiki error fallback
  * MazWindowMockup: tests for all three variants (browser/terminal/editor),
    url/filename/title props, showPrompt prop, prompt slot, default slot
  * MazCodeHighlight stubbed in MazWindowMockup tests to avoid async teardown issues
  - docs(maz-ui): add documentation pages for MazCodeHighlight and MazWindowMockup
  * Add maz-code-highlight.md with basic usage, slot fallback, language,
    and custom theme examples
  * Add maz-window-mockup.md with browser, terminal (with custom prompt),
    and editor variant examples
  * Add both to the sidebar under a new 'Display' section in components.mts

### ❤️ Contributors

- Mazel ([@LouisMazel](https://github.com/LouisMazel))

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

No relevant changes since last release

## v5.0.0-beta.3 (2026-05-06)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.0.0-beta.2...v5.0.0-beta.3)

No relevant changes since last release

## v5.0.0-beta.2 (2026-05-06)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.0.0-beta.1...v5.0.0-beta.2)

No relevant changes since last release

## v5.0.0-beta.1 (2026-05-06)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.0.0-beta.0...v5.0.0-beta.1)

No relevant changes since last release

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

## v4.9.3 (2026-04-23)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.9.2...v4.9.3)

No relevant changes since last release

## v4.9.2 (2026-04-22)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.9.1...v4.9.2)

No relevant changes since last release

## v4.9.2-beta.0 (2026-04-21)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.9.1...v4.9.2-beta.0)

No relevant changes since last release

## v4.9.1 (2026-04-15)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.9.0...v4.9.1)

### 🩹 Fixes

- **@maz-ui/nuxt:** SSR build with toast plugin anc Vite@8 (Rolldown) ([1e063c17](https://github.com/LouisMazel/maz-ui/commit/1e063c17))
- **@maz-ui/nuxt:** ColorMode config option overrides user cookie preference on page reload ([94ac2b65](https://github.com/LouisMazel/maz-ui/commit/94ac2b65))

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.9.1-beta.7 (2026-03-25)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.9.1-beta.6...v4.9.1-beta.7)

No relevant changes since last release

## v4.9.1-beta.6 (2026-03-25)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.9.1-beta.5...v4.9.1-beta.6)

No relevant changes since last release

## v4.9.1-beta.5 (2026-03-25)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.9.1-beta.4...v4.9.1-beta.5)

No relevant changes since last release

## v4.9.1-beta.4 (2026-03-22)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.9.1-beta.3...v4.9.1-beta.4)

### 🩹 Fixes

- **@maz-ui/nuxt:** ColorMode config option overrides user cookie preference on page reload ([25a032c6](https://github.com/LouisMazel/maz-ui/commit/25a032c6))

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.9.1-beta.3 (2026-03-22)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.9.1-beta.2...v4.9.1-beta.3)

### 🩹 Fixes

- **@maz-ui/nuxt:** SSR build with toast plugin anc Vite@8 (Rolldown) ([652ef1c2](https://github.com/LouisMazel/maz-ui/commit/652ef1c2))

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.9.1-beta.2 (2026-03-21)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.9.1-beta.1...v4.9.1-beta.2)

No relevant changes since last release

## v4.9.1-beta.1 (2026-03-21)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.9.1-beta.0...v4.9.1-beta.1)

No relevant changes since last release

## v4.9.1-beta.0 (2026-03-21)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.9.0...v4.9.1-beta.0)

No relevant changes since last release

## v4.9.0 (2026-03-19)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.8.0...v4.9.0)

### 🚀 Features

- **@maz-ui/nuxt:** Provide NuxtLink component via maz-link-component plugin ([3a409ba9](https://github.com/LouisMazel/maz-ui/commit/3a409ba9))

  New plugin that uses defineNuxtLink({}) and provides it via app.provide('mazLinkComponent'). This allows maz-ui components (MazLink, MazBtn, MazCard, MazAvatar) to automatically use NuxtLink when the @maz-ui/nuxt module is installed, enabling prefetching and proper SSR href rendering.

### 🩹 Fixes

- **@maz-ui/nuxt:** Prevent dark mode FOUC with blocking script and resolved color mode cookie ([2070d649](https://github.com/LouisMazel/maz-ui/commit/2070d649))

  When color mode is set to "auto", the server now reads the `maz-resolved-color-mode` cookie to determine the user's preference. A blocking inline script is injected in `<head>` to detect and apply dark mode before first paint, eliminating FOUC on first visit. The `Accept-CH` meta tag enables `Sec-CH-Prefers-Color-Scheme` client hint for Chromium browsers.

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.8.0 (2026-03-18)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.7.9...v4.8.0)

### 🚀 Features

- **maz-ui:** Add MazTicker component ([d860c5dc9](https://github.com/LouisMazel/maz-ui/commit/d860c5dc9))

  New scrolling ticker component that continuously animates content in a loop.
  Supports horizontal/vertical orientation, configurable speed, pause controls (hover, focus, programmatic), gradient overlays, and any HTML content.
  Usage:

  ```html
  <MazTicker pause-on-hover :duration="15">
    <span>Item 1</span>
    <span>Item 2</span>
    <span>Item 3</span>
  </MazTicker>
  ```

  ***

  Issue: #1517

- **maz-ui:** Add MazTimeline component ([bc6b9c814](https://github.com/LouisMazel/maz-ui/commit/bc6b9c814))

  Step/progress timeline component with horizontal, vertical, and responsive auto layout.
  Supports v-model for active step, clickable steps, step states (completed, active, error, warning, pending), custom colors, sizes, and scoped slots.

  ```html
  <MazTimeline
    v-model="currentStep"
    :steps="[
      { title: 'Account', subtitle: 'Create account' },
      { title: 'Profile', subtitle: 'Set up profile' },
      { title: 'Done', subtitle: 'All set!' },
    ]"
    clickable
  />
  ```

  ***

  Issue: #1518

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

## v4.7.8 (2026-03-15)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.7.7...v4.7.8)

No relevant changes since last release

## v4.7.6 (2026-03-14)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.7.5...v4.7.6)

### 📦 Build

- Minor dependency upgrades ([245cd0d1](https://github.com/LouisMazel/maz-ui/commit/245cd0d1))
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

- Minor dependency upgrades ([67d9f6e2](https://github.com/LouisMazel/maz-ui/commit/67d9f6e2))
- Migrate vite to v8 ([771199de](https://github.com/LouisMazel/maz-ui/commit/771199de))

  Migrate build toolchain from Rollup + esbuild to Rolldown + Oxc.
  For library consumers:
  - ~8% smaller bundle size
  - More efficient treeshaking, less dead code shipped to your app
  - Better ES module output

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.7.4...v4.7.5

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.7.4...v4.7.5)

No relevant changes since last release

## v4.7.3...v4.7.4

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.7.3...v4.7.4)

No relevant changes since last release

## v4.7.2...v4.7.3

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.7.2...v4.7.3)

### 📦 Build

- Upgrade dependencies ([68a1671b](https://github.com/LouisMazel/maz-ui/commit/68a1671b))

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.7.1...v4.7.2

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.7.1...v4.7.2)

### 📦 Build

- Update dependencies ([#1470](https://github.com/LouisMazel/maz-ui/pull/1470))
  - build: upgrade dependencies
  - ci: add canary release workflow
  - chore: use relizy canary version
  - chore: use relizy beta version

### ❤️ Contributors

- Mazel ([@mazel](https://github.com/mazel))

## v4.7.1...v4.7.2-beta.0

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.7.1...v4.7.2-beta.0)

### 📦 Build

- Update dependencies ([#1470](https://github.com/LouisMazel/maz-ui/pull/1470))
  - build: upgrade dependencies
  - ci: add canary release workflow
  - chore: use relizy canary version
  - chore: use relizy beta version

### ❤️ Contributors

- Mazel ([@mazel](https://github.com/mazel))

## v4.7.0...v4.7.1

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.7.0...v4.7.1)

No relevant changes since last release

## v4.6.2...v4.7.0

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.6.2...v4.7.0)

### 🚀 Features

- **maz-ui:** MazUiProvider - alternative to MazUi plugin ([aa9f599b](https://github.com/LouisMazel/maz-ui/commit/aa9f599b))

### 📦 Build

- Upgrade dependencies ([6332ddd8](https://github.com/LouisMazel/maz-ui/commit/6332ddd8))

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.7.0-beta.1...v4.7.0-beta.2

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.7.0-beta.1...v4.7.0-beta.2)

No relevant changes since last release

## v4.7.0-beta.0...v4.7.0-beta.1

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.7.0-beta.0...v4.7.0-beta.1)

No relevant changes since last release

## v4.6.2...v4.7.0-beta.0

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.6.2...v4.7.0-beta.0)

### 🚀 Features

- **maz-ui:** MazUiProvider - alternative to MazUi plugin ([3a2018cc](https://github.com/LouisMazel/maz-ui/commit/3a2018cc))

### 📦 Build

- Upgrade dependencies ([f10305a9](https://github.com/LouisMazel/maz-ui/commit/f10305a9))

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.6.1...v4.6.2

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.6.1...v4.6.2)

No relevant changes since last release

## v4.6.0...v4.6.1

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.6.0...v4.6.1)

### 📦 Build

- Upgrade dependencies ([5dd041ed6](https://github.com/LouisMazel/maz-ui/commit/5dd041ed6))
- Upgrade to nuxt 4.3.0 ([132e5dc97](https://github.com/LouisMazel/maz-ui/commit/132e5dc97))

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.5.0...v4.6.0

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.5.0...v4.6.0)

### 🚀 Features

- **@maz-ui/nuxt:** Add auto import support for MazAlert and MazContainer components ([48642c66](https://github.com/LouisMazel/maz-ui/commit/48642c66))

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.4.0...v4.5.0

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.4.0...v4.5.0)

### 🚀 Features

- **@maz-ui/nuxt:** Auto-import MazReadMore and MazSkeleton ([08832f4f](https://github.com/LouisMazel/maz-ui/commit/08832f4f))

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.3.3...v4.4.0

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.3.3...v4.4.0)

### 🚀 Features

- **maz-ui:** MazBtnGroup - new component to group MazBtn components ([1f525753](https://github.com/LouisMazel/maz-ui/commit/1f525753))

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.3.3...v4.4.0-beta.1

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.3.3...v4.4.0-beta.1)

### 🚀 Features

- **maz-ui:** MazBtnGroup - new component to group MazBtn components ([496de3c4a](https://github.com/LouisMazel/maz-ui/commit/496de3c4a))

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.3.4-beta.6...v4.3.4-beta.7

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.3.4-beta.6...v4.3.4-beta.7)

No relevant changes since last release

## v4.3.4-beta.5...v4.3.4-beta.6

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.3.4-beta.5...v4.3.4-beta.6)

No relevant changes since last release

## v4.3.4-beta.4...v4.3.4-beta.5

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.3.4-beta.4...v4.3.4-beta.5)

No relevant changes since last release

## v4.3.4-beta.3...v4.3.4-beta.4

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.3.4-beta.3...v4.3.4-beta.4)

No relevant changes since last release

## v4.3.4-beta.2...v4.3.4-beta.3

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.3.4-beta.2...v4.3.4-beta.3)

No relevant changes since last release

## v4.3.4-beta.1...v4.3.4-beta.2

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.3.4-beta.1...v4.3.4-beta.2)

No relevant changes since last release

## v4.3.4-beta.0...v4.3.4-beta.1

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.3.4-beta.0...v4.3.4-beta.1)

No relevant changes since last release

## v4.3.3...v4.3.4-beta.0

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.3.3...v4.3.4-beta.0)

No relevant changes since last release

## v4.3.2...v4.3.3

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.3.2...v4.3.3)

No relevant changes since last release

## v4.3.1...v4.3.2

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.3.1...v4.3.2)

No relevant changes since last release

## v4.3.1...v4.3.2-beta.2

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.3.1...v4.3.2-beta.2)

No relevant changes since last release

## v4.3.1...v4.3.2-beta.1

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.3.1...v4.3.2-beta.1)

No relevant changes since last release

## v4.3.1...v4.3.2-beta.0

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.3.1...v4.3.2-beta.0)

No relevant changes since last release

## v4.3.1

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.3.1-beta.0...v4.3.1)

### 🧹 Clean

- Remove package changelogen-monorepo ([63db3a3f](https://github.com/LouisMazel/maz-ui/commit/63db3a3f))

  It's moved and replaced by Relizy: [https://relizy.dev/](https://relizy.dev/)
  R081 changelog.config.ts relizy.config.ts

- Remove package changelogen-monorepo ([c062eb0d](https://github.com/LouisMazel/maz-ui/commit/c062eb0d))

  It's moved and replaced by Relizy: [https://relizy.dev/](https://relizy.dev/)
  R081 changelog.config.ts relizy.config.ts

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.3.1-beta.0

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.3.0...v4.3.1-beta.0)

No relevant changes since last release

## v4.2.1...v4.3.0

No relevant changes since last release

## v4.3.0-beta.0...v4.3.0-rc.0

No relevant changes since last release

## v4.3.0-alpha.1...v4.3.0-beta.0

No relevant changes since last release

## v4.3.0-alpha.0...v4.3.0-alpha.1

No relevant changes since last release

## v4.2.0...v4.2.1

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.2.0...v4.2.1)

No relevant changes since last release

## v4.2.1-beta.0...v4.2.1-beta.2

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.2.1-beta.0...v4.2.1-beta.2)

No relevant changes since last release

## v4.2.1-beta.0...v4.2.1-beta.1

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.2.1-beta.0...v4.2.1-beta.1)

No relevant changes since last release

## v4.2.1-alpha.16...v4.2.1-beta.0

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.2.1-alpha.16...v4.2.1-beta.0)

No relevant changes since last release

## v4.2.1-alpha.12...v4.2.1-alpha.13

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.2.1-alpha.12...v4.2.1-alpha.13)

No relevant changes for this release

## v4.2.1-alpha.9...v4.2.1-alpha.10

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.2.1-alpha.9...v4.2.1-alpha.10)

No relevant changes for this release

## v4.2.1-alpha.8...v4.2.1-alpha.9

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.2.1-alpha.8...v4.2.1-alpha.9)

No relevant changes for this release

## v4.1.8...v4.2.0

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.1.8...v4.2.0)

### 🩹 Fixes

- **@maz-ui/nuxt:** Type declarations of composables ([54fc2e1d](https://github.com/LouisMazel/maz-ui/commit/54fc2e1d))
- **@maz-ui/nuxt:** Type declarations of composables ([b32b9608](https://github.com/LouisMazel/maz-ui/commit/b32b9608))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.1.7...v4.1.8

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.1.7...v4.1.8)

### 🩹 Fixes

- **@maz-ui/nuxt:** Type declarations of composables ([54fc2e1d3](https://github.com/LouisMazel/maz-ui/commit/54fc2e1d3))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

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

### 🩹 Fixes

- **@maz-ui/nuxt:** Type declarations of composables ([54fc2e1d](https://github.com/LouisMazel/maz-ui/commit/54fc2e1d))

### 💅 Refactors

- **@maz-ui/nuxt:** Improve theme reactivity and get browser color scheme on server side ([bf24581f](https://github.com/LouisMazel/maz-ui/commit/bf24581f))
- **@maz-ui/nuxt:** Improve theme reactivity and get browser color scheme on server side ([a5c069a0](https://github.com/LouisMazel/maz-ui/commit/a5c069a0))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.1.6...v4.1.7

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.1.6...v4.1.7)

### 💅 Refactors

- **@maz-ui/nuxt:** Improve theme reactivity and get browser color scheme on server side ([a5c069a0](https://github.com/LouisMazel/maz-ui/commit/a5c069a0))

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

- **@maz-ui/nuxt:** Improve theme reactivity and get browser color scheme on server side ([bf24581f](https://github.com/LouisMazel/maz-ui/commit/bf24581f))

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

**Note:** No relevant commits found

## v4.1.3...v4.1.4

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.1.3...v4.1.4)

**Note:** No relevant commits found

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

- **@maz-ui/nuxt:** Add auto import support of useMutationObserver ([4a4b1afbd](https://github.com/LouisMazel/maz-ui/commit/4a4b1afbd))
- **@maz-ui/nuxt:** State of isDark is automatically updated when dark class is added on the html element ([c244721b9](https://github.com/LouisMazel/maz-ui/commit/c244721b9))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.0.0-beta.39...v4.0.1

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.0.0-beta.39...v4.0.1)

**Note:** No relevant commits found

## v4.0.0-beta.39...v4.0.0

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.0.0-beta.39...v4.0.0)

**Note:** No relevant commits found

## v4.0.0-beta.37...v4.0.0-beta.38

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.0.0-beta.37...v4.0.0-beta.38)

**Note:** No relevant commits found

## v4.0.0-beta.36...v4.0.0-beta.37

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.0.0-beta.36...v4.0.0-beta.37)

### 🩹 Fixes

- **@maz-ui/nuxt:** Type inference of composables ([822452095](https://github.com/LouisMazel/maz-ui/commit/822452095))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.0.0-beta.35...v4.0.0-beta.36

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.0.0-beta.35...v4.0.0-beta.36)

**Note:** No relevant commits found

## v4.0.0-beta.34...v4.0.0-beta.35

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.0.0-beta.34...v4.0.0-beta.35)

**Note:** No relevant commits found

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

### 🩹 Fixes

- **@maz-ui/nuxt:** CSS injection logic between client and server ([4ea9e0f8f](https://github.com/LouisMazel/maz-ui/commit/4ea9e0f8f))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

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

- **@maz-ui/nuxt:** Improve CSS injection logic to support SPA application ([51eb6d533](https://github.com/LouisMazel/maz-ui/commit/51eb6d533))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.0.0-beta.20...v4.0.0-beta.21

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.0.0-beta.20...v4.0.0-beta.21)

### 🚀 Features

- **@maz-ui/nuxt:** Detecte nuxt pages on spa mode ([5aade8a64](https://github.com/LouisMazel/maz-ui/commit/5aade8a64))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.0.0-beta.19...v4.0.0-beta.20

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.0.0-beta.19...v4.0.0-beta.20)

**Note:** No relevant commits found

## v4.0.0-beta.18...v4.0.0-beta.19

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.0.0-beta.18...v4.0.0-beta.19)

### 🚀 Features

- **maz-ui:** MazDropzone - new version - completely rewritten without deps (BREAKING_CHANGES) ([#1189](https://github.com/LouisMazel/maz-ui/pull/1189))
- **@maz-ui/icons:** Add resolver to auto-import icons as Vue Components ([6254ffa7e](https://github.com/LouisMazel/maz-ui/commit/6254ffa7e))
- **@maz-ui/nuxt:** New standalone package for the nuxt module (no longer included in maz-ui bundle) ([2922aed6a](https://github.com/LouisMazel/maz-ui/commit/2922aed6a))
- **@maz-ui/themes:** New package - create and manage theme with maz-ui ([d81463fc0](https://github.com/LouisMazel/maz-ui/commit/d81463fc0))
- **@maz-ui/nuxt:** Implemente @maz-ui/themes - set and manage themes with nuxt ([0dc3d8656](https://github.com/LouisMazel/maz-ui/commit/0dc3d8656))
- **maz-ui:** Implement new theme manager provided by @maz-ui/themes ([f6978f418](https://github.com/LouisMazel/maz-ui/commit/f6978f418))
- **@maz-ui/themes:** New package - create and manage theme with maz-ui ([41516f9af](https://github.com/LouisMazel/maz-ui/commit/41516f9af))
- **maz-ui:** MazInputPhoneNumber, MazSelect, MazDropdown and vTooltip display the content in a popover ([d92eed803](https://github.com/LouisMazel/maz-ui/commit/d92eed803))
- **@maz-ui/translations:** New packages to manage maz-ui's translations easily ([05f936be9](https://github.com/LouisMazel/maz-ui/commit/05f936be9))
- **maz-ui:** MazSelectCountry - new form component to select country and languages ([c04555fa1](https://github.com/LouisMazel/maz-ui/commit/c04555fa1))
- **@maz-ui/themes:** Use cookie to store color mode ([e9853bec1](https://github.com/LouisMazel/maz-ui/commit/e9853bec1))
- **@maz-ui/nuxt:** Add spa mode option to inject all CSS on client side ([d2dc8c2c1](https://github.com/LouisMazel/maz-ui/commit/d2dc8c2c1))
- **@maz-ui/themes:** Add new option to choose the color modes supported ([2bdde86e0](https://github.com/LouisMazel/maz-ui/commit/2bdde86e0))
- **maz-ui:** MazDropzone - new version - completely rewritten without deps (BREAKING_CHANGES) ([#1189](https://github.com/LouisMazel/maz-ui/pull/1189))
- **@maz-ui/icons:** Add resolver to auto-import icons as Vue Components ([84366e00b](https://github.com/LouisMazel/maz-ui/commit/84366e00b))
- **@maz-ui/nuxt:** New standalone package for the nuxt module (no longer included in maz-ui bundle) ([9b1439661](https://github.com/LouisMazel/maz-ui/commit/9b1439661))
- **@maz-ui/themes:** New package - create and manage theme with maz-ui ([5c5a8f4f4](https://github.com/LouisMazel/maz-ui/commit/5c5a8f4f4))
- **@maz-ui/nuxt:** Implemente @maz-ui/themes - set and manage themes with nuxt ([7915d1e73](https://github.com/LouisMazel/maz-ui/commit/7915d1e73))
- **maz-ui:** Implement new theme manager provided by @maz-ui/themes ([58344db69](https://github.com/LouisMazel/maz-ui/commit/58344db69))
- **@maz-ui/themes:** New package - create and manage theme with maz-ui ([a1cdaf475](https://github.com/LouisMazel/maz-ui/commit/a1cdaf475))
- **maz-ui:** MazInputPhoneNumber, MazSelect, MazDropdown and vTooltip display the content in a popover ([9ec5e3a99](https://github.com/LouisMazel/maz-ui/commit/9ec5e3a99))
- **@maz-ui/translations:** New packages to manage maz-ui's translations easily ([edebcbf3d](https://github.com/LouisMazel/maz-ui/commit/edebcbf3d))
- **maz-ui:** MazSelectCountry - new form component to select country and languages ([38111a052](https://github.com/LouisMazel/maz-ui/commit/38111a052))
- **@maz-ui/themes:** Use cookie to store color mode ([f20621394](https://github.com/LouisMazel/maz-ui/commit/f20621394))
- **@maz-ui/nuxt:** Add spa mode option to inject all CSS on client side ([87be9fe1e](https://github.com/LouisMazel/maz-ui/commit/87be9fe1e))
- **@maz-ui/themes:** Add new option to choose the color modes supported ([f516e9eeb](https://github.com/LouisMazel/maz-ui/commit/f516e9eeb))

### 🩹 Fixes

- **@maz-ui/nuxt:** Use color mode config ([5cf2035a8](https://github.com/LouisMazel/maz-ui/commit/5cf2035a8))
- **@maz-ui/icons:** Export svg files correctly ([5ede33435](https://github.com/LouisMazel/maz-ui/commit/5ede33435))
- Package config to be published on npm ([c4569ba86](https://github.com/LouisMazel/maz-ui/commit/c4569ba86))
- **@maz-ui/nuxt:** Do not load translation plugin asynchronously ([56b889596](https://github.com/LouisMazel/maz-ui/commit/56b889596))
- Add --concurrency=1 to nx:affected:pre-commit to fix lint-staged backup issue ([c85f3d3d1](https://github.com/LouisMazel/maz-ui/commit/c85f3d3d1))
- **@maz-ui/nuxt:** Type inference of plugin composables ([8458c94a4](https://github.com/LouisMazel/maz-ui/commit/8458c94a4))
- **@maz-ui/nuxt:** Inject initial color choosen ([b5b9d3d2f](https://github.com/LouisMazel/maz-ui/commit/b5b9d3d2f))
- **@maz-ui/nuxt:** Use color mode config ([e5d240c91](https://github.com/LouisMazel/maz-ui/commit/e5d240c91))
- **@maz-ui/icons:** Export svg files correctly ([eb654c44c](https://github.com/LouisMazel/maz-ui/commit/eb654c44c))
- Package config to be published on npm ([64f4c6740](https://github.com/LouisMazel/maz-ui/commit/64f4c6740))
- **@maz-ui/nuxt:** Do not load translation plugin asynchronously ([7147a828a](https://github.com/LouisMazel/maz-ui/commit/7147a828a))
- Add --concurrency=1 to nx:affected:pre-commit to fix lint-staged backup issue ([bac680821](https://github.com/LouisMazel/maz-ui/commit/bac680821))
- **@maz-ui/nuxt:** Type inference of plugin composables ([40cedca33](https://github.com/LouisMazel/maz-ui/commit/40cedca33))
- **@maz-ui/nuxt:** Inject initial color choosen ([4d24387d4](https://github.com/LouisMazel/maz-ui/commit/4d24387d4))

### 💅 Refactors

- **maz-ui:** MazInput - improve UI and UX (BREAKING_CHANGES) ([413c2688c](https://github.com/LouisMazel/maz-ui/commit/413c2688c))
- **maz-ui:** Apply default border color to components ([98566be9c](https://github.com/LouisMazel/maz-ui/commit/98566be9c))
- **@maz-ui/themes:** Compatibility with vue and nuxt improvements ([53ccfd3c9](https://github.com/LouisMazel/maz-ui/commit/53ccfd3c9))
- **maz-ui:** Rename toaster plugin to toast ([a69040c61](https://github.com/LouisMazel/maz-ui/commit/a69040c61))
- **@maz-ui/nuxt:** Make directives not installed by default ([0f6af6665](https://github.com/LouisMazel/maz-ui/commit/0f6af6665))
- **@maz-ui/nuxt:** Translations and themes plugin can't be disable ([fd6d87471](https://github.com/LouisMazel/maz-ui/commit/fd6d87471))
- **@maz-ui/nuxt:** Themes and translations plugins can't be disabled ([5dd4af32e](https://github.com/LouisMazel/maz-ui/commit/5dd4af32e))
- **@maz-ui/nuxt:** Add new property option to install plugins ([c345fbf7a](https://github.com/LouisMazel/maz-ui/commit/c345fbf7a))
- **@maz-ui/nuxt:** Improve typescript support of directives ([046d18637](https://github.com/LouisMazel/maz-ui/commit/046d18637))
- **@maz-ui/translations:** Improve locale messages lazy loading ([daae8c871](https://github.com/LouisMazel/maz-ui/commit/daae8c871))
- **maz-ui:** MazInput - improve UI and UX (BREAKING_CHANGES) ([ed98285ad](https://github.com/LouisMazel/maz-ui/commit/ed98285ad))
- **maz-ui:** Apply default border color to components ([99d7956a9](https://github.com/LouisMazel/maz-ui/commit/99d7956a9))
- **@maz-ui/themes:** Compatibility with vue and nuxt improvements ([7201434c3](https://github.com/LouisMazel/maz-ui/commit/7201434c3))
- **maz-ui:** Rename toaster plugin to toast ([e75c44553](https://github.com/LouisMazel/maz-ui/commit/e75c44553))
- **@maz-ui/nuxt:** Make directives not installed by default ([c3b103682](https://github.com/LouisMazel/maz-ui/commit/c3b103682))
- **@maz-ui/nuxt:** Translations and themes plugin can't be disable ([429b18c2b](https://github.com/LouisMazel/maz-ui/commit/429b18c2b))
- **@maz-ui/nuxt:** Themes and translations plugins can't be disabled ([5545730c8](https://github.com/LouisMazel/maz-ui/commit/5545730c8))
- **@maz-ui/nuxt:** Add new property option to install plugins ([fff41d25c](https://github.com/LouisMazel/maz-ui/commit/fff41d25c))
- **@maz-ui/nuxt:** Improve typescript support of directives ([c2895b44f](https://github.com/LouisMazel/maz-ui/commit/c2895b44f))
- **@maz-ui/translations:** Improve locale messages lazy loading ([6c64cfec2](https://github.com/LouisMazel/maz-ui/commit/6c64cfec2))

### 📖 Documentation

- **docs:** @maz-ui/nuxt - new documentation ([47ebb0a99](https://github.com/LouisMazel/maz-ui/commit/47ebb0a99))
- **docs:** @maz-ui/nuxt - new documentation ([4294d5f9a](https://github.com/LouisMazel/maz-ui/commit/4294d5f9a))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.0.0-beta.17...v4.0.0-beta.18

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.0.0-beta.17...v4.0.0-beta.18)

### 🚀 Features

- **maz-ui:** MazDropzone - new version - completely rewritten without deps (BREAKING_CHANGES) ([#1189](https://github.com/LouisMazel/maz-ui/pull/1189))
- **@maz-ui/icons:** Add resolver to auto-import icons as Vue Components ([6254ffa7e](https://github.com/LouisMazel/maz-ui/commit/6254ffa7e))
- **@maz-ui/nuxt:** New standalone package for the nuxt module (no longer included in maz-ui bundle) ([2922aed6a](https://github.com/LouisMazel/maz-ui/commit/2922aed6a))
- **@maz-ui/themes:** New package - create and manage theme with maz-ui ([d81463fc0](https://github.com/LouisMazel/maz-ui/commit/d81463fc0))
- **@maz-ui/nuxt:** Implemente @maz-ui/themes - set and manage themes with nuxt ([0dc3d8656](https://github.com/LouisMazel/maz-ui/commit/0dc3d8656))
- **maz-ui:** Implement new theme manager provided by @maz-ui/themes ([f6978f418](https://github.com/LouisMazel/maz-ui/commit/f6978f418))
- **@maz-ui/themes:** New package - create and manage theme with maz-ui ([41516f9af](https://github.com/LouisMazel/maz-ui/commit/41516f9af))
- **maz-ui:** MazInputPhoneNumber, MazSelect, MazDropdown and vTooltip display the content in a popover ([d92eed803](https://github.com/LouisMazel/maz-ui/commit/d92eed803))
- **@maz-ui/translations:** New packages to manage maz-ui's translations easily ([05f936be9](https://github.com/LouisMazel/maz-ui/commit/05f936be9))
- **maz-ui:** MazSelectCountry - new form component to select country and languages ([c04555fa1](https://github.com/LouisMazel/maz-ui/commit/c04555fa1))
- **@maz-ui/themes:** Use cookie to store color mode ([e9853bec1](https://github.com/LouisMazel/maz-ui/commit/e9853bec1))
- **@maz-ui/nuxt:** Add spa mode option to inject all CSS on client side ([d2dc8c2c1](https://github.com/LouisMazel/maz-ui/commit/d2dc8c2c1))
- **maz-ui:** MazDropzone - new version - completely rewritten without deps (BREAKING_CHANGES) ([#1189](https://github.com/LouisMazel/maz-ui/pull/1189))
- **@maz-ui/icons:** Add resolver to auto-import icons as Vue Components ([84366e00b](https://github.com/LouisMazel/maz-ui/commit/84366e00b))
- **@maz-ui/nuxt:** New standalone package for the nuxt module (no longer included in maz-ui bundle) ([9b1439661](https://github.com/LouisMazel/maz-ui/commit/9b1439661))
- **@maz-ui/themes:** New package - create and manage theme with maz-ui ([5c5a8f4f4](https://github.com/LouisMazel/maz-ui/commit/5c5a8f4f4))
- **@maz-ui/nuxt:** Implemente @maz-ui/themes - set and manage themes with nuxt ([7915d1e73](https://github.com/LouisMazel/maz-ui/commit/7915d1e73))
- **maz-ui:** Implement new theme manager provided by @maz-ui/themes ([58344db69](https://github.com/LouisMazel/maz-ui/commit/58344db69))
- **@maz-ui/themes:** New package - create and manage theme with maz-ui ([a1cdaf475](https://github.com/LouisMazel/maz-ui/commit/a1cdaf475))
- **maz-ui:** MazInputPhoneNumber, MazSelect, MazDropdown and vTooltip display the content in a popover ([9ec5e3a99](https://github.com/LouisMazel/maz-ui/commit/9ec5e3a99))
- **@maz-ui/translations:** New packages to manage maz-ui's translations easily ([edebcbf3d](https://github.com/LouisMazel/maz-ui/commit/edebcbf3d))
- **maz-ui:** MazSelectCountry - new form component to select country and languages ([38111a052](https://github.com/LouisMazel/maz-ui/commit/38111a052))
- **@maz-ui/themes:** Use cookie to store color mode ([f20621394](https://github.com/LouisMazel/maz-ui/commit/f20621394))
- **@maz-ui/nuxt:** Add spa mode option to inject all CSS on client side ([87be9fe1e](https://github.com/LouisMazel/maz-ui/commit/87be9fe1e))
- **@maz-ui/themes:** Add new option to choose the color modes supported ([f516e9eeb](https://github.com/LouisMazel/maz-ui/commit/f516e9eeb))

### 🩹 Fixes

- **@maz-ui/nuxt:** Use color mode config ([5cf2035a8](https://github.com/LouisMazel/maz-ui/commit/5cf2035a8))
- **@maz-ui/icons:** Export svg files correctly ([5ede33435](https://github.com/LouisMazel/maz-ui/commit/5ede33435))
- Package config to be published on npm ([c4569ba86](https://github.com/LouisMazel/maz-ui/commit/c4569ba86))
- **@maz-ui/nuxt:** Do not load translation plugin asynchronously ([56b889596](https://github.com/LouisMazel/maz-ui/commit/56b889596))
- Add --concurrency=1 to nx:affected:pre-commit to fix lint-staged backup issue ([c85f3d3d1](https://github.com/LouisMazel/maz-ui/commit/c85f3d3d1))
- **@maz-ui/nuxt:** Type inference of plugin composables ([8458c94a4](https://github.com/LouisMazel/maz-ui/commit/8458c94a4))
- **@maz-ui/nuxt:** Use color mode config ([e5d240c91](https://github.com/LouisMazel/maz-ui/commit/e5d240c91))
- **@maz-ui/icons:** Export svg files correctly ([eb654c44c](https://github.com/LouisMazel/maz-ui/commit/eb654c44c))
- Package config to be published on npm ([64f4c6740](https://github.com/LouisMazel/maz-ui/commit/64f4c6740))
- **@maz-ui/nuxt:** Do not load translation plugin asynchronously ([7147a828a](https://github.com/LouisMazel/maz-ui/commit/7147a828a))
- Add --concurrency=1 to nx:affected:pre-commit to fix lint-staged backup issue ([bac680821](https://github.com/LouisMazel/maz-ui/commit/bac680821))
- **@maz-ui/nuxt:** Type inference of plugin composables ([40cedca33](https://github.com/LouisMazel/maz-ui/commit/40cedca33))
- **@maz-ui/nuxt:** Inject initial color choosen ([4d24387d4](https://github.com/LouisMazel/maz-ui/commit/4d24387d4))

### 💅 Refactors

- **maz-ui:** MazInput - improve UI and UX (BREAKING_CHANGES) ([413c2688c](https://github.com/LouisMazel/maz-ui/commit/413c2688c))
- **maz-ui:** Apply default border color to components ([98566be9c](https://github.com/LouisMazel/maz-ui/commit/98566be9c))
- **@maz-ui/themes:** Compatibility with vue and nuxt improvements ([53ccfd3c9](https://github.com/LouisMazel/maz-ui/commit/53ccfd3c9))
- **maz-ui:** Rename toaster plugin to toast ([a69040c61](https://github.com/LouisMazel/maz-ui/commit/a69040c61))
- **@maz-ui/nuxt:** Make directives not installed by default ([0f6af6665](https://github.com/LouisMazel/maz-ui/commit/0f6af6665))
- **@maz-ui/nuxt:** Translations and themes plugin can't be disable ([fd6d87471](https://github.com/LouisMazel/maz-ui/commit/fd6d87471))
- **@maz-ui/nuxt:** Themes and translations plugins can't be disabled ([5dd4af32e](https://github.com/LouisMazel/maz-ui/commit/5dd4af32e))
- **@maz-ui/nuxt:** Add new property option to install plugins ([c345fbf7a](https://github.com/LouisMazel/maz-ui/commit/c345fbf7a))
- **@maz-ui/nuxt:** Improve typescript support of directives ([046d18637](https://github.com/LouisMazel/maz-ui/commit/046d18637))
- **@maz-ui/translations:** Improve locale messages lazy loading ([daae8c871](https://github.com/LouisMazel/maz-ui/commit/daae8c871))
- **maz-ui:** MazInput - improve UI and UX (BREAKING_CHANGES) ([ed98285ad](https://github.com/LouisMazel/maz-ui/commit/ed98285ad))
- **maz-ui:** Apply default border color to components ([99d7956a9](https://github.com/LouisMazel/maz-ui/commit/99d7956a9))
- **@maz-ui/themes:** Compatibility with vue and nuxt improvements ([7201434c3](https://github.com/LouisMazel/maz-ui/commit/7201434c3))
- **maz-ui:** Rename toaster plugin to toast ([e75c44553](https://github.com/LouisMazel/maz-ui/commit/e75c44553))
- **@maz-ui/nuxt:** Make directives not installed by default ([c3b103682](https://github.com/LouisMazel/maz-ui/commit/c3b103682))
- **@maz-ui/nuxt:** Translations and themes plugin can't be disable ([429b18c2b](https://github.com/LouisMazel/maz-ui/commit/429b18c2b))
- **@maz-ui/nuxt:** Themes and translations plugins can't be disabled ([5545730c8](https://github.com/LouisMazel/maz-ui/commit/5545730c8))
- **@maz-ui/nuxt:** Add new property option to install plugins ([fff41d25c](https://github.com/LouisMazel/maz-ui/commit/fff41d25c))
- **@maz-ui/nuxt:** Improve typescript support of directives ([c2895b44f](https://github.com/LouisMazel/maz-ui/commit/c2895b44f))
- **@maz-ui/translations:** Improve locale messages lazy loading ([6c64cfec2](https://github.com/LouisMazel/maz-ui/commit/6c64cfec2))

### 📖 Documentation

- **docs:** @maz-ui/nuxt - new documentation ([47ebb0a99](https://github.com/LouisMazel/maz-ui/commit/47ebb0a99))
- **docs:** @maz-ui/nuxt - new documentation ([4294d5f9a](https://github.com/LouisMazel/maz-ui/commit/4294d5f9a))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.0.0-beta.16...v4.0.0-beta.17

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.0.0-beta.16...v4.0.0-beta.17)

### 🚀 Features

- **@maz-ui/nuxt:** Add spa mode option to inject all CSS on client side ([d2dc8c2c1](https://github.com/LouisMazel/maz-ui/commit/d2dc8c2c1))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.0.0-beta.15...v4.0.0-beta.16

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.0.0-beta.15...v4.0.0-beta.16)

### 🚀 Features

- **maz-ui:** MazDropzone - new version - completely rewritten without deps (BREAKING_CHANGES) ([#1189](https://github.com/LouisMazel/maz-ui/pull/1189))
- **@maz-ui/icons:** Add resolver to auto-import icons as Vue Components ([b76f65c52](https://github.com/LouisMazel/maz-ui/commit/b76f65c52))
- **@maz-ui/nuxt:** New standalone package for the nuxt module (no longer included in maz-ui bundle) ([d8e4dd466](https://github.com/LouisMazel/maz-ui/commit/d8e4dd466))
- **@maz-ui/themes:** New package - create and manage theme with maz-ui ([7726ff8e7](https://github.com/LouisMazel/maz-ui/commit/7726ff8e7))
- **@maz-ui/nuxt:** Implemente @maz-ui/themes - set and manage themes with nuxt ([d369b1f62](https://github.com/LouisMazel/maz-ui/commit/d369b1f62))
- **maz-ui:** Implement new theme manager provided by @maz-ui/themes ([bc23c6a66](https://github.com/LouisMazel/maz-ui/commit/bc23c6a66))
- **@maz-ui/themes:** New package - create and manage theme with maz-ui ([a6ce6e642](https://github.com/LouisMazel/maz-ui/commit/a6ce6e642))
- **maz-ui:** MazInputPhoneNumber, MazSelect, MazDropdown and vTooltip display the content in a popover ([44406d094](https://github.com/LouisMazel/maz-ui/commit/44406d094))
- **@maz-ui/translations:** New packages to manage maz-ui's translations easily ([f8c2518f0](https://github.com/LouisMazel/maz-ui/commit/f8c2518f0))
- **maz-ui:** MazSelectCountry - new form component to select country and languages ([97fedf75e](https://github.com/LouisMazel/maz-ui/commit/97fedf75e))
- **@maz-ui/themes:** Use cookie to store color mode ([780157cd7](https://github.com/LouisMazel/maz-ui/commit/780157cd7))
- **maz-ui:** MazDropzone - new version - completely rewritten without deps (BREAKING_CHANGES) ([#1189](https://github.com/LouisMazel/maz-ui/pull/1189))
- **@maz-ui/icons:** Add resolver to auto-import icons as Vue Components ([6254ffa7e](https://github.com/LouisMazel/maz-ui/commit/6254ffa7e))
- **@maz-ui/nuxt:** New standalone package for the nuxt module (no longer included in maz-ui bundle) ([2922aed6a](https://github.com/LouisMazel/maz-ui/commit/2922aed6a))
- **@maz-ui/themes:** New package - create and manage theme with maz-ui ([d81463fc0](https://github.com/LouisMazel/maz-ui/commit/d81463fc0))
- **@maz-ui/nuxt:** Implemente @maz-ui/themes - set and manage themes with nuxt ([0dc3d8656](https://github.com/LouisMazel/maz-ui/commit/0dc3d8656))
- **maz-ui:** Implement new theme manager provided by @maz-ui/themes ([f6978f418](https://github.com/LouisMazel/maz-ui/commit/f6978f418))
- **@maz-ui/themes:** New package - create and manage theme with maz-ui ([41516f9af](https://github.com/LouisMazel/maz-ui/commit/41516f9af))
- **maz-ui:** MazInputPhoneNumber, MazSelect, MazDropdown and vTooltip display the content in a popover ([d92eed803](https://github.com/LouisMazel/maz-ui/commit/d92eed803))
- **@maz-ui/translations:** New packages to manage maz-ui's translations easily ([05f936be9](https://github.com/LouisMazel/maz-ui/commit/05f936be9))
- **maz-ui:** MazSelectCountry - new form component to select country and languages ([c04555fa1](https://github.com/LouisMazel/maz-ui/commit/c04555fa1))
- **@maz-ui/themes:** Use cookie to store color mode ([e9853bec1](https://github.com/LouisMazel/maz-ui/commit/e9853bec1))

### 🩹 Fixes

- **@maz-ui/nuxt:** Use color mode config ([cd5837b2c](https://github.com/LouisMazel/maz-ui/commit/cd5837b2c))
- **@maz-ui/icons:** Export svg files correctly ([dd760f3d0](https://github.com/LouisMazel/maz-ui/commit/dd760f3d0))
- Package config to be published on npm ([ceb1f68f2](https://github.com/LouisMazel/maz-ui/commit/ceb1f68f2))
- **@maz-ui/nuxt:** Do not load translation plugin asynchronously ([af2c96756](https://github.com/LouisMazel/maz-ui/commit/af2c96756))
- Add --concurrency=1 to nx:affected:pre-commit to fix lint-staged backup issue ([da73cb0c1](https://github.com/LouisMazel/maz-ui/commit/da73cb0c1))
- **@maz-ui/nuxt:** Type inference of plugin composables ([3bd71df7f](https://github.com/LouisMazel/maz-ui/commit/3bd71df7f))
- **@maz-ui/nuxt:** Use color mode config ([5cf2035a8](https://github.com/LouisMazel/maz-ui/commit/5cf2035a8))
- **@maz-ui/icons:** Export svg files correctly ([5ede33435](https://github.com/LouisMazel/maz-ui/commit/5ede33435))
- Package config to be published on npm ([c4569ba86](https://github.com/LouisMazel/maz-ui/commit/c4569ba86))
- **@maz-ui/nuxt:** Do not load translation plugin asynchronously ([56b889596](https://github.com/LouisMazel/maz-ui/commit/56b889596))
- Add --concurrency=1 to nx:affected:pre-commit to fix lint-staged backup issue ([c85f3d3d1](https://github.com/LouisMazel/maz-ui/commit/c85f3d3d1))
- **@maz-ui/nuxt:** Type inference of plugin composables ([8458c94a4](https://github.com/LouisMazel/maz-ui/commit/8458c94a4))

### 💅 Refactors

- **maz-ui:** MazInput - improve UI and UX (BREAKING_CHANGES) ([0c979efe7](https://github.com/LouisMazel/maz-ui/commit/0c979efe7))
- **maz-ui:** Apply default border color to components ([9254573d0](https://github.com/LouisMazel/maz-ui/commit/9254573d0))
- **@maz-ui/themes:** Compatibility with vue and nuxt improvements ([cd369d2f0](https://github.com/LouisMazel/maz-ui/commit/cd369d2f0))
- **maz-ui:** Rename toaster plugin to toast ([48386006a](https://github.com/LouisMazel/maz-ui/commit/48386006a))
- **@maz-ui/nuxt:** Make directives not installed by default ([aa43e45cf](https://github.com/LouisMazel/maz-ui/commit/aa43e45cf))
- **@maz-ui/nuxt:** Translations and themes plugin can't be disable ([72db58c6f](https://github.com/LouisMazel/maz-ui/commit/72db58c6f))
- **@maz-ui/nuxt:** Themes and translations plugins can't be disabled ([68985b620](https://github.com/LouisMazel/maz-ui/commit/68985b620))
- **@maz-ui/nuxt:** Add new property option to install plugins ([baef755b1](https://github.com/LouisMazel/maz-ui/commit/baef755b1))
- **@maz-ui/nuxt:** Improve typescript support of directives ([ecb0b612b](https://github.com/LouisMazel/maz-ui/commit/ecb0b612b))
- **@maz-ui/translations:** Improve locale messages lazy loading ([4a4e16d6c](https://github.com/LouisMazel/maz-ui/commit/4a4e16d6c))
- **maz-ui:** MazInput - improve UI and UX (BREAKING_CHANGES) ([413c2688c](https://github.com/LouisMazel/maz-ui/commit/413c2688c))
- **maz-ui:** Apply default border color to components ([98566be9c](https://github.com/LouisMazel/maz-ui/commit/98566be9c))
- **@maz-ui/themes:** Compatibility with vue and nuxt improvements ([53ccfd3c9](https://github.com/LouisMazel/maz-ui/commit/53ccfd3c9))
- **maz-ui:** Rename toaster plugin to toast ([a69040c61](https://github.com/LouisMazel/maz-ui/commit/a69040c61))
- **@maz-ui/nuxt:** Make directives not installed by default ([0f6af6665](https://github.com/LouisMazel/maz-ui/commit/0f6af6665))
- **@maz-ui/nuxt:** Translations and themes plugin can't be disable ([fd6d87471](https://github.com/LouisMazel/maz-ui/commit/fd6d87471))
- **@maz-ui/nuxt:** Themes and translations plugins can't be disabled ([5dd4af32e](https://github.com/LouisMazel/maz-ui/commit/5dd4af32e))
- **@maz-ui/nuxt:** Add new property option to install plugins ([c345fbf7a](https://github.com/LouisMazel/maz-ui/commit/c345fbf7a))
- **@maz-ui/nuxt:** Improve typescript support of directives ([046d18637](https://github.com/LouisMazel/maz-ui/commit/046d18637))
- **@maz-ui/translations:** Improve locale messages lazy loading ([daae8c871](https://github.com/LouisMazel/maz-ui/commit/daae8c871))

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

### 🩹 Fixes

- **@maz-ui/nuxt:** Type inference of plugin composables ([3bd71df7f](https://github.com/LouisMazel/maz-ui/commit/3bd71df7f))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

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

### 🩹 Fixes

- Add --concurrency=1 to nx:affected:pre-commit to fix lint-staged backup issue ([da73cb0c1](https://github.com/LouisMazel/maz-ui/commit/da73cb0c1))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.0.0-beta.6...v4.0.0-beta.7

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.0.0-beta.6...v4.0.0-beta.7)

### 🩹 Fixes

- **@maz-ui/nuxt:** Do not load translation plugin asynchronously ([65d2fdef0](https://github.com/LouisMazel/maz-ui/commit/65d2fdef0))
- **@maz-ui/nuxt:** Do not load translation plugin asynchronously ([af2c96756](https://github.com/LouisMazel/maz-ui/commit/af2c96756))

### 💅 Refactors

- **@maz-ui/translations:** Improve locale messages lazy loading ([4a4e16d6c](https://github.com/LouisMazel/maz-ui/commit/4a4e16d6c))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.0.0-beta.5...v4.0.0-beta.6

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.0.0-beta.5...v4.0.0-beta.6)

### 🩹 Fixes

- **@maz-ui/nuxt:** Do not load translation plugin asynchronously ([65d2fdef0](https://github.com/LouisMazel/maz-ui/commit/65d2fdef0))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## [4.0.0-beta.5](https://github.com/LouisMazel/maz-ui/compare/v4.0.0-beta.4...v4.0.0-beta.5) (2025-07-10)

**Note:** Version bump only for package @maz-ui/nuxt

## [4.0.0-beta.4](https://github.com/LouisMazel/maz-ui/compare/v4.0.0-beta.3...v4.0.0-beta.4) (2025-07-10)

**Note:** Version bump only for package @maz-ui/nuxt

## 4.0.0-beta.3 (2025-07-10)

- chore: remove catalog feature from pnpm workspace ([0176319](https://github.com/LouisMazel/maz-ui/commit/0176319))

## 4.0.0-beta.2 (2025-07-09)

**Note:** Version bump only for package @maz-ui/nuxt

## 4.0.0-beta.1 (2025-07-09)

- chore: implement changesets to manage versions and releases ([65fcca2](https://github.com/LouisMazel/maz-ui/commit/65fcca2))
- chore: upgrade dependencies in major versions ([2d10379](https://github.com/LouisMazel/maz-ui/commit/2d10379))
- chore: upgrade dependencies in minor versions ([120c580](https://github.com/LouisMazel/maz-ui/commit/120c580))
- chore(maz-ui): build all lib ([e08cb0e](https://github.com/LouisMazel/maz-ui/commit/e08cb0e))
- chore(maz-ui): improve tree-shaking ([68f863e](https://github.com/LouisMazel/maz-ui/commit/68f863e))
- chore(maz-ui): remove vClosable to keep only vClickOutside ([b1d836a](https://github.com/LouisMazel/maz-ui/commit/b1d836a))
- chore(maz-ui): separate formatters and utility methods ([0468ddd](https://github.com/LouisMazel/maz-ui/commit/0468ddd))
- chore(release): bump version to 4.0.0-alpha.0 ([074e0b0](https://github.com/LouisMazel/maz-ui/commit/074e0b0))
- chore(release): bump version to 4.0.0-alpha.2 ([7eb3ec0](https://github.com/LouisMazel/maz-ui/commit/7eb3ec0))
- chore(release): bump version to 4.0.0-alpha.3 ([936c813](https://github.com/LouisMazel/maz-ui/commit/936c813))
- chore(release): bump version to 4.0.0-alpha.4 ([0cb8e72](https://github.com/LouisMazel/maz-ui/commit/0cb8e72))
- chore(release): bump version to 4.0.0-alpha.5 ([bebfcfb](https://github.com/LouisMazel/maz-ui/commit/bebfcfb))
- chore(release): bump version to v3.50.1 ([2874d45](https://github.com/LouisMazel/maz-ui/commit/2874d45))
- chore(release): version packages 4.0.0-beta.0 ([531325a](https://github.com/LouisMazel/maz-ui/commit/531325a))
- fix: package config to be published on npm ([ceb1f68](https://github.com/LouisMazel/maz-ui/commit/ceb1f68))
- feat(@maz-ui/nuxt): implemente @maz-ui/themes - set and manage themes with nuxt ([d369b1f](https://github.com/LouisMazel/maz-ui/commit/d369b1f))
- feat(@maz-ui/nuxt): new standalone package for the nuxt module (no longer included in maz-ui bundle) ([d8e4dd4](https://github.com/LouisMazel/maz-ui/commit/d8e4dd4))
- feat(@maz-ui/themes): new package - create and manage theme with maz-ui ([a6ce6e6](https://github.com/LouisMazel/maz-ui/commit/a6ce6e6))
- feat(@maz-ui/themes): new package - create and manage theme with maz-ui ([7726ff8](https://github.com/LouisMazel/maz-ui/commit/7726ff8))
- feat(@maz-ui/themes): use cookie to store color mode ([780157c](https://github.com/LouisMazel/maz-ui/commit/780157c))
- feat(@maz-ui/translations): new packages to manage maz-ui's translations easily ([f8c2518](https://github.com/LouisMazel/maz-ui/commit/f8c2518))
- fix(@maz-ui/icons): export svg files correctly ([dd760f3](https://github.com/LouisMazel/maz-ui/commit/dd760f3))
- fix(@maz-ui/nuxt): use color mode config ([cd5837b](https://github.com/LouisMazel/maz-ui/commit/cd5837b))
- refactor(@maz-ui/nuxt): make directives not installed by default ([aa43e45](https://github.com/LouisMazel/maz-ui/commit/aa43e45))
- refactor(@maz-ui/nuxt): themes and translations plugins can't be disabled ([68985b6](https://github.com/LouisMazel/maz-ui/commit/68985b6))
- refactor(@maz-ui/nuxt): translations and themes plugin can't be disable ([72db58c](https://github.com/LouisMazel/maz-ui/commit/72db58c))
- refactor(@maz-ui/themes): compatibility with vue and nuxt improvements ([cd369d2](https://github.com/LouisMazel/maz-ui/commit/cd369d2))
- refactor(maz-ui): apply default border color to components ([9254573](https://github.com/LouisMazel/maz-ui/commit/9254573))
- refactor(maz-ui): rename toaster plugin to toast ([4838600](https://github.com/LouisMazel/maz-ui/commit/4838600))
- feat(maz-ui): implement new theme manager provided by @maz-ui/themes ([bc23c6a](https://github.com/LouisMazel/maz-ui/commit/bc23c6a))
- feat(maz-ui): MazDropzone - new version - completely rewritten without deps (BREAKING_CHANGES) (#118 ([cfabd9b](https://github.com/LouisMazel/maz-ui/commit/cfabd9b)), closes [#1189](https://github.com/LouisMazel/maz-ui/issues/1189)
- feat(maz-ui): MazInputPhoneNumber, MazSelect, MazDropdown and vTooltip display the content in a popo ([44406d0](https://github.com/LouisMazel/maz-ui/commit/44406d0))
- feat(maz-ui): MazSelectCountry - new form component to select country and languages ([97fedf7](https://github.com/LouisMazel/maz-ui/commit/97fedf7))
- docs(docs): @maz-ui/nuxt - new documentation ([275746b](https://github.com/LouisMazel/maz-ui/commit/275746b))
- ci: Add workfloxs for publishing icons and Nuxt packages to npm ([27463bf](https://github.com/LouisMazel/maz-ui/commit/27463bf))

## 4.0.0-beta.0 (2025-07-09)

- fix: package config to be published on npm ([ceb1f68](https://github.com/LouisMazel/maz-ui/commit/ceb1f68))
- feat(@maz-ui/nuxt): implemente @maz-ui/themes - set and manage themes with nuxt ([d369b1f](https://github.com/LouisMazel/maz-ui/commit/d369b1f))
- feat(@maz-ui/nuxt): new standalone package for the nuxt module (no longer included in maz-ui bundle) ([d8e4dd4](https://github.com/LouisMazel/maz-ui/commit/d8e4dd4))
- feat(@maz-ui/themes): new package - create and manage theme with maz-ui ([a6ce6e6](https://github.com/LouisMazel/maz-ui/commit/a6ce6e6))
- feat(@maz-ui/themes): new package - create and manage theme with maz-ui ([7726ff8](https://github.com/LouisMazel/maz-ui/commit/7726ff8))
- feat(@maz-ui/themes): use cookie to store color mode ([780157c](https://github.com/LouisMazel/maz-ui/commit/780157c))
- feat(@maz-ui/translations): new packages to manage maz-ui's translations easily ([f8c2518](https://github.com/LouisMazel/maz-ui/commit/f8c2518))
- fix(@maz-ui/icons): export svg files correctly ([dd760f3](https://github.com/LouisMazel/maz-ui/commit/dd760f3))
- fix(@maz-ui/nuxt): use color mode config ([cd5837b](https://github.com/LouisMazel/maz-ui/commit/cd5837b))
- refactor(@maz-ui/nuxt): make directives not installed by default ([aa43e45](https://github.com/LouisMazel/maz-ui/commit/aa43e45))
- refactor(@maz-ui/nuxt): themes and translations plugins can't be disabled ([68985b6](https://github.com/LouisMazel/maz-ui/commit/68985b6))
- refactor(@maz-ui/nuxt): translations and themes plugin can't be disable ([72db58c](https://github.com/LouisMazel/maz-ui/commit/72db58c))
- refactor(@maz-ui/themes): compatibility with vue and nuxt improvements ([cd369d2](https://github.com/LouisMazel/maz-ui/commit/cd369d2))
- refactor(maz-ui): apply default border color to components ([9254573](https://github.com/LouisMazel/maz-ui/commit/9254573))
- refactor(maz-ui): rename toaster plugin to toast ([4838600](https://github.com/LouisMazel/maz-ui/commit/4838600))
- feat(maz-ui): implement new theme manager provided by @maz-ui/themes ([bc23c6a](https://github.com/LouisMazel/maz-ui/commit/bc23c6a))
- feat(maz-ui): MazDropzone - new version - completely rewritten without deps (BREAKING_CHANGES) (#118 ([cfabd9b](https://github.com/LouisMazel/maz-ui/commit/cfabd9b)), closes [#1189](https://github.com/LouisMazel/maz-ui/issues/1189)
- feat(maz-ui): MazInputPhoneNumber, MazSelect, MazDropdown and vTooltip display the content in a popo ([44406d0](https://github.com/LouisMazel/maz-ui/commit/44406d0))
- feat(maz-ui): MazSelectCountry - new form component to select country and languages ([97fedf7](https://github.com/LouisMazel/maz-ui/commit/97fedf7))
- chore: implement changesets to manage versions and releases ([65fcca2](https://github.com/LouisMazel/maz-ui/commit/65fcca2))
- chore: upgrade dependencies in major versions ([2d10379](https://github.com/LouisMazel/maz-ui/commit/2d10379))
- chore: upgrade dependencies in minor versions ([120c580](https://github.com/LouisMazel/maz-ui/commit/120c580))
- chore(maz-ui): build all lib ([e08cb0e](https://github.com/LouisMazel/maz-ui/commit/e08cb0e))
- chore(maz-ui): improve tree-shaking ([68f863e](https://github.com/LouisMazel/maz-ui/commit/68f863e))
- chore(maz-ui): remove vClosable to keep only vClickOutside ([b1d836a](https://github.com/LouisMazel/maz-ui/commit/b1d836a))
- chore(maz-ui): separate formatters and utility methods ([0468ddd](https://github.com/LouisMazel/maz-ui/commit/0468ddd))
- chore(release): bump version to 4.0.0-alpha.0 ([074e0b0](https://github.com/LouisMazel/maz-ui/commit/074e0b0))
- chore(release): bump version to 4.0.0-alpha.2 ([7eb3ec0](https://github.com/LouisMazel/maz-ui/commit/7eb3ec0))
- chore(release): bump version to 4.0.0-alpha.3 ([936c813](https://github.com/LouisMazel/maz-ui/commit/936c813))
- chore(release): bump version to 4.0.0-alpha.4 ([0cb8e72](https://github.com/LouisMazel/maz-ui/commit/0cb8e72))
- chore(release): bump version to 4.0.0-alpha.5 ([bebfcfb](https://github.com/LouisMazel/maz-ui/commit/bebfcfb))
- chore(release): bump version to v3.50.1 ([2874d45](https://github.com/LouisMazel/maz-ui/commit/2874d45))
- docs(docs): @maz-ui/nuxt - new documentation ([275746b](https://github.com/LouisMazel/maz-ui/commit/275746b))
- ci: Add workfloxs for publishing icons and Nuxt packages to npm ([27463bf](https://github.com/LouisMazel/maz-ui/commit/27463bf))
