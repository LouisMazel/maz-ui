# Change Log

## v5.9.0-beta.18 (2026-12-26)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.9.0-beta.17...v5.9.0-beta.18)

### 🚀 Features

- **maz-ui:** Add `topLabel` to MazTimePicker ([a3214b103](https://github.com/LouisMazel/maz-ui/commit/a3214b103))

  `<MazTimePicker top-label="Departure time" />` shows a label above the field, like the other fields. The default floating "Time" is then not shown, a `label` you set still is.

- **maz-ui:** Add `useWakeLock` to keep the screen on ([ec24b21de](https://github.com/LouisMazel/maz-ui/commit/ec24b21de))

  `useWakeLock()` keeps the screen on while the page is visible: a recipe, a timer, a presentation, a TV screen. The lock is taken again when the user comes back to the page, and released when the component is unmounted.

  `useWakeLock({ enabled })` follows a boolean, a ref or a getter. It returns `isActive`, `isSupported` and `error`, the reason when the browser refuses.

  See the [useWakeLock documentation](https://maz-ui.com/composables/use-wake-lock).

- **nuxt:** Auto-import `useWakeLock` ([058e89436](https://github.com/LouisMazel/maz-ui/commit/058e89436))

  Turn it off with `composables: { useWakeLock: false }` in the `mazUi` options.

- **mcp:** The review suggests `useWakeLock` instead of a hand-written screen lock ([eb1fb31c7](https://github.com/LouisMazel/maz-ui/commit/eb1fb31c7))

  It flags `navigator.wakeLock.request()`, `nosleep.js` and the `useWakeLock` of VueUse.

### 🩹 Fixes

- **maz-ui:** A click on the label above a field opens its panel and keeps it open ([e0cc05f96](https://github.com/LouisMazel/maz-ui/commit/e0cc05f96))

  The panel of `MazSelect`, `MazDatePicker`, `MazTimePicker` and of a `MazPopover` with a labelled field in its trigger closed right after it opened.

- **maz-ui:** The collapsed content of MazExpandAnimation can no longer be focused ([26c9ff0c4](https://github.com/LouisMazel/maz-ui/commit/26c9ff0c4))

  The Tab key skips it, also in `MazListItem`, `MazAccordion`, `MazStepper`, `MazCard` and `MazSidebarMenuSub`. To focus a field right after opening, wait for `nextTick()` first.

- **maz-ui:** MazListItem - name the button of the row and keep its actions off the edges ([6c760ed9b](https://github.com/LouisMazel/maz-ui/commit/6c760ed9b))

  - The `aria-label` and `aria-labelledby` of a clickable, link or collapsible row go on its button or its link, no longer on the `listitem`. Update a test that finds the row by this name.
  - The `actions` and `start-actions` slots keep a space above and below, scaled with the size and the density: a row with a large control can be a few pixels taller.

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v5.9.0-beta.17 (2026-12-26)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.9.0-beta.16...v5.9.0-beta.17)

### 🚀 Features

- **maz-ui:** Add `clearable` to MazSelect, MazSelectCountry, MazDatePicker and MazTimePicker ([26b74db8b](https://github.com/LouisMazel/maz-ui/commit/26b74db8b))

  A button in the field empties the value without opening the panel. It is off by default. The value becomes `undefined` for the select and the date picker (`[]` with `multiple`, an empty `start` and `end` for a range) and an empty string for the time picker.

### 🩹 Fixes

- **maz-ui:** The empty time wheels open on the current time instead of 00:00 ([8403ae9e9](https://github.com/LouisMazel/maz-ui/commit/8403ae9e9))

  Without a value, the wheels of `MazTimePicker` and of `MazDatePicker` with `only-time` open on the current time, rounded to the step and moved to the closest allowed time. Nothing is emitted until the user scrolls, clicks a time or presses Enter. Choosing an hour first keeps the minutes shown: use `step` (or `minute-interval`) for rounder times.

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

### 🩹 Fixes

- **maz-ui:** The `aria-label` given to a field names it ([91ad29537](https://github.com/LouisMazel/maz-ui/commit/91ad29537))

  `<MazSelect aria-label="Severity" />` was announced without a name: the `aria-label` now comes before `label` and `placeholder` on every field.

  With a `top-label`, the placeholder no longer names the field. If a test finds the field by its placeholder name, use the `top-label`.

  On `MazInputCode` the `aria-label` names the group, on `MazSlider` it names the cursors.

- **maz-ui:** The `mini` and `xs` fields keep their height and show their whole label ([afb0146c8](https://github.com/LouisMazel/maz-ui/commit/afb0146c8))

  An icon, a button or a loader made `MazInput`, `MazSelect` and the other fields higher than their size, with the text too high. By default `mini` is now always 24px high and `xs` 32px, so these fields can be a bit lower than before.

  In `xs`, the top of the floating label is no longer cut. In `mini`, the label is only shown while the field is empty: there is no room for it above the value.

- **maz-ui:** MazList - center the `header-end` content on the title ([e900e6012](https://github.com/LouisMazel/maz-ui/commit/e900e6012))

  A select, a switch, a button or a text in `header-end` is vertically centered with the title, whatever its size. For a text under the title, use `description`.

- **maz-ui:** The `mini` and `xs` fields no longer crop their content ([074cd9da9](https://github.com/LouisMazel/maz-ui/commit/074cd9da9))

  A slot content taller than a `mini` or `xs` field (a button in `end-icon`) is no longer cut: the field grows around it, with the text centered. The swatch of `MazColorPicker` is smaller in `mini`, and its focus ring is whole.

  In `mini`, a field with a `label` and a `placeholder` now shows its label while it is empty, and its placeholder on focus.

- **maz-ui:** The content of MazBottomSheet scrolls instead of going off the screen ([d06b147ab](https://github.com/LouisMazel/maz-ui/commit/d06b147ab))

  A sheet with a long content went over the top of the screen, with its title and its close button out of reach, and with `snap-points` the end of the content could not be reached. The sheet now stops under the top of the screen and its content scrolls, with the header and the footer in place.

  An element that sticks out of the content on purpose is now clipped, and a sheet made full height with your own class stops 1rem under the top of the screen: set `:scrollable="false"` to keep the previous behavior.

### 📦 Build

- **deps:** Update 3 dependencies ([#1807](https://github.com/LouisMazel/maz-ui/pull/1807))

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v5.9.0-beta.15 (2026-12-24)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.9.0-beta.14...v5.9.0-beta.15)

### 🚀 Features

- **maz-ui:** Add the `title` slot to MazList, deprecate `header` ([79e4a8428](https://github.com/LouisMazel/maz-ui/commit/79e4a8428))

  The `title` slot replaces the `title` prop, like in the other components. The `header` slot still works, use `title` instead.

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v5.9.0-beta.14 (2026-12-23)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.9.0-beta.13...v5.9.0-beta.14)

### 🚀 Features

- **maz-ui:** Add a description to MazList ([cb2ed8683](https://github.com/LouisMazel/maz-ui/commit/cb2ed8683))

  `<MazList title="Secrets" description="Available to every run of the project.">` shows a text under the title and its actions, on the full width. Use the `description` slot for rich content, like a link.

  It is linked to the list as its accessible description, and stays out of its name.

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

### 🩹 Fixes

- **maz-ui:** Refresh the relative times and show the slots added after the first render ([3dd65b635](https://github.com/LouisMazel/maz-ui/commit/3dd65b635))

  - The text of `useRelativeTime` is refreshed as time passes: it kept its first value in the published package.
  - A slot added after the first render of a component (a `v-if` on its `<template #footer>`) is now displayed.

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v5.9.0-beta.13 (2026-12-23)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.9.0-beta.12...v5.9.0-beta.13)

### 🩹 Fixes

- **maz-ui:** Dropdown hover click, dialog footers and confirm button order ([#1806](https://github.com/LouisMazel/maz-ui/pull/1806))

### 📦 Build

- **deps:** Update 5 dependencies ([#1801](https://github.com/LouisMazel/maz-ui/pull/1801))

  - @tanstack/vue-virtual ^3.14.3 -> ^3.14.4
  - fuzzysort ^4.0.2 -> ^4.1.0
  - vue-router ^5.7.5 -> ^5.7.6

- **deps:** Update dompurify to 3.5.2 ([#1804](https://github.com/LouisMazel/maz-ui/pull/1804))

### 🧪 Tests

- **icons:** Cover the prefixed names in every kind of quotes ([d3ebfe97b](https://github.com/LouisMazel/maz-ui/commit/d3ebfe97b))

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v5.9.0-beta.12 (2026-12-21)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.9.0-beta.11...v5.9.0-beta.12)

### 🩹 Fixes

- **icons:** Ignore the compared strings and the events in the scan of the icon names ([06a3ed9d2](https://github.com/LouisMazel/maz-ui/commit/06a3ed9d2))

  A string that is only compared (`status === 'error'`) and the names of the events of a component (`emits: ['error']`) are no longer taken for icon names: they bundled icons that are never displayed. A string the value can give (`kind === 'home' ? kind : 'x-mark'`) is still found.

### 📦 Build

- **deps:** Update 14 dependencies ([#1800](https://github.com/LouisMazel/maz-ui/pull/1800))

  - @floating-ui/vue ^2.0.1 -> ^2.0.2
  - @tanstack/vue-virtual ^3.14.2 -> ^3.14.3
  - libphonenumber-js ^1.13.18 -> ^1.13.19
  - vue-component-meta 3.4.2 -> 3.4.3
  - vue-router ^5.7.2 -> ^5.7.5

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v5.9.0-beta.11 (2026-12-21)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.9.0-beta.10...v5.9.0-beta.11)

### 📦 Build

- **deps:** Update 16 dependencies ([#1799](https://github.com/LouisMazel/maz-ui/pull/1799))

  - @tanstack/vue-virtual ^3.13.60 -> ^3.14.2
  - marked ^18.4.1 -> ^18.4.2
  - stylelint-plugin-tailwindcss ^3.2.7 -> ^3.2.8
  - vue-component-meta 3.4.1 -> 3.4.2
  - vue-router ^5.7.1 -> ^5.7.2

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v5.9.0-beta.10 (2026-12-16)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.9.0-beta.9...v5.9.0-beta.10)

### 🚀 Features

- **icons:** Option to scan the dependencies whose code uses icon names ([#1798](https://github.com/LouisMazel/maz-ui/pull/1798))

  A published library of components can use icon names (`icon: 'x-mark'`, `'~star'`, `startIcon: 'app:logo'`): the app lists it in `scan.packages` of `MazUiIcons()` (`MazUi({ icons })`, `mazUi.icons` with Nuxt), and its plugin registers the names of the modules it bundles, as for its own code. It works with every package manager (npm, yarn, pnpm, bun, Yarn PnP), in dev (the library stays pre-bundled, with its CommonJS dependencies), on the server (`ssr.noExternal`) and in Vitest. Without the option, nothing changes.

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v5.9.0-beta.9 (2026-12-15)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.9.0-beta.8...v5.9.0-beta.9)

### 🚀 Features

- Feedbacks of Throw and exit of the sliding panels ([#1797](https://github.com/LouisMazel/maz-ui/pull/1797))

### 📦 Build

- **deps:** Update 22 dependencies (patch and minor) ([#1794](https://github.com/LouisMazel/maz-ui/pull/1794))

  - @tanstack/vue-virtual ^3.13.58 -> ^3.13.60
  - chart.js ^4.6.2 -> ^4.6.3
  - eslint-plugin-better-tailwindcss ^4.11.0 -> ^4.12.0
  - marked ^18.4.0 -> ^18.4.1
  - shiki ^4.6.0 -> ^4.6.1
  - vue-component-meta 3.4.0 -> 3.4.1
  - vue-router ^5.6.1 -> ^5.7.1

- **deps:** Update pnpm to 12.29.0 ([#1795](https://github.com/LouisMazel/maz-ui/pull/1795))

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v5.9.0-beta.8 (2026-12-14)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.9.0-beta.7...v5.9.0-beta.8)

### 🚀 Features

- **maz-ui:** MazTree row actions and filter, useWait run, MazCommandPalette icon color ([#1792](https://github.com/LouisMazel/maz-ui/pull/1792))

  `wait.run(id, task)` starts the loader, runs the task and stops the loader when it ends, even when it throws: its result and its error are returned as they are.

  Each `start` now counts: a loader stays on until each task started with its id has called `stop`. Two tasks sharing an id no longer end the loading when the first one stops. A `start` without its `stop` keeps the loader on: `run` pairs them.

### 🩹 Fixes

- **maz-ui:** MazList header-end on the line of the title, icons types doc ([#1793](https://github.com/LouisMazel/maz-ui/pull/1793))

  A title with a description under it (`header` slot) keeps the `header-end` actions on the line of the title, and the title takes the width of the row. A title on one line renders as before.

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v5.9.0-beta.7 (2026-12-08)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.9.0-beta.6...v5.9.0-beta.7)

### 🩹 Fixes

- Style the components of the docs and vue-app builds again ([#1784](https://github.com/LouisMazel/maz-ui/pull/1784))

  `MazIconsResolver`, `MazUiIcons`, `MazIconPrimitive` and `MazIconLoading` were reported as unknown icons when imported, and `<MazIconPrimitive>` as an unknown component. The review now only checks the imports of the entries that export icons.

- **maz-ui:** MazBtn - href link reactivity ([#1790](https://github.com/LouisMazel/maz-ui/pull/1790))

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

- Opt-in cascade layer of the components and their styles in Tailwind classes ([#1780](https://github.com/LouisMazel/maz-ui/pull/1780))

### 🔥 Performance

- Lighter and faster maz-ui (purge, theme, lazy loading, short class names) ([#1781](https://github.com/LouisMazel/maz-ui/pull/1781))

### 🩹 Fixes

- **maz-ui:** The page no longer jumps when a dialog, drawer or lightbox locks its scroll ([6b3162b3e](https://github.com/LouisMazel/maz-ui/commit/6b3162b3e))

  The space of the scrollbar is kept with `scrollbar-gutter: stable`, so the fixed elements (headers, nav bars) no longer move. Browsers without `scrollbar-gutter` keep the padding and `--scrollbar-width`. MazBackdrop no longer sets the `--has-scrollbar` class on `html`, nor `--scrollbar-width` when the gutter is used.

- **deps:** Fix 3 vulnerabilities in 3 packages ([#1778](https://github.com/LouisMazel/maz-ui/pull/1778))

  - GHSA-ghv9-86vm-4v8m (critical) cross-spawn@7.0.6 -> 7.1.2, from @modelcontextprotocol/inspector, @modelcontextprotocol/sdk, @nuxt/devtools, @nuxt/test-utils, cross-env, eslint, nuxt, vite
  - GHSA-cf2h-pxjq-68xw (high) minimatch@11.0.6 -> 3.1.5, 10.2.5, 10.2.6, 11.0.9, from @antfu/eslint-config, @typescript-eslint/rule-tester, eslint, glob
  - GHSA-ph3c-p786-j4rp (high) tar@7.5.22 -> 7.5.24, from @nuxt/devtools, @nuxt/devtools-kit, nuxt

- **maz-ui:** Feedbacks of a real app (slots, MazAlert, prompt, MazList xl...) and stylelint 18 ([#1779](https://github.com/LouisMazel/maz-ui/pull/1779))
- **deps:** Fix GHSA-hrxw-jjj6-2g2j in dompurify ([#1782](https://github.com/LouisMazel/maz-ui/pull/1782))

  - dompurify ^3.4.18 -> ^3.5.0

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v5.9.0-beta.5 (2026-12-01)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.9.0-beta.4...v5.9.0-beta.5)

### 🚀 Features

- **maz-ui:** Add the `start-actions` slot to MazListItem ([9a3d2c24b](https://github.com/LouisMazel/maz-ui/commit/9a3d2c24b))

  Put a checkbox or a favorite button at the start of a clickable, collapsible or link row: the slot is outside of the clickable element, so a click on it does not trigger the row. See [Selectable rows](https://maz-ui.com/components/maz-list#selectable-rows).

### 🩹 Fixes

- **maz-ui:** A MazDialogConfirm opened just after the answer to another one with the same identifier is no longer removed ([ee64c03cc](https://github.com/LouisMazel/maz-ui/commit/ee64c03cc))
- **themes:** Apply the `colorMode` option before the first paint ([5b318fcb1](https://github.com/LouisMazel/maz-ui/commit/5b318fcb1))

  With `colorMode: 'dark'` or `'light'`, a visitor who has not chosen a color mode gets this mode: the blocking script no longer replaces it with the system preference, which also broke the hydration. `auto` still follows the system.

- **maz-ui:** Hide the native arrows of MazInputNumber ([dcd1cd7e2](https://github.com/LouisMazel/maz-ui/commit/dcd1cd7e2))

  They were always visible in Safari, and on hover and focus in Chrome.

- **maz-ui:** Make the scrollbars of MazCarousel and MazSelect visible in light and dark mode ([383b3d542](https://github.com/LouisMazel/maz-ui/commit/383b3d542))

  They use the `scrollbar-themed` utility, like the other scrollable components.

- **maz-ui:** MazTicker fades on any background, loops without a jump and fills its width ([4eda5234d](https://github.com/LouisMazel/maz-ui/commit/4eda5234d))

  - The edges become transparent instead of being covered with the surface color, so the fade works on any background
  - The `overlay-start` and `overlay-end` slots replace the fade of their edge, and the `.m-ticker-overlay` elements only exist with these slots
  - The loop no longer jumps by one `gap` at each turn
  - The scrolling area takes all the space available, and copies are added when the content is too short: `repeat` is now a minimum

- **maz-ui:** Component type resolve for vite ([d440df7ba](https://github.com/LouisMazel/maz-ui/commit/d440df7ba))
- **maz-ui:** MazAlert aligns its icon and close button with the first line of text ([b96a88ede](https://github.com/LouisMazel/maz-ui/commit/b96a88ede))

### 🧪 Tests

- **maz-ui:** Freeze the clock of the MazLightbox drag tests ([fc5519186](https://github.com/LouisMazel/maz-ui/commit/fc5519186))
- **mcp:** Cover the dynamic and indirect presets ([53c2f093b](https://github.com/LouisMazel/maz-ui/commit/53c2f093b))

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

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

### 🩹 Fixes

- **maz-ui:** The whole MazListItem row is clickable and highlighted when it has actions ([1ab50fb7d](https://github.com/LouisMazel/maz-ui/commit/1ab50fb7d))

  The clickable area, the hover and the focus ring cover the whole row, the `actions` slot included, and the chevron at the end comes after the actions.

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v5.9.0-beta.2 (2026-11-29)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.9.0-beta.1...v5.9.0-beta.2)

### 🚀 Features

- **translations:** Texts of the confirm and cancel buttons of MazDialogConfirm ([14cf863a6](https://github.com/LouisMazel/maz-ui/commit/14cf863a6))
- **maz-ui:** FooterDivider on MazDialog draws a line above the footer ([bb03ebf8d](https://github.com/LouisMazel/maz-ui/commit/bb03ebf8d))
- **icons:** Add pin-slash icon ([51d1c736d](https://github.com/LouisMazel/maz-ui/commit/51d1c736d))

### 🩹 Fixes

- **maz-ui:** Restore the padding of MazCodeHighlight and keep room for the copy button on a single line ([d6f992742](https://github.com/LouisMazel/maz-ui/commit/d6f992742))
- **maz-ui:** MazSidebarTrigger fits the icon rail of a collapsed sidebar and lines up with the icons of the floating variant ([7352d653a](https://github.com/LouisMazel/maz-ui/commit/7352d653a))
- **maz-ui:** MazTabsBar types the item of its #item slot from the items ([695ff5324](https://github.com/LouisMazel/maz-ui/commit/695ff5324))
- **maz-ui:** MazSelect accepts a model value that mixes strings and numbers ([d1050fff7](https://github.com/LouisMazel/maz-ui/commit/d1050fff7))
- **maz-ui:** MazDialogConfirm translates its default button texts and useDialog merges the button props of a call with the ones of the plugin ([b235c8c6d](https://github.com/LouisMazel/maz-ui/commit/b235c8c6d))

  The confirm and cancel texts come from @maz-ui/translations, the reject button is neutral instead of destructive, acceptProps and rejectProps no longer require a type, and their text is used when no acceptText or rejectText is given.

- **mcp:** The server follows the maz-ui version installed after it started ([2de5b6689](https://github.com/LouisMazel/maz-ui/commit/2de5b6689))
- **mcp:** The review CLI warns about the files left out beyond 200 ([83507bd6d](https://github.com/LouisMazel/maz-ui/commit/83507bd6d))

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v5.9.0-beta.1 (2026-11-28)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.9.0-beta.0...v5.9.0-beta.1)

### 🚀 Features

- **utils:** Add the diffLines, formatDuration, shortcut and isApple helpers ([bbf38c0b9](https://github.com/LouisMazel/maz-ui/commit/bbf38c0b9))

  - `diffLines(oldText, newText)` compares two texts line by line, with `foldDiff` to fold the unchanged lines and `diffStats` to count the changes.
  - `formatDuration(seconds)` gives a localized duration such as `3 min 05 s` (`inputUnit`, `style`, `precision`).
  - `parseShortcut`, `matchesShortcut` and `formatShortcut` handle platform aware shortcuts (`mod+k` is Cmd on macOS and Ctrl elsewhere, labelled `⌘K` or `Ctrl+K`), `isApple()` detects macOS, iOS and iPadOS.

- **utils:** Cancel a pending debounce or throttle ([f47fcf807](https://github.com/LouisMazel/maz-ui/commit/f47fcf807))

  `debounce` now returns `cancel()` and `flush()`, `throttle` returns `cancel()` and `debounceCallback` returns a function that cancels it: call them when the component is unmounted.

- **translations:** Add the texts of the new components and options ([641537077](https://github.com/LouisMazel/maz-ui/commit/641537077))

  Texts of `MazInputKeyValue`, `MazInputSecret`, the diff of `MazCodeHighlight`, the free entry of `MazInputAutocomplete` and the expandable rows of `MazTable`, in every locale.

- **themes:** Add a focus ring, shadows per color mode and a neutral color ([ab58049f6](https://github.com/LouisMazel/maz-ui/commit/ab58049f6))

  - `components.focusRing` sets the color (per mode), width and offset of the focus ring, as `--maz-focus-ring-*` variables.
  - Each entry of `scales.shadow` accepts `{ light, dark }`.
  - The optional `neutral` and `neutral-foreground` colors give the grey push button of the `macos`, `windows` and `linux` presets (`MazBtn color="neutral"`).

- **icons:** Add the pin icon ([dddf20143](https://github.com/LouisMazel/maz-ui/commit/dddf20143))

  `MazPin`, found by `find_icons` for "pin", "pinned" and "unpin".

- **maz-ui:** Add useEventListener, useWindow, useWindowFocus, useMediaQuery, useReducedMotion and useShortcut ([d580aa7ef](https://github.com/LouisMazel/maz-ui/commit/d580aa7ef))

  Listeners, media queries and shortcuts without `addEventListener` nor `matchMedia` by hand: SSR safe and removed when the component is unmounted.

  - `useEventListener(target, event, listener)` on a window, document, element or ref, `useWindow().on(event, listener)` and `useWindowFocus()`.
  - `useMediaQuery(query)` and `useReducedMotion()`.
  - `useShortcut('mod+k', handler)` (Cmd on macOS, Ctrl elsewhere) returns the `label` to display.

- **maz-ui:** Open the links outside of the WebView in desktop apps ([7ea5a452a](https://github.com/LouisMazel/maz-ui/commit/7ea5a452a))

  Pass `openExternal(href, event)` to the MazUi plugin or to `MazUiProvider` (Tauri, Electron): the external links of `MazLink`, `MazBtn`, `MazCard`, `MazAvatar`, `MazListItem`, `MazSidebarMenuButton` and `MazMarkdown` call it instead of navigating in the WebView, and the external icon follows the same rule. `isExternalLink(href, target)` changes which links are external. See the [desktop apps guide](https://maz-ui.com/guide/desktop-apps).

- **maz-ui:** Add MazMarkdown to render markdown ([03293d36c](https://github.com/LouisMazel/maz-ui/commit/03293d36c))

  `<MazMarkdown :content="notes" />` renders markdown with the `rich-text` styles of the theme, sanitized, with its code blocks highlighted by `MazCodeHighlight` (`highlight`), external links in a new tab and a `link-click` event. `inline` renders one line inside a sentence. `MazMarkdownEditor` uses it for its preview, and `rich-text-xs` joins the sizes of `rich-text`.

- **maz-ui:** Show a diff in MazCodeHighlight and add MazLogStream ([ca7c8a1ef](https://github.com/LouisMazel/maz-ui/commit/ca7c8a1ef))

  `<MazCodeHighlight :code="after" :diff="before" />` shows the added and removed lines with their numbers and folds the unchanged ones (`diff-context`), with the same themes and buttons as a code block: the diff is loaded only when `diff` is set.

  `MazLogStream` displays a log or a terminal output that grows (`lines`), in the frame and the themes of `MazCodeHighlight`: it sticks to the bottom while it streams, with copy and "scroll to bottom" buttons, muted and error lines, labels and markdown lines.

- **maz-ui:** Add MazInputKeyValue and MazInputSecret ([92ea18850](https://github.com/LouisMazel/maz-ui/commit/92ea18850))

  - `MazInputKeyValue` edits an object of strings (`v-model`), with add and remove buttons and the duplicated keys flagged.
  - `MazInputSecret` shows a saved secret that is never read back (`saved`), with Replace and Clear buttons (`clear`, `replace` and `cancel` events).

- **maz-ui:** Accept free colors in the components that show data ([dcad219ba](https://github.com/LouisMazel/maz-ui/commit/dcad219ba))

  `MazProgressBar` (and its segments), `MazCircularProgressBar`, `MazBadge`, `MazIndicator`, `MazAvatar`, `MazTimeline` (per step) and `MazCardSpotlight` take a CSS color (`#16a34a`, `oklch(...)`, `var(--brand)`) in `color`, next to the theme colors. See the [free colors guide](https://maz-ui.com/guide/free-colors).

  Also: `MazTimeline` gets `subtitle-lines` and solid steps in dark mode, `MazBadge` `contrast`, `surface` and `container` are readable in both modes, and the initials of `MazAvatar` fit in the avatar.

- **maz-ui:** Add the vertical orientation of MazTabs ([aa69e0f37](https://github.com/LouisMazel/maz-ui/commit/aa69e0f37))

  `<MazTabs orientation="vertical">` places the tabs in a column next to their content, with the up and down arrows and the badges at the end of each tab.

- **maz-ui:** Add a tooltip and a badge per option of MazSegmented ([864c28c80](https://github.com/LouisMazel/maz-ui/commit/864c28c80))

  Options accept `tooltip` and `badge`, their other fields reach the `#item` slot, and the selected segment stands out more in dark mode.

- **maz-ui:** Add the indeterminate state of MazCheckbox ([d4b3f3881](https://github.com/LouisMazel/maz-ui/commit/d4b3f3881))

  `<MazCheckbox indeterminate />` shows a dash and `aria-checked="mixed"`, for a "select all" box when some rows are checked.

- **maz-ui:** Add the size prop of MazSwitch ([8251f2fd0](https://github.com/LouisMazel/maz-ui/commit/8251f2fd0))

  `size` (`mini` to `xl`) follows the sizes of `MazCheckbox`.

- **maz-ui:** Add the expandable rows of MazTable ([372bb60af](https://github.com/LouisMazel/maz-ui/commit/372bb60af))

  `expandable` adds a chevron to each row and renders the `#expanded-row` slot (`{ row, index }`) under it, at the first opening. `v-model:expanded` holds the keys of the open rows (with `row-key`).

- **maz-ui:** Add MazListSeparator and a content area to MazListItem ([396c9901e](https://github.com/LouisMazel/maz-ui/commit/396c9901e))

  - `MazListSeparator` adds a titled separator between groups of a `MazList`.
  - A row that is not `collapsible` renders the default slot of `MazListItem` under it, full width.
  - `MazList` no longer renders an empty block, and its `#header-end` slot has its header row without `title`.

- **maz-ui:** Keep the label of a loading MazBtn and let the utility classes win ([ed093f9b9](https://github.com/LouisMazel/maz-ui/commit/ed093f9b9))

  - `loading-position="start"` shows the loader as the start icon and keeps the label.
  - The utility classes given to a `MazBtn` (`text-*`, `bg-*`, `border-*`) override its colors without `!`.
  - `active` is no longer hidden by the hover of `color="transparent"`, and `color="neutral"` uses the push button color of the native presets.

- **maz-ui:** Align MazInputAutocomplete with MazInput and accept a free entry ([20f6387c2](https://github.com/LouisMazel/maz-ui/commit/20f6387c2))

  It takes `rounded-size`, `start-icon`, `end-icon`, `hint`, `error` and the other props of `MazInput`. With `free-entry`, a value missing from the list is offered as "Use x" and emitted by the `free-entry` event.

- **maz-ui:** Add the prefix and suffix of MazInputNumber ([fc75e2783](https://github.com/LouisMazel/maz-ui/commit/fc75e2783))

  `prefix` and `suffix` (or their slots) display a unit inside the field (`$`, `min`). The native arrows are also hidden on Safari.

- **maz-ui:** Add an end icon to MazSidebarMenuButton ([c2f72555e](https://github.com/LouisMazel/maz-ui/commit/c2f72555e))

  `end-icon` or the `end` slot add an icon after the label, which stays truncated.

- **maz-ui:** Add a tooltip per item of MazDropdown ([d57217741](https://github.com/LouisMazel/maz-ui/commit/d57217741))

  `tooltip` on an item explains it on hover (a disabled entry for example). The hidden label of the trigger no longer scrolls the window in a scrollable area.

- **maz-ui:** Cancel the close of a dialog from before-close ([1dd679a36](https://github.com/LouisMazel/maz-ui/commit/1dd679a36))

  A `before-close` prop that returns `false` (or a promise of `false`) keeps `MazDialog`, `MazDrawer` and `MazBottomSheet` open, on the close button, Escape and the click outside: ask before losing unsaved changes. The header of `MazDialog` gets equal paddings and `header-divider`, and `content-padding` applies to the content.

- **nuxt:** Add the openExternal option ([f57c71bff](https://github.com/LouisMazel/maz-ui/commit/f57c71bff))

  `mazUi: { openExternal: '~/utils/open-external' }` points to a file whose default export opens the external links outside of the WebView (Tauri, Electron), for every maz-ui component with a link.

- **mcp:** Flag the hand-written versions of the new components and composables ([d970f25cb](https://github.com/LouisMazel/maz-ui/commit/d970f25cb))

  The review now suggests `useEventListener`, `useMediaQuery`, `useReducedMotion`, `useShortcut`, `formatDuration` and `isApple` instead of listeners, media queries, shortcuts and durations by hand, `MazMarkdown` instead of a markdown preview or `marked` in `v-html`, `MazCodeHighlight` with `diff` instead of a diff library, `MazInputSecret`, the `before-close` prop, the `openExternal` option, a vertical `MazTabsBar`, and free colors only where they are accepted. `find_icons` finds `MazPin` for "pin".

- **themes:** Give every preset a neutral color, in light and dark mode ([1341b54a7](https://github.com/LouisMazel/maz-ui/commit/1341b54a7))

  Every built-in preset sets `neutral` and `neutral-foreground`: the measured grey of the push buttons on `macos`, `windows` and `linux`, a grey a bit darker than the page (light) or lighter than the cards (dark) on the others. A custom preset without them gets a grey mixed from `surface` and `foreground`, so `--maz-neutral` always exists.

  `resolvePreset` reads `color-mix()` and gives the `neutral` scale.

- **maz-ui:** Add the neutral color to every component ([e0803c09c](https://github.com/LouisMazel/maz-ui/commit/e0803c09c))

  `neutral` joins `MazColor`: every component with a `color` prop accepts it, and Tailwind gets `bg-neutral`, `text-neutral-foreground` and the `neutral-50` to `neutral-950` steps.

  As a fill (button, badge, alert, avatar, popover, selected segment, stepper, date picker header) it is the soft grey of the theme with a divider border. As an accent (checkbox, radio, switch, slider, progress, spinner, tab indicator, link, input focus) it is the dark grey of `neutral-foreground`, like the graphite accent of macOS. `toast.neutral()` shows a neutral toast.

- **mcp:** Know the neutral color in the theme tokens, the review and the search ([ffff47b79](https://github.com/LouisMazel/maz-ui/commit/ffff47b79))
- **themes:** Add the instant, slower, scale, spring and bounce motion tokens ([145660876](https://github.com/LouisMazel/maz-ui/commit/145660876))

  Every preset gets `motion-instant` (press, hover), `motion-slower` (large transitions), `motion-scale` (multiplies every duration) and two springs, `easing-spring` (no bounce) and `easing-bounce` (a small bounce), bridged to Tailwind as `duration-(--duration-instant)`, `ease-spring` and `ease-bounce`. The presets keep their own fast, normal and slow durations.

  Build your own springs with `springEasing({ stiffness, damping })` of `@maz-ui/themes/utils`, which returns a CSS `linear()` easing. The `easing-in-out` of the `maz-ui` preset is now a real in-out curve.

- **maz-ui:** Add the motion option and stop only the animations of the library under reduced motion ([e14c85a50](https://github.com/LouisMazel/maz-ui/commit/e14c85a50))

  Under `prefers-reduced-motion: reduce`, maz-ui stopped every animation and transition of the page, the ones of your app included. It now only stops the ones of its components.

  Force the motion with the new `motion` option of `MazUi`: `'reduced'`, `'full'` or `'auto'` (the default). `{ scope: 'page' }` also stops the animations of the whole page. In your code, `shouldReduceMotion` of `useReducedMotion` follows the same option.

- **nuxt:** Add the motion option, rendered by the server ([9e4753c8d](https://github.com/LouisMazel/maz-ui/commit/9e4753c8d))

  `mazUi.motion` (`'auto'`, `'reduced'`, `'full'`, or `{ scope: 'page' }`) gives the motion option to maz-ui, and the server renders its classes in `<html>`: no animation plays before the hydration.

- **maz-ui:** Add the focus-ring, press and border-draw utilities and the maz-list transition ([9b35039ed](https://github.com/LouisMazel/maz-ui/commit/9b35039ed))

  - `focus-ring` and `focus-within-ring`: the focus ring of the preset, on keyboard focus only
  - `press`: the element sinks a little while pressed and springs back
  - `border-draw`: a border that draws itself on hover, focus and when checked
  - `<TransitionGroup name="maz-list">`: new items rise in, removed ones shrink away and the others glide to their place

- **maz-ui:** Add MazRollingText, MazDrawnIcon and MazMorphIcon ([36a0c3f05](https://github.com/LouisMazel/maz-ui/commit/36a0c3f05))

  - `MazRollingText`: a text or a number whose changed characters roll, like an odometer, formatted with `Intl.NumberFormat` (`<MazRollingText :value="price" :format="{ style: 'currency', currency: 'EUR' }" />`)
  - `MazDrawnIcon`: a check, a cross or a status icon that draws itself when it appears
  - `MazMorphIcon`: an icon whose strokes move into another one for the buttons with two states (menu and close, play and pause, eye and crossed eye...)

- **maz-ui:** Add useOriginTransition, useSlidingIndicator and useRovingFocus ([e785fa260](https://github.com/LouisMazel/maz-ui/commit/e785fa260))

  - `useOriginTransition`: an element grows out of the one that opened it (a button, a thumbnail, the point of a click) and goes back into it, as the hooks of a `<Transition :css="false">`
  - `useSlidingIndicator`: the style of a pill or a line that slides to the active item of a group
  - `useRovingFocus`: the arrow keys, Home, End and the type-ahead of a group of items, with one item in the tab order

- **mcp:** Warn about the deprecated props in the review ([2fdbde5aa](https://github.com/LouisMazel/maz-ui/commit/2fdbde5aa))

  `review_code` reports a prop marked `@deprecated` in maz-ui with the alternative given by its JSDoc.

- **themes:** Make the shadows of the presets visible in dark mode ([73c35d648](https://github.com/LouisMazel/maz-ui/commit/73c35d648))

  The shadows of the `maz-ui`, `ocean`, `nova`, `obsidian` and `folio` presets were black at 5 to 10% in dark mode too, invisible on a dark background. In dark mode they are now deeper, and the large ones get a hairline light edge. The light shadows do not change.

- **mcp:** Review the durations, the transition of every property and the transitions of the layout ([498987168](https://github.com/LouisMazel/maz-ui/commit/498987168))

  - `hardcoded-motion`: `duration-300` or `transition: opacity 300ms`, with the motion tokens of the theme to use instead
  - `transition-all`: `transition-all` or `transition: all`
  - `layout-transition`: a transition of `width`, `height`, `top`, `margin`...: animate `transform` and `opacity`

- **maz-ui:** Add the variant prop to the buttons and the badges, bordered to the fields and side to MazDrawer ([010c7aec4](https://github.com/LouisMazel/maz-ui/commit/010c7aec4))

  - `variant`: `solid` (default), `soft`, `outline` or `ghost` on `MazBtn`, `MazBadge`, `MazBtnGroup` and `MazBtnDropdown`, `outline` on `MazAlert` and `MazBtnClipboard`, also in the global defaults
  - `bordered` on `MazInput`, `MazTextarea` and `MazInputAutocomplete`, like the other components
  - `side` on `MazDrawer` (`start`, `end`, `top`, `bottom`), like `MazSidebar`

  `outlined`, `pastel`, `border` and the `variant` of `MazDrawer` still work the same way: they are deprecated, your editor shows their replacement.

- **mcp:** Know the variant prop in the review of the action hierarchy ([da75ededf](https://github.com/LouisMazel/maz-ui/commit/da75ededf))
- **translations:** Add the texts of the reinforced confirmation, the resizable sheet and the lightbox ([e397d1ee5](https://github.com/LouisMazel/maz-ui/commit/e397d1ee5))
- **maz-ui:** Make the popovers grow from their trigger and group the delay of the tooltips ([d36894be6](https://github.com/LouisMazel/maz-ui/commit/d36894be6))

  - `MazPopover` and every component built on it (`MazDropdown`, `MazSelect`, `MazDatePicker`, `MazColorPicker`, `v-tooltip`...) grow from their trigger with a short fade. The origin is exposed as `--maz-popover-transform-origin`, with `data-state` and `data-side` on the panel, to style your own transitions
  - `positionReference` also takes a `{ x, y }` point
  - `close(true)` closes without the delay of the hover trigger
  - `v-tooltip`: after a first tooltip, the next ones open at once, a tooltip closes as soon as the pointer leaves, and Escape closes it without closing the dialog around

- **maz-ui:** Open the dialogs from their trigger, centered on mobile ([c9801a8b9](https://github.com/LouisMazel/maz-ui/commit/c9801a8b9))

  - `MazDialog` grows out of the element that opened it and goes back into it: the `#trigger` slot, the `origin` prop (an element, an event, a `{ x, y }` point), or `useDialog().confirm({ origin: event })`. Without it, from the element of the last click
  - On mobile, the dialog is centered instead of stuck at the bottom of the screen (`align="end"` keeps the old look, `MazBottomSheet` is the real sheet), and its content scrolls on touch screens
  - `MazDialogConfirm` takes a `confirmation` text to type before a destructive action
  - The dialogs get a shadow and a larger radius, the animations of `MazBackdrop` follow the motion tokens, and `animated: false` gives a plain fade

- **maz-ui:** Drag the bottom sheet between snap points and swipe the drawers to close them ([e95b4d428](https://github.com/LouisMazel/maz-ui/commit/e95b4d428))

  - `MazBottomSheet`: a quick flick closes it, `snap-points` stop it at several heights (`v-model:snap`), it resists beyond the top, the drag waits for a scrollable content to reach its top, and `scale-background` scales the page behind it
  - `MazDrawer` closes with a swipe toward its side, right to left included (`swipe-to-close`, on by default)

- **maz-ui:** Stack the toasts, swipe them away and follow a promise ([8a08fb5b3](https://github.com/LouisMazel/maz-ui/commit/8a08fb5b3))

  - The toasts of a position pile up like a deck and spread on hover or focus (`stacked: false` keeps the list); the others glide when one leaves
  - A swipe dismisses a toast, the time left runs on a thin line and pauses when the tab is hidden
  - `toast.promise(promise, { loading, success, error })` shows a loading toast, then its result with an icon that draws itself

- **maz-ui:** Add MazLightbox and rebuild v-fullscreen-img and MazGallery on it ([110851d55](https://github.com/LouisMazel/maz-ui/commit/110851d55))

  `MazLightbox` shows images full screen: the image grows from its thumbnail and goes back to it, with arrows, keyboard and swipe navigation (right to left included), a counter, captions, zoom on the clicked point, pinch and a drag down to close. It is a real dialog, loaded on the first open.

  `v-fullscreen-img` and `MazGallery` use it: same options, plus `group`, `caption` and `fullSrc`. The images of the same container are browsed together, not every image of the page, and a thumbnail opens with the keyboard.

- **maz-ui:** Bring back the springy popover animation, add a sober one and keep the popovers out of sticky headers ([6ba1dab34](https://github.com/LouisMazel/maz-ui/commit/6ba1dab34))

  - `scale-pop` (default, tooltips and menus) springs out of its trigger and is sucked back into it, `scale-fade` (selects, pickers) is a sober fade with a slight growth
  - The new `collisionPadding` prop (also a global default of `MazPopover`) keeps space free at the edges of the viewport: give the height of your sticky header, the panel stays under it and hides when its trigger goes under it

- **translations:** Add the texts of the password strength and of the clear button of the fields ([472b9ea4e](https://github.com/LouisMazel/maz-ui/commit/472b9ea4e))
- **maz-ui:** Clear button, valid mark and animated messages for MazInput and MazTextarea ([ef8aadc33](https://github.com/LouisMazel/maz-ui/commit/ef8aadc33))

  - `clearable` adds a button that clears `MazInput`, `counter` shows the count and a ring that fills near the `maxlength` of `MazTextarea`
  - A valid field (`success`) draws a check, the hint gives way to the error message with a short animation, the focus ring of the theme is on the field
  - `defaults.global.topLabel` puts the label above every field of the app

- **maz-ui:** Animate the checkboxes, radios and switches, add choice cards and toggle groups ([bae2d7713](https://github.com/LouisMazel/maz-ui/commit/bae2d7713))

  - The check of `MazCheckbox` draws itself, the thumb of `MazSwitch` stretches while pressed, a pill slides to the option of `MazRadioButtons` and `MazSegmented`
  - `variant="cards"` on `MazRadioButtons` and `MazChecklist`: choices in cards whose border draws itself when picked
  - `multiple` on `MazSegmented`: a group of toggles with a `v-model` array
  - `MazBtnGroup` looks attached, with an optional active state and keyboard navigation

- **maz-ui:** Password strength, value bubble of the slider and moving tags ([30b2a8f98](https://github.com/LouisMazel/maz-ui/commit/30b2a8f98))

  - `strength` on `MazInputSecret`: a meter, a verdict and rules that tick themselves; the eye morphs into a crossed eye
  - `MazSlider` fills from the right in right-to-left pages, shows its value in a bubble and its ticks darken as the fill passes
  - `MazInputNumber` speeds up while a button is held, `MazInputCode` digits rise into place and shake on error, `MazInputTags` tags glide when one is removed

- **maz-ui:** A highlight that slides between the options of the selects and the matched letters underlined ([ec014d816](https://github.com/LouisMazel/maz-ui/commit/ec014d816))

  The options of `MazSelect`, `MazInputAutocomplete` and `MazSelectCountry` rise in when the list opens, a highlight slides to the option under the pointer, the letters matching the search are underlined, and "no result" shows an icon.

- **maz-ui:** Modernize MazDatePicker ([2c5d52942](https://github.com/LouisMazel/maz-ui/commit/2c5d52942))

  The month name and the year roll when they change, the months slide in the direction of the navigation, the mark of the selected day travels to the new one, the range band follows the pointer, the shortcuts are chips, and the grid follows the keyboard pattern of a date picker. `MazRollingText` keeps the reading order of a text in a right-to-left page.

- **maz-ui:** Format the phone number while typing in MazInputPhoneNumber ([bceb71f6c](https://github.com/LouisMazel/maz-ui/commit/bceb71f6c))

  The number is formatted as you type (`auto-format="typing"`, the new default): editing a digit in the middle keeps the caret there, and a Backspace on a parenthesis or a space removes the digit before it. `auto-format="blur"` keeps the previous behavior.

- **maz-ui:** Add the compact density ([299d52762](https://github.com/LouisMazel/maz-ui/commit/299d52762))

  `density: 'compact'` in the MazUi plugin (or the `m-density-compact` class on any element) makes the controls denser: a `md` control is 36px high instead of 42px, with tighter paddings and menu rows, for the buttons, the fields, the selects, the segmented controls, the tabs, the pagination and the menus. The default density does not change.

- **nuxt:** Add the density option, rendered by the server ([60505d620](https://github.com/LouisMazel/maz-ui/commit/60505d620))

  `mazUi.density: 'compact'` makes the controls denser, the server renders its class in `<html>`.

- **maz-ui:** Put the label above every field with the global topLabel, and add label to MazInputNumber ([eccd5a1e8](https://github.com/LouisMazel/maz-ui/commit/eccd5a1e8))
- **themes:** Add the focus-border-width token, 2px by default ([6ec9ca8a5](https://github.com/LouisMazel/maz-ui/commit/6ec9ca8a5))
- **maz-ui:** One smooth focus border on every field, and MazDropzone usable with the keyboard ([f41e9c2b2](https://github.com/LouisMazel/maz-ui/commit/f41e9c2b2))
- **translations:** Add the description of the buttons to hold ([7f2d274a1](https://github.com/LouisMazel/maz-ui/commit/7f2d274a1))
- **maz-ui:** Reveal the elements on scroll with vReveal, MazReveal and useReveal ([973092392](https://github.com/LouisMazel/maz-ui/commit/973092392))

  `v-reveal="'slide-up'"` reveals an element when it enters the viewport: fades, slides, blur, curtains, iris, lines and words of a text, an automatic cascade for the elements that enter together, and a mode driven by the scroll. Nothing is hidden before the hydration, and the reduced motion turns every effect into a short fade.

  `MazReveal` wraps a block, `useReveal` reveals the HTML you do not control. The AOS plugin and `useAos` are deprecated: the docs of vReveal list the equivalent of each animation. `MazAnimatedText`, `MazAnimatedElement` and `MazAnimatedCounter` (new `roll` option) use it, with the same look.

- **maz-ui:** Animate the navigation components ([92646400c](https://github.com/LouisMazel/maz-ui/commit/92646400c))

  - an indicator that slides between the tabs, the pages of MazPagination (with rolling numbers) and the items of MazSidebar
  - the lines of MazStepper fill, its check and error icons are drawn
  - a highlight that follows the pointer in MazDropdown, its keyboard navigation with Home, End and the letters

- **maz-ui:** Success, hold to confirm and animated feedback ([ea45adb39](https://github.com/LouisMazel/maz-ui/commit/ea45adb39))

  - MazBtn: a press effect, `success` (rolling label and drawn check) and `hold` to confirm a dangerous action (`hold-confirm` event)
  - MazAlert: `dismissible` with `v-model:open`, drawn icons
  - MazProgressBar and MazCircularProgressBar: `indeterminate`, a rolling value and a check at the end
  - MazSpinner: `variant` (`ring`, `dots`, `bars`, `pulse`) and `done`
  - MazLoadingBar: `loading` follows a real loading, MazSkeleton: `loaded` reveals its content, MazLazyImg: `placeholder="blur"`
  - MazBtnClipboard morphs its icon into a check, MazBadge rolls its number with `animated`

- **maz-ui:** Elevation levels, drawn borders and motion of the display components ([611b9e27d](https://github.com/LouisMazel/maz-ui/commit/611b9e27d))

  - MazCard, MazContainer and MazCardSpotlight: `elevation` from 0 to 3 and `border-draw`, a border drawn from the side of the pointer
  - MazAccordion: a plus that morphs into a minus, MazReadMore animates its height, MazTable highlights the sorted column
  - MazCarousel: `counter`, `progress` and `drag-scroll`, MazTimeline fills its line on scroll
  - MazDropzone: a moving border while dragging and a `progress` per file, MazTicker slows down on hover, MazColorPicker slides its handles

- **nuxt:** Add the vReveal directive ([cb5d04129](https://github.com/LouisMazel/maz-ui/commit/cb5d04129))

  `mazUi: { directives: { vReveal: true } }` installs the directive. The `aos` option is deprecated.

- **mcp:** Propose vReveal instead of the AOS in the review ([b5070e7cf](https://github.com/LouisMazel/maz-ui/commit/b5070e7cf))

  The new `prefer-reveal` rule finds `data-maz-aos`, `useAos` and the `aos` option, and gives the equivalent effect of vReveal, when the installed maz-ui has it.

- **themes:** Add three elevation levels to every preset, readable in dark mode ([803aace54](https://github.com/LouisMazel/maz-ui/commit/803aace54))
- **translations:** Add the texts of the new components ([e11873992](https://github.com/LouisMazel/maz-ui/commit/e11873992))
- **maz-ui:** Add MazCommandPalette, MazContextMenu, MazTooltip and MazThemeToggle ([b457fecdd](https://github.com/LouisMazel/maz-ui/commit/b457fecdd))
- **maz-ui:** Add MazRating, MazTimePicker, MazInlineEdit and MazKbd ([aa774daf2](https://github.com/LouisMazel/maz-ui/commit/aa774daf2))
- **maz-ui:** Add MazEmptyState, MazSparkline, MazStatCard, MazTree, MazRelativeTime and MazMiddleTruncate ([0f51e8a1d](https://github.com/LouisMazel/maz-ui/commit/0f51e8a1d))
- **maz-ui:** Add MazBeforeAfter, MazSplitter, MazScrollArea, MazProgressiveBlur and MazAvatarGroup ([7901b1c93](https://github.com/LouisMazel/maz-ui/commit/7901b1c93))
- **maz-ui:** Add the vPress, vRipple, vMagnetic, vTilt and vDraw directives, animated icons and text effects ([2024efb7d](https://github.com/LouisMazel/maz-ui/commit/2024efb7d))
- **nuxt:** Add the vPress, vRipple, vMagnetic, vTilt and vDraw directives ([bdb929bc6](https://github.com/LouisMazel/maz-ui/commit/bdb929bc6))
- **maz-ui:** Add MazTour, MazBreadcrumb and MazNavigationMenu ([29441f5a3](https://github.com/LouisMazel/maz-ui/commit/29441f5a3))
- **maz-ui:** Pick the time of MazDatePicker with the wheels of MazTimePicker, and disabledHours on MazTimePicker ([418180a6c](https://github.com/LouisMazel/maz-ui/commit/418180a6c))

### 🩹 Fixes

- **deps:** Fix 2 vulnerabilities in tinypool ([c435845be](https://github.com/LouisMazel/maz-ui/commit/c435845be))

  - override tinypool@>=2.0.0 <2.1.1: ^2.1.1
  - override tinypool@>=2.0.0 <2.1.2: ^2.1.2
  - GHSA-5gmw-xhrv-c9v3 (critical) tinypool@2.1.0 -> 2.2.0, from eslint-plugin-format
  - GHSA-85c8-ppgw-ccpr (critical) tinypool@2.1.0 -> 2.2.0, from eslint-plugin-format

- **maz-ui:** Fix edge cases of the scroll composables and MazBtnScroll ([8c8f6a034](https://github.com/LouisMazel/maz-ui/commit/8c8f6a034))

  - `useInfiniteScroll` stops loading pages after `stop()` or when its scope is disposed
  - `useScrollLock` keeps the existing inline-end padding of the element
  - `MazBtnScroll` no longer reads the DOM during SSR

- **mcp:** Keep the review hook working outside ignored folders and with a corrupted session file ([ce13d679e](https://github.com/LouisMazel/maz-ui/commit/ce13d679e))
- Match the ignored paths of the plugin review hook from the project root ([a968990b1](https://github.com/LouisMazel/maz-ui/commit/a968990b1))
- **themes:** Align the macos, windows and linux presets with the official platform values ([6c3224995](https://github.com/LouisMazel/maz-ui/commit/6c3224995))

  - macos: neutral grays and colors measured on macOS 26 (window #1e1e1e, label and separator flattened), #007aff accent in both modes, the macOS 26 purple, red, teal, green and orange, regular weight titles on the macOS text style scale, larger lg and 3xl radii. `primary` is no longer a system color: browsers and WebKit views always return a fixed blue for the user accent, override `primary` to follow it. `muted` stays AA and no longer follows the system secondary label.
  - linux: colors of libadwaita 1.8 (the computed standalone steps of the accent and status colors), 11pt body (14.67px), 9px controls and 12px cards.
  - windows: Fluent 2 purple, magenta and teal, muted and divider of WinUI in dark mode.

- **maz-ui:** Fix the equal tiles of MazRadioButtons and the measure of MazReadMore ([3cd4682fe](https://github.com/LouisMazel/maz-ui/commit/3cd4682fe))

  - With `equal-size`, a long label of `MazRadioButtons` is truncated instead of widening its tile.
  - `MazReadMore` measures its content again when it changes (async content, images).

- **mcp:** Read the presets the project really uses in get_theme_tokens ([66695f9c7](https://github.com/LouisMazel/maz-ui/commit/66695f9c7))

  - The constants used in a `definePreset` are resolved, instead of falling back to the colors of the base preset.
  - Only the presets passed to the theme are read; a preset chosen at runtime (per platform) lists each candidate, and a preset that is defined but not wired is flagged.

- **maz-ui:** Close only the top overlay with Escape and keep the focus in it ([23b1c4959](https://github.com/LouisMazel/maz-ui/commit/23b1c4959))

  - Escape closes only the overlay on top: a popover, a tooltip or a dialog opened above another one
  - The focus stays in its own dialog when dialogs are nested
  - The fields without `type`, the range, color and file inputs are focusable in the dialogs
  - The backdrop of `MazBackdrop` fades in and out in left-to-right pages too

- **maz-ui:** Place the indicator of MazTabsBar when autoScroll is disabled ([5ebc50aba](https://github.com/LouisMazel/maz-ui/commit/5ebc50aba))
- **maz-ui:** Keep the arrow and Enter keys of the page while a MazDropdown is open ([1bc15068a](https://github.com/LouisMazel/maz-ui/commit/1bc15068a))
- **maz-ui:** Improve the accessibility of MazInputCode, MazAlert and MazDrawer ([89d878127](https://github.com/LouisMazel/maz-ui/commit/89d878127))

  - `MazInputCode` has unique ids, set them with the new `id` prop
  - `MazInputCode` takes the code of the SMS autofill (`one-time-code`), follows the direction of the page with the arrow keys and links its hint and its error to the inputs
  - `MazAlert` is a `status` by default and an `alert` for the `destructive` and `warning` colors, change it with the new `role` prop
  - The title of `MazDrawer` is an `h2`

- **maz-ui:** Give each image of vFullscreenImg its own options and listeners ([ef177547e](https://github.com/LouisMazel/maz-ui/commit/ef177547e))
- **maz-ui:** MazSegmented keeps a light track in dark mode ([9864b0b39](https://github.com/LouisMazel/maz-ui/commit/9864b0b39))
- **maz-ui:** Remove the keyboard listener of MazDropdown when it unmounts while open ([f6ae4d6f3](https://github.com/LouisMazel/maz-ui/commit/f6ae4d6f3))

  Enter also activates the custom items of the `menuitem` slot again.

- **maz-ui:** Make the growth of the popovers from their trigger visible ([5fbe9dd41](https://github.com/LouisMazel/maz-ui/commit/5fbe9dd41))

  The popovers, the menus, the selects and the tooltips grow from a smaller scale and slide a few pixels from their trigger, with a longer and strongly decelerated entrance: the previous one was too subtle to see.

- **maz-ui:** Show the dialogs going back to their origin, the padding of MazDialogConfirm and opaque toasts in dark mode ([74acae442](https://github.com/LouisMazel/maz-ui/commit/74acae442))

  - A dialog that grows from its origin is opaque early when it opens and until it reaches its origin when it closes: only the veil behind it fades
  - The content of `MazDialogConfirm` and `useDialog().confirm` keeps its padding
  - The colored toasts are opaque in dark mode, the stack no longer shows through

- **nuxt:** Auto-import only the composables of maz-ui, not the helpers exported next to them ([b011f0030](https://github.com/LouisMazel/maz-ui/commit/b011f0030))
- **maz-ui:** Type in the search field of MazSelect while its list is open ([365f8ee94](https://github.com/LouisMazel/maz-ui/commit/365f8ee94))

  With `search`, the letters typed while an option or the trigger has the focus now go into the search field, as before.

- **maz-ui:** Keep the same number of pages in MazPagination so its width never changes ([b2d647c06](https://github.com/LouisMazel/maz-ui/commit/b2d647c06))
- **maz-ui:** Share the global defaults between several copies of maz-ui, the server render then matches the client ([08df88469](https://github.com/LouisMazel/maz-ui/commit/08df88469))

### 💅 Refactors

- **maz-ui:** Share the radius classes of the roundedSize props ([1af5f64be](https://github.com/LouisMazel/maz-ui/commit/1af5f64be))

### 🧪 Tests

- **mcp:** Update threesholds ([e1abb1a8c](https://github.com/LouisMazel/maz-ui/commit/e1abb1a8c))
- **themes:** Lower the branches coverage threshold to 99 and drop autoUpdate ([7ca11611e](https://github.com/LouisMazel/maz-ui/commit/7ca11611e))
- **mcp:** Expect the neutral color in the theme warnings and the color values ([7e1b3a5f5](https://github.com/LouisMazel/maz-ui/commit/7e1b3a5f5))
- **maz-ui:** Read the field of the reinforced confirmation inside its dialog ([6970d310c](https://github.com/LouisMazel/maz-ui/commit/6970d310c))
- **maz-ui:** Find the buttons of the confirm dialog inside the dialog ([f0b5bc797](https://github.com/LouisMazel/maz-ui/commit/f0b5bc797))
- **maz-ui:** Wait for the confirmation field of the confirm dialog itself ([fa10feb8a](https://github.com/LouisMazel/maz-ui/commit/fa10feb8a))

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v5.9.0-beta.0 (2026-11-24)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.8.1...v5.9.0-beta.0)

### 🚀 Features

- **maz-ui:** Add the useClipboard composable ([1e4076807](https://github.com/LouisMazel/maz-ui/commit/1e4076807))

  Copy a text with `const { copy, copied } = useClipboard()`: `copied` stays `true` for 1.5 seconds after a copy (`copiedDuring` to change it), the delay restarts on each copy and stops when the component unmounts. `copy` resolves with `false` when the clipboard is refused or unsupported.

  `MazCodeHighlight` and `MazWindowMockup` use it for their copy buttons.

- **nuxt:** Auto-import useClipboard ([2470b09f8](https://github.com/LouisMazel/maz-ui/commit/2470b09f8))
- **mcp:** Flag more hand-written code that maz-ui already provides ([239f55188](https://github.com/LouisMazel/maz-ui/commit/239f55188))

  - Clipboard, countdowns, idle detection, case conversion, `charAt(0).toUpperCase()`, flags, iOS and PWA detection, reading time: the review points to the maz-ui helper or composable
  - More packages with a maz-ui equivalent: clipboard, slugify, change-case, deep equal, countdown, lazy load, click outside, pull to refresh, autosize, currency input
  - `prefer-dialog-confirm`: a `MazDialog` with a cancel and a confirm button, use `useDialog().confirm()` or `MazDialogConfirm`
  - `table-part-outside-table`: `MazTableRow`, `MazTableCell` or `MazTableTitle` outside of a `MazTable`

- **mcp:** Give the agents the setup of the project and lighter component APIs ([4ae91d923](https://github.com/LouisMazel/maz-ui/commit/4ae91d923))

  - `get_project_info`: the apps that use maz-ui, their versions, the plugins installed, auto-imported components, icons by name, theme presets, and the components and tools the code already uses
  - `get_component_api` lists the sections of the examples of each component (to read with `get_doc`), and `compact: true` keeps the names and types only
  - `search_docs` tells which plugin a composable needs once in the app (`useWait` and `WaitPlugin`)

- **mcp:** Review the files of a task at its end and add the doctor command ([9e0a140de](https://github.com/LouisMazel/maz-ui/commit/9e0a140de))

  - `review --hook` also runs on the `Stop` and `SubagentStop` hooks of Claude Code: the files changed in git are reviewed at the end of a task, also the ones written through Bash
  - In a monorepo, each file is reviewed against the maz-ui of its app
  - `init` adds the review hooks to `.claude/settings.json` (`--no-hooks` to skip them), none when the maz-ui Claude Code plugin is enabled
  - `npx @maz-ui/mcp doctor` checks how Claude Code gets maz-ui in the project: the MCP servers of each scope, the duplicates, the versions, with the fix of each problem

- **translations:** Add the texts of MazBtnClipboard and MazBtnScroll ([9a03b9949](https://github.com/LouisMazel/maz-ui/commit/9a03b9949))
- **maz-ui:** Add useIntersectionObserver, useScroll, useInfiniteScroll, useScrollLock and vIntersect ([260465526](https://github.com/LouisMazel/maz-ui/commit/260465526))

  useIntersectionObserver and the v-intersect directive tell when elements enter the viewport. useScroll gives the position, the direction and the edges of the page or of an element. useInfiniteScroll loads the next page when the end of a list gets close. useScrollLock locks the scroll of the page, keeps the width of the scrollbar and handles nested locks.

- **maz-ui:** Add MazBtnClipboard and MazBtnScroll ([b69335a3d](https://github.com/LouisMazel/maz-ui/commit/b69335a3d))

  MazBtnClipboard copies an ID, a command or a token in one click, with a copied state, four variants, the colors, sizes and radius of the theme. MazBtnScroll is a floating button that scrolls the page or an element back to the top, or down to the bottom with to="bottom", with a ring of the scroll progress.

- **maz-ui:** MazCodeHighlight shows its scroll-to-bottom button as soon as the last line is out of view ([3fe487e53](https://github.com/LouisMazel/maz-ui/commit/3fe487e53))

  The button is a MazBtnScroll, also shown for a long block displayed from its top and after a reload. The copy button and the scroll button share the same look in light and dark mode.

- **nuxt:** Add the vIntersect directive and the scroll composables options ([cb450b7d0](https://github.com/LouisMazel/maz-ui/commit/cb450b7d0))
- **mcp:** Resolve the paths of review_code from the apps of a monorepo too ([696f51f48](https://github.com/LouisMazel/maz-ui/commit/696f51f48))

  A path relative to an app that uses maz-ui (src/Card.vue from apps/desktop) is found, and the error lists these apps when nothing matches.

- **mcp:** Review the hand-made loading states, scroll listeners, observers and scroll locks ([a9ceb216c](https://github.com/LouisMazel/maz-ui/commit/a9ceb216c))

  A loading ref shared by a module points to useWait and its WaitPlugin. A scroll listener points to useScroll, useInfiniteScroll or MazBtnScroll, an IntersectionObserver to useIntersectionObserver or v-intersect, body.style.overflow to useScrollLock, a copy button to MazBtnClipboard. They are warnings.

- **maz-ui:** Add the useResizeObserver composable ([fdd5a5128](https://github.com/LouisMazel/maz-ui/commit/fdd5a5128))
- **nuxt:** Add the useResizeObserver option ([570176706](https://github.com/LouisMazel/maz-ui/commit/570176706))
- **mcp:** Suggest useResizeObserver for a hand-made ResizeObserver ([6599f83c7](https://github.com/LouisMazel/maz-ui/commit/6599f83c7))
- **mcp:** Refuse the review ignores without a reason or on the errors of a code that does not work ([3dbc31e63](https://github.com/LouisMazel/maz-ui/commit/3dbc31e63))

  A `maz-ui-review-ignore` comment needs its reason after `--`, else it is not applied and reported as an `invalid-ignore` error. The unknown components, props, values, models, events and slots, the missing required props, the raw icons used as tags, the root and internal imports, the missing `@reference` and the parse errors can no longer be ignored.

- **maz-ui:** The toast, dialog and wait composables work without their plugin ([22da2eaed](https://github.com/LouisMazel/maz-ui/commit/22da2eaed))

  `useWait` works anywhere, even outside of a Vue app. `useToast` and `useDialog` work in the setup of a component, and in a store or a router guard with the MazUi plugin, which now takes their global options (`toast`, `dialog`) and enables the animations on scroll (`aos`, disabled by default).

  `ToastPlugin`, `DialogPlugin`, `WaitPlugin` and the `$mazToast`, `$mazDialog` and `$mazWait` properties are deprecated and removed in v6: they still work, with a warning in development.

- **nuxt:** Install maz-ui with the MazUi plugin and add the toast, dialog and aos options ([e9967eff8](https://github.com/LouisMazel/maz-ui/commit/e9967eff8))

  `useToast`, `useDialog` and `useWait` are always auto-imported. Their global options go in `mazUi.toast` and `mazUi.dialog`, the animations on scroll in `mazUi.aos`.

  `mazUi.plugins` is deprecated and removed in v6: it still works, with a warning at build time, and its options go to the new ones.

- **mcp:** Report the deprecated plugins of the toast, dialog and wait composables ([d12cde795](https://github.com/LouisMazel/maz-ui/commit/d12cde795))

  `get_project_info` gives the setup of the toasts, dialogs and animations on scroll, and the deprecated plugins still installed. The new `deprecated-api` rule of the review reports `app.use(ToastPlugin)`, `DialogPlugin`, `WaitPlugin`, `$mazToast`... and `mazUi.plugins` in `nuxt.config`.

- **utils:** Add isProduction, the production mode without crashing when there is no bundler ([e05fa4ad4](https://github.com/LouisMazel/maz-ui/commit/e05fa4ad4))

  `isProduction()` reads the `process.env.NODE_ENV` replaced by the bundler of the app, and returns `false` when `process` does not exist (a CDN with an import map).

- **mcp:** OpenCode plugin, and Codex in init and in the review hook ([f4d2d88cb](https://github.com/LouisMazel/maz-ui/commit/f4d2d88cb))

  - @maz-ui/mcp is the maz-ui plugin of OpenCode ("plugin": ["@maz-ui/mcp"] in opencode.json): it starts the MCP server, adds the maz-ui and maz-ui-upgrade skills, the maz-ui-editor subagent and the rules of the installed maz-ui, reviews each edited file and, at the end of a task, the files changed in git.
  - init: new codex target (MCP server in .codex/config.toml), and with the opencode target, the OpenCode plugin is added for the review (--no-hooks to leave it out).
  - review --hook also reviews the files of the apply_patch of Codex.

### 🩹 Fixes

- **maz-ui:** The development warnings no longer throw without bundler ([81ff1b950](https://github.com/LouisMazel/maz-ui/commit/81ff1b950))
- **mcp:** Allow the maz: prefix in the maz-ui repository ([c60285d8b](https://github.com/LouisMazel/maz-ui/commit/c60285d8b))

  The review no longer reports the `maz:` prefix in the code of the maz-ui repository (the library, and the projects of its monorepo that use it from the workspace), where it is the prefix of the library. Projects that install maz-ui keep the `internal-prefix` error.

### 💅 Refactors

- **maz-ui:** Observe the viewport and the scroll with the new composables in the components ([535c9c7b4](https://github.com/LouisMazel/maz-ui/commit/535c9c7b4))

  MazCircularProgressBar with once now animates when it enters the viewport after being mounted out of it.

- **maz-ui:** MazSegmented follows its size with useResizeObserver ([75d0cce84](https://github.com/LouisMazel/maz-ui/commit/75d0cce84))

### 📖 Documentation

- Plan the removal of the deprecated plugins in v6 ([06554fd06](https://github.com/LouisMazel/maz-ui/commit/06554fd06))

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v5.8.1 (2026-11-21)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.8.0...v5.8.1)

### 🩹 Fixes

- **maz-ui:** Stop useIdleTimeout, useTimer and useMutationObserver on unmount ([e36e7f846](https://github.com/LouisMazel/maz-ui/commit/e36e7f846))

  They now clean up when the component is unmounted (or the `effectScope` stopped): the idle listeners are removed, the timer no longer calls its callback, and the observer is disconnected even when the observed element outlives the component. The `onBeforeUnmount` calls are no longer needed.

- **maz-ui:** Restore the maz-ui/components/types subpath ([08ddc8e22](https://github.com/LouisMazel/maz-ui/commit/08ddc8e22))

  The types of maz-ui/components/types (MazSize, MazColor, MazSizeUnit...) resolve again since 5.8.0.

### 💅 Refactors

- **mcp:** Suggest the maz-ui composables for hand-written browser logic ([8fca48b60](https://github.com/LouisMazel/maz-ui/commit/8fca48b60))

  - report `@drop` / `@dragover` in templates and `addEventListener('drop')`: `useDropzone` or MazDropzone
  - report `touchstart` / `pointerdown` listeners: `useSwipe` / `useDrag`
  - report `new Intl.DisplayNames`: `useDisplayNames`
  - report an `inject` followed by a `throw`: `useInjectStrict`
  - more VueUse functions (`useTimeAgo`, `useTimeoutFn`, `useMutationObserver`, `usePointerSwipe`), and `fuse.js`, `leven`, `reading-time`
  - the server instructions ask to call `search_docs` before writing browser logic by hand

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

- **maz-ui:** Add the `gutter` prop to MazPageSection, `full-bleed` goes edge to edge ([e0f25a18c](https://github.com/LouisMazel/maz-ui/commit/e0f25a18c))

  `:gutter="false"` removes the side padding and keeps the content on the page column. `full-bleed` now puts the content edge to edge at every width: no side padding nor maximum width.

- **icons:** Use the icons by name without maz-ui ([778a630e2](https://github.com/LouisMazel/maz-ui/commit/778a630e2))

  `MazUiIcons()` of `@maz-ui/icons/vite` and `MazIconPrimitive` of `@maz-ui/icons/vue` render the icons by name in any Vue app or library: the names of `@maz-ui/icons` and of your SVG folders, typed and bundled with the files that use them. Write `~` before a name to load it on demand, `defaultIcons` keeps some sets of `@maz-ui/icons` (`['icons', 'logos']`), and the `maz-ui-icons types` command writes the types without a build.

- **maz-ui:** Render the names with MazIconPrimitive ([86981b420](https://github.com/LouisMazel/maz-ui/commit/86981b420))

  `MazIcon` and `MazSvg` render the names with `MazIconPrimitive` of `@maz-ui/icons` and accept `~name` to load an icon on demand. `maz-ui` comes with the `maz-ui-icons` command.

- **nuxt:** Auto-import MazIconPrimitive ([cdd60bea9](https://github.com/LouisMazel/maz-ui/commit/cdd60bea9))

  `MazIconPrimitive` is auto-imported, and `icons.defaultIcons` keeps some sets of `@maz-ui/icons`.

- **icons:** Wrap the icons by name in another library ([59b6da701](https://github.com/LouisMazel/maz-ui/commit/59b6da701))

  A library can publish `MazUiIcons()` under its own name: `typesModule` augments the module its consumers install (with pnpm, they do not resolve `@maz-ui/icons`), `name` names the plugin in the logs and the file of the types, and `runCli()` of `@maz-ui/icons/vite` runs its own command. The `import` option of a folder imports the module of each SVG: the app bundles it once, the dist of a library keeps the import.

- **icons:** Name the file of the types and exclude the package of a wrapper from the pre-bundle ([de00a61b0](https://github.com/LouisMazel/maz-ui/commit/de00a61b0))

  `MazUiIcons()` takes `dtsName`, the name of the file of the types when `dts` is `true` or not set (`acme-icons.d.ts`), and `optimizeDepsExclude`, the packages Vite does not pre-bundle in dev, like `@maz-ui/icons` (the package of the `import` of a folder).

- **icons:** Emit an error from MazIconPrimitive ([d3901ed43](https://github.com/LouisMazel/maz-ui/commit/d3901ed43))

  `MazIconPrimitive` emits `error` when the name is unknown, or when the SVG of a name loaded on demand can not be loaded: a wrapper renders its fallback.

- **icons:** Find the names of the fallback props ([24563762f](https://github.com/LouisMazel/maz-ui/commit/24563762f))

### 🩹 Fixes

- **ecosystem:** Emit extensioned relative imports in published declarations ([30c9bb6f1](https://github.com/LouisMazel/maz-ui/commit/30c9bb6f1))
- **ecosystem:** Resolve the published types in node16 and nodenext ([88f7cd83c](https://github.com/LouisMazel/maz-ui/commit/88f7cd83c))

  The declarations of `maz-ui`, `@maz-ui/utils`, `@maz-ui/themes` and `@maz-ui/translations` are now `.d.mts` files whose relative imports carry their extension: with `moduleResolution` `node16` or `nodenext`, the re-exports resolve to their real types instead of missing exports or `any`.

- **maz-ui:** Resolve the dayjs types of the date picker in node16 and nodenext ([4f9d45195](https://github.com/LouisMazel/maz-ui/commit/4f9d45195))

  The date picker imports `dayjs/esm` by the full path of its files, so its types resolve with `moduleResolution` `node16` or `nodenext`.

### 💅 Refactors

- **ecosystem:** Move the declaration extension helper into @maz-ui/vite-config ([4ddc0212b](https://github.com/LouisMazel/maz-ui/commit/4ddc0212b))
- **vite-plugin:** Use MazUiIcons of @maz-ui/icons ([8c8c0986f](https://github.com/LouisMazel/maz-ui/commit/8c8c0986f))

  The icons plugin moved to `@maz-ui/icons/vite`: `MazUi()` and its options do not change.

### 🧪 Tests

- **maz-ui:** Update the coverage thresholds ([f6601151f](https://github.com/LouisMazel/maz-ui/commit/f6601151f))
- **icons:** Load only the es5 lib in the type check of the wrapper test ([4112cd92b](https://github.com/LouisMazel/maz-ui/commit/4112cd92b))

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))
- Abderrahmane Messaadi <abderrahmane8@yandex.com>

## v5.8.0-beta.2 (2026-11-19)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.8.0-beta.1...v5.8.0-beta.2)

### 🚀 Features

- **icons:** Find the names of the fallback props ([24563762f](https://github.com/LouisMazel/maz-ui/commit/24563762f))

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v5.8.0-beta.1 (2026-11-19)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.8.0-beta.0...v5.8.0-beta.1)

### 🚀 Features

- **icons:** Name the file of the types and exclude the package of a wrapper from the pre-bundle ([de00a61b0](https://github.com/LouisMazel/maz-ui/commit/de00a61b0))

  `MazUiIcons()` takes `dtsName`, the name of the file of the types when `dts` is `true` or not set (`acme-icons.d.ts`), and `optimizeDepsExclude`, the packages Vite does not pre-bundle in dev, like `@maz-ui/icons` (the package of the `import` of a folder).

- **icons:** Emit an error from MazIconPrimitive ([d3901ed43](https://github.com/LouisMazel/maz-ui/commit/d3901ed43))

  `MazIconPrimitive` emits `error` when the name is unknown, or when the SVG of a name loaded on demand can not be loaded: a wrapper renders its fallback.

### 🧪 Tests

- **icons:** Load only the es5 lib in the type check of the wrapper test ([4112cd92b](https://github.com/LouisMazel/maz-ui/commit/4112cd92b))

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v5.8.0-beta.0 (2026-11-19)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.7.0...v5.8.0-beta.0)

### 🚀 Features

- **maz-ui:** Add the `gutter` prop to MazPageSection, `full-bleed` goes edge to edge ([e0f25a18c](https://github.com/LouisMazel/maz-ui/commit/e0f25a18c))

  `:gutter="false"` removes the side padding and keeps the content on the page column. `full-bleed` now puts the content edge to edge at every width: no side padding nor maximum width.

- **icons:** Use the icons by name without maz-ui ([778a630e2](https://github.com/LouisMazel/maz-ui/commit/778a630e2))

  `MazUiIcons()` of `@maz-ui/icons/vite` and `MazIconPrimitive` of `@maz-ui/icons/vue` render the icons by name in any Vue app or library: the names of `@maz-ui/icons` and of your SVG folders, typed and bundled with the files that use them. Write `~` before a name to load it on demand, `defaultIcons` keeps some sets of `@maz-ui/icons` (`['icons', 'logos']`), and the `maz-ui-icons types` command writes the types without a build.

- **maz-ui:** Render the names with MazIconPrimitive ([86981b420](https://github.com/LouisMazel/maz-ui/commit/86981b420))

  `MazIcon` and `MazSvg` render the names with `MazIconPrimitive` of `@maz-ui/icons` and accept `~name` to load an icon on demand. `maz-ui` comes with the `maz-ui-icons` command.

- **nuxt:** Auto-import MazIconPrimitive ([cdd60bea9](https://github.com/LouisMazel/maz-ui/commit/cdd60bea9))

  `MazIconPrimitive` is auto-imported, and `icons.defaultIcons` keeps some sets of `@maz-ui/icons`.

- **icons:** Wrap the icons by name in another library ([59b6da701](https://github.com/LouisMazel/maz-ui/commit/59b6da701))

  A library can publish `MazUiIcons()` under its own name: `typesModule` augments the module its consumers install (with pnpm, they do not resolve `@maz-ui/icons`), `name` names the plugin in the logs and the file of the types, and `runCli()` of `@maz-ui/icons/vite` runs its own command. The `import` option of a folder imports the module of each SVG: the app bundles it once, the dist of a library keeps the import.

### 🩹 Fixes

- **ecosystem:** Emit extensioned relative imports in published declarations ([30c9bb6f1](https://github.com/LouisMazel/maz-ui/commit/30c9bb6f1))
- **ecosystem:** Resolve the published types in node16 and nodenext ([88f7cd83c](https://github.com/LouisMazel/maz-ui/commit/88f7cd83c))

  The declarations of `maz-ui`, `@maz-ui/utils`, `@maz-ui/themes` and `@maz-ui/translations` are now `.d.mts` files whose relative imports carry their extension: with `moduleResolution` `node16` or `nodenext`, the re-exports resolve to their real types instead of missing exports or `any`.

- **maz-ui:** Resolve the dayjs types of the date picker in node16 and nodenext ([4f9d45195](https://github.com/LouisMazel/maz-ui/commit/4f9d45195))

  The date picker imports `dayjs/esm` by the full path of its files, so its types resolve with `moduleResolution` `node16` or `nodenext`.

### 💅 Refactors

- **ecosystem:** Move the declaration extension helper into @maz-ui/vite-config ([4ddc0212b](https://github.com/LouisMazel/maz-ui/commit/4ddc0212b))
- **vite-plugin:** Use MazUiIcons of @maz-ui/icons ([8c8c0986f](https://github.com/LouisMazel/maz-ui/commit/8c8c0986f))

  The icons plugin moved to `@maz-ui/icons/vite`: `MazUi()` and its options do not change.

### 🧪 Tests

- **maz-ui:** Update the coverage thresholds ([f6601151f](https://github.com/LouisMazel/maz-ui/commit/f6601151f))

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))
- Abderrahmane Messaadi <abderrahmane8@yandex.com>

## v5.7.0 (2026-11-18)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.6.0...v5.7.0)

### 🚀 Features

- **utils:** Add the formatRelativeTime and getRelativeTime helpers ([3706c9942](https://github.com/LouisMazel/maz-ui/commit/3706c9942))

  Localized relative time (3 minutes ago, in 2 days, yesterday) built on Intl.RelativeTimeFormat, with a compact form (3 min) from Intl.NumberFormat, configurable unit thresholds, an optional switch to an absolute date and the delay before the text changes.

- **maz-ui:** Add the useRelativeTime composable ([21eabc6d5](https://github.com/LouisMazel/maz-ui/commit/21eabc6d5))

  Reactive localized relative time refreshed with a single timer scheduled at the next change, paused while the page is hidden and never started on the server.

- **nuxt:** Auto-import the useRelativeTime composable ([f636e114c](https://github.com/LouisMazel/maz-ui/commit/f636e114c))
- **utils:** Add fuzzy search and string similarity helpers ([b6dc2c8ca](https://github.com/LouisMazel/maz-ui/commit/b6dc2c8ca))

  - `fuzzySearch(items, query, options)` and `createFuzzySearch(items, options)`: tolerant search in a list, by relevance or in the original order (`sort: 'original'`), on several weighted keys, accents and case ignored, with a tolerance to typos (`typoThreshold`)
  - `highlightMatches(text, indexes)` splits a result into highlighted and plain parts
  - `levenshteinDistance`, `getMatchingScore` and `isStringMatching` in `@maz-ui/utils/helpers/stringMatching`
  - `normalizeString` removes the accents of the letters without decomposition (`ø`, `ł`, `đ`, `æ`, `ß`...)

- **translations:** Add the color picker, autocomplete and remove keys ([a85284b09](https://github.com/LouisMazel/maz-ui/commit/a85284b09))

  - `colorPicker.*`: labels of the area, hue, alpha, eyedropper and swatches of `MazColorPicker`
  - `inputAutocomplete.*`: `noResults`, `loading`, `error` and `results` of `MazInputAutocomplete`
  - `aria.remove`: label of the remove buttons (`MazBadge`, `MazInputTags`)

- **icons:** Add git, sidebar and wifi-slash icons ([c1181309d](https://github.com/LouisMazel/maz-ui/commit/c1181309d))

  - New icons: `MazGitBranch`, `MazGitPullRequest`, `MazSidebarLeft`, `MazSidebarLeftCompact`, `MazSidebarLeftHidden`, `MazSidebarRight`, `MazWifiSlash`
  - Available from `@maz-ui/icons/raw/*`, `@maz-ui/icons/static/*`, `@maz-ui/icons/lazy/*` and as `LazyMaz*` exports of the package root

- **themes:** Add the macos, windows and linux presets, the type scale, the glass material and the system colors ([1924acec0](https://github.com/LouisMazel/maz-ui/commit/1924acec0))

  - `macos`, `windows` and `linux` presets: the look of a native desktop app (system fonts, 13px or 14px root font size, platform colors, arrow cursor on the controls), from `@maz-ui/themes/presets` or by name with `getPreset('macos')`
  - `typography` option: the type scale by level (`display`, `title-1` to `title-4`, `body`, `label`, `caption`, `overline`, `code`...), emitted as `--maz-typography-*` variables. The bundled presets ship their own scale
  - `components.glass` option: translucent material of the floating surfaces (`bg`, `border`, `blur`, `saturate`)
  - `systemColors` option: system color keywords by role (`AccentColor`...), applied with `@supports` so the preset color stays the fallback
  - `foundation['interactive-cursor']` token: the cursor of the interactive controls (default `pointer`)
  - Preset colors accept the color keywords (`transparent`, `currentColor`, system colors), `hwb()`, `color-mix()` and `light-dark()`
  - `resolvePreset(preset)`: every color of a preset per mode, as hex and oklch, with `getContrastRatio` and `getColorDistance`

- **vite-plugin:** Add MazUiPurgeCss to remove the unused CSS of maz-ui ([7b32087ec](https://github.com/LouisMazel/maz-ui/commit/7b32087ec))

  New package `@maz-ui/vite-plugin`, released with the other packages of maz-ui. `MazUiPurgeCss()` removes at build time the CSS of the components, plugins, directives and utilities of maz-ui that the app does not use, from the `purge-manifest.json` written by the build of maz-ui.

  Options: `content` (files to scan), `entries` (modules used at runtime), `safelist` and `report`. See https://maz-ui.com/ecosystem/vite-plugin

- **maz-ui:** Add type scale, rich text, glass and container query utilities ([0e88ef7a5](https://github.com/LouisMazel/maz-ui/commit/0e88ef7a5))

  - Type scale: `text-display`, `text-title-1` to `text-title-4`, `text-body-lg`, `text-body`, `text-body-sm`, `text-label`, `text-caption`, `text-overline`, `text-code`, driven by the `typography` of the preset, and the `type-*` variants without the font size
  - `rich-text`, `rich-text-sm` and `rich-text-lg` style raw HTML (Markdown, CMS), `not-rich-text` opts a block out
  - `glass` utility and `bg-glass` / `border-glass` colors, `scrollbar-themed` and `cursor-interactive` utilities, `transparency-reduce:` variant
  - Container query sizes named like the breakpoints (`@tab-m:`, `max-w-lap-s`) in `maz-ui/tailwindcss/theme-containers.css`
  - `padded-container` follows the closest `@container` ancestor, `padded-container-no-p` no longer computes a negative padding
  - New exports: `maz-ui/utilities.css` (the utilities for projects without Tailwind CSS) and `maz-ui/purge-manifest.json` (for `@maz-ui/vite-plugin`)

- **maz-ui:** Add fuzzy search to MazSelect, MazChecklist and MazTable, and MazInputAutocomplete ([bcd91c14e](https://github.com/LouisMazel/maz-ui/commit/bcd91c14e))

  The search of `MazSelect`, `MazChecklist` and `MazTable` tolerates typos and ignores the accents and the case. `MazSelect` and `MazChecklist` sort the results by relevance (the groups of options keep their order), `MazTable` keeps the order of its rows. The search engine is loaded with the search input only.

  New `MazInputAutocomplete`: suggestions from `items` or an async `source(query, { signal })`, debounced and cancelled when the query changes, with `minChars`, `limit` and the highlight of the matches. `Enter` picks the active or the first suggestion. `v-model` holds the text, `v-model:selected` the picked item.

  New `useFuzzySearch(items, query, options)` composable for your own lists. `useStringMatching` keeps its API. See https://maz-ui.com/components/maz-input-autocomplete

- **maz-ui:** Add MazColorPicker, MazIndicator, MazList, MazListItem, MazProgressBar and MazSegmented ([d1abc6f88](https://github.com/LouisMazel/maz-ui/commit/d1abc6f88))

  - `MazColorPicker`: inline or in a popover, saturation area, hue and alpha sliders, `hex`, `rgb` and `hsl` formats, swatches and eyedropper
  - `MazIndicator`: dot or counter attached to a corner of its content (`max`, `pulse`, `overlap`, `position`)
  - `MazList` and `MazListItem`: lists with title, footer and dividers, clickable or collapsible items with `lazy` content
  - `MazProgressBar`: progress bar or meter, with a single value or stacked colored `segments`, and an accessible value text
  - `MazSegmented`: segmented control with icons, configurable in the global config

- **maz-ui:** Rewrite MazInputTags with badges and the sizes of MazInput ([3634cfa6c](https://github.com/LouisMazel/maz-ui/commit/3634cfa6c))

  - The tags are removable `MazBadge` of the size of the field, and the field has the height of a `MazInput` of the same `size`
  - `top-label`, `assistive-text`, `rounded-size` and `id` props
  - `,` adds a tag like `Enter`, comma separated values add several tags, the duplicates are ignored
  - A first `Backspace` in the empty input marks the last tag, a second one removes it
  - There is no floating label any more: `label` is the placeholder and the accessible name of the input, use `top-label` for a visible label
  - The DOM changes: the root wraps the label, the field (`.m-input-tags__field`) and the assistive text

- **maz-ui:** Add the floating variant of MazSidebar ([c276d3549](https://github.com/LouisMazel/maz-ui/commit/c276d3549))

  - `variant="floating"`: an inset and rounded glass panel, without borders
  - Neutral selection, accent-colored icons and plain counts in `MazSidebarMenuButton`
  - Collapsed to icons: hairline separators between the groups and an indicator dot for the badges

- **maz-ui:** Add the container color, a promise to dialog.confirm and improve the components ([c58eae23a](https://github.com/LouisMazel/maz-ui/commit/c58eae23a))

  - `container` neutral color (`MazNeutralColor` type) on `MazBtn`, `MazBtnGroup`, `MazBadge`, `MazLink`, `MazDropdown` and `MazRadioButtons`. `MazPopover` defaults to it, `MazPagination` uses `container` buttons and a `contrast` active page
  - `surface` and `container` stay solid with `pastel`, and use foreground tints on hover
  - `dialog.confirm()` returns a promise, accepts rich `content` and reactive button props
  - `lazy` prop on `MazAccordion`, `MazExpandAnimation` and `MazListItem`: the content is rendered on the first opening
  - `MazBadge`: `removable` with a `remove` event
  - `MazAvatar`: `indicator` prop and slot, `color="auto"` for a stable color per caption
  - `MazTabsBar`: `indicator` per item, a `true` badge renders a dot and `false` hides it. `MazCodeHighlight`: `colorMode` prop (`auto` follows the closest `.dark` ancestor)
  - Titles, labels and hints use the type scale of the theme, `MazMarkdownEditor` previews with `rich-text`, controls use the themable cursor and scroll areas the themed scrollbar

- **nuxt:** Purge the unused CSS of maz-ui and auto-import the new components ([3278e4bd7](https://github.com/LouisMazel/maz-ui/commit/3278e4bd7))

  - `css.purge` (default `true`) adds `MazUiPurgeCss` of `@maz-ui/vite-plugin` to the production builds, with the enabled plugins and directives as entries. Set `false` to disable it, or an object for its options (`safelist`, `entries`) when components are resolved at runtime from strings
  - `css.injectUtilities` (default `false`) injects `maz-ui/utilities.css`
  - Auto-import of `MazInputAutocomplete`, `MazColorPicker`, `MazIndicator`, `MazList`, `MazListItem`, `MazProgressBar`, `MazSegmented` and `useFuzzySearch`

- **mcp:** Show the effective theme colors and review brand colors, type scale and raw icons ([8f4074c9f](https://github.com/LouisMazel/maz-ui/commit/8f4074c9f))

  - `get_theme_tokens` shows the effective colors of the project preset, or of a bundled one with `preset`: every color and step in light and dark, with the WCAG contrasts and what to check. `colors` and `steps` narrow the output
  - New `maz-ui-mcp colors [preset]` command
  - New `get_theme_tokens` topics: `container-queries`, `layout`, `type-scale` and `rich-text`
  - New review rules: `pale-brand-color`, `type-scale`, `arbitrary-font-size`, `multiple-primary-actions` and `raw-icon-tag` (a `@maz-ui/icons/raw` import used as a tag renders nothing)
  - `theme-colors` flags `bg-background` and suggests `surface`
  - More search synonyms, and the `base-font-size` hint points to `noArbitraryPx.baseFontSize` of `@maz-ui/eslint-config`

- **maz-ui:** Add size, max height, wrap and log follow mode to MazCodeHighlight ([284768c60](https://github.com/LouisMazel/maz-ui/commit/284768c60))

  - `size` (`mini`, `xs`, `sm`, `md`, `lg`) sets the size of the code and its padding
  - `max-height` caps the height of the block, `wrap` breaks long lines, `hide-language` hides the language badge
  - `follow` keeps the block scrolled to the last line of a code that grows (logs, build output) and highlights only the appended lines; the exposed `scrollToBottom()` follows again

- **translations:** Add the scroll to bottom label of MazCodeHighlight ([f6a747254](https://github.com/LouisMazel/maz-ui/commit/f6a747254))
- **maz-ui:** Add app-wide defaults, light and dark themes and a scroll to bottom button to MazCodeHighlight ([1d5abce9b](https://github.com/LouisMazel/maz-ui/commit/1d5abce9b))

  - `light-theme` and `dark-theme` choose the shiki theme of each color mode (`theme` still forces one for both)
  - Every display prop (`size`, themes, `color-mode`, `rounded`, `copyable`, `wrap`, `hide-language`) can be set for the whole app with `defaults.MazCodeHighlight` of the MazUi plugin, and `size` also follows `defaults.global.size`
  - A button scrolls a long block back to its last line once the user scrolled up
  - `size` accepts `xl`

- **maz-ui:** Add MazBtnDropdown, a button with a main action and a menu of its variants ([290cb871c](https://github.com/LouisMazel/maz-ui/commit/290cb871c))

  `MazBtnDropdown` is a split button: the main action on the left emits `click`, the chevron on the right opens a menu of its variants ("Save", then "Save as draft"). Both parts share the `color`, `size`, `rounded-size`, `outlined` and `pastel` of `MazBtn`, the menu takes the `items` of `MazDropdown`.

  It supports `trigger` (click, hover, adaptive), `position`, `loading`, `disabled`, `action-disabled`, `menu-disabled`, `type`, `start-icon`, `block`, a `tooltip` on the main action, and the global defaults of `size` and `roundedSize`.

  ```vue
  <template>
    <MazBtnDropdown :items="items" menu-label="Other save options" @click="save">
      Save
    </MazBtnDropdown>
  </template>
  ```

- **nuxt:** Auto-import MazBtnDropdown ([534a71a8e](https://github.com/LouisMazel/maz-ui/commit/534a71a8e))
- **maz-ui:** MazDrawer - add border ([5dcf84c06](https://github.com/LouisMazel/maz-ui/commit/5dcf84c06))
- **icons:** Add the registry of the icon names, the list of the names and the files of the flags and logos ([baf1fefc2](https://github.com/LouisMazel/maz-ui/commit/baf1fefc2))

  - `@maz-ui/icons/registry`: `registerIcons({ star: MazStar })`, the names used by `<MazIcon icon="star" />`
  - `@maz-ui/icons/icon-names.json`: the name and the SVG file of each icon (`x-mark`, `flag-fr`, `logo-vue`), read by `MazUi()` of @maz-ui/vite-plugin
  - `@maz-ui/icons/flags/*` and `@maz-ui/icons/logos/*`: the SVG files of the flags and logos, for an `<img>` (`@maz-ui/icons/flags/3x2/FR.svg`)

- **maz-ui:** Icons by name in every icon prop, and add MazSvg ([c13e0b086](https://github.com/LouisMazel/maz-ui/commit/c13e0b086))

  - `<MazIcon icon="x-mark" />`, `<MazBtn start-icon="moon">`: the icons of @maz-ui/icons and the SVG of the project by name, registered by `MazUi()` of @maz-ui/vite-plugin or @maz-ui/nuxt, with the autocompletion of the names (`MazIconNames`, `MazIconString`). The components, raw SVG strings, URLs and data URIs keep working.
  - MazSvg: renders an SVG (name, component, URL, raw string) at its own size and with its own colors, for illustrations, logos and flags
  - MazIcon is vertically aligned with the text
  - The components with an icon prop are generic: type their template refs with `GenericInstanceType` of @maz-ui/utils

- **vite-plugin:** Add MazUi(), the icons by name and the SVG of the project, with the CSS purge ([21629edc4](https://github.com/LouisMazel/maz-ui/commit/21629edc4))

  `MazUi()` holds two plugins, both enabled by default:

  - `icons` (`MazUiIcons()`): registers in each chunk the icons its files use by name, so only the icons of each page are bundled, and in the HTML of the server. The SVG of `src/icons` are names too (`hero`, or `app:hero` with a `prefix`), optimized by svgo. It writes `src/maz-icons.d.ts`, the types of the names, and rewrites the imports from the root of @maz-ui/icons to the module of each icon.
  - `purge` (`MazUiPurgeCss()`): removes the unused CSS of maz-ui at build time

- **nuxt:** Icons by name with the `icons` option ([3eaf4e252](https://github.com/LouisMazel/maz-ui/commit/3eaf4e252))

  Every icon of @maz-ui/icons and every SVG of `<srcDir>/icons` (`app/icons` with Nuxt 4) is available by name in the icon props, `<MazBtn start-icon="moon">`, enabled by default. Only the icons of each page are bundled, and in the HTML of the server. The types of the names are generated in `.nuxt/types/maz-icons.d.ts`. Options: `dir`, `prefix`, `safelist`, `strict`, `svgoConfig`, or `icons: false`.

- **mcp:** Give the icon names in find_icons and report the unknown icon names in review_code ([8b6f1acee](https://github.com/LouisMazel/maz-ui/commit/8b6f1acee))

  - find_icons gives the name of each icon (`trash`) and its use by name, `<MazBtn start-icon="trash">`
  - review_code reports an icon name of an icon prop that is neither an icon of @maz-ui/icons nor of the project (`icon="x-mak"`, did you mean "x-mark"?), from the generated types of the names or the icons folder, and the icon names in a project without `MazUi()` nor @maz-ui/nuxt

- **maz-ui:** Icons by name in MazAlert and in the steps of MazStepper ([74f7fecdd](https://github.com/LouisMazel/maz-ui/commit/74f7fecdd))

  `<MazAlert icon="bell">` and `steps: [{ icon: 'check' }]` take the formats of MazIcon: a name of @maz-ui/icons or of the project, a component, a URL or a raw SVG.

- **maz-ui:** Icon of the toasts in the formats of MazIcon ([9a795d241](https://github.com/LouisMazel/maz-ui/commit/9a795d241))

  The `icon` option of the toasts takes a name (`toast.success('Saved', { icon: 'cloud-arrow-up' })`), a component, a URL or a raw SVG, and replaces the icon of the type. An icon component passed in this option was ignored.

- **icons:** Icon-names.json gives the component of each name ([59f2f3ce5](https://github.com/LouisMazel/maz-ui/commit/59f2f3ce5))

  Each name of `icon-names.json` gives its component and its file: `{ "x-mark": { "component": "MazXMark", "file": "svg/x-mark.svg" } }`.

- **maz-ui:** MazAvatar - loaded emitted by the native image, intersecting deprecated ([cb1fa66cf](https://github.com/LouisMazel/maz-ui/commit/cb1fa66cf))

  With `loading="lazy"` or `"eager"`, the native image emits `loaded`, like the default `intersecting` mode.

  `loading="intersecting"` is deprecated: set `loading="lazy"`, the native lazy loading. In v6, `lazy` becomes the default and `intersecting` is removed, with the `loading` and `intersecting` events and the `hideLoader` prop. In dev, a warning is logged when `loading="intersecting"` is set.

- **vite-plugin:** MazUiThemePresets keeps in the build only the presets loaded by name ([512215cb3](https://github.com/LouisMazel/maz-ui/commit/512215cb3))

  getPreset of @maz-ui/themes imports each named preset on demand, so every preset is a chunk of the build. MazUi({ presets: ['maz-ui', 'ocean'] }), or MazUiThemePresets({ presets }) alone, keeps only the listed ones, `[]` none for an app that only uses preset objects. It also applies to the dependency optimizer, so a missing preset fails in dev as in production.

- **nuxt:** The theme presets never prefetched, theme.presets keeps only the ones loaded by name ([4c3bdb0f1](https://github.com/LouisMazel/maz-ui/commit/4c3bdb0f1))

  The pages no longer prefetch the chunks of the named presets of @maz-ui/themes: they are downloaded when the app loads them. The new theme.presets option keeps only the listed presets in the build (with theme.preset when it is a name), through MazUiThemePresets of @maz-ui/vite-plugin.

- **maz-ui:** Add MazPageSection, a full-width page band with the padded-container gutter ([804060919](https://github.com/LouisMazel/maz-ui/commit/804060919))

  MazPageSection renders the padded-container utility (padded-container-no-p with full-bleed), with the as, full-bleed, max-width and container props, each one with a default for the whole app through the defaults option of MazUi. Its styles are in maz-ui/style.css: it works with or without Tailwind CSS, without importing the utilities.

  The padded-container utilities no longer need the variables of maz-ui/style.css: they read their defaults as fallbacks and switch the side padding on the viewport themselves, so maz-ui/utilities.css works alone, and a --maz-container-padding-<mobile|tablet|desktop> set on a parent now applies to the sections inside.

- **nuxt:** Auto-import MazPageSection ([ef94342fd](https://github.com/LouisMazel/maz-ui/commit/ef94342fd))
- **utils:** Publish exports.json, the names of the helpers ([3ac85eaaf](https://github.com/LouisMazel/maz-ui/commit/3ac85eaaf))

  @maz-ui/utils/exports.json lists the helpers exported by @maz-ui/utils, written by the build from the exports of the package: the tools that need them (auto-import resolvers) read it instead of keeping their own list.

- **maz-ui:** Publish exports.json, the names of the components and composables ([4e2c158fd](https://github.com/LouisMazel/maz-ui/commit/4e2c158fd))

  maz-ui/exports.json lists the components and the composables exported by maz-ui, written by the build from the exports of maz-ui/components and maz-ui/composables. MazModulesResolver reads it, with @maz-ui/utils/exports.json, instead of keeping its own lists: a new composable or helper is resolved without a change of the resolver.

- **@maz-ui/icons:** Add 9 logos ([08f6b2f44](https://github.com/LouisMazel/maz-ui/commit/08f6b2f44))

  Add the `MazBun`, `MazClaude`, `MazGitlab`, `MazMicrosoftTeams`, `MazPnpm`, `MazSlack`, `MazVercel`, `MazX` and `MazYarn` logos.

- **@maz-ui/mcp:** New review_code rules and fewer false positives ([1b132978c](https://github.com/LouisMazel/maz-ui/commit/1b132978c))

  New rules: missing-required-prop, unknown-slot-binding, input-label, button-navigation, native-dialog (alert, confirm, prompt), parse-error (a file that cannot be parsed is reported instead of stopping the review), and prefer-utils / prefer-ecosystem for hand-written code that maz-ui provides (currency and date formatting, sleep, debounce, cookies, viewport, visibility, MutationObserver).

### 🔥 Performance

- **icons:** Inline the SVG of each icon in its entry ([dc1549d90](https://github.com/LouisMazel/maz-ui/commit/dc1549d90))

  The static and raw entries of an icon hold its component and its SVG, instead of importing them from a module of their own: 1,736 files less in the package, faster to publish and to install. The imports and their types do not change.

  The raw string of an icon is wrapped in a pure String() call: Rolldown does not copy it in each `??`, `||` or ternary that uses it.

- **icons:** The types of the icons in five files ([bd414762d](https://github.com/LouisMazel/maz-ui/commit/bd414762d))

  The types of the icons are declared by their entries and by one file of modules (`declare module '@maz-ui/icons/static/MazStar'`), instead of one file per module: 2,604 files less in the package, and TypeScript loads 80 files instead of 2,683. Each import keeps its exact types: a wrong name is still an error.

  The root types import their entries with an extension: `import { MazTrash } from '@maz-ui/icons'` is typed with `moduleResolution: nodenext`.

- **icons:** No SVG file of the flags and logos in the package ([e750b8343](https://github.com/LouisMazel/maz-ui/commit/e750b8343))

  The flags and the logos are published as components and raw strings only (533 files less): `./flags/*` and `./logos/*`, never released in a stable version, are removed. `./svg/*` stays.

- **themes:** The named presets loaded from a registry the build can replace ([3609bc6a3](https://github.com/LouisMazel/maz-ui/commit/3609bc6a3))

  getPreset reads the loaders of the named presets from utils/preset-loaders, which MazUiThemePresets (@maz-ui/vite-plugin) replaces at build time to keep only the presets of the app. Loading a preset out of this list throws an error naming the option, and a maz-preset cookie that names it falls back to the configured preset with a warning.

- **maz-ui:** MazCodeHighlight highlights with the JavaScript regex engine of shiki, without WebAssembly ([aeb45f5f6](https://github.com/LouisMazel/maz-ui/commit/aeb45f5f6))

  The `shiki` entry loaded the Oniguruma engine, a WebAssembly file of about 600 KB once the page is interactive. The highlighter is now built with `shiki/core` and `createJavaScriptRegexEngine`: about 150 KB less (gzip) per page that highlights code. The languages and themes are still loaded when a block uses them. The engine needs the `v` flag of regular expressions (Chrome 112, Safari 17, Firefox 116).

### 🩹 Fixes

- **maz-ui:** MazInputPhoneNumber applies the v-model set right after mount ([ab5a90025](https://github.com/LouisMazel/maz-ui/commit/ab5a90025))

  The component ignored a v-model value set by the parent right after the mount (data loaded one tick after the render): the value is now compared with the last emitted value instead of a time-based flag.

  Fixes:
  - the country code set by the parent right after the mount is applied, and a stale country code sent back by the parent no longer overrides the country of the phone number
  - the parent can reset the country code (`v-model:country-code` set to `undefined`)
  - `@data` returns the country of the phone number after typing an international number of another country
  - the country of `fetch-country` no longer overrides a country or a phone number set during the request, and still replaces the country of the browser locale
  - the detected country (browser locale or IP address) is only selected when it belongs to `only-countries` / `ignored-countries`
  - the browser locale is resolved to its region (`ca` gave Canada, `ar` Argentina, `be` Belgium, `zh` or `ko` an error)
  - an empty input no longer shows a valid state when the parent does not update the v-model
  - a `null` or `''` v-model is no longer rewritten to `undefined` on mount or on reset
  - an invalid `country-locale` (`''`, `fr_FR`) no longer crashes the render
  - full-width and arabic-indic digits are kept while typing
  - an incomplete phone number emits the typed value instead of an invalid E.164 (`+3306585858`)
  - a valid phone number with an extension set by the parent is no longer rewritten without it

  Improvements:
  - `focus()` and `results` are exposed
  - `aria-invalid` on the inputs, `aria-describedby` linking the phone number input to the assistive text, `aria-live` on the assistive text
  - new `ext` field in the results
  - `country-list-code`, `country-list-name`, `start-icon`, `end-icon` and `loader` slots
  - the list of countries is cached by locale, and built on the client only without `country-locale` (no hydration mismatch of the country names)
  - the focus after selecting a country is cancelled on unmount
  - no more duplicated warning for an unavailable country

- **maz-ui:** Fix MazSwitch accessibility, the autofill of the inputs and dark mode details ([f9b3598dd](https://github.com/LouisMazel/maz-ui/commit/f9b3598dd))

  - `MazSwitch` keeps an `aria-label` attribute, its track is visible in both modes and its disabled state uses the opacity
  - `MazInput` and `MazTextarea` tint the whole field on browser autofill and keep the text color of the theme
  - `MazDatePicker` and `MazSelect` inputs no longer stretch in height
  - Dark mode: `MazLink` lightens on hover, the pastel text of `MazBtn` and `MazBadge` is lighter, the `MazSkeleton` gradient follows the foreground
  - `MazAccordion` applies its `duration`
  - `MazSelectCountry` loads the flags natively when they become visible

- **mcp:** Name Codex, Cline and Zed as the agents without a project MCP config in init ([32752a7f4](https://github.com/LouisMazel/maz-ui/commit/32752a7f4))
- Build the published packages in dry run too ([587b8170a](https://github.com/LouisMazel/maz-ui/commit/587b8170a))

  `pnpm publish --dry-run` still runs the `prepack` scripts, which need the built packages: a dry run from a fresh clone or worktree failed on the `prepack` of @maz-ui/nuxt.

- **maz-ui:** MazLink - add text align inherit ([70f489cb8](https://github.com/LouisMazel/maz-ui/commit/70f489cb8))
- **maz-ui:** MazIcon - keep a URL already under mazIconPath ([767586cee](https://github.com/LouisMazel/maz-ui/commit/767586cee))

  With `mazIconPath: '/icons'`, `icon="/icons/star.svg"` is fetched from `/icons/star.svg`, not `/icons/icons/star.svg`. Same with an absolute base: `https://cdn.app.com/icons` and `/icons/star.svg` give `https://cdn.app.com/icons/star.svg`.

- Publish the exports without the monorepo:dev condition ([61fd61c82](https://github.com/LouisMazel/maz-ui/commit/61fd61c82))

  The published package.json no longer has the monorepo:dev condition of the monorepo, which pointed to sources that are not published.

- **maz-ui:** UseToast - return the accent method of the toast plugin ([7bf0ddb45](https://github.com/LouisMazel/maz-ui/commit/7bf0ddb45))
- **maz-ui:** MazIcon - render the SVG files that start with an XML prolog ([3b84b2dfa](https://github.com/LouisMazel/maz-ui/commit/3b84b2dfa))

  An SVG file starting with an XML prolog, a doctype or comments (as exported by design tools) rendered the fallback icon, from a URL, a raw string or a data URI. A data URI with an unencoded `%` or a percent-encoded base64 payload is decoded too, without request.

- **vite-plugin:** An icon used by name shares the raw module of maz-ui ([a7448f3b3](https://github.com/LouisMazel/maz-ui/commit/a7448f3b3))

  `MazUi()` imports an icon of `@maz-ui/icons` used by name from its `raw` module, resolved from maz-ui like the imports of its components: an icon used by name and by a component of maz-ui (the close cross of the toasts) is bundled once, instead of twice.

- **vite-plugin:** The SVG of an icon of maz-ui read from its built raw module ([064a47773](https://github.com/LouisMazel/maz-ui/commit/064a47773))

  When the `raw` module of an icon of `@maz-ui/icons` is not resolved, `MazUi()` reads its SVG from `dist/raw` instead of its SVG file, identical byte for byte: the flags and the logos need no file in the package.

- **maz-ui:** Load the images of MazAvatar and MazSelectCountry lazily with loading="lazy" ([364cfbfe2](https://github.com/LouisMazel/maz-ui/commit/364cfbfe2))

  The `loading` attribute is now set before `src`, so the browser no longer fetches the images as soon as they are rendered.

- **@maz-ui/mcp:** Skip node_modules, dist and coverage in the folders outside of the working directory ([158bb4d01](https://github.com/LouisMazel/maz-ui/commit/158bb4d01))

  review ../app went through node_modules and coverage, and stopped at the limit of 200 files.

### 💅 Refactors

- **nuxt:** Let setupAgents resolve the agents, the rules and the MCP version of the app ([0ce969446](https://github.com/LouisMazel/maz-ui/commit/0ce969446))
- **icons:** Testable icon generator ([c9551f7d3](https://github.com/LouisMazel/maz-ui/commit/c9551f7d3))

  One function per rule (component names, SVG cleaning, icon files), the root of the package passed by the build: the generated files are unchanged.

- **nuxt:** Read the components and composables to auto-import from maz-ui/exports.json ([63b11acaa](https://github.com/LouisMazel/maz-ui/commit/63b11acaa))

### 📦 Build

- **deps:** Update 3 dependencies (major) ([13e9990eb](https://github.com/LouisMazel/maz-ui/commit/13e9990eb))

  - @nuxt/devtools ^3.4.4 -> ^4.1.0
  - @nuxt/devtools-kit ^3.4.4 -> ^4.1.0
  - jsdom ^30.1.3 -> ^31.0.0

  Code adapted to the new versions by an AI agent (Claude Code), then checked by the project's checks.

- **maz-ui:** Resolve the colors of MazSwitch without light-dark() ([2ab6c0351](https://github.com/LouisMazel/maz-ui/commit/2ab6c0351))

### 🧪 Tests

- **maz-ui:** Update coverage treesholds ([6c74d439e](https://github.com/LouisMazel/maz-ui/commit/6c74d439e))
- **icons:** Unit tests and coverage of the registry, the resolver and the icon generator ([f6a567eb0](https://github.com/LouisMazel/maz-ui/commit/f6a567eb0))
- **vite-plugin:** Icons of a variable with a type annotation ([935faf353](https://github.com/LouisMazel/maz-ui/commit/935faf353))

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v5.7.0-beta.8 (2026-11-18)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.7.0-beta.7...v5.7.0-beta.8)

### 🚀 Features

- **@maz-ui/icons:** Add 9 logos ([08f6b2f44](https://github.com/LouisMazel/maz-ui/commit/08f6b2f44))

  Add the `MazBun`, `MazClaude`, `MazGitlab`, `MazMicrosoftTeams`, `MazPnpm`, `MazSlack`, `MazVercel`, `MazX` and `MazYarn` logos.

- **@maz-ui/mcp:** New review_code rules and fewer false positives ([1b132978c](https://github.com/LouisMazel/maz-ui/commit/1b132978c))

  New rules: missing-required-prop, unknown-slot-binding, input-label, button-navigation, native-dialog (alert, confirm, prompt), parse-error (a file that cannot be parsed is reported instead of stopping the review), and prefer-utils / prefer-ecosystem for hand-written code that maz-ui provides (currency and date formatting, sleep, debounce, cookies, viewport, visibility, MutationObserver).

### 🔥 Performance

- **maz-ui:** MazCodeHighlight highlights with the JavaScript regex engine of shiki, without WebAssembly ([aeb45f5f6](https://github.com/LouisMazel/maz-ui/commit/aeb45f5f6))

  The `shiki` entry loaded the Oniguruma engine, a WebAssembly file of about 600 KB once the page is interactive. The highlighter is now built with `shiki/core` and `createJavaScriptRegexEngine`: about 150 KB less (gzip) per page that highlights code. The languages and themes are still loaded when a block uses them. The engine needs the `v` flag of regular expressions (Chrome 112, Safari 17, Firefox 116).

### 🩹 Fixes

- **maz-ui:** Load the images of MazAvatar and MazSelectCountry lazily with loading="lazy" ([364cfbfe2](https://github.com/LouisMazel/maz-ui/commit/364cfbfe2))

  The `loading` attribute is now set before `src`, so the browser no longer fetches the images as soon as they are rendered.

- **@maz-ui/mcp:** Skip node_modules, dist and coverage in the folders outside of the working directory ([158bb4d01](https://github.com/LouisMazel/maz-ui/commit/158bb4d01))

  review ../app went through node_modules and coverage, and stopped at the limit of 200 files.

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v5.7.0-beta.7 (2026-11-18)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.7.0-beta.6...v5.7.0-beta.7)

### 🚀 Features

- **maz-ui:** Add MazBtnDropdown, a button with a main action and a menu of its variants ([290cb871c](https://github.com/LouisMazel/maz-ui/commit/290cb871c))

  `MazBtnDropdown` is a split button: the main action on the left emits `click`, the chevron on the right opens a menu of its variants ("Save", then "Save as draft"). Both parts share the `color`, `size`, `rounded-size`, `outlined` and `pastel` of `MazBtn`, the menu takes the `items` of `MazDropdown`.

  It supports `trigger` (click, hover, adaptive), `position`, `loading`, `disabled`, `action-disabled`, `menu-disabled`, `type`, `start-icon`, `block`, a `tooltip` on the main action, and the global defaults of `size` and `roundedSize`.

  ```vue
  <template>
    <MazBtnDropdown :items="items" menu-label="Other save options" @click="save">
      Save
    </MazBtnDropdown>
  </template>
  ```

- **nuxt:** Auto-import MazBtnDropdown ([534a71a8e](https://github.com/LouisMazel/maz-ui/commit/534a71a8e))
- **maz-ui:** MazDrawer - add border ([5dcf84c06](https://github.com/LouisMazel/maz-ui/commit/5dcf84c06))
- **icons:** Add the registry of the icon names, the list of the names and the files of the flags and logos ([baf1fefc2](https://github.com/LouisMazel/maz-ui/commit/baf1fefc2))

  - `@maz-ui/icons/registry`: `registerIcons({ star: MazStar })`, the names used by `<MazIcon icon="star" />`
  - `@maz-ui/icons/icon-names.json`: the name and the SVG file of each icon (`x-mark`, `flag-fr`, `logo-vue`), read by `MazUi()` of @maz-ui/vite-plugin
  - `@maz-ui/icons/flags/*` and `@maz-ui/icons/logos/*`: the SVG files of the flags and logos, for an `<img>` (`@maz-ui/icons/flags/3x2/FR.svg`)

- **maz-ui:** Icons by name in every icon prop, and add MazSvg ([c13e0b086](https://github.com/LouisMazel/maz-ui/commit/c13e0b086))

  - `<MazIcon icon="x-mark" />`, `<MazBtn start-icon="moon">`: the icons of @maz-ui/icons and the SVG of the project by name, registered by `MazUi()` of @maz-ui/vite-plugin or @maz-ui/nuxt, with the autocompletion of the names (`MazIconNames`, `MazIconString`). The components, raw SVG strings, URLs and data URIs keep working.
  - MazSvg: renders an SVG (name, component, URL, raw string) at its own size and with its own colors, for illustrations, logos and flags
  - MazIcon is vertically aligned with the text
  - The components with an icon prop are generic: type their template refs with `GenericInstanceType` of @maz-ui/utils

- **vite-plugin:** Add MazUi(), the icons by name and the SVG of the project, with the CSS purge ([21629edc4](https://github.com/LouisMazel/maz-ui/commit/21629edc4))

  `MazUi()` holds two plugins, both enabled by default:

  - `icons` (`MazUiIcons()`): registers in each chunk the icons its files use by name, so only the icons of each page are bundled, and in the HTML of the server. The SVG of `src/icons` are names too (`hero`, or `app:hero` with a `prefix`), optimized by svgo. It writes `src/maz-icons.d.ts`, the types of the names, and rewrites the imports from the root of @maz-ui/icons to the module of each icon.
  - `purge` (`MazUiPurgeCss()`): removes the unused CSS of maz-ui at build time

- **nuxt:** Icons by name with the `icons` option ([3eaf4e252](https://github.com/LouisMazel/maz-ui/commit/3eaf4e252))

  Every icon of @maz-ui/icons and every SVG of `<srcDir>/icons` (`app/icons` with Nuxt 4) is available by name in the icon props, `<MazBtn start-icon="moon">`, enabled by default. Only the icons of each page are bundled, and in the HTML of the server. The types of the names are generated in `.nuxt/types/maz-icons.d.ts`. Options: `dir`, `prefix`, `safelist`, `strict`, `svgoConfig`, or `icons: false`.

- **mcp:** Give the icon names in find_icons and report the unknown icon names in review_code ([8b6f1acee](https://github.com/LouisMazel/maz-ui/commit/8b6f1acee))

  - find_icons gives the name of each icon (`trash`) and its use by name, `<MazBtn start-icon="trash">`
  - review_code reports an icon name of an icon prop that is neither an icon of @maz-ui/icons nor of the project (`icon="x-mak"`, did you mean "x-mark"?), from the generated types of the names or the icons folder, and the icon names in a project without `MazUi()` nor @maz-ui/nuxt

- **maz-ui:** Icons by name in MazAlert and in the steps of MazStepper ([74f7fecdd](https://github.com/LouisMazel/maz-ui/commit/74f7fecdd))

  `<MazAlert icon="bell">` and `steps: [{ icon: 'check' }]` take the formats of MazIcon: a name of @maz-ui/icons or of the project, a component, a URL or a raw SVG.

- **maz-ui:** Icon of the toasts in the formats of MazIcon ([9a795d241](https://github.com/LouisMazel/maz-ui/commit/9a795d241))

  The `icon` option of the toasts takes a name (`toast.success('Saved', { icon: 'cloud-arrow-up' })`), a component, a URL or a raw SVG, and replaces the icon of the type. An icon component passed in this option was ignored.

- **icons:** Icon-names.json gives the component of each name ([59f2f3ce5](https://github.com/LouisMazel/maz-ui/commit/59f2f3ce5))

  Each name of `icon-names.json` gives its component and its file: `{ "x-mark": { "component": "MazXMark", "file": "svg/x-mark.svg" } }`.

- **maz-ui:** MazAvatar - loaded emitted by the native image, intersecting deprecated ([cb1fa66cf](https://github.com/LouisMazel/maz-ui/commit/cb1fa66cf))

  With `loading="lazy"` or `"eager"`, the native image emits `loaded`, like the default `intersecting` mode.

  `loading="intersecting"` is deprecated: set `loading="lazy"`, the native lazy loading. In v6, `lazy` becomes the default and `intersecting` is removed, with the `loading` and `intersecting` events and the `hideLoader` prop. In dev, a warning is logged when `loading="intersecting"` is set.

- **vite-plugin:** MazUiThemePresets keeps in the build only the presets loaded by name ([512215cb3](https://github.com/LouisMazel/maz-ui/commit/512215cb3))

  getPreset of @maz-ui/themes imports each named preset on demand, so every preset is a chunk of the build. MazUi({ presets: ['maz-ui', 'ocean'] }), or MazUiThemePresets({ presets }) alone, keeps only the listed ones, `[]` none for an app that only uses preset objects. It also applies to the dependency optimizer, so a missing preset fails in dev as in production.

- **nuxt:** The theme presets never prefetched, theme.presets keeps only the ones loaded by name ([4c3bdb0f1](https://github.com/LouisMazel/maz-ui/commit/4c3bdb0f1))

  The pages no longer prefetch the chunks of the named presets of @maz-ui/themes: they are downloaded when the app loads them. The new theme.presets option keeps only the listed presets in the build (with theme.preset when it is a name), through MazUiThemePresets of @maz-ui/vite-plugin.

- **maz-ui:** Add MazPageSection, a full-width page band with the padded-container gutter ([804060919](https://github.com/LouisMazel/maz-ui/commit/804060919))

  MazPageSection renders the padded-container utility (padded-container-no-p with full-bleed), with the as, full-bleed, max-width and container props, each one with a default for the whole app through the defaults option of MazUi. Its styles are in maz-ui/style.css: it works with or without Tailwind CSS, without importing the utilities.

  The padded-container utilities no longer need the variables of maz-ui/style.css: they read their defaults as fallbacks and switch the side padding on the viewport themselves, so maz-ui/utilities.css works alone, and a --maz-container-padding-<mobile|tablet|desktop> set on a parent now applies to the sections inside.

- **nuxt:** Auto-import MazPageSection ([ef94342fd](https://github.com/LouisMazel/maz-ui/commit/ef94342fd))
- **utils:** Publish exports.json, the names of the helpers ([3ac85eaaf](https://github.com/LouisMazel/maz-ui/commit/3ac85eaaf))

  @maz-ui/utils/exports.json lists the helpers exported by @maz-ui/utils, written by the build from the exports of the package: the tools that need them (auto-import resolvers) read it instead of keeping their own list.

- **maz-ui:** Publish exports.json, the names of the components and composables ([4e2c158fd](https://github.com/LouisMazel/maz-ui/commit/4e2c158fd))

  maz-ui/exports.json lists the components and the composables exported by maz-ui, written by the build from the exports of maz-ui/components and maz-ui/composables. MazModulesResolver reads it, with @maz-ui/utils/exports.json, instead of keeping its own lists: a new composable or helper is resolved without a change of the resolver.

### 🔥 Performance

- **icons:** Inline the SVG of each icon in its entry ([dc1549d90](https://github.com/LouisMazel/maz-ui/commit/dc1549d90))

  The static and raw entries of an icon hold its component and its SVG, instead of importing them from a module of their own: 1,736 files less in the package, faster to publish and to install. The imports and their types do not change.

  The raw string of an icon is wrapped in a pure String() call: Rolldown does not copy it in each `??`, `||` or ternary that uses it.

- **icons:** The types of the icons in five files ([bd414762d](https://github.com/LouisMazel/maz-ui/commit/bd414762d))

  The types of the icons are declared by their entries and by one file of modules (`declare module '@maz-ui/icons/static/MazStar'`), instead of one file per module: 2,604 files less in the package, and TypeScript loads 80 files instead of 2,683. Each import keeps its exact types: a wrong name is still an error.

  The root types import their entries with an extension: `import { MazTrash } from '@maz-ui/icons'` is typed with `moduleResolution: nodenext`.

- **icons:** No SVG file of the flags and logos in the package ([e750b8343](https://github.com/LouisMazel/maz-ui/commit/e750b8343))

  The flags and the logos are published as components and raw strings only (533 files less): `./flags/*` and `./logos/*`, never released in a stable version, are removed. `./svg/*` stays.

- **themes:** The named presets loaded from a registry the build can replace ([3609bc6a3](https://github.com/LouisMazel/maz-ui/commit/3609bc6a3))

  getPreset reads the loaders of the named presets from utils/preset-loaders, which MazUiThemePresets (@maz-ui/vite-plugin) replaces at build time to keep only the presets of the app. Loading a preset out of this list throws an error naming the option, and a maz-preset cookie that names it falls back to the configured preset with a warning.

### 🩹 Fixes

- **maz-ui:** MazLink - add text align inherit ([70f489cb8](https://github.com/LouisMazel/maz-ui/commit/70f489cb8))
- **maz-ui:** MazIcon - keep a URL already under mazIconPath ([767586cee](https://github.com/LouisMazel/maz-ui/commit/767586cee))

  With `mazIconPath: '/icons'`, `icon="/icons/star.svg"` is fetched from `/icons/star.svg`, not `/icons/icons/star.svg`. Same with an absolute base: `https://cdn.app.com/icons` and `/icons/star.svg` give `https://cdn.app.com/icons/star.svg`.

- Publish the exports without the monorepo:dev condition ([61fd61c82](https://github.com/LouisMazel/maz-ui/commit/61fd61c82))

  The published package.json no longer has the monorepo:dev condition of the monorepo, which pointed to sources that are not published.

- **maz-ui:** UseToast - return the accent method of the toast plugin ([7bf0ddb45](https://github.com/LouisMazel/maz-ui/commit/7bf0ddb45))
- **maz-ui:** MazIcon - render the SVG files that start with an XML prolog ([3b84b2dfa](https://github.com/LouisMazel/maz-ui/commit/3b84b2dfa))

  An SVG file starting with an XML prolog, a doctype or comments (as exported by design tools) rendered the fallback icon, from a URL, a raw string or a data URI. A data URI with an unencoded `%` or a percent-encoded base64 payload is decoded too, without request.

- **vite-plugin:** An icon used by name shares the raw module of maz-ui ([a7448f3b3](https://github.com/LouisMazel/maz-ui/commit/a7448f3b3))

  `MazUi()` imports an icon of `@maz-ui/icons` used by name from its `raw` module, resolved from maz-ui like the imports of its components: an icon used by name and by a component of maz-ui (the close cross of the toasts) is bundled once, instead of twice.

- **vite-plugin:** The SVG of an icon of maz-ui read from its built raw module ([064a47773](https://github.com/LouisMazel/maz-ui/commit/064a47773))

  When the `raw` module of an icon of `@maz-ui/icons` is not resolved, `MazUi()` reads its SVG from `dist/raw` instead of its SVG file, identical byte for byte: the flags and the logos need no file in the package.

### 💅 Refactors

- **icons:** Testable icon generator ([c9551f7d3](https://github.com/LouisMazel/maz-ui/commit/c9551f7d3))

  One function per rule (component names, SVG cleaning, icon files), the root of the package passed by the build: the generated files are unchanged.

- **nuxt:** Read the components and composables to auto-import from maz-ui/exports.json ([63b11acaa](https://github.com/LouisMazel/maz-ui/commit/63b11acaa))

### 🧪 Tests

- **maz-ui:** Update coverage treesholds ([6c74d439e](https://github.com/LouisMazel/maz-ui/commit/6c74d439e))
- **icons:** Unit tests and coverage of the registry, the resolver and the icon generator ([f6a567eb0](https://github.com/LouisMazel/maz-ui/commit/f6a567eb0))
- **vite-plugin:** Icons of a variable with a type annotation ([935faf353](https://github.com/LouisMazel/maz-ui/commit/935faf353))

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v5.7.0-beta.6 (2026-11-13)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.7.0-beta.5...v5.7.0-beta.6)

### 📦 Build

- **maz-ui:** Resolve the colors of MazSwitch without light-dark() ([2ab6c0351](https://github.com/LouisMazel/maz-ui/commit/2ab6c0351))

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v5.7.0-beta.5 (2026-11-13)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.7.0-beta.4...v5.7.0-beta.5)

### 🚀 Features

- **translations:** Add the scroll to bottom label of MazCodeHighlight ([f6a747254](https://github.com/LouisMazel/maz-ui/commit/f6a747254))
- **maz-ui:** Add app-wide defaults, light and dark themes and a scroll to bottom button to MazCodeHighlight ([1d5abce9b](https://github.com/LouisMazel/maz-ui/commit/1d5abce9b))

  - `light-theme` and `dark-theme` choose the shiki theme of each color mode (`theme` still forces one for both)
  - Every display prop (`size`, themes, `color-mode`, `rounded`, `copyable`, `wrap`, `hide-language`) can be set for the whole app with `defaults.MazCodeHighlight` of the MazUi plugin, and `size` also follows `defaults.global.size`
  - A button scrolls a long block back to its last line once the user scrolled up
  - `size` accepts `xl`

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v5.7.0-beta.4 (2026-11-13)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.7.0-beta.3...v5.7.0-beta.4)

### 🚀 Features

- **maz-ui:** Add size, max height, wrap and log follow mode to MazCodeHighlight ([284768c60](https://github.com/LouisMazel/maz-ui/commit/284768c60))

  - `size` (`mini`, `xs`, `sm`, `md`, `lg`) sets the size of the code and its padding
  - `max-height` caps the height of the block, `wrap` breaks long lines, `hide-language` hides the language badge
  - `follow` keeps the block scrolled to the last line of a code that grows (logs, build output) and highlights only the appended lines; the exposed `scrollToBottom()` follows again

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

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

### 🩹 Fixes

- **mcp:** Name Codex, Cline and Zed as the agents without a project MCP config in init ([32752a7f4](https://github.com/LouisMazel/maz-ui/commit/32752a7f4))

### 💅 Refactors

- **nuxt:** Let setupAgents resolve the agents, the rules and the MCP version of the app ([0ce969446](https://github.com/LouisMazel/maz-ui/commit/0ce969446))

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v5.7.0-beta.1 (2026-11-11)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.7.0-beta.0...v5.7.0-beta.1)

### 🚀 Features

- **utils:** Add fuzzy search and string similarity helpers ([b6dc2c8ca](https://github.com/LouisMazel/maz-ui/commit/b6dc2c8ca))

  - `fuzzySearch(items, query, options)` and `createFuzzySearch(items, options)`: tolerant search in a list, by relevance or in the original order (`sort: 'original'`), on several weighted keys, accents and case ignored, with a tolerance to typos (`typoThreshold`)
  - `highlightMatches(text, indexes)` splits a result into highlighted and plain parts
  - `levenshteinDistance`, `getMatchingScore` and `isStringMatching` in `@maz-ui/utils/helpers/stringMatching`
  - `normalizeString` removes the accents of the letters without decomposition (`ø`, `ł`, `đ`, `æ`, `ß`...)

- **translations:** Add the color picker, autocomplete and remove keys ([a85284b09](https://github.com/LouisMazel/maz-ui/commit/a85284b09))

  - `colorPicker.*`: labels of the area, hue, alpha, eyedropper and swatches of `MazColorPicker`
  - `inputAutocomplete.*`: `noResults`, `loading`, `error` and `results` of `MazInputAutocomplete`
  - `aria.remove`: label of the remove buttons (`MazBadge`, `MazInputTags`)

- **icons:** Add git, sidebar and wifi-slash icons ([c1181309d](https://github.com/LouisMazel/maz-ui/commit/c1181309d))

  - New icons: `MazGitBranch`, `MazGitPullRequest`, `MazSidebarLeft`, `MazSidebarLeftCompact`, `MazSidebarLeftHidden`, `MazSidebarRight`, `MazWifiSlash`
  - Available from `@maz-ui/icons/raw/*`, `@maz-ui/icons/static/*`, `@maz-ui/icons/lazy/*` and as `LazyMaz*` exports of the package root

- **themes:** Add the macos, windows and linux presets, the type scale, the glass material and the system colors ([1924acec0](https://github.com/LouisMazel/maz-ui/commit/1924acec0))

  - `macos`, `windows` and `linux` presets: the look of a native desktop app (system fonts, 13px or 14px root font size, platform colors, arrow cursor on the controls), from `@maz-ui/themes/presets` or by name with `getPreset('macos')`
  - `typography` option: the type scale by level (`display`, `title-1` to `title-4`, `body`, `label`, `caption`, `overline`, `code`...), emitted as `--maz-typography-*` variables. The bundled presets ship their own scale
  - `components.glass` option: translucent material of the floating surfaces (`bg`, `border`, `blur`, `saturate`)
  - `systemColors` option: system color keywords by role (`AccentColor`...), applied with `@supports` so the preset color stays the fallback
  - `foundation['interactive-cursor']` token: the cursor of the interactive controls (default `pointer`)
  - Preset colors accept the color keywords (`transparent`, `currentColor`, system colors), `hwb()`, `color-mix()` and `light-dark()`
  - `resolvePreset(preset)`: every color of a preset per mode, as hex and oklch, with `getContrastRatio` and `getColorDistance`

- **vite-plugin:** Add MazUiPurgeCss to remove the unused CSS of maz-ui ([7b32087ec](https://github.com/LouisMazel/maz-ui/commit/7b32087ec))

  New package `@maz-ui/vite-plugin`, released with the other packages of maz-ui. `MazUiPurgeCss()` removes at build time the CSS of the components, plugins, directives and utilities of maz-ui that the app does not use, from the `purge-manifest.json` written by the build of maz-ui.

  Options: `content` (files to scan), `entries` (modules used at runtime), `safelist` and `report`. See https://maz-ui.com/ecosystem/vite-plugin

- **maz-ui:** Add type scale, rich text, glass and container query utilities ([0e88ef7a5](https://github.com/LouisMazel/maz-ui/commit/0e88ef7a5))

  - Type scale: `text-display`, `text-title-1` to `text-title-4`, `text-body-lg`, `text-body`, `text-body-sm`, `text-label`, `text-caption`, `text-overline`, `text-code`, driven by the `typography` of the preset, and the `type-*` variants without the font size
  - `rich-text`, `rich-text-sm` and `rich-text-lg` style raw HTML (Markdown, CMS), `not-rich-text` opts a block out
  - `glass` utility and `bg-glass` / `border-glass` colors, `scrollbar-themed` and `cursor-interactive` utilities, `transparency-reduce:` variant
  - Container query sizes named like the breakpoints (`@tab-m:`, `max-w-lap-s`) in `maz-ui/tailwindcss/theme-containers.css`
  - `padded-container` follows the closest `@container` ancestor, `padded-container-no-p` no longer computes a negative padding
  - New exports: `maz-ui/utilities.css` (the utilities for projects without Tailwind CSS) and `maz-ui/purge-manifest.json` (for `@maz-ui/vite-plugin`)

- **maz-ui:** Add fuzzy search to MazSelect, MazChecklist and MazTable, and MazInputAutocomplete ([bcd91c14e](https://github.com/LouisMazel/maz-ui/commit/bcd91c14e))

  The search of `MazSelect`, `MazChecklist` and `MazTable` tolerates typos and ignores the accents and the case. `MazSelect` and `MazChecklist` sort the results by relevance (the groups of options keep their order), `MazTable` keeps the order of its rows. The search engine is loaded with the search input only.

  New `MazInputAutocomplete`: suggestions from `items` or an async `source(query, { signal })`, debounced and cancelled when the query changes, with `minChars`, `limit` and the highlight of the matches. `Enter` picks the active or the first suggestion. `v-model` holds the text, `v-model:selected` the picked item.

  New `useFuzzySearch(items, query, options)` composable for your own lists. `useStringMatching` keeps its API. See https://maz-ui.com/components/maz-input-autocomplete

- **maz-ui:** Add MazColorPicker, MazIndicator, MazList, MazListItem, MazProgressBar and MazSegmented ([d1abc6f88](https://github.com/LouisMazel/maz-ui/commit/d1abc6f88))

  - `MazColorPicker`: inline or in a popover, saturation area, hue and alpha sliders, `hex`, `rgb` and `hsl` formats, swatches and eyedropper
  - `MazIndicator`: dot or counter attached to a corner of its content (`max`, `pulse`, `overlap`, `position`)
  - `MazList` and `MazListItem`: lists with title, footer and dividers, clickable or collapsible items with `lazy` content
  - `MazProgressBar`: progress bar or meter, with a single value or stacked colored `segments`, and an accessible value text
  - `MazSegmented`: segmented control with icons, configurable in the global config

- **maz-ui:** Rewrite MazInputTags with badges and the sizes of MazInput ([3634cfa6c](https://github.com/LouisMazel/maz-ui/commit/3634cfa6c))

  - The tags are removable `MazBadge` of the size of the field, and the field has the height of a `MazInput` of the same `size`
  - `top-label`, `assistive-text`, `rounded-size` and `id` props
  - `,` adds a tag like `Enter`, comma separated values add several tags, the duplicates are ignored
  - A first `Backspace` in the empty input marks the last tag, a second one removes it
  - There is no floating label any more: `label` is the placeholder and the accessible name of the input, use `top-label` for a visible label
  - The DOM changes: the root wraps the label, the field (`.m-input-tags__field`) and the assistive text

- **maz-ui:** Add the floating variant of MazSidebar ([c276d3549](https://github.com/LouisMazel/maz-ui/commit/c276d3549))

  - `variant="floating"`: an inset and rounded glass panel, without borders
  - Neutral selection, accent-colored icons and plain counts in `MazSidebarMenuButton`
  - Collapsed to icons: hairline separators between the groups and an indicator dot for the badges

- **maz-ui:** Add the container color, a promise to dialog.confirm and improve the components ([c58eae23a](https://github.com/LouisMazel/maz-ui/commit/c58eae23a))

  - `container` neutral color (`MazNeutralColor` type) on `MazBtn`, `MazBtnGroup`, `MazBadge`, `MazLink`, `MazDropdown` and `MazRadioButtons`. `MazPopover` defaults to it, `MazPagination` uses `container` buttons and a `contrast` active page
  - `surface` and `container` stay solid with `pastel`, and use foreground tints on hover
  - `dialog.confirm()` returns a promise, accepts rich `content` and reactive button props
  - `lazy` prop on `MazAccordion`, `MazExpandAnimation` and `MazListItem`: the content is rendered on the first opening
  - `MazBadge`: `removable` with a `remove` event
  - `MazAvatar`: `indicator` prop and slot, `color="auto"` for a stable color per caption
  - `MazTabsBar`: `indicator` per item, a `true` badge renders a dot and `false` hides it. `MazCodeHighlight`: `colorMode` prop (`auto` follows the closest `.dark` ancestor)
  - Titles, labels and hints use the type scale of the theme, `MazMarkdownEditor` previews with `rich-text`, controls use the themable cursor and scroll areas the themed scrollbar

- **nuxt:** Purge the unused CSS of maz-ui and auto-import the new components ([3278e4bd7](https://github.com/LouisMazel/maz-ui/commit/3278e4bd7))

  - `css.purge` (default `true`) adds `MazUiPurgeCss` of `@maz-ui/vite-plugin` to the production builds, with the enabled plugins and directives as entries. Set `false` to disable it, or an object for its options (`safelist`, `entries`) when components are resolved at runtime from strings
  - `css.injectUtilities` (default `false`) injects `maz-ui/utilities.css`
  - Auto-import of `MazInputAutocomplete`, `MazColorPicker`, `MazIndicator`, `MazList`, `MazListItem`, `MazProgressBar`, `MazSegmented` and `useFuzzySearch`

- **mcp:** Show the effective theme colors and review brand colors, type scale and raw icons ([8f4074c9f](https://github.com/LouisMazel/maz-ui/commit/8f4074c9f))

  - `get_theme_tokens` shows the effective colors of the project preset, or of a bundled one with `preset`: every color and step in light and dark, with the WCAG contrasts and what to check. `colors` and `steps` narrow the output
  - New `maz-ui-mcp colors [preset]` command
  - New `get_theme_tokens` topics: `container-queries`, `layout`, `type-scale` and `rich-text`
  - New review rules: `pale-brand-color`, `type-scale`, `arbitrary-font-size`, `multiple-primary-actions` and `raw-icon-tag` (a `@maz-ui/icons/raw` import used as a tag renders nothing)
  - `theme-colors` flags `bg-background` and suggests `surface`
  - More search synonyms, and the `base-font-size` hint points to `noArbitraryPx.baseFontSize` of `@maz-ui/eslint-config`

### 🩹 Fixes

- **maz-ui:** MazInputPhoneNumber applies the v-model set right after mount ([ab5a90025](https://github.com/LouisMazel/maz-ui/commit/ab5a90025))

  The component ignored a v-model value set by the parent right after the mount (data loaded one tick after the render): the value is now compared with the last emitted value instead of a time-based flag.

  Fixes:
  - the country code set by the parent right after the mount is applied, and a stale country code sent back by the parent no longer overrides the country of the phone number
  - the parent can reset the country code (`v-model:country-code` set to `undefined`)
  - `@data` returns the country of the phone number after typing an international number of another country
  - the country of `fetch-country` no longer overrides a country or a phone number set during the request, and still replaces the country of the browser locale
  - the detected country (browser locale or IP address) is only selected when it belongs to `only-countries` / `ignored-countries`
  - the browser locale is resolved to its region (`ca` gave Canada, `ar` Argentina, `be` Belgium, `zh` or `ko` an error)
  - an empty input no longer shows a valid state when the parent does not update the v-model
  - a `null` or `''` v-model is no longer rewritten to `undefined` on mount or on reset
  - an invalid `country-locale` (`''`, `fr_FR`) no longer crashes the render
  - full-width and arabic-indic digits are kept while typing
  - an incomplete phone number emits the typed value instead of an invalid E.164 (`+3306585858`)
  - a valid phone number with an extension set by the parent is no longer rewritten without it

  Improvements:
  - `focus()` and `results` are exposed
  - `aria-invalid` on the inputs, `aria-describedby` linking the phone number input to the assistive text, `aria-live` on the assistive text
  - new `ext` field in the results
  - `country-list-code`, `country-list-name`, `start-icon`, `end-icon` and `loader` slots
  - the list of countries is cached by locale, and built on the client only without `country-locale` (no hydration mismatch of the country names)
  - the focus after selecting a country is cancelled on unmount
  - no more duplicated warning for an unavailable country

- **maz-ui:** Fix MazSwitch accessibility, the autofill of the inputs and dark mode details ([f9b3598dd](https://github.com/LouisMazel/maz-ui/commit/f9b3598dd))

  - `MazSwitch` keeps an `aria-label` attribute, its track is visible in both modes and its disabled state uses the opacity
  - `MazInput` and `MazTextarea` tint the whole field on browser autofill and keep the text color of the theme
  - `MazDatePicker` and `MazSelect` inputs no longer stretch in height
  - Dark mode: `MazLink` lightens on hover, the pastel text of `MazBtn` and `MazBadge` is lighter, the `MazSkeleton` gradient follows the foreground
  - `MazAccordion` applies its `duration`
  - `MazSelectCountry` loads the flags natively when they become visible

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v5.7.0-beta.0 (2026-11-09)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.6.0...v5.7.0-beta.0)

### 🚀 Features

- **utils:** Add the formatRelativeTime and getRelativeTime helpers ([3706c9942](https://github.com/LouisMazel/maz-ui/commit/3706c9942))

  Localized relative time (3 minutes ago, in 2 days, yesterday) built on Intl.RelativeTimeFormat, with a compact form (3 min) from Intl.NumberFormat, configurable unit thresholds, an optional switch to an absolute date and the delay before the text changes.

- **maz-ui:** Add the useRelativeTime composable ([21eabc6d5](https://github.com/LouisMazel/maz-ui/commit/21eabc6d5))

  Reactive localized relative time refreshed with a single timer scheduled at the next change, paused while the page is hidden and never started on the server.

- **nuxt:** Auto-import the useRelativeTime composable ([f636e114c](https://github.com/LouisMazel/maz-ui/commit/f636e114c))

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v5.6.0 (2026-11-08)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.5.0...v5.6.0)

### 🚀 Features

- **mcp:** Serve the docs of each package at its installed version ([e93188c13](https://github.com/LouisMazel/maz-ui/commit/e93188c13))

  - Each installed maz-ui package now serves its own docs, at its installed version: the docs of `@maz-ui/eslint-config` or `@maz-ui/stylelint-config` no longer follow the version of maz-ui.
  - The docs of the packages that are not installed still come from the bundle of @maz-ui/mcp, with a note when the installed version differs.
  - `list_docs` lists every package of the ecosystem, installed or not.
  - An older maz-ui that ships its docs in `docs/` is still read.

- **nuxt:** Read the agent docs from agent-docs and ship its own ([13cd2209b](https://github.com/LouisMazel/maz-ui/commit/13cd2209b))
- **maz-ui:** Ship the agent docs in agent-docs ([2687042b5](https://github.com/LouisMazel/maz-ui/commit/2687042b5))
- **icons:** Ship the agent docs of the package ([b9defd833](https://github.com/LouisMazel/maz-ui/commit/b9defd833))
- **themes:** Ship the agent docs of the package ([5e88e378c](https://github.com/LouisMazel/maz-ui/commit/5e88e378c))
- **translations:** Ship the agent docs of the package ([8360e1f05](https://github.com/LouisMazel/maz-ui/commit/8360e1f05))
- **utils:** Ship the agent docs of the package ([26a85217c](https://github.com/LouisMazel/maz-ui/commit/26a85217c))

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v5.5.0 (2026-11-07)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.4.0...v5.5.0)

### 🚀 Features

- **themes:** Render the theme of the user on the server and follow the theme cookies ([c26bc8cfd](https://github.com/LouisMazel/maz-ui/commit/c26bc8cfd))

  `getThemeHead()` resolves the preset and the color mode of the user from the request (cookies and `Sec-CH-Prefers-Color-Scheme` client hint) and returns the class of `<html>`, the CSS, the `color-scheme` meta and a blocking script, for any SSR or SSG server. See [server rendering](https://maz-ui.com/ecosystem/themes#server-rendering-ssr-and-ssg).

  With the Cookie Store API, a change of the `maz-color-mode` or `maz-preset` cookie (another tab, the server) applies without a reload. The color mode now lives in a single `maz-color-mode` cookie: the saved color mode is reset once.

  Also fixes the color mode when a host toggles the classes (VitePress), with the `buildtime` and `media` strategies, and `useTheme()` sharing its state between SSR requests.

- **translations:** Load the messages before the first render and give every instance its own state ([27b3cc503](https://github.com/LouisMazel/maz-ui/commit/27b3cc503))

  English is now bundled, so the first render (and the server rendering) never shows translation keys. Every `createMazUiTranslations()` has its own locale and messages: a `MazUiProvider` or a server request no longer changes the locale of the whole app. The instance exposes a `ready` promise to wait for the messages of the locale before rendering.

  `setLocaleMessage` no longer prevents the default messages of a locale from loading, the last `setLocale` call wins, and a failed load is retried on the next explicit call.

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

- **utils:** Handle the equal sign and invalid encodings in getCookie ([f5e680306](https://github.com/LouisMazel/maz-ui/commit/f5e680306))
- **nuxt:** Keep the preset and the color mode of the user across reloads ([892e52640](https://github.com/LouisMazel/maz-ui/commit/892e52640))

  A preset switched with `updateTheme()` no longer goes back to the configured one on the second reload, the first paint follows the live system preference, and deleting the `maz-color-mode` cookie restores the configured `colorMode`.

- **maz-ui:** Tint shadow-xs with the shadow color of the preset ([5a8bb955e](https://github.com/LouisMazel/maz-ui/commit/5a8bb955e))
- **maz-ui:** Apply the new messages of MazUiProvider after the mount ([5ed3c94fd](https://github.com/LouisMazel/maz-ui/commit/5ed3c94fd))
- **maz-ui:** Render the panel of MazPopover in the browser only and fix the nested popovers ([638fc7a86](https://github.com/LouisMazel/maz-ui/commit/638fc7a86))

  The panel of `MazPopover` (and so of `MazSelect`, `MazSelectCountry`, `MazDropdown`, `MazDatePicker` and `v-tooltip`) is no longer rendered on the server, which caused hydration mismatches in Nuxt, even when closed. A popover open by default opens right after the hydration.

  With nested popovers (a select inside a dropdown), a click in the inner one keeps the outer one open and Escape closes the last opened one first. The `open` and `close` events are emitted once, the focus trap handles every field and skips the disabled ones, a hover tooltip also shows on keyboard focus, and a disabled popover never shows its panel.

### 📖 Documentation

- **docs:** Document the theme cookies and the server rendering ([726b5fa15](https://github.com/LouisMazel/maz-ui/commit/726b5fa15))
- **docs:** Follow the active preset in the VitePress theme and fix the dead links ([3d52c2ed9](https://github.com/LouisMazel/maz-ui/commit/3d52c2ed9))
- **docs:** Document the loading of the translations, the server rendering and the nested popovers ([be54bd708](https://github.com/LouisMazel/maz-ui/commit/be54bd708))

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

- **@maz-ui/mcp:** Show the color scale mode of the project preset in `get_theme_tokens` ([1777f8781](https://github.com/LouisMazel/maz-ui/commit/1777f8781))

### 🩹 Fixes

- **@maz-ui/mcp:** Label the bundled docs with the maz-ui version they document ([3df0ec36c](https://github.com/LouisMazel/maz-ui/commit/3df0ec36c))
- **maz-ui:** Declarations no longer import @vue/reactivity ([fd6e42c61](https://github.com/LouisMazel/maz-ui/commit/fd6e42c61))
- **@maz-ui/utils:** Declare vue as an optional peer dependency for the types of its helpers ([494987166](https://github.com/LouisMazel/maz-ui/commit/494987166))
- **@maz-ui/icons:** Stop publishing the declarations of the build utilities ([1c56e33d8](https://github.com/LouisMazel/maz-ui/commit/1c56e33d8))
- **@maz-ui/nuxt:** Declare the packages imported by its declarations ([51f1d144e](https://github.com/LouisMazel/maz-ui/commit/51f1d144e))
- **@maz-ui/nuxt:** Warn when the app and the module load two versions of maz-ui ([5d7841682](https://github.com/LouisMazel/maz-ui/commit/5d7841682))
- **lib:** Render the animated components on the server without layout shift ([60d22ac69](https://github.com/LouisMazel/maz-ui/commit/60d22ac69))

  MazAnimatedText, MazAnimatedElement and MazAnimatedCounter render the same markup on the server and on the client, and animate with CSS only: the content keeps its layout on hydration, and the animation starts on the first paint when the element is already in the viewport. With prefers-reduced-motion, the content is shown without animation.

- **lib:** Render the code of MazCodeHighlight on the server ([3f42592ca](https://github.com/LouisMazel/maz-ui/commit/3f42592ca))

  The code is in the server markup as plain text until shiki highlights it, so the block keeps its size on hydration and the code is readable without JavaScript.

- **lib:** Expose MazIcon to screen readers when it has a title ([ff2b9466d](https://github.com/LouisMazel/maz-ui/commit/ff2b9466d))

  An icon with a `title` is no longer hidden with `aria-hidden`: it gets the `img` role and the title as its accessible name.

- **themes:** Raise the contrast of the presets to WCAG AA ([13ae6abef](https://github.com/LouisMazel/maz-ui/commit/13ae6abef))

  The colors of the presets meet the WCAG AA contrast (4.5:1) against their foreground and against the surface, in light and dark mode. `primary`, `accent`, `info`, `destructive` and `muted` are a bit darker in some presets: if you override them, your values are unchanged.

### 📖 Documentation

- **docs:** Document the pnpm option of @maz-ui/eslint-config ([7766bbfa7](https://github.com/LouisMazel/maz-ui/commit/7766bbfa7))
- **docs:** Explain how to keep the maz-ui packages on the same version ([77c79ecdd](https://github.com/LouisMazel/maz-ui/commit/77c79ecdd))
- **nuxt:** List the folio preset ([e952ca789](https://github.com/LouisMazel/maz-ui/commit/e952ca789))
- Document the folio preset ([1ed5002f2](https://github.com/LouisMazel/maz-ui/commit/1ed5002f2))
- Redesign the home page ([fa6cf2407](https://github.com/LouisMazel/maz-ui/commit/fa6cf2407))

  A new home page for Maz-UI v5: every chapter is rendered with a different theme preset, the docs use the new folio preset with self-hosted fonts and the logos take its colors. The components of the docs are resolved on demand with unplugin-vue-components instead of being registered globally.

- **docs:** Document the perceptual color scales and use them on the site ([6e4387cad](https://github.com/LouisMazel/maz-ui/commit/6e4387cad))
- **docs:** Add the primary and info scales to the v5 chapter of the home page ([bb11725a4](https://github.com/LouisMazel/maz-ui/commit/bb11725a4))

### 📦 Build

- **@maz-ui/vite-config:** Only externalize the dependencies of the built package ([7200c437e](https://github.com/LouisMazel/maz-ui/commit/7200c437e))
- **@maz-ui/mcp:** Bundle @maz-ui/node and @maz-ui/utils without declaring them as optional peers ([2443858ef](https://github.com/LouisMazel/maz-ui/commit/2443858ef))
- Load the Node.js types in the root typecheck ([b4bfb923f](https://github.com/LouisMazel/maz-ui/commit/b4bfb923f))

### 💄 Styles

- **nuxt-app:** Format with @antfu/eslint-config v10 ([bab04ccdd](https://github.com/LouisMazel/maz-ui/commit/bab04ccdd))

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v5.3.1-beta.0 (2026-11-06)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.3.0...v5.3.1-beta.0)

### 🩹 Fixes

- **@maz-ui/mcp:** Label the bundled docs with the maz-ui version they document ([3df0ec36c](https://github.com/LouisMazel/maz-ui/commit/3df0ec36c))
- **maz-ui:** Declarations no longer import @vue/reactivity ([fd6e42c61](https://github.com/LouisMazel/maz-ui/commit/fd6e42c61))
- **@maz-ui/utils:** Declare vue as an optional peer dependency for the types of its helpers ([494987166](https://github.com/LouisMazel/maz-ui/commit/494987166))
- **@maz-ui/icons:** Stop publishing the declarations of the build utilities ([1c56e33d8](https://github.com/LouisMazel/maz-ui/commit/1c56e33d8))
- **@maz-ui/nuxt:** Declare the packages imported by its declarations ([51f1d144e](https://github.com/LouisMazel/maz-ui/commit/51f1d144e))
- **@maz-ui/nuxt:** Warn when the app and the module load two versions of maz-ui ([5d7841682](https://github.com/LouisMazel/maz-ui/commit/5d7841682))

### 📖 Documentation

- **docs:** Document the pnpm option of @maz-ui/eslint-config ([7766bbfa7](https://github.com/LouisMazel/maz-ui/commit/7766bbfa7))
- **docs:** Explain how to keep the maz-ui packages on the same version ([77c79ecdd](https://github.com/LouisMazel/maz-ui/commit/77c79ecdd))

### 📦 Build

- **@maz-ui/vite-config:** Only externalize the dependencies of the built package ([7200c437e](https://github.com/LouisMazel/maz-ui/commit/7200c437e))
- **@maz-ui/mcp:** Bundle @maz-ui/node and @maz-ui/utils without declaring them as optional peers ([2443858ef](https://github.com/LouisMazel/maz-ui/commit/2443858ef))
- Load the Node.js types in the root typecheck ([b4bfb923f](https://github.com/LouisMazel/maz-ui/commit/b4bfb923f))

### 💄 Styles

- **nuxt-app:** Format with @antfu/eslint-config v10 ([bab04ccdd](https://github.com/LouisMazel/maz-ui/commit/bab04ccdd))

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v5.3.0 (2026-11-06)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.2.0...v5.3.0)

### 🚀 Features

- **@maz-ui/node:** Load the Claude Code rule only for the files that use maz-ui ([fbca64ec3](https://github.com/LouisMazel/maz-ui/commit/fbca64ec3))

  The generated `.claude/rules/maz-ui.md` now starts with a `paths:` frontmatter listing the workspaces that depend on maz-ui (e.g. `apps/pwa/**/*.{vue,ts,tsx,css,scss}`), so Claude Code loads it when it reads or edits one of these files instead of at every turn. The rule is also cut to its core (about 2.9 KB instead of 6.3 KB); the rest is served on demand by the MCP tools.

  Set `paths: 'all'` or a list of globs in `setupAgents`, `--paths` in `npx @maz-ui/mcp init`, or `mazUi.agents.paths` in Nuxt. Rules generated before are updated, unless you edited them. See [setupAgents](https://maz-ui.com/ecosystem/node/setup-agents).

- **node:** Add marker, versionNote false, legacyMcpPackages and an agents entry to setupAgents ([515233ac0](https://github.com/LouisMazel/maz-ui/commit/515233ac0))

  AgentsTool gets three optional fields, all defaulting to the current behavior: `marker` (header marker, default `Managed by <name>`), `versionNote: false` (no note under the title) and `legacyMcpPackages` (entries of former MCP servers replaced by the entry of the tool).

  The checksum of the generated rules now covers the `paths:` frontmatter, so a hand-edited frontmatter is kept. A checksum of the body alone is still accepted, so rules from published versions and from the previous commit stay recognized.

  In the `auto` scope, workspaces excluded by negated patterns are left out, glob characters of folder names are escaped, and the rule falls back to the globs of the whole project beyond 1000 expanded patterns.

  `@maz-ui/node/agents` exposes setupAgents without consola and figlet.

- **@maz-ui/nuxt:** Stop registering the maz-ui MCP server by default ([eba8f1b24](https://github.com/LouisMazel/maz-ui/commit/eba8f1b24))

  The `agents` option now defaults to `{ rules: false, mcp: false }`: the module writes nothing unless you enable it. Set `agents: { mcp: true }` to register the maz-ui MCP server, or `agents: true` to also write the rules.

### 🩹 Fixes

- **node:** Ignore the quotes of the rule frontmatter in its checksum ([b4f9b43fb](https://github.com/LouisMazel/maz-ui/commit/b4f9b43fb))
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

- **@maz-ui/node:** Start the installed @maz-ui/mcp and keep the rules edited by hand ([1e6a38a74](https://github.com/LouisMazel/maz-ui/commit/1e6a38a74))

  When the project installs `@maz-ui/mcp`, `setupAgents` writes MCP configs that start it through the package manager of the project (`pnpm exec maz-ui-mcp`, `yarn run maz-ui-mcp`, `npx --no-install maz-ui-mcp`...): no download, and the version of the lockfile. Otherwise they run `npx -y @maz-ui/mcp@<version>`, pinned with the new `mcpVersion` option. `mcpServerCommand(rootDir, version)` returns this command.

  Generated rules edited by hand are kept and no longer updated: delete the file, or the `AGENTS.md` section, to get the rules of a new version.

  In a monorepo, the files are written atomically, and the rules or the pinned version of a newer maz-ui are never downgraded by an app with an older one. Packages are now found in the workspaces of `pnpm-workspace.yaml` or of the `workspaces` field of `package.json`.

- **@maz-ui/mcp:** Init starts the installed @maz-ui/mcp or pins its version ([1c3b7222f](https://github.com/LouisMazel/maz-ui/commit/1c3b7222f))

  Install it in the project (`pnpm add -D @maz-ui/mcp`), then run `npx @maz-ui/mcp init`: the MCP configs start the installed version through your package manager, in about a second. Otherwise they run `npx -y @maz-ui/mcp@<version>`, pinned to the version of `init`: with `@latest`, npx queries the registry at every start.

  An existing entry that runs `@maz-ui/mcp@latest` gets the new command and keeps its other fields, a command written by hand is left untouched.

- **@maz-ui/mcp:** Tell the agents which icon format to use for each usage ([2d3a5b34f](https://github.com/LouisMazel/maz-ui/commit/2d3a5b34f))

  `find_icons` and the instructions of the server recommend `@maz-ui/icons/raw` for the icon props, `static` directly in a template and `lazy` only for the icons not visible at first render.

- **agent-docs:** Give the AI agents the icon formats, the plugins to enable and the role of each package ([f8a01a36a](https://github.com/LouisMazel/maz-ui/commit/f8a01a36a))
- **@maz-ui/mcp:** Report the buttons that only show an icon without an accessible name ([f67e9a9ad](https://github.com/LouisMazel/maz-ui/commit/f67e9a9ad))

  The new `icon-button-label` rule of `review_code` warns about a `MazBtn` with only an icon and no `text`, content nor `aria-label`.

- **@maz-ui/nuxt:** Pin the maz-ui MCP server and explain how to start it faster ([f65a0558d](https://github.com/LouisMazel/maz-ui/commit/f65a0558d))

  The `agents` option pins the version of the `@maz-ui/mcp` installed for the app in the MCP configs, and starts it through your package manager when the project root installs it. Its log suggests adding `@maz-ui/mcp` to the dev dependencies of the root, and adding `agents-md` to `agents.targets` when `AGENTS.md` is not written.

- Start the @maz-ui/mcp installed in the project from the Claude Code plugin ([881e24597](https://github.com/LouisMazel/maz-ui/commit/881e24597))
- **@maz-ui/node:** Let setupAgents configure the agents of another tool ([6fa96842b](https://github.com/LouisMazel/maz-ui/commit/6fa96842b))

  `setupAgents` configures maz-ui by default, and now any package that ships an MCP server and rules for AI agents with the new `tool` option (an `AgentsTool`: name, MCP package, bin and arguments) and its rules passed with `agentDocs`. It writes `.claude/rules/<name>.md`, the `<name>` section of `AGENTS.md` and the `<name>` MCP server, with the same guarantees as for maz-ui. Several tools can be set up in the same project: each one only manages its own files, section and server entry.

  `mcpServerCommand`, `installsMcpPackage`, `readManagedVersion` and `isEditedManagedContent` take the tool as last argument, and the `PackageManager` type is exported. Nothing changes for maz-ui.

- **@maz-ui/mcp:** Only register the MCP server with init in a project without maz-ui ([9d660fa5b](https://github.com/LouisMazel/maz-ui/commit/9d660fa5b))

  The rules document the maz-ui components: in a project that only uses @maz-ui/utils or @maz-ui/node, init no longer fails and registers the MCP server, which serves the docs bundled with @maz-ui/mcp. Pass --docs to write the rules anyway.

  The fallback of the tool errors now points to the docs folder in use.

### 🔥 Performance

- **@maz-ui/mcp:** Install a single package and answer the agents right away ([d624b026f](https://github.com/LouisMazel/maz-ui/commit/d624b026f))

  The runtime dependencies are bundled: `npx @maz-ui/mcp` downloads one package of less than 1 MB instead of a hundred, so the first start stays under the start timeout of the agents behind a slow registry. The server answers on start and loads the search index, the Vue compiler and Babel on first use.

### 📖 Documentation

- **docs:** Document the fast start of the MCP server, the monorepos and the icon formats ([96c929315](https://github.com/LouisMazel/maz-ui/commit/96c929315))

### 📦 Build

- **deps:** Publish the internal dependencies with caret ranges ([aa5baf40a](https://github.com/LouisMazel/maz-ui/commit/aa5baf40a))

  `workspace:*` is published as the exact version: a project that installs another version of an internal package (`@maz-ui/utils`...) gets two copies. `workspace:^` is published as `^<version>`, so the package managers deduplicate them.

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v5.2.0-beta.0 (2026-11-01)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.1.1...v5.2.0-beta.0)

### 🚀 Features

- **@maz-ui/node:** Start the installed @maz-ui/mcp and keep the rules edited by hand ([1e6a38a74](https://github.com/LouisMazel/maz-ui/commit/1e6a38a74))

  When the project installs `@maz-ui/mcp`, `setupAgents` writes MCP configs that start it through the package manager of the project (`pnpm exec maz-ui-mcp`, `yarn run maz-ui-mcp`, `npx --no-install maz-ui-mcp`...): no download, and the version of the lockfile. Otherwise they run `npx -y @maz-ui/mcp@<version>`, pinned with the new `mcpVersion` option. `mcpServerCommand(rootDir, version)` returns this command.

  Generated rules edited by hand are kept and no longer updated: delete the file, or the `AGENTS.md` section, to get the rules of a new version.

  In a monorepo, the files are written atomically, and the rules or the pinned version of a newer maz-ui are never downgraded by an app with an older one. Packages are now found in the workspaces of `pnpm-workspace.yaml` or of the `workspaces` field of `package.json`.

- **@maz-ui/mcp:** Init starts the installed @maz-ui/mcp or pins its version ([1c3b7222f](https://github.com/LouisMazel/maz-ui/commit/1c3b7222f))

  Install it in the project (`pnpm add -D @maz-ui/mcp`), then run `npx @maz-ui/mcp init`: the MCP configs start the installed version through your package manager, in about a second. Otherwise they run `npx -y @maz-ui/mcp@<version>`, pinned to the version of `init`: with `@latest`, npx queries the registry at every start.

  An existing entry that runs `@maz-ui/mcp@latest` gets the new command and keeps its other fields, a command written by hand is left untouched.

- **@maz-ui/mcp:** Tell the agents which icon format to use for each usage ([2d3a5b34f](https://github.com/LouisMazel/maz-ui/commit/2d3a5b34f))

  `find_icons` and the instructions of the server recommend `@maz-ui/icons/raw` for the icon props, `static` directly in a template and `lazy` only for the icons not visible at first render.

- **agent-docs:** Give the AI agents the icon formats, the plugins to enable and the role of each package ([f8a01a36a](https://github.com/LouisMazel/maz-ui/commit/f8a01a36a))
- **@maz-ui/mcp:** Report the buttons that only show an icon without an accessible name ([f67e9a9ad](https://github.com/LouisMazel/maz-ui/commit/f67e9a9ad))

  The new `icon-button-label` rule of `review_code` warns about a `MazBtn` with only an icon and no `text`, content nor `aria-label`.

- **@maz-ui/nuxt:** Pin the maz-ui MCP server and explain how to start it faster ([f65a0558d](https://github.com/LouisMazel/maz-ui/commit/f65a0558d))

  The `agents` option pins the version of the `@maz-ui/mcp` installed for the app in the MCP configs, and starts it through your package manager when the project root installs it. Its log suggests adding `@maz-ui/mcp` to the dev dependencies of the root, and adding `agents-md` to `agents.targets` when `AGENTS.md` is not written.

- Start the @maz-ui/mcp installed in the project from the Claude Code plugin ([881e24597](https://github.com/LouisMazel/maz-ui/commit/881e24597))
- **@maz-ui/node:** Let setupAgents configure the agents of another tool ([6fa96842b](https://github.com/LouisMazel/maz-ui/commit/6fa96842b))

  `setupAgents` configures maz-ui by default, and now any package that ships an MCP server and rules for AI agents with the new `tool` option (an `AgentsTool`: name, MCP package, bin and arguments) and its rules passed with `agentDocs`. It writes `.claude/rules/<name>.md`, the `<name>` section of `AGENTS.md` and the `<name>` MCP server, with the same guarantees as for maz-ui. Several tools can be set up in the same project: each one only manages its own files, section and server entry.

  `mcpServerCommand`, `installsMcpPackage`, `readManagedVersion` and `isEditedManagedContent` take the tool as last argument, and the `PackageManager` type is exported. Nothing changes for maz-ui.

- **@maz-ui/mcp:** Only register the MCP server with init in a project without maz-ui ([9d660fa5b](https://github.com/LouisMazel/maz-ui/commit/9d660fa5b))

  The rules document the maz-ui components: in a project that only uses @maz-ui/utils or @maz-ui/node, init no longer fails and registers the MCP server, which serves the docs bundled with @maz-ui/mcp. Pass --docs to write the rules anyway.

  The fallback of the tool errors now points to the docs folder in use.

### 🔥 Performance

- **@maz-ui/mcp:** Install a single package and answer the agents right away ([d624b026f](https://github.com/LouisMazel/maz-ui/commit/d624b026f))

  The runtime dependencies are bundled: `npx @maz-ui/mcp` downloads one package of less than 1 MB instead of a hundred, so the first start stays under the start timeout of the agents behind a slow registry. The server answers on start and loads the search index, the Vue compiler and Babel on first use.

### 📖 Documentation

- **docs:** Document the fast start of the MCP server, the monorepos and the icon formats ([96c929315](https://github.com/LouisMazel/maz-ui/commit/96c929315))

### 📦 Build

- **deps:** Publish the internal dependencies with caret ranges ([4994c255c](https://github.com/LouisMazel/maz-ui/commit/4994c255c))

  `workspace:*` is published as the exact version: a project that installs another version of an internal package (`@maz-ui/utils`...) gets two copies. `workspace:^` is published as `^<version>`, so the package managers deduplicate them.

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v5.1.1 (2026-10-28)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.1.0...v5.1.1)

### 🩹 Fixes

- **@maz-ui/mcp:** Explain that an HTML attribute with a prop counterpart is only forwarded ([e8720bc5e](https://github.com/LouisMazel/maz-ui/commit/e8720bc5e))

  `<MazInput autofocus />` is no longer reported as an unknown prop: the review says that `autofocus` only reaches the HTML element and suggests `auto-focus`, the prop the component handles.

- **@maz-ui/mcp:** Leave clickable cards and empty hit areas out of prefer-maz-component ([66a447ecf](https://github.com/LouisMazel/maz-ui/commit/66a447ecf))
- **maz-ui:** Buttons inside the components no longer take the padding and background of their parent ([c3305a6f9](https://github.com/LouisMazel/maz-ui/commit/c3305a6f9))

  The reset of the components gave their buttons the padding and the background of their parent (`inherit`): a `MazLink` rendered as a button inside a padded card grew by the padding of the card. Buttons now start with no padding and a transparent background, like the Tailwind preflight.

- **maz-ui:** MazLink - keep the aria-label when it renders a button ([6e9fb017b](https://github.com/LouisMazel/maz-ui/commit/6e9fb017b))

  Without `to` nor `href`, `MazLink` renders a `<button>`: its `aria-label` prop was dropped, it is now set on the button.

- **maz-ui:** MazSlider - keep the decimals of the step when dragging ([f76aa221d](https://github.com/LouisMazel/maz-ui/commit/f76aa221d))

  With a decimal `step` (`:step="0.1"`), a drag rounded the value to an integer before snapping it to the step. The drag and the keyboard now snap to the step, without float noise (`1.3`, not `1.3000000000000003`).

- **maz-ui:** MazDialogConfirm - apply hideAcceptButton and hideRejectButton of the shared data ([548ffa7c4](https://github.com/LouisMazel/maz-ui/commit/548ffa7c4))

  `hideAcceptButton` and `hideRejectButton` set in `useMazDialogConfirm().data` were ignored when the props were not set on the component. The props now override the shared data only when they are set, and their documentation gives the real default (`false`).

### 📖 Documentation

- **docs:** Document the buttons that prefer-maz-component leaves alone ([c47ce5b40](https://github.com/LouisMazel/maz-ui/commit/c47ce5b40))
- **docs:** Fix the examples of the icons and dialog pages ([36f3fcb8c](https://github.com/LouisMazel/maz-ui/commit/36f3fcb8c))

  The icons examples use theme colors and existing icons, and explain the names of lazy icons; the dialog examples use the `accept` button type and deep imports.

### ❤️ Contributors

- LouisMazel <me@loicmazuel.com>

## v5.1.0 (2026-10-27)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.0.0...v5.1.0)

### 🚀 Features

- **@maz-ui/node:** Add setupAgents to configure the AI coding agents of a project ([4afa9701f](https://github.com/LouisMazel/maz-ui/commit/4afa9701f))

  `setupAgents({ rootDir })` writes the maz-ui rules of the installed version for Claude Code (`.claude/rules/maz-ui.md`) and `AGENTS.md` (a delimited section), and registers the maz-ui MCP server in `.mcp.json`, `.cursor/mcp.json` and `.vscode/mcp.json`.

  It only touches the files and sections it owns, keeps the formatting and comments of the config files, and supports the `targets`, `mcp`, `dryRun` and `remove` options. `detectAgentTargets(rootDir)` lists the agents configured in a project.

- **maz-ui:** Ship the documentation of the installed version for AI agents ([26daaa7e1](https://github.com/LouisMazel/maz-ui/commit/26daaa7e1))

  Each release now contains `node_modules/maz-ui/docs`: the documentation of this version written for AI coding agents (guides, every component with its full API, composables, directives, helpers, Tailwind theme tokens, icon names), indexed in `README.md`, with the maz-ui rules in `rules.md`.

  Agents read the docs of your version instead of their training data. Run `npx @maz-ui/mcp init` to point them to it.

- **@maz-ui/mcp:** Search by need, component APIs, icons, theme tokens and code review for AI agents ([feedfb4e3](https://github.com/LouisMazel/maz-ui/commit/feedfb4e3))

  The server provides the tools `search_docs` (find what maz-ui provides for a need described in plain words), `get_component_api` (props with accepted values, `v-model`, events, slots), `find_icons`, `get_theme_tokens` (every Tailwind class and CSS variable of the theme), `get_doc`, `list_docs`, `get_setup_guide` and `review_code`, and the prompts `build`, `audit` and `setup`.

  It serves the docs of the maz-ui version installed in the project (`node_modules/maz-ui/docs`), and falls back on its bundled docs.

  The package is also a CLI: `npx @maz-ui/mcp init` configures the AI agents of a project, `npx @maz-ui/mcp review "src/**/*.vue"` reviews files against maz-ui (unknown props or values, unknown icons, native elements, duplicated libraries, default Tailwind palette, `maz:` prefix...) and fails on errors in CI.

- **@maz-ui/node:** Add the rules option to setupAgents to only register the MCP server ([9cd7578b6](https://github.com/LouisMazel/maz-ui/commit/9cd7578b6))

  `setupAgents({ rootDir, rules: false })` registers the maz-ui MCP server without writing the Claude Code rule nor the `AGENTS.md` section, and works even when the installed maz-ui does not ship the agent docs.

- **@maz-ui/mcp:** Add the --no-rules option to init to only register the MCP server ([574b3dd60](https://github.com/LouisMazel/maz-ui/commit/574b3dd60))

  `npx @maz-ui/mcp init --no-rules` adds the `maz-ui` server to the MCP config of the agents without writing any rule file: the instructions of the server already give the maz-ui rules to the agents.

- **@maz-ui/nuxt:** Connect the AI coding agents of the project to the maz-ui MCP server ([d64d740e0](https://github.com/LouisMazel/maz-ui/commit/d64d740e0))

  In development, the module registers the maz-ui MCP server in the MCP config of the agents detected in the project (`.mcp.json`, `.cursor/mcp.json`, `.vscode/mcp.json`), so they get the docs and rules of the installed maz-ui. It writes nothing when no agent is detected and never overwrites the files you own.

  Also write the rule files (`.claude/rules/maz-ui.md`, an `AGENTS.md` section) with `mazUi.agents: { rules: true }`, choose the agents with `mazUi.agents: { targets: ['claude', 'cursor'] }`, or disable it with `mazUi.agents: false`.

- Add the maz-ui plugin for Claude Code ([aae5c065c](https://github.com/LouisMazel/maz-ui/commit/aae5c065c))

  Install it with `/plugin marketplace add LouisMazel/maz-ui` then `/plugin install maz-ui@maz-ui`: it adds a `maz-ui` skill, the maz-ui MCP server and a hook that reviews every Vue, TypeScript and CSS file Claude edits against the installed maz-ui, without writing anything in your projects.

- **@maz-ui/mcp:** Read the Tailwind theme and the preset of the project ([010a50d8c](https://github.com/LouisMazel/maz-ui/commit/010a50d8c))

### 🩹 Fixes

- **maz-ui:** MazDrawer - keep the header visible on mobile when the content is taller than the screen ([a0a7a3bd7](https://github.com/LouisMazel/maz-ui/commit/a0a7a3bd7))

  On mobile the side drawer is aligned to the bottom of the backdrop and had only a min-height (100vh), so a long content pushed the header and its close button above the top of the screen (and 100vh is taller than the visible area on iOS Safari). The panel is now bounded to the viewport and its body scrolls.

- **maz-ui:** Expose the theme-spacing.css and theme-components.css Tailwind entries ([975d2632f](https://github.com/LouisMazel/maz-ui/commit/975d2632f))

  Import them individually like the other theme modules: `@import 'maz-ui/tailwindcss/theme-spacing.css'` and `@import 'maz-ui/tailwindcss/theme-components.css'`.

- **@maz-ui/node:** Find maz-ui and its version in the apps of a monorepo ([c61107e95](https://github.com/LouisMazel/maz-ui/commit/c61107e95))
- **@maz-ui/nuxt:** Write the AI agents files at the root of the workspace ([9f8bda1da](https://github.com/LouisMazel/maz-ui/commit/9f8bda1da))
- **agent-docs:** Document forwarded models, dynamic slots and handled attributes ([da009c3a3](https://github.com/LouisMazel/maz-ui/commit/da009c3a3))
- **@maz-ui/mcp:** Reduce the noise of the search and of the code review ([b788b393b](https://github.com/LouisMazel/maz-ui/commit/b788b393b))
- **@maz-ui/mcp:** Read the reason of an ignore comment and show absolute paths outside the project ([eb83caf52](https://github.com/LouisMazel/maz-ui/commit/eb83caf52))

### 📖 Documentation

- **maz-ui:** Fix the documentation links of MazDropzone and MazInputPrice props ([6cf6d5196](https://github.com/LouisMazel/maz-ui/commit/6cf6d5196))
- **docs:** Fix broken links and use plain Tailwind classes in the code examples ([4adb6635c](https://github.com/LouisMazel/maz-ui/commit/4adb6635c))

  The code examples use plain Tailwind classes (`bg-surface`, `text-muted`...) instead of the internal `maz:` prefix of the documentation site.

  The links to the moved pages (themes, translations, icons, nuxt, mcp) now work on maz-ui.com, and the resolvers guide imports `useTheme` from `@maz-ui/themes`.

- **docs:** Generate the components API tables from their TypeScript types and publish llms.txt ([37a472b80](https://github.com/LouisMazel/maz-ui/commit/37a472b80))

  The API tables of the component pages list every prop, including the inherited ones that were missing (MazSelect, MazDialog, MazBottomSheet, MazSidebar parts...).

  maz-ui.com also publishes `llms.txt`, `llms-full.txt` and the markdown version of each page (`/components/maz-btn.md`).

- **docs:** Document the Tailwind theme integration and the AI agents setup ([a84f86fdc](https://github.com/LouisMazel/maz-ui/commit/a84f86fdc))

  The Tailwind guide covers every theme token (colors, radius, shadows, spacing, breakpoints, typography, utilities, dark variant) and how to extend the theme with your own colors, fonts, animations, variants and container width.

  The new AI agents guide explains the rules, the version-matched docs, the MCP server, the Claude Code plugin and the code review in CI.

- Describe the AI agents tooling in the readme and the contributor guide ([d37244a97](https://github.com/LouisMazel/maz-ui/commit/d37244a97))
- **docs:** Give a precise description to every page read by the AI agents ([ec687c803](https://github.com/LouisMazel/maz-ui/commit/ec687c803))
- **maz-ui:** Fix the description of the padding prop of MazBtn ([9d87dde4d](https://github.com/LouisMazel/maz-ui/commit/9d87dde4d))
- **docs:** Explain how the project theme combines with the maz-ui theme ([317fafa2d](https://github.com/LouisMazel/maz-ui/commit/317fafa2d))
- **docs:** Document the review hook and the reason of an ignore comment ([159f7ab4d](https://github.com/LouisMazel/maz-ui/commit/159f7ab4d))

### 📦 Build

- **agent-docs:** Add the generator of the maz-ui documentation for AI agents ([d20aa38e6](https://github.com/LouisMazel/maz-ui/commit/d20aa38e6))
- **cli:** Generate the components API tables with agent-docs ([eb86900a0](https://github.com/LouisMazel/maz-ui/commit/eb86900a0))
- **agent-docs:** Set the released version in the bundled docs after the bump ([f98e43e34](https://github.com/LouisMazel/maz-ui/commit/f98e43e34))

### 🧪 Tests

- **maz-ui:** MazDrawer - expect the canonical size-full class ([6bd77d44a](https://github.com/LouisMazel/maz-ui/commit/6bd77d44a))

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v5.1.0-beta.2 (2026-10-27)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.1.0-beta.1...v5.1.0-beta.2)

### 🩹 Fixes

- **@maz-ui/mcp:** Read the reason of an ignore comment and show absolute paths outside the project ([eb83caf52](https://github.com/LouisMazel/maz-ui/commit/eb83caf52))

### 📖 Documentation

- **docs:** Document the review hook and the reason of an ignore comment ([159f7ab4d](https://github.com/LouisMazel/maz-ui/commit/159f7ab4d))

### 📦 Build

- **agent-docs:** Set the released version in the bundled docs after the bump ([f98e43e34](https://github.com/LouisMazel/maz-ui/commit/f98e43e34))

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v5.1.0-beta.1 (2026-10-27)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.1.0-beta.0...v5.1.0-beta.1)

### 🚀 Features

- **@maz-ui/mcp:** Read the Tailwind theme and the preset of the project ([010a50d8c](https://github.com/LouisMazel/maz-ui/commit/010a50d8c))

### 🩹 Fixes

- **@maz-ui/node:** Find maz-ui and its version in the apps of a monorepo ([c61107e95](https://github.com/LouisMazel/maz-ui/commit/c61107e95))
- **@maz-ui/nuxt:** Write the AI agents files at the root of the workspace ([9f8bda1da](https://github.com/LouisMazel/maz-ui/commit/9f8bda1da))
- **agent-docs:** Document forwarded models, dynamic slots and handled attributes ([da009c3a3](https://github.com/LouisMazel/maz-ui/commit/da009c3a3))
- **@maz-ui/mcp:** Reduce the noise of the search and of the code review ([b788b393b](https://github.com/LouisMazel/maz-ui/commit/b788b393b))

### 📖 Documentation

- **docs:** Give a precise description to every page read by the AI agents ([ec687c803](https://github.com/LouisMazel/maz-ui/commit/ec687c803))
- **maz-ui:** Fix the description of the padding prop of MazBtn ([9d87dde4d](https://github.com/LouisMazel/maz-ui/commit/9d87dde4d))
- **docs:** Explain how the project theme combines with the maz-ui theme ([317fafa2d](https://github.com/LouisMazel/maz-ui/commit/317fafa2d))

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v5.1.0-beta.0 (2026-10-27)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.0.1-beta.0...v5.1.0-beta.0)

### 🚀 Features

- **@maz-ui/node:** Add setupAgents to configure the AI coding agents of a project ([4afa9701f](https://github.com/LouisMazel/maz-ui/commit/4afa9701f))

  `setupAgents({ rootDir })` writes the maz-ui rules of the installed version for Claude Code (`.claude/rules/maz-ui.md`) and `AGENTS.md` (a delimited section), and registers the maz-ui MCP server in `.mcp.json`, `.cursor/mcp.json` and `.vscode/mcp.json`.

  It only touches the files and sections it owns, keeps the formatting and comments of the config files, and supports the `targets`, `mcp`, `dryRun` and `remove` options. `detectAgentTargets(rootDir)` lists the agents configured in a project.

- **maz-ui:** Ship the documentation of the installed version for AI agents ([26daaa7e1](https://github.com/LouisMazel/maz-ui/commit/26daaa7e1))

  Each release now contains `node_modules/maz-ui/docs`: the documentation of this version written for AI coding agents (guides, every component with its full API, composables, directives, helpers, Tailwind theme tokens, icon names), indexed in `README.md`, with the maz-ui rules in `rules.md`.

  Agents read the docs of your version instead of their training data. Run `npx @maz-ui/mcp init` to point them to it.

- **@maz-ui/mcp:** Search by need, component APIs, icons, theme tokens and code review for AI agents ([feedfb4e3](https://github.com/LouisMazel/maz-ui/commit/feedfb4e3))

  The server provides the tools `search_docs` (find what maz-ui provides for a need described in plain words), `get_component_api` (props with accepted values, `v-model`, events, slots), `find_icons`, `get_theme_tokens` (every Tailwind class and CSS variable of the theme), `get_doc`, `list_docs`, `get_setup_guide` and `review_code`, and the prompts `build`, `audit` and `setup`.

  It serves the docs of the maz-ui version installed in the project (`node_modules/maz-ui/docs`), and falls back on its bundled docs.

  The package is also a CLI: `npx @maz-ui/mcp init` configures the AI agents of a project, `npx @maz-ui/mcp review "src/**/*.vue"` reviews files against maz-ui (unknown props or values, unknown icons, native elements, duplicated libraries, default Tailwind palette, `maz:` prefix...) and fails on errors in CI.

- **@maz-ui/node:** Add the rules option to setupAgents to only register the MCP server ([9cd7578b6](https://github.com/LouisMazel/maz-ui/commit/9cd7578b6))

  `setupAgents({ rootDir, rules: false })` registers the maz-ui MCP server without writing the Claude Code rule nor the `AGENTS.md` section, and works even when the installed maz-ui does not ship the agent docs.

- **@maz-ui/mcp:** Add the --no-rules option to init to only register the MCP server ([574b3dd60](https://github.com/LouisMazel/maz-ui/commit/574b3dd60))

  `npx @maz-ui/mcp init --no-rules` adds the `maz-ui` server to the MCP config of the agents without writing any rule file: the instructions of the server already give the maz-ui rules to the agents.

- **@maz-ui/nuxt:** Connect the AI coding agents of the project to the maz-ui MCP server ([d64d740e0](https://github.com/LouisMazel/maz-ui/commit/d64d740e0))

  In development, the module registers the maz-ui MCP server in the MCP config of the agents detected in the project (`.mcp.json`, `.cursor/mcp.json`, `.vscode/mcp.json`), so they get the docs and rules of the installed maz-ui. It writes nothing when no agent is detected and never overwrites the files you own.

  Also write the rule files (`.claude/rules/maz-ui.md`, an `AGENTS.md` section) with `mazUi.agents: { rules: true }`, choose the agents with `mazUi.agents: { targets: ['claude', 'cursor'] }`, or disable it with `mazUi.agents: false`.

- Add the maz-ui plugin for Claude Code ([aae5c065c](https://github.com/LouisMazel/maz-ui/commit/aae5c065c))

  Install it with `/plugin marketplace add LouisMazel/maz-ui` then `/plugin install maz-ui@maz-ui`: it adds a `maz-ui` skill, the maz-ui MCP server and a hook that reviews every Vue, TypeScript and CSS file Claude edits against the installed maz-ui, without writing anything in your projects.

### 🩹 Fixes

- **maz-ui:** Expose the theme-spacing.css and theme-components.css Tailwind entries ([975d2632f](https://github.com/LouisMazel/maz-ui/commit/975d2632f))

  Import them individually like the other theme modules: `@import 'maz-ui/tailwindcss/theme-spacing.css'` and `@import 'maz-ui/tailwindcss/theme-components.css'`.

### 📖 Documentation

- **maz-ui:** Fix the documentation links of MazDropzone and MazInputPrice props ([6cf6d5196](https://github.com/LouisMazel/maz-ui/commit/6cf6d5196))
- **docs:** Fix broken links and use plain Tailwind classes in the code examples ([4adb6635c](https://github.com/LouisMazel/maz-ui/commit/4adb6635c))

  The code examples use plain Tailwind classes (`bg-surface`, `text-muted`...) instead of the internal `maz:` prefix of the documentation site.

  The links to the moved pages (themes, translations, icons, nuxt, mcp) now work on maz-ui.com, and the resolvers guide imports `useTheme` from `@maz-ui/themes`.

- **docs:** Generate the components API tables from their TypeScript types and publish llms.txt ([37a472b80](https://github.com/LouisMazel/maz-ui/commit/37a472b80))

  The API tables of the component pages list every prop, including the inherited ones that were missing (MazSelect, MazDialog, MazBottomSheet, MazSidebar parts...).

  maz-ui.com also publishes `llms.txt`, `llms-full.txt` and the markdown version of each page (`/components/maz-btn.md`).

- **docs:** Document the Tailwind theme integration and the AI agents setup ([a84f86fdc](https://github.com/LouisMazel/maz-ui/commit/a84f86fdc))

  The Tailwind guide covers every theme token (colors, radius, shadows, spacing, breakpoints, typography, utilities, dark variant) and how to extend the theme with your own colors, fonts, animations, variants and container width.

  The new AI agents guide explains the rules, the version-matched docs, the MCP server, the Claude Code plugin and the code review in CI.

- Describe the AI agents tooling in the readme and the contributor guide ([d37244a97](https://github.com/LouisMazel/maz-ui/commit/d37244a97))

### 📦 Build

- **agent-docs:** Add the generator of the maz-ui documentation for AI agents ([d20aa38e6](https://github.com/LouisMazel/maz-ui/commit/d20aa38e6))
- **cli:** Generate the components API tables with agent-docs ([eb86900a0](https://github.com/LouisMazel/maz-ui/commit/eb86900a0))

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v5.0.1-beta.0 (2026-10-27)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.0.0...v5.0.1-beta.0)

### 🩹 Fixes

- **maz-ui:** MazDrawer - keep the header visible on mobile when the content is taller than the screen ([a0a7a3bd7](https://github.com/LouisMazel/maz-ui/commit/a0a7a3bd7))

  On mobile the side drawer is aligned to the bottom of the backdrop and had only a min-height (100vh), so a long content pushed the header and its close button above the top of the screen (and 100vh is taller than the visible area on iOS Safari). The panel is now bounded to the viewport and its body scrolls.

### 🧪 Tests

- **maz-ui:** MazDrawer - expect the canonical size-full class ([6bd77d44a](https://github.com/LouisMazel/maz-ui/commit/6bd77d44a))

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
- **@maz-ui/eslint-config:** Add maz/tailwind-no-arbitrary-px rule and maz plugin ([7aba9ace](https://github.com/LouisMazel/maz-ui/commit/7aba9ace))

  Ships a new ESLint plugin under the `maz/*` namespace, starting with `maz/tailwind-no-arbitrary-px` which forbids `px` units inside Tailwind arbitrary value classes (`w-[16px]`, `[gap:24px]`, …) and autofixes them to `rem` (or `em`).
  The plugin and rule are registered automatically when `tailwindcss` is enabled in `defineConfig`. Configure via the `tailwindcss.noArbitraryPx` shortcut or via a standard ESLint `rules` override:

  ```ts
  defineConfig({
    tailwindcss: {
      preset: 'recommended',
      noArbitraryPx: { baseFontSize: 16, unit: 'rem', severity: 'error' },
    },
  })
  ```

  `mazPlugin` is also exported for users who want to wire the rule manually without enabling the full Tailwind preset.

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

- **maz-ui:** Improve MazSidebar ([d7e88ece](https://github.com/LouisMazel/maz-ui/commit/d7e88ece))
- **maz-ui:** MazSidebar - close/open persistent ([#1581](https://github.com/LouisMazel/maz-ui/pull/1581))

  - feat(maz-ui): MazSidebar - close/open persistent
  - test(maz-ui): improve coverage for MazSidebar persistence and MazCheckbox keyboard handler

- **maz-ui:** MazSidebar - close/open persistent on SSR ([cde8b931](https://github.com/LouisMazel/maz-ui/commit/cde8b931))
- Move cookie utils from themes to utils ([62766a6e](https://github.com/LouisMazel/maz-ui/commit/62766a6e))
- **docs:** Ecosystem documentations ([#1582](https://github.com/LouisMazel/maz-ui/pull/1582))
- **maz-ui:** MazSidebar - add 'hover' collapsible mode ([#1586](https://github.com/LouisMazel/maz-ui/pull/1586))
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
- **@maz-ui/node:** ExecPromise - add timeout option ([0de1d620](https://github.com/LouisMazel/maz-ui/commit/0de1d620))

  Pass a `timeout` (in milliseconds) to abort a command once it exceeds the given duration: the process is killed and the promise rejects with a `timed out after <ms>ms` error. No timeout is applied by default.

- **@maz-ui/node:** ExecPromise - support env, maxBuffer, killSignal, shell and signal options ([4d694a9d](https://github.com/LouisMazel/maz-ui/commit/4d694a9d))

  New options forwarded to the command:
  - `env`: extra environment variables, merged on top of `process.env`
  - `maxBuffer`: max bytes on stdout/stderr before the command is killed (default 1 MiB)
  - `killSignal`: signal used to kill the command on timeout/abort (default SIGTERM)
  - `shell`: shell used to run the command
  - `signal`: an `AbortSignal` to cancel the command
    The options type is now exported as `ExecPromiseOptions`.

- **maz-ui:** MazBtn - now you can choose the color of the button text label ([20d0699e](https://github.com/LouisMazel/maz-ui/commit/20d0699e))
- **maz-ui:** MazDropdown - add prepend and append slots, items-size ([10f87686](https://github.com/LouisMazel/maz-ui/commit/10f87686))
- **maz-ui:** MazAvatar - support size keywords, fix size scale and rework initials ([19f403e3](https://github.com/LouisMazel/maz-ui/commit/19f403e3))

  The `size` prop now accepts `MazSize` keywords in addition to CSS units: `mini` (24px), `xs` (32px), `sm` (40px), `md` (48px), `lg` (56px), `xl` (64px).
  CSS unit sizes now render at their real value: `size="2rem"` produces a 32px avatar (it was 3x too large before).
  Caption initials are now clearer:
  - single word: the first `letter-count` characters (`admin` with `letter-count="3"` gives `ADM`)
  - multiple words: the first letter of the first `letter-count` words (`Louis Mazel` gives `LM`)
    `letter-count` now defaults to `2` and initials are always uppercased.

- **maz-ui:** MazAnimatedElement - respect prefers-reduced-motion ([cefd1a98](https://github.com/LouisMazel/maz-ui/commit/cefd1a98))

  When `prefers-reduced-motion: reduce` is set, the element is now shown immediately without playing the intersection animation.

- **maz-ui:** MazContainer - add contentClass prop ([c648fb6a](https://github.com/LouisMazel/maz-ui/commit/c648fb6a))

  New `content-class` prop to pass custom classes to the inner content wrapper.

- **@maz-ui/upgrade:** MazAvatar - auto-multiply static size units by 3 ([6763fb25](https://github.com/LouisMazel/maz-ui/commit/6763fb25))

  The upgrade tool now rewrites `MazAvatar` static `size` values to match the v5 scale fix: a CSS-unit `size` no longer renders 3x too large, so the codemod multiplies the value by 3 to preserve the exact render (`size="2rem"` becomes `size="6rem"`). Every CSS unit is supported. `MazSize` keywords are left as-is, and bound `:size` expressions are reported as a warning for manual review.

- **maz-ui:** UseFormField - make ref option reactive and accept raw HTMLElement ([3ae99b94](https://github.com/LouisMazel/maz-ui/commit/3ae99b94))

  The `ref` option of `useFormField` is now reactive: a field rendered with `v-if` attaches its blur listeners automatically once it appears in the DOM, and removes them when unmounted. You can also pass a raw `HTMLElement` (e.g. `document.querySelector('input')`) in addition to a `Ref` or template ref.

- **maz-ui:** MazTabsBar - standalone usage, size, rounded-size and active color ([f0a3b95d](https://github.com/LouisMazel/maz-ui/commit/f0a3b95d))

  `MazTabsBar` can now be used on its own, without `MazTabs`, as a standalone switcher with its own `v-model`. The model returns the selected tab index (1-based), or the item `value` when you provide one - declare your items `as const` to get a strict union type for the model and the `@update:model-value` event.
  Each tab is now rendered as a `MazBtn`, so you can set the `size` (`mini` to `xl`) and the `rounded-size` (`none` to `full`) of the bar, and pick the active tab `color`. These props work on `MazTabsBar`, on `MazTabs` (which forwards them to the bar), or globally via the `defaults` config. Each item also accepts `MazBtn` props (icons, `outlined`, `pastel`, etc.).
  Badges are still supported, and there is no breaking change.

- **maz-ui:** MazTabsBar - add standalone prop to detach from a parent MazTabs ([e09eb458](https://github.com/LouisMazel/maz-ui/commit/e09eb458))

  Add a `standalone` prop to `MazTabsBar`. When set, the tabs bar ignores any surrounding `MazTabs` - its selection, `size`, `rounded-size` and `color` are no longer inherited - and is driven only by its own `v-model`. Use it for an independent switcher nested inside a page already wrapped by `MazTabs` (e.g. `<MazTabsBar v-model="selected" :items="items" standalone />`).

- **maz-ui:** MazTable - add min-width to header items and animated rows ([00ff7f48](https://github.com/LouisMazel/maz-ui/commit/00ff7f48))
- **maz-ui:** UseDrag - add pointer drag gesture composable ([dfbf71c0](https://github.com/LouisMazel/maz-ui/commit/dfbf71c0))

  Adds the `useDrag` composable to track a pointer drag gesture (touch, mouse and pen) in real time. It exposes the live `isDragging`, `offsetX`, `offsetY`, `distance` and `direction`, plus `onStart` / `onMove` / `onEnd` callbacks, with axis locking, a distance threshold and pointer-type filtering.

  ```ts
  const handle = ref()
  const { offsetY, isDragging } = useDrag(handle, {
    axis: 'y',
    onEnd: ({ offsetY }) => {
      if (offsetY > 120)
        close()
    },
  })
  ```

- **@maz-ui/nuxt:** Register useDrag composable for auto-import ([073c0e9b](https://github.com/LouisMazel/maz-ui/commit/073c0e9b))
- **maz-ui:** MazBottomSheet - add max-width, header, footer, slots and swipe-to-close ([e663c47e](https://github.com/LouisMazel/maz-ui/commit/e663c47e))

  `MazBottomSheet` now supports a `max-width` (constrained and centered on desktop, full-width on mobile), a real header with an optional `icon`, a `title` and a close button, and a `footer`. The `header`, `icon`, `title` and `footer` parts are all replaceable through slots.

  ```vue
  <MazBottomSheet v-model="open" title="Title" icon="/bell.svg" max-width="40rem">
    Your content
    <template #footer="{ close }">
      <MazBtn @click="close">Confirm</MazBtn>
    </template>
  </MazBottomSheet>
  ```

- **maz-ui:** MazTextarea - add size and minRows props ([c7092dca](https://github.com/LouisMazel/maz-ui/commit/c7092dca))

  `MazTextarea` gains a `size` prop (`mini`, `xs`, `sm`, `md`, `lg`, `xl`, mirroring MazInput sizes) that controls the padding and text size, and a `minRows` prop to set the initial/minimum height. Combine them, e.g. `size="md" :min-rows="1"`, to match a regular input height.

- **@maz-ui/upgrade:** Add MazPullToRefresh on-click to on-refresh codemod ([6553dbdd](https://github.com/LouisMazel/maz-ui/commit/6553dbdd))

  The upgrade tool now rewrites the `MazPullToRefresh` callback prop, renaming `on-click`/`onClick` (bound or static, kebab-case or camelCase) to `on-refresh`/`onRefresh`. The rewrite is scoped to `<MazPullToRefresh>` tags, so native click handlers and the `onClick` prop of other components are left untouched.

- **maz-ui:** Export global config types from plugins ([8f997dc8](https://github.com/LouisMazel/maz-ui/commit/8f997dc8))

  The types `GlobalizableProps`, `MazComponentName` and `MazUiDefaultsOptions` are now exported from the package entry, so you can type the `MazUi` global config and component defaults directly.

- **@maz-ui/translations:** Add aria namespace for accessible labels ([544bfb14](https://github.com/LouisMazel/maz-ui/commit/544bfb14))

  New `aria.*` keys (close, increment, decrement, character, value) used to translate component accessibility labels.

- **maz-ui:** Add topLabel prop to MazSelect ([72d817a9](https://github.com/LouisMazel/maz-ui/commit/72d817a9))

  `MazSelect` now accepts a `topLabel` prop to display a fixed label above the field, like the other input components.

- **@maz-ui/vite-config:** Add VitePreNestedCss plugin ([0c7288da](https://github.com/LouisMazel/maz-ui/commit/0c7288da))

  Flattens postcss-nested `&-child` concatenation in SFC `<style>` blocks before `@tailwindcss/vite` runs, so consumers loading maz-ui raw sources (via the `monorepo:dev` condition) get valid native CSS nesting that lightningcss accepts.

- **maz-ui:** Add row virtualization to MazTable ([3ab13744](https://github.com/LouisMazel/maz-ui/commit/3ab13744))

  Enable `virtualized` to render only the rows inside the viewport (plus an overscan) instead of every row, keeping the table fast with thousands of rows.

  ```vue
  <MazTable virtualized max-height="400px" :estimated-row-height="38" :headers="headers" :rows="rows" />
  ```

  `max-height` is required to bound the scroll viewport. It only applies to `rows` mode and is ignored when `animated-rows` is enabled or a custom default slot is provided. `@tanstack/vue-virtual` is loaded on demand, so pages that never virtualize a table never ship it.

- **maz-ui:** Support any Standard Schema library in useFormValidator ([a5586aaa](https://github.com/LouisMazel/maz-ui/commit/a5586aaa))

  useFormValidator and useFormField now validate fields through the Standard
  Schema interface instead of Valibot APIs, so Valibot, Zod, ArkType or any
  custom validator can be used, and mixed in the same schema.
  - valibot is no longer a runtime dependency of maz-ui
  - valibot, zod and arktype are declared as optional peer dependencies
  - input and output type inference keeps the exact Valibot behavior
    (optional, nullish, exactOptional, defaults and readonly keys)
  - field schemas are unwrapped with toRaw before validation to support
    schemas with non-configurable properties like Zod

- **@maz-ui/translations:** Add pull to refresh texts ([65686577](https://github.com/LouisMazel/maz-ui/commit/65686577))

  New pullToRefresh keys (pull, release, refreshing) in every locale, used by
  MazPullToRefresh instead of hard coded English texts.

- **maz-ui:** Add usePullToRefresh headless composable ([777076c9](https://github.com/LouisMazel/maz-ui/commit/777076c9))

  Tracks the pull to refresh gesture on the window or any scroll container and
  exposes its state (distance, progress, isPulling, isReady, isRefreshing,
  error) to build a custom indicator.
  - the pull only starts when the target is scrolled to the top
  - rubber band beyond the threshold, up to maxDistance
  - horizontal and multi-touch gestures are ignored (direction lock)
  - native scroll and bounce prevented while pulling
  - minimum refreshing duration so fast refreshes stay visible
  - optional haptic feedback when the threshold is reached
  - refresh() to trigger it programmatically, never throws (error and onError)
  - listeners follow the target and are removed with the scope

- **@maz-ui/nuxt:** Auto-import usePullToRefresh ([1c60e5fc](https://github.com/LouisMazel/maz-ui/commit/1c60e5fc))

  New composables.usePullToRefresh option, enabled by default like the other
  composables.

- **maz-ui:** Rework MazPullToRefresh on top of usePullToRefresh ([bbf8a22d](https://github.com/LouisMazel/maz-ui/commit/bbf8a22d))

  - the pull follows the closest scrollable ancestor (or container-selector, or
    the window) instead of the window scroll only
  - progress ring and rotating arrow, ready state, spinner while refreshing
  - rubber band, resistance, max-distance and min-duration props
  - haptic feedback when the threshold is reached
  - texts from @maz-ui/translations, translations prop to override them
  - slots receive { progress, distance }
  - accessible: aria-busy, live region announcing the refresh, indicator hidden
    from assistive technologies, reduced motion respected
  - refresh, isRefreshing and progress exposed for a keyboard usable button
  - an error of on-refresh is emitted (error, then finish) instead of thrown
  - offset is deprecated (no effect)

- **maz-ui:** Add flag-src prop to MazSelectCountry and MazInputPhoneNumber ([37c59edb](https://github.com/LouisMazel/maz-ui/commit/37c59edb))

  The flags still come from the flagcdn.com CDN by default. The new `flag-src` prop changes their source:
  - a URL template of your own files: `/flags/{code}.svg` (`{CODE}` for uppercase codes)
  - a function giving the image source of a code (URL or data URL), called only when the flag becomes visible (`intersecting` of MazLazyImg)
    Same path as the CDN (MazLazyImg, lazy), and the existing badge when a source is undefined, throws or fails to load. `flagSrc` is also a global default (`defaults.global.flagSrc` of the MazUi plugin), the prop wins. MazInputPhoneNumber passes it to its country select.
    Closes #1196

- **maz-ui:** Add loadCountryFlag in the maz-ui/country-flags entry ([ce0f0a94](https://github.com/LouisMazel/maz-ui/commit/ce0f0a94))

  `loadCountryFlag(code)` gives the square flag of `@maz-ui/icons` as a data URL, for the `flag-src` prop: no request to a third party, works offline.
  Its table is one dynamic import per flag (`@maz-ui/icons/raw/MazFlagSquareXX`), so the app bundler emits one chunk per flag and only the displayed flags are downloaded. Nothing in maz-ui imports this entry: an app that does not import it has no flag in its build. A test keeps the table in sync with the flags of @maz-ui/icons.

- **@maz-ui/nuxt:** Add flags option for the country flags ([9d461e2f](https://github.com/LouisMazel/maz-ui/commit/9d461e2f))

  `mazUi.flags`: 'cdn' (default), 'local' (loadCountryFlag of maz-ui/country-flags, imported on demand by a plugin added only with this value) or a URL template set as `defaults.global.flagSrc`.

- **@maz-ui/utils:** Add isIos and preventIosInputZoom helpers ([113813f4](https://github.com/LouisMazel/maz-ui/commit/113813f4))

  preventIosInputZoom adds maximum-scale=1 to the viewport on iOS only, so the page no longer zooms when a form field with a font size below 16px gets the focus, while the pinch zoom stays available. Android is left untouched.

- **@maz-ui/nuxt:** Add preventIosInputZoom option ([4aa212da](https://github.com/LouisMazel/maz-ui/commit/4aa212da))

  Opt-in general.preventIosInputZoom option that adds a client plugin setting maximum-scale=1 on the viewport on iOS. The viewport goes through useHead, since unhead overwrites a direct DOM change on hydration.

- **@maz-ui/translations:** Add the aria texts of the accessibility pass ([7b758aad](https://github.com/LouisMazel/maz-ui/commit/7b758aad))

  Options, no results, show / hide options, previous / next month and years, select all / row, remove file and sidebar labels, in the 8 locales.

- **maz-ui:** MazPopover - set the trigger ARIA on the interactive element of the trigger slot ([d3d0f355](https://github.com/LouisMazel/maz-ui/commit/d3d0f355))

  aria-expanded, aria-haspopup and aria-controls go on the button / link / input of the trigger slot instead of a role="button" wrapper around it (nested-interactive). The attributes set by the slot content win, a combobox keeps its own popup ARIA and a text field never gets aria-expanded. Content rendered after the mount (async components) is followed. Without interactive element, a click trigger wrapper is a focusable button opened with Enter / Space. The menu panel is labelled by the trigger.
  MazDropdown: the inner menu is role="none", the popover panel is the only role="menu".

- **maz-ui:** MazSelect - follow the combobox and listbox ARIA pattern ([9e219181](https://github.com/LouisMazel/maz-ui/commit/9e219181))

  The input is a combobox (aria-haspopup="listbox", aria-expanded, aria-controls), the options list a labelled listbox (aria-multiselectable in multiple mode) of options with aria-selected. The focus model is unchanged (focus on the options), Home / End go to the first / last option and Space opens the list. The checkbox of the multiple mode is inert (visual only), the toggle button and the empty results are labelled from the translations.

- **maz-ui:** MazRadioButtons - expose the options as a radiogroup ([b2cd0b44](https://github.com/LouisMazel/maz-ui/commit/b2cd0b44))

  The root element is a radiogroup (no new wrapper) described by the hint, aria-invalid on error. Without name, each instance gets a unique one: the shared default name merged the native radios of every instance of the page in one group, with duplicated ids.

- **maz-ui:** MazTabs - follow the tabs ARIA pattern ([8e47a5ad](https://github.com/LouisMazel/maz-ui/commit/8e47a5ad))

  MazTabsBar is a tablist of tabs with aria-selected, linked to their MazTabsContentItem (tabpanel) through aria-controls / aria-labelledby with ids provided by MazTabs. Roving tabindex: only the selected tab is in the tab sequence, the arrows (reversed in RTL), Home and End select the tabs, the disabled ones are skipped.

- **maz-ui:** MazDatePicker - make the calendar an accessible grid ([7ee2b19f](https://github.com/LouisMazel/maz-ui/commit/7ee2b19f))

  Each month is a grid labelled by the month, the days of the week its column headers, each day a gridcell with its full date as label, aria-current="date" for today and aria-selected on the selected days (no visual change, the rows use display: contents). Keyboard: a single day in the tab sequence, arrows by day / week, Home / End of the week, Page Up / Page Down by month (Shift: year), disabled days skipped, the calendar follows the focus to the displayed month. The input is a combobox opening a dialog, the navigation and close buttons are labelled from the translations.

- **maz-ui:** Dialogs - make the background inert and label the dialogs ([0771a633](https://github.com/LouisMazel/maz-ui/commit/0771a633))

  MazBackdrop makes the rest of the page inert while open (except the toasts, the popover panels and the live regions), with a shared holder so nested modals can close in any order, and cleans its listeners and the scroll lock when unmounted open. The dialog role is no longer duplicated by MazDialog / MazBottomSheet, the click-outside area is not a button anymore. MazDialog, MazBottomSheet and MazDrawer are labelled by their own title and content with unique ids (no more collisions between dialogs), the close buttons are labelled from the translations.

- **maz-ui:** MazTable - expose and drive the column sorting from the keyboard ([4a6e1ac9](https://github.com/LouisMazel/maz-ui/commit/4a6e1ac9))

  Column headers have scope="col" by default, sortable ones aria-sort and are sorted with Enter / Space. The selection checkboxes are labelled from the translations.

- **maz-ui:** MazSlider - complete the slider keyboard support ([3d365c75](https://github.com/LouisMazel/maz-ui/commit/3d365c75))

  Arrow Up / Down, Page Up / Page Down (ten steps) and Home / End (lowest / highest value allowed for the cursor), without scrolling the page. aria-valuetext exposes the labels.

- **@maz-ui/upgrade:** Cover the remaining mechanical v4 to v5 changes ([dbe6bbe9](https://github.com/LouisMazel/maz-ui/commit/dbe6bbe9))

  New rewrites: bare icon names on the icon components (start-icon="user" renders nothing in v5,
  rewritten to "/user.svg", the same file), MazIcon src / name / path to icon, camelCase / v-bind: /
  v-slot: forms of the icon props and slots, footerAlign / roundedSize / activeColor, internal class
  names (m-input-wrapper-_, drawer-anim-_, --has-*-icon also in stylesheets), css variables in
  scripts, the removed generateCSS / buildThemeCSS / buildSeparateThemeFiles options, maz-ui/dist/css
  imports, valibot added when imported (optional peer in v5). Stylesheets (.scss, .sass, .less, .styl,
  .pcss) are scanned. New warnings: bound MazIcon :name / :path, removed @loaded / @unloaded events,
  deep maz-ui/dist imports.
  Bugs of the existing rules: hsl(var() / alpha) produced an invalid color-mix (0.5 instead of 50%,
  broken parentheses with var() / calc()), imports of the v5 root types were moved to @maz-ui/utils,
  the icon props were rewritten on other libraries (Vant left-icon) and class names, kebab-case maz
  tags and attributes containing => were skipped, strategy: 'hybrid' and the light / dark preset
  blocks were rewritten in files unrelated to maz-ui, inline removed options were left, @maz-ui/cli
  (unpublished in v5) was bumped.

- **maz-ui:** MazStepper - expose the current step and the open state of each step ([9399e316](https://github.com/LouisMazel/maz-ui/commit/9399e316))

  Each step header has aria-current="step" when current, aria-expanded and aria-controls on its
  content, labelled by the header. The ids are unique per instance (they collided between steppers)
  and the content is no longer labelled by a missing header.

- **maz-ui:** MazChart - expose a named chart as an image ([93421454](https://github.com/LouisMazel/maz-ui/commit/93421454))

  Once an aria-label or aria-labelledby is set, the canvas gets role="img" (a canvas has no
  accessible content).

- **@maz-ui/upgrade:** Map the rem sizes of MazBadge to the MazSize keywords ([d5d845ea](https://github.com/LouisMazel/maz-ui/commit/d5d845ea))

  The v5 MazBadge size only accepts a MazSize keyword. The keywords are rem font-sizes, so a static
  rem size is mapped to the closest one (a tie goes to the larger keyword), which gives the table of
  the migration guide whatever the root font size. px / em sizes depend on the root or parent font
  size and are reported as warnings.

### 🩹 Fixes

- **docs:** Display demos ([3364ce2f](https://github.com/LouisMazel/maz-ui/commit/3364ce2f))
- Add default condition to exports for CJS resolver fallback ([3d078772](https://github.com/LouisMazel/maz-ui/commit/3d078772))
- **maz-ui:** MazBtn - fix loading layout ([b7c715a0](https://github.com/LouisMazel/maz-ui/commit/b7c715a0))
- **maz-ui:** MazDatePicker - use dayjs ESM instead of CJS ([9557f0ea](https://github.com/LouisMazel/maz-ui/commit/9557f0ea))
- **maz-ui:** MazDatePicker tests - align dayjs imports with ESM ([26bc6b08](https://github.com/LouisMazel/maz-ui/commit/26bc6b08))
- **docs:** Bundle dayjs for SSR to handle extension-less ESM imports ([cbd40870](https://github.com/LouisMazel/maz-ui/commit/cbd40870))
- **maz-ui:** MazTable - scrollable behaviour ([bfb42aeb](https://github.com/LouisMazel/maz-ui/commit/bfb42aeb))
- **maz-ui:** Inputs - auto-fill with SSR ([9d079503](https://github.com/LouisMazel/maz-ui/commit/9d079503))
- **@maz-ui/themes:** Auto color-scheme issue ([b7d3c2ba](https://github.com/LouisMazel/maz-ui/commit/b7d3c2ba))
- **@maz-ui/nuxt:** Color mode reverts to dark on client navigation ([#1587](https://github.com/LouisMazel/maz-ui/pull/1587))
- **@maz-ui/node:** ExecPromise - redact secrets in command logs and errors ([c43a9c22](https://github.com/LouisMazel/maz-ui/commit/c43a9c22))

  Secrets (npm auth tokens, --token/--password flags, provider tokens like
  npm_/ghp_, JWTs, basic-auth URLs) are now masked in execPromise logs and in
  the rejected error, instead of being printed in clear. Long tokens keep their
  first and last 4 characters visible (e.g. `npm_***J1iF`) so the right
  credential stays recognizable.
  The `redactSecrets` and `redactError` helpers are also exported for reuse.

- **maz-ui:** UseFormValidator - revalidate eager fields on input after blur ([2145239c](https://github.com/LouisMazel/maz-ui/commit/2145239c))

  In `eager` mode, editing a field after it had been blurred now revalidates it on every change, so the field state and the form `isValid` stay in sync. The `scrollToError` returned by `useFormValidator` now also accepts an optional selector and respects the configured `scrollToError` option.

- **maz-ui:** MazAvatar & MazLazyImg - image-height-full apply height 100 to img element ([a7ec6106](https://github.com/LouisMazel/maz-ui/commit/a7ec6106))
- **maz-ui:** MazLazyImg - do not stretch the error image when image-height-full is set ([789baa24](https://github.com/LouisMazel/maz-ui/commit/789baa24))

  When `image-height-full` is set, the error placeholder image is no longer forced to full height.

- **maz-ui:** MazPopover - dismiss reliably on outside click and touch ([ef9ec979](https://github.com/LouisMazel/maz-ui/commit/ef9ec979))

  The popover now closes correctly on an outside click or tap, including on touch and mobile devices.

- **docs:** Increase top layout height on small screens ([2c878217](https://github.com/LouisMazel/maz-ui/commit/2c878217))
- **maz-ui:** MazDropdown - enable dismiss behaviors by default ([404a5d0b](https://github.com/LouisMazel/maz-ui/commit/404a5d0b))

  The dropdown now closes on outside click and on `Escape`, and traps focus while open, without needing to set `close-on-click-outside`, `close-on-escape` or `trap-focus` explicitly.

- **maz-ui:** MazBtn - can disable overflow-hidden and fix fab applied classes ([5c79a103](https://github.com/LouisMazel/maz-ui/commit/5c79a103))
- **@maz-ui/eslint-config:** Raise synckit timeout to avoid tailwind lint crash under load ([1aa967b4](https://github.com/LouisMazel/maz-ui/commit/1aa967b4))

  Prevents ESLint from crashing with `Atomics.wait() failed: timed-out` when `eslint-plugin-better-tailwindcss` resolves Tailwind in its worker under heavy parallel load. The worker timeout now defaults to 120s and can still be overridden with the `SYNCKIT_TIMEOUT` environment variable.

- **maz-ui:** MazAvatar & MazLazyImg - image-height-full on safari browser ([538763d0](https://github.com/LouisMazel/maz-ui/commit/538763d0))
- **maz-ui:** VLazyImg - share observers, prevent leak and add disabled option ([b1d491e8](https://github.com/LouisMazel/maz-ui/commit/b1d491e8))

  The lazy image loader now shares a single pooled `IntersectionObserver` across every image and releases them on unmount, so pages rendering many `MazAvatar` or `MazLazyImg` no longer leak observers.
  New `disabled` option to load an image immediately, bypassing lazy loading:
  `v-lazy-img="{ src: '/photo.jpg', disabled: true }"`

- **maz-ui:** MazPullToRefresh - ssr mismatch ([2c32c129](https://github.com/LouisMazel/maz-ui/commit/2c32c129))
- **maz-ui:** MazBtn - fab button size ([b686b8ab](https://github.com/LouisMazel/maz-ui/commit/b686b8ab))
- **@maz-ui/eslint-config:** Scope unicorn/prefer-global-this to JS/TS files ([aedfd307](https://github.com/LouisMazel/maz-ui/commit/aedfd307))

  Linting a project that contains `.json`/`.jsonc`/`.yaml` files no longer
  crashes with "unicorn/prefer-global-this does not support the language jsonc".
  The rule is now applied only to JS/TS/Vue files, and only when the `unicorn`
  option is enabled, instead of to every language globally.

- **maz-ui:** MazSidebar - outline style on nav btn ([78aca34c](https://github.com/LouisMazel/maz-ui/commit/78aca34c))
- **maz-ui:** MazSidebar - outline style on nav btn ([8bcc84f4](https://github.com/LouisMazel/maz-ui/commit/8bcc84f4))
- **docs:** Scan the components directory for Tailwind classes ([f702156d](https://github.com/LouisMazel/maz-ui/commit/f702156d))
- **docs:** Use explicit extension for og-image import ([547ffe48](https://github.com/LouisMazel/maz-ui/commit/547ffe48))
- **@maz-ui/nuxt:** Silence postcss calc warnings on relative oklch colors ([d47cd75c](https://github.com/LouisMazel/maz-ui/commit/d47cd75c))

  Nuxt production builds no longer emit the many harmless postcss `Lexical error` warnings triggered by maz-ui's relative OKLCh color values. Only cssnano's `calc` optimization is disabled; the rest of the minification is untouched, and the behavior is skipped when cssnano is explicitly disabled.

- **maz-ui:** Improve component accessibility ([5eda369c](https://github.com/LouisMazel/maz-ui/commit/5eda369c))

  Adds ARIA roles, translated labels and keyboard semantics across interactive components (accordion, checkbox, dropdown, popover, radio, slider, switch, input number, input code, toast) to meet WAI-ARIA standards.

- **@maz-ui/themes:** Make the configured preset authoritative over a stale cookie ([dd8b4767](https://github.com/LouisMazel/maz-ui/commit/dd8b4767))

  The `maz-preset` cookie is now scoped as a `base:active` pair tied to the preset declared in config. A runtime switch is only restored when it belongs to that preset, so a stale cookie - or one written by another app on the same host - can no longer override the preset your app declares. Legacy plain-name cookies are ignored and healed.

- **@maz-ui/nuxt:** Rework theme cookie and color-mode resolution ([d13933cd](https://github.com/LouisMazel/maz-ui/commit/d13933cd))

  The `maz-preset` cookie uses the same `base:active` scoping on the server, so a stale or foreign cookie can no longer override the configured preset. In `auto` mode, the color mode now follows the live system preference again on every reload instead of freezing on a previously resolved value.

- **@maz-ui/nuxt:** Align nuxt compatibility range and pin devtools to v3 ([be87d973](https://github.com/LouisMazel/maz-ui/commit/be87d973))
- **@maz-ui/mcp:** Make docs copy resilient to concurrent removal ([7f536dbe](https://github.com/LouisMazel/maz-ui/commit/7f536dbe))
- **@maz-ui/nuxt:** Fix the NUXT_E1001 server error when the theme preset is persisted ([00c6dfca](https://github.com/LouisMazel/maz-ui/commit/00c6dfca))

  Since 5.0.0-beta.46, every SSR request failed with `NUXT_E1001` when the theme preset is set by name and `persistPreset` is enabled (the default).

- **maz-ui:** Render URL and data URI icons of MazIcon without hydration mismatch ([d5e38edf](https://github.com/LouisMazel/maz-ui/commit/d5e38edf))

  `data:` URIs are now inlined without any request, on the server too. A URL icon reserves its box while loading and keeps the SVG rendered by the server during hydration. The server never waits for the network: it fetches URL icons in the background for the next renders.

- **maz-ui:** Add the iOS zoom helpers of @maz-ui/utils to the modules resolver ([c993b186](https://github.com/LouisMazel/maz-ui/commit/c993b186))

  isIos, preventIosInputZoom and addViewportMaximumScale were missing from the MazModulesResolver map, which must list every export of @maz-ui/utils (typecheck error).

- **maz-ui:** MazPopover - keep the panel visible while it has the focus ([58f8285d](https://github.com/LouisMazel/maz-ui/commit/58f8285d))

  The panel was hidden as soon as its reference left the viewport. On Android, the virtual keyboard opened to type in a field of the panel (MazSelect / MazSelectCountry / MazInputPhoneNumber search) covers the reference: the panel was hidden and lost the focus.
  Fixes #1609

- **maz-ui:** MazMarkdownEditor - fix the tabs and panels ARIA ([9342afe9](https://github.com/LouisMazel/maz-ui/commit/9342afe9))

  The textarea was a tabpanel (invalid on a form field) and the write tab controlled a missing id. The editor is now the tabpanel of the write tab, the button group itself is the tablist (no group inside it), and the tabs follow the keyboard pattern (arrows reversed in RTL, Home, End).

- **maz-ui:** MazDropzone - remove the invalid button role of the drop area ([76351fd1](https://github.com/LouisMazel/maz-ui/commit/76351fd1))

  The drop area was a label with role="button" (not allowed) around interactive content, and was focusable without keyboard action. The remove file button is labelled from the translations.

- **maz-ui:** MazSidebar - use the native list semantics of the menu ([17a787da](https://github.com/LouisMazel/maz-ui/commit/17a787da))

  The menu and sub menus were role="menu" without menuitem children: the lists keep their native semantics. The sidebar and trigger labels come from the translations.

- **docs:** Load the base styles of maz-ui ([643f6096](https://github.com/LouisMazel/maz-ui/commit/643f6096))

  The docs build their own Tailwind and did not import maz-ui/style.css, so the base styles were missing: the reset, the container variables and the global animations (the MazDatePicker header transitions did not run).

- **maz-ui:** MazStepper - render the string step icons with the icon prop of MazIcon ([62a19c96](https://github.com/LouisMazel/maz-ui/commit/62a19c96))

  rendered.

### 💅 Refactors

- **maz-ui:** MazSwitch - cursor color to be more visible when not active ([bd8d4ea7](https://github.com/LouisMazel/maz-ui/commit/bd8d4ea7))
- **maz-ui:** MazMarkdownEditor - auto close heading dropdown on click ([f6ed82d3](https://github.com/LouisMazel/maz-ui/commit/f6ed82d3))
- **maz-ui:** MazDropdown - linked item can have a click action ([6edaf2f9](https://github.com/LouisMazel/maz-ui/commit/6edaf2f9))
- **maz-ui:** ⚠️ MazPullToRefresh - rename onClick prop to onRefresh ([b41bb163](https://github.com/LouisMazel/maz-ui/commit/b41bb163))

  The `onClick` prop is renamed to `onRefresh` to reflect what it actually does: the callback runs when the refresh is triggered on release, not on a click.
  Update your usage from `:on-click="..."` to `:on-refresh="..."`.
  BREAKING CHANGE: the `onClick` prop of `MazPullToRefresh` is renamed to `onRefresh`.

- **@maz-ui/utils:** Swipe - rework on pointer events ([d6141e46](https://github.com/LouisMazel/maz-ui/commit/d6141e46))

  `useSwipe` and the `Swipe` helper now rely on Pointer Events, so swipes are detected with touch, mouse and pen. A new `pointerTypes` option lets you restrict the allowed input types (e.g. `['touch']`).
  The `preventDefaultOnTouchMove` option is renamed to `preventDefaultOnMove`, and the directional callbacks (`onLeft`, `onRight`, `onUp`, `onDown`) now receive a `PointerEvent` instead of a `TouchEvent`.

- **maz-ui:** Centralize size text class in a shared constants module ([49f70cf1](https://github.com/LouisMazel/maz-ui/commit/49f70cf1))
- **maz-ui:** Add type-only root entry and drop the bundled CLI ([9957bab6](https://github.com/LouisMazel/maz-ui/commit/9957bab6))

  The `maz-ui` root import now exposes only cross-cutting types and the plugin options. Import components and composables from their dedicated subpaths (`maz-ui/components`, `maz-ui/composables`, ...). The `maz` CLI binary is no longer bundled; use `@maz-ui/cli` instead. `marked` and `dompurify` are now runtime dependencies (required by MazMarkdownEditor).

- **@maz-ui/utils:** Target es2022 and drop the node resolve condition ([b14807d6](https://github.com/LouisMazel/maz-ui/commit/b14807d6))
- **vue-app:** Use the namespaced toast API ([92403204](https://github.com/LouisMazel/maz-ui/commit/92403204))
- **@maz-ui/themes:** Simplify the configured preset name helper ([1f358e16](https://github.com/LouisMazel/maz-ui/commit/1f358e16))
- **maz-ui:** Source VitePreNestedCss from @maz-ui/vite-config ([54bdaf32](https://github.com/LouisMazel/maz-ui/commit/54bdaf32))
- **maz-ui:** Use standard CSS nesting instead of postcss-nested concatenation ([42528062](https://github.com/LouisMazel/maz-ui/commit/42528062))
- **maz-ui:** Drop unused marker classes from MazContainer ([e61fb4f1](https://github.com/LouisMazel/maz-ui/commit/e61fb4f1))
- **maz-ui:** Drop unused marker classes from MazContainer ([bd5b44a8](https://github.com/LouisMazel/maz-ui/commit/bd5b44a8))
- **maz-ui:** MazBadge - align text center ([337edc3b](https://github.com/LouisMazel/maz-ui/commit/337edc3b))

### 📖 Documentation

- **docs:** Document MazAvatar size scale change in v5 migration guide ([4755722c](https://github.com/LouisMazel/maz-ui/commit/4755722c))
- **docs:** UseFormValidator - document reactive ref option ([3168a85e](https://github.com/LouisMazel/maz-ui/commit/3168a85e))
- **docs:** MazPullToRefresh - use onRefresh prop ([7f7dc326](https://github.com/LouisMazel/maz-ui/commit/7f7dc326))
- **docs:** UseDrag - add documentation ([46087cd1](https://github.com/LouisMazel/maz-ui/commit/46087cd1))
- **docs:** MazBottomSheet - document new features ([866e5b71](https://github.com/LouisMazel/maz-ui/commit/866e5b71))
- **docs:** UseSwipe - update for pointer events ([c194bc21](https://github.com/LouisMazel/maz-ui/commit/c194bc21))
- **docs:** MazTextarea - document size and minRows ([58691df1](https://github.com/LouisMazel/maz-ui/commit/58691df1))
- **docs:** MazAvatar, MazLazyImg & vLazyImg - refresh documentation ([e0cc1dea](https://github.com/LouisMazel/maz-ui/commit/e0cc1dea))
- **docs:** Document MazPullToRefresh on-refresh migration ([50e1f689](https://github.com/LouisMazel/maz-ui/commit/50e1f689))

  Add section 17 covering the `MazPullToRefresh` `on-click` -> `on-refresh` rename, and clarify the codemod prompts to reference the "Required changes" sections.

- **docs:** Use maz: prefix in MazChecklist example ([0937e3b1](https://github.com/LouisMazel/maz-ui/commit/0937e3b1))
- **docs:** Expand the v5 migration guide ([b443538c](https://github.com/LouisMazel/maz-ui/commit/b443538c))
- **docs:** Document MazDatePicker trigger slot ([27105476](https://github.com/LouisMazel/maz-ui/commit/27105476))
- **docs:** Document MazTable virtualization ([e2dc9cc0](https://github.com/LouisMazel/maz-ui/commit/e2dc9cc0))
- **docs:** Document Standard Schema support in useFormValidator ([0f1256a4](https://github.com/LouisMazel/maz-ui/commit/0f1256a4))

  Add a Validation Libraries section with a live Zod demo, library
  examples, mixing and custom schemas, and list the type changes in the
  v5 migration guide.

- **docs:** Document MazIcon SSR behavior for URL and data URI icons ([2eccd8ce](https://github.com/LouisMazel/maz-ui/commit/2eccd8ce))
- **docs:** Document usePullToRefresh and the new MazPullToRefresh ([bbecd17b](https://github.com/LouisMazel/maz-ui/commit/bbecd17b))

  - new usePullToRefresh page, listed in the composables, resolvers and Nuxt docs
  - MazPullToRefresh page rewritten (demo, scroll container, standalone mode,
    tuning, slots, translations, accessibility, events)
  - migration guide: behavior changes of MazPullToRefresh
  - MCP documentation tests count the new composable

- **docs:** Document the flags source of MazSelectCountry and MazInputPhoneNumber ([9428e11b](https://github.com/LouisMazel/maz-ui/commit/9428e11b))
- **docs:** Document isIos, preventIosInputZoom and the iOS zoom on form fields ([55665f70](https://github.com/LouisMazel/maz-ui/commit/55665f70))
- **docs:** Document the accessibility of the components ([591ab5a3](https://github.com/LouisMazel/maz-ui/commit/591ab5a3))

  Accessibility sections (roles, keyboard, translations) for MazSelect, MazDatePicker, MazTabs,
  MazSlider, MazTable, MazRadioButtons, MazDialog, MazDrawer, MazBottomSheet, MazMarkdownEditor,
  MazDropdown and MazPopover.

- **docs:** Fix the v5 icon examples of the migration guide ([58d40c3e](https://github.com/LouisMazel/maz-ui/commit/58d40c3e))

  file and a warning explains the change.

- **docs:** Document the accessibility of MazStepper and MazChart ([99ead6ef](https://github.com/LouisMazel/maz-ui/commit/99ead6ef))

  MazChart: name the canvas with aria-label and give the values in text for complex data.

### 📦 Build

- Upgrade dependencies ([8ad3dd67](https://github.com/LouisMazel/maz-ui/commit/8ad3dd67))
- Upgrade relizy ([4e65e73a](https://github.com/LouisMazel/maz-ui/commit/4e65e73a))
- Upgrade dependencies ([#1583](https://github.com/LouisMazel/maz-ui/pull/1583))

  - build: upgrade dependencies
  - build: update pnpm-workspace.yaml
  - chore: add eslint-config dep to root package.json
  - build: upgrade major dependencies (#1584)

- **deps:** Upgrade dependencies ([82851e19](https://github.com/LouisMazel/maz-ui/commit/82851e19))
- **maz-ui:** Remove legacy tailwind config and redundant package fields ([700cc8db](https://github.com/LouisMazel/maz-ui/commit/700cc8db))

  Drop the legacy `tailwind.config.ts` (Tailwind v4 uses CSS-based config), remove the unused `autoprefixer` dependency and the redundant `main`/`module`/`unpkg`/`types` package fields (resolution is handled by `exports`), and point the VS Code Tailwind config to `src/tailwindcss/tailwind.css`.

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

- **deps:** Upgrade vue-tsc to 3.3.13 ([ea6254af](https://github.com/LouisMazel/maz-ui/commit/ea6254af))

### 🧪 Tests

- **maz-ui:** Adjust coverage thresholds ([81b05d30](https://github.com/LouisMazel/maz-ui/commit/81b05d30))
- **@maz-ui/mcp:** Include useDrag in documentation service expectations ([ed937a81](https://github.com/LouisMazel/maz-ui/commit/ed937a81))
- **@maz-ui/nuxt:** Cover the empty-base preset cookie branch ([ca2eecab](https://github.com/LouisMazel/maz-ui/commit/ca2eecab))
- **maz-ui:** Update coverage treesholds ([70aa9559](https://github.com/LouisMazel/maz-ui/commit/70aa9559))
- **maz-ui:** MazBadge - no wrap class ([5b9c33f0](https://github.com/LouisMazel/maz-ui/commit/5b9c33f0))
- **maz-ui:** Audit every component with axe, open states included ([a1a06244](https://github.com/LouisMazel/maz-ui/commit/a1a06244))

  Open popovers, selects, date pickers and dialogs are audited on the document body.

- **@maz-ui/mcp:** Update the utils documentation count ([43fea25b](https://github.com/LouisMazel/maz-ui/commit/43fea25b))

  Two utils pages were added (isIos, preventIosInputZoom).

- **maz-ui:** Audit MazSelectCountry open with a few countries ([7cda5895](https://github.com/LouisMazel/maz-ui/commit/7cda5895))

  Auditing the whole country list timed out under the coverage instrumentation.

- **maz-ui:** Stub scrollTo in the axe and MazTabs a11y specs ([7ab5bf77](https://github.com/LouisMazel/maz-ui/commit/7ab5bf77))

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

- **maz-ui:** ⚠️ MazPullToRefresh - rename onClick prop to onRefresh ([b41bb163](https://github.com/LouisMazel/maz-ui/commit/b41bb163))

  The `onClick` prop is renamed to `onRefresh` to reflect what it actually does: the callback runs when the refresh is triggered on release, not on a click.
  Update your usage from `:on-click="..."` to `:on-refresh="..."`.
  BREAKING CHANGE: the `onClick` prop of `MazPullToRefresh` is renamed to `onRefresh`.

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))
- Mazel <me@loicmazuel.com>
- Mazel (Loïc Mazuel) <me@loicmazuel.com>

## v5.0.0-beta.51 (2026-10-13)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.0.0-beta.50...v5.0.0-beta.51)

### 🚀 Features

- **maz-ui:** Add flag-src prop to MazSelectCountry and MazInputPhoneNumber ([37c59edb](https://github.com/LouisMazel/maz-ui/commit/37c59edb))

  The flags still come from the flagcdn.com CDN by default. The new `flag-src` prop changes their source:
  - a URL template of your own files: `/flags/{code}.svg` (`{CODE}` for uppercase codes)
  - a function giving the image source of a code (URL or data URL), called only when the flag becomes visible (`intersecting` of MazLazyImg)
    Same path as the CDN (MazLazyImg, lazy), and the existing badge when a source is undefined, throws or fails to load. `flagSrc` is also a global default (`defaults.global.flagSrc` of the MazUi plugin), the prop wins. MazInputPhoneNumber passes it to its country select.
    Closes #1196

- **maz-ui:** Add loadCountryFlag in the maz-ui/country-flags entry ([ce0f0a94](https://github.com/LouisMazel/maz-ui/commit/ce0f0a94))

  `loadCountryFlag(code)` gives the square flag of `@maz-ui/icons` as a data URL, for the `flag-src` prop: no request to a third party, works offline.
  Its table is one dynamic import per flag (`@maz-ui/icons/raw/MazFlagSquareXX`), so the app bundler emits one chunk per flag and only the displayed flags are downloaded. Nothing in maz-ui imports this entry: an app that does not import it has no flag in its build. A test keeps the table in sync with the flags of @maz-ui/icons.

- **@maz-ui/nuxt:** Add flags option for the country flags ([9d461e2f](https://github.com/LouisMazel/maz-ui/commit/9d461e2f))

  `mazUi.flags`: 'cdn' (default), 'local' (loadCountryFlag of maz-ui/country-flags, imported on demand by a plugin added only with this value) or a URL template set as `defaults.global.flagSrc`.

### 💅 Refactors

- **maz-ui:** MazBadge - align text center ([337edc3b](https://github.com/LouisMazel/maz-ui/commit/337edc3b))

### 📖 Documentation

- **docs:** Document the flags source of MazSelectCountry and MazInputPhoneNumber ([9428e11b](https://github.com/LouisMazel/maz-ui/commit/9428e11b))

### 🧪 Tests

- **maz-ui:** MazBadge - no wrap class ([5b9c33f0](https://github.com/LouisMazel/maz-ui/commit/5b9c33f0))

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v5.0.0-beta.50 (2026-10-09)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.0.0-beta.49...v5.0.0-beta.50)

### 🚀 Features

- **@maz-ui/translations:** Add pull to refresh texts ([65686577](https://github.com/LouisMazel/maz-ui/commit/65686577))

  New pullToRefresh keys (pull, release, refreshing) in every locale, used by
  MazPullToRefresh instead of hard coded English texts.

- **maz-ui:** Add usePullToRefresh headless composable ([777076c9](https://github.com/LouisMazel/maz-ui/commit/777076c9))

  Tracks the pull to refresh gesture on the window or any scroll container and
  exposes its state (distance, progress, isPulling, isReady, isRefreshing,
  error) to build a custom indicator.
  - the pull only starts when the target is scrolled to the top
  - rubber band beyond the threshold, up to maxDistance
  - horizontal and multi-touch gestures are ignored (direction lock)
  - native scroll and bounce prevented while pulling
  - minimum refreshing duration so fast refreshes stay visible
  - optional haptic feedback when the threshold is reached
  - refresh() to trigger it programmatically, never throws (error and onError)
  - listeners follow the target and are removed with the scope

- **@maz-ui/nuxt:** Auto-import usePullToRefresh ([1c60e5fc](https://github.com/LouisMazel/maz-ui/commit/1c60e5fc))

  New composables.usePullToRefresh option, enabled by default like the other
  composables.

- **maz-ui:** Rework MazPullToRefresh on top of usePullToRefresh ([bbf8a22d](https://github.com/LouisMazel/maz-ui/commit/bbf8a22d))

  - the pull follows the closest scrollable ancestor (or container-selector, or
    the window) instead of the window scroll only
  - progress ring and rotating arrow, ready state, spinner while refreshing
  - rubber band, resistance, max-distance and min-duration props
  - haptic feedback when the threshold is reached
  - texts from @maz-ui/translations, translations prop to override them
  - slots receive { progress, distance }
  - accessible: aria-busy, live region announcing the refresh, indicator hidden
    from assistive technologies, reduced motion respected
  - refresh, isRefreshing and progress exposed for a keyboard usable button
  - an error of on-refresh is emitted (error, then finish) instead of thrown
  - offset is deprecated (no effect)

### 📖 Documentation

- **docs:** Document usePullToRefresh and the new MazPullToRefresh ([bbecd17b](https://github.com/LouisMazel/maz-ui/commit/bbecd17b))

  - new usePullToRefresh page, listed in the composables, resolvers and Nuxt docs
  - MazPullToRefresh page rewritten (demo, scroll container, standalone mode,
    tuning, slots, translations, accessibility, events)
  - migration guide: behavior changes of MazPullToRefresh
  - MCP documentation tests count the new composable

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v5.0.0-beta.49 (2026-10-08)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.0.0-beta.48...v5.0.0-beta.49)

### 🩹 Fixes

- **@maz-ui/nuxt:** Fix the NUXT_E1001 server error when the theme preset is persisted ([00c6dfca](https://github.com/LouisMazel/maz-ui/commit/00c6dfca))

  Since 5.0.0-beta.46, every SSR request failed with `NUXT_E1001` when the theme preset is set by name and `persistPreset` is enabled (the default).

- **maz-ui:** Render URL and data URI icons of MazIcon without hydration mismatch ([d5e38edf](https://github.com/LouisMazel/maz-ui/commit/d5e38edf))

  `data:` URIs are now inlined without any request, on the server too. A URL icon reserves its box while loading and keeps the SVG rendered by the server during hydration. The server never waits for the network: it fetches URL icons in the background for the next renders.

### 📖 Documentation

- **docs:** Document MazIcon SSR behavior for URL and data URI icons ([2eccd8ce](https://github.com/LouisMazel/maz-ui/commit/2eccd8ce))

### ❤️ Contributors

- LouisMazel <me@loicmazuel.com>

## v5.0.0-beta.48 (2026-10-07)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.0.0-beta.47...v5.0.0-beta.48)

### 🚀 Features

- **maz-ui:** Support any Standard Schema library in useFormValidator ([a5586aaa](https://github.com/LouisMazel/maz-ui/commit/a5586aaa))

  useFormValidator and useFormField now validate fields through the Standard
  Schema interface instead of Valibot APIs, so Valibot, Zod, ArkType or any
  custom validator can be used, and mixed in the same schema.
  - valibot is no longer a runtime dependency of maz-ui
  - valibot, zod and arktype are declared as optional peer dependencies
  - input and output type inference keeps the exact Valibot behavior
    (optional, nullish, exactOptional, defaults and readonly keys)
  - field schemas are unwrapped with toRaw before validation to support
    schemas with non-configurable properties like Zod

### 📖 Documentation

- **docs:** Document Standard Schema support in useFormValidator ([0f1256a4](https://github.com/LouisMazel/maz-ui/commit/0f1256a4))

  Add a Validation Libraries section with a live Zod demo, library
  examples, mixing and custom schemas, and list the type changes in the
  v5 migration guide.

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v5.0.0-beta.47 (2026-10-06)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.0.0-beta.46...v5.0.0-beta.47)

### 🚀 Features

- **@maz-ui/vite-config:** Add VitePreNestedCss plugin ([0c7288da](https://github.com/LouisMazel/maz-ui/commit/0c7288da))

  Flattens postcss-nested `&-child` concatenation in SFC `<style>` blocks before `@tailwindcss/vite` runs, so consumers loading maz-ui raw sources (via the `monorepo:dev` condition) get valid native CSS nesting that lightningcss accepts.

- **maz-ui:** Add row virtualization to MazTable ([3ab13744](https://github.com/LouisMazel/maz-ui/commit/3ab13744))

  Enable `virtualized` to render only the rows inside the viewport (plus an overscan) instead of every row, keeping the table fast with thousands of rows.

  ```vue
  <MazTable virtualized max-height="400px" :estimated-row-height="38" :headers="headers" :rows="rows" />
  ```

  `max-height` is required to bound the scroll viewport. It only applies to `rows` mode and is ignored when `animated-rows` is enabled or a custom default slot is provided. `@tanstack/vue-virtual` is loaded on demand, so pages that never virtualize a table never ship it.

### 💅 Refactors

- **maz-ui:** Source VitePreNestedCss from @maz-ui/vite-config ([54bdaf32](https://github.com/LouisMazel/maz-ui/commit/54bdaf32))
- **maz-ui:** Use standard CSS nesting instead of postcss-nested concatenation ([42528062](https://github.com/LouisMazel/maz-ui/commit/42528062))
- **maz-ui:** Drop unused marker classes from MazContainer ([e61fb4f1](https://github.com/LouisMazel/maz-ui/commit/e61fb4f1))
- **maz-ui:** Drop unused marker classes from MazContainer ([bd5b44a8](https://github.com/LouisMazel/maz-ui/commit/bd5b44a8))

### 📖 Documentation

- **docs:** Document MazDatePicker trigger slot ([27105476](https://github.com/LouisMazel/maz-ui/commit/27105476))
- **docs:** Document MazTable virtualization ([e2dc9cc0](https://github.com/LouisMazel/maz-ui/commit/e2dc9cc0))

### 📦 Build

- **deps:** Upgrade dependencies ([a47a6aeb](https://github.com/LouisMazel/maz-ui/commit/a47a6aeb))

### 🧪 Tests

- **maz-ui:** Update coverage treesholds ([70aa9559](https://github.com/LouisMazel/maz-ui/commit/70aa9559))

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v5.0.0-beta.46 (2026-10-05)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.0.0-beta.45...v5.0.0-beta.46)

### 🚀 Features

- **@maz-ui/translations:** Add aria namespace for accessible labels ([544bfb14](https://github.com/LouisMazel/maz-ui/commit/544bfb14))

  New `aria.*` keys (close, increment, decrement, character, value) used to translate component accessibility labels.

- **maz-ui:** Add topLabel prop to MazSelect ([72d817a9](https://github.com/LouisMazel/maz-ui/commit/72d817a9))

  `MazSelect` now accepts a `topLabel` prop to display a fixed label above the field, like the other input components.

### 🩹 Fixes

- **maz-ui:** Improve component accessibility ([5eda369c](https://github.com/LouisMazel/maz-ui/commit/5eda369c))

  Adds ARIA roles, translated labels and keyboard semantics across interactive components (accordion, checkbox, dropdown, popover, radio, slider, switch, input number, input code, toast) to meet WAI-ARIA standards.

- **@maz-ui/themes:** Make the configured preset authoritative over a stale cookie ([dd8b4767](https://github.com/LouisMazel/maz-ui/commit/dd8b4767))

  The `maz-preset` cookie is now scoped as a `base:active` pair tied to the preset declared in config. A runtime switch is only restored when it belongs to that preset, so a stale cookie - or one written by another app on the same host - can no longer override the preset your app declares. Legacy plain-name cookies are ignored and healed.

- **@maz-ui/nuxt:** Rework theme cookie and color-mode resolution ([d13933cd](https://github.com/LouisMazel/maz-ui/commit/d13933cd))

  The `maz-preset` cookie uses the same `base:active` scoping on the server, so a stale or foreign cookie can no longer override the configured preset. In `auto` mode, the color mode now follows the live system preference again on every reload instead of freezing on a previously resolved value.

- **@maz-ui/nuxt:** Align nuxt compatibility range and pin devtools to v3 ([be87d973](https://github.com/LouisMazel/maz-ui/commit/be87d973))
- **@maz-ui/mcp:** Make docs copy resilient to concurrent removal ([7f536dbe](https://github.com/LouisMazel/maz-ui/commit/7f536dbe))

### 💅 Refactors

- **maz-ui:** Centralize size text class in a shared constants module ([49f70cf1](https://github.com/LouisMazel/maz-ui/commit/49f70cf1))
- **maz-ui:** Add type-only root entry and drop the bundled CLI ([9957bab6](https://github.com/LouisMazel/maz-ui/commit/9957bab6))

  The `maz-ui` root import now exposes only cross-cutting types and the plugin options. Import components and composables from their dedicated subpaths (`maz-ui/components`, `maz-ui/composables`, ...). The `maz` CLI binary is no longer bundled; use `@maz-ui/cli` instead. `marked` and `dompurify` are now runtime dependencies (required by MazMarkdownEditor).

- **@maz-ui/utils:** Target es2022 and drop the node resolve condition ([b14807d6](https://github.com/LouisMazel/maz-ui/commit/b14807d6))
- **vue-app:** Use the namespaced toast API ([92403204](https://github.com/LouisMazel/maz-ui/commit/92403204))
- **@maz-ui/themes:** Simplify the configured preset name helper ([1f358e16](https://github.com/LouisMazel/maz-ui/commit/1f358e16))

### 📖 Documentation

- **docs:** Expand the v5 migration guide ([b443538c](https://github.com/LouisMazel/maz-ui/commit/b443538c))

### 🧪 Tests

- **@maz-ui/nuxt:** Cover the empty-base preset cookie branch ([ca2eecab](https://github.com/LouisMazel/maz-ui/commit/ca2eecab))

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v5.0.0-beta.45 (2026-10-04)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.0.0-beta.44...v5.0.0-beta.45)

### 🩹 Fixes

- **docs:** Scan the components directory for Tailwind classes ([f702156d](https://github.com/LouisMazel/maz-ui/commit/f702156d))
- **docs:** Use explicit extension for og-image import ([547ffe48](https://github.com/LouisMazel/maz-ui/commit/547ffe48))
- **@maz-ui/nuxt:** Silence postcss calc warnings on relative oklch colors ([d47cd75c](https://github.com/LouisMazel/maz-ui/commit/d47cd75c))

  Nuxt production builds no longer emit the many harmless postcss `Lexical error` warnings triggered by maz-ui's relative OKLCh color values. Only cssnano's `calc` optimization is disabled; the rest of the minification is untouched, and the behavior is skipped when cssnano is explicitly disabled.

### ❤️ Contributors

- LouisMazel <me@loicmazuel.com>

## v5.0.0-beta.44 (2026-09-29)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.0.0-beta.43...v5.0.0-beta.44)

### 🚀 Features

- **@maz-ui/upgrade:** Add MazPullToRefresh on-click to on-refresh codemod ([6553dbdd](https://github.com/LouisMazel/maz-ui/commit/6553dbdd))

  The upgrade tool now rewrites the `MazPullToRefresh` callback prop, renaming `on-click`/`onClick` (bound or static, kebab-case or camelCase) to `on-refresh`/`onRefresh`. The rewrite is scoped to `<MazPullToRefresh>` tags, so native click handlers and the `onClick` prop of other components are left untouched.

- **maz-ui:** Export global config types from plugins ([8f997dc8](https://github.com/LouisMazel/maz-ui/commit/8f997dc8))

  The types `GlobalizableProps`, `MazComponentName` and `MazUiDefaultsOptions` are now exported from the package entry, so you can type the `MazUi` global config and component defaults directly.

### 🩹 Fixes

- **maz-ui:** MazSidebar - outline style on nav btn ([78aca34c](https://github.com/LouisMazel/maz-ui/commit/78aca34c))
- **maz-ui:** MazSidebar - outline style on nav btn ([8bcc84f4](https://github.com/LouisMazel/maz-ui/commit/8bcc84f4))

### 📖 Documentation

- **docs:** Document MazPullToRefresh on-refresh migration ([50e1f689](https://github.com/LouisMazel/maz-ui/commit/50e1f689))

  Add section 17 covering the `MazPullToRefresh` `on-click` -> `on-refresh` rename, and clarify the codemod prompts to reference the "Required changes" sections.

- **docs:** Use maz: prefix in MazChecklist example ([0937e3b1](https://github.com/LouisMazel/maz-ui/commit/0937e3b1))

### 📦 Build

- **maz-ui:** Remove legacy tailwind config and redundant package fields ([700cc8db](https://github.com/LouisMazel/maz-ui/commit/700cc8db))

  Drop the legacy `tailwind.config.ts` (Tailwind v4 uses CSS-based config), remove the unused `autoprefixer` dependency and the redundant `main`/`module`/`unpkg`/`types` package fields (resolution is handled by `exports`), and point the VS Code Tailwind config to `src/tailwindcss/tailwind.css`.

- **deps:** Upgrade dependencies ([#1639](https://github.com/LouisMazel/maz-ui/pull/1639))

### ❤️ Contributors

- Mazel <me@loicmazuel.com>
- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v5.0.0-beta.43 (2026-09-15)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.0.0-beta.42...v5.0.0-beta.43)

### 🩹 Fixes

- **@maz-ui/eslint-config:** Scope unicorn/prefer-global-this to JS/TS files ([aedfd307](https://github.com/LouisMazel/maz-ui/commit/aedfd307))

  Linting a project that contains `.json`/`.jsonc`/`.yaml` files no longer
  crashes with "unicorn/prefer-global-this does not support the language jsonc".
  The rule is now applied only to JS/TS/Vue files, and only when the `unicorn`
  option is enabled, instead of to every language globally.

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v5.0.0-beta.42 (2026-07-15)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.0.0-beta.41...v5.0.0-beta.42)

### 🩹 Fixes

- **maz-ui:** MazBtn - fab button size ([b686b8abb](https://github.com/LouisMazel/maz-ui/commit/b686b8abb))

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v5.0.0-beta.41 (2026-07-08)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.0.0-beta.40...v5.0.0-beta.41)

### 🩹 Fixes

- **maz-ui:** MazPullToRefresh - ssr mismatch ([2c32c129c](https://github.com/LouisMazel/maz-ui/commit/2c32c129c))

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v5.0.0-beta.40 (2026-07-01)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.0.0-beta.39...v5.0.0-beta.40)

### 🩹 Fixes

- **maz-ui:** MazAvatar & MazLazyImg - image-height-full on safari browser ([538763d0b](https://github.com/LouisMazel/maz-ui/commit/538763d0b))
- **maz-ui:** VLazyImg - share observers, prevent leak and add disabled option ([b1d491e8b](https://github.com/LouisMazel/maz-ui/commit/b1d491e8b))

  The lazy image loader now shares a single pooled `IntersectionObserver` across every image and releases them on unmount, so pages rendering many `MazAvatar` or `MazLazyImg` no longer leak observers.
  New `disabled` option to load an image immediately, bypassing lazy loading:
  `v-lazy-img="{ src: '/photo.jpg', disabled: true }"`

### 📖 Documentation

- **docs:** MazAvatar, MazLazyImg & vLazyImg - refresh documentation ([e0cc1deae](https://github.com/LouisMazel/maz-ui/commit/e0cc1deae))

### 🧪 Tests

- **@maz-ui/mcp:** Include useDrag in documentation service expectations ([ed937a813](https://github.com/LouisMazel/maz-ui/commit/ed937a813))

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v5.0.0-beta.39 (2026-06-22)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.0.0-beta.38...v5.0.0-beta.39)

### 🚀 Features

- **maz-ui:** UseDrag - add pointer drag gesture composable ([dfbf71c01](https://github.com/LouisMazel/maz-ui/commit/dfbf71c01))

  Adds the `useDrag` composable to track a pointer drag gesture (touch, mouse and pen) in real time. It exposes the live `isDragging`, `offsetX`, `offsetY`, `distance` and `direction`, plus `onStart` / `onMove` / `onEnd` callbacks, with axis locking, a distance threshold and pointer-type filtering.

  ```ts
  const handle = ref()
  const { offsetY, isDragging } = useDrag(handle, {
    axis: 'y',
    onEnd: ({ offsetY }) => {
      if (offsetY > 120)
        close()
    },
  })
  ```

- **@maz-ui/nuxt:** Register useDrag composable for auto-import ([073c0e9b8](https://github.com/LouisMazel/maz-ui/commit/073c0e9b8))
- **maz-ui:** MazBottomSheet - add max-width, header, footer, slots and swipe-to-close ([e663c47eb](https://github.com/LouisMazel/maz-ui/commit/e663c47eb))

  `MazBottomSheet` now supports a `max-width` (constrained and centered on desktop, full-width on mobile), a real header with an optional `icon`, a `title` and a close button, and a `footer`. The `header`, `icon`, `title` and `footer` parts are all replaceable through slots.

  ```vue
  <MazBottomSheet v-model="open" title="Title" icon="/bell.svg" max-width="40rem">
    Your content
    <template #footer="{ close }">
      <MazBtn @click="close">Confirm</MazBtn>
    </template>
  </MazBottomSheet>
  ```

- **maz-ui:** MazTextarea - add size and minRows props ([c7092dca0](https://github.com/LouisMazel/maz-ui/commit/c7092dca0))

  `MazTextarea` gains a `size` prop (`mini`, `xs`, `sm`, `md`, `lg`, `xl`, mirroring MazInput sizes) that controls the padding and text size, and a `minRows` prop to set the initial/minimum height. Combine them, e.g. `size="md" :min-rows="1"`, to match a regular input height.

### 🩹 Fixes

- **@maz-ui/eslint-config:** Raise synckit timeout to avoid tailwind lint crash under load ([1aa967b45](https://github.com/LouisMazel/maz-ui/commit/1aa967b45))

  Prevents ESLint from crashing with `Atomics.wait() failed: timed-out` when `eslint-plugin-better-tailwindcss` resolves Tailwind in its worker under heavy parallel load. The worker timeout now defaults to 120s and can still be overridden with the `SYNCKIT_TIMEOUT` environment variable.

### 💅 Refactors

- **@maz-ui/utils:** Swipe - rework on pointer events ([d6141e464](https://github.com/LouisMazel/maz-ui/commit/d6141e464))

  `useSwipe` and the `Swipe` helper now rely on Pointer Events, so swipes are detected with touch, mouse and pen. A new `pointerTypes` option lets you restrict the allowed input types (e.g. `['touch']`).
  The `preventDefaultOnTouchMove` option is renamed to `preventDefaultOnMove`, and the directional callbacks (`onLeft`, `onRight`, `onUp`, `onDown`) now receive a `PointerEvent` instead of a `TouchEvent`.

### 📖 Documentation

- **docs:** UseDrag - add documentation ([46087cd1c](https://github.com/LouisMazel/maz-ui/commit/46087cd1c))
- **docs:** MazBottomSheet - document new features ([866e5b718](https://github.com/LouisMazel/maz-ui/commit/866e5b718))
- **docs:** UseSwipe - update for pointer events ([c194bc217](https://github.com/LouisMazel/maz-ui/commit/c194bc217))
- **docs:** MazTextarea - document size and minRows ([58691df1e](https://github.com/LouisMazel/maz-ui/commit/58691df1e))

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v5.0.0-beta.38 (2026-06-22)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.0.0-beta.37...v5.0.0-beta.38)

### 🩹 Fixes

- **maz-ui:** MazBtn - can disable overflow-hidden and fix fab applied classes ([5c79a1035](https://github.com/LouisMazel/maz-ui/commit/5c79a1035))

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v5.0.0-beta.37 (2026-06-22)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.0.0-beta.36...v5.0.0-beta.37)

### 🚀 Features

- **maz-ui:** MazTable - add min-width to header items and animated rows ([00ff7f483](https://github.com/LouisMazel/maz-ui/commit/00ff7f483))

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v5.0.0-beta.36 (2026-06-21)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.0.0-beta.35...v5.0.0-beta.36)

### 💅 Refactors

- **maz-ui:** ⚠️ MazPullToRefresh - rename onClick prop to onRefresh ([b41bb1637](https://github.com/LouisMazel/maz-ui/commit/b41bb1637))

  The `onClick` prop is renamed to `onRefresh` to reflect what it actually does: the callback runs when the refresh is triggered on release, not on a click.
  Update your usage from `:on-click="..."` to `:on-refresh="..."`.
  BREAKING CHANGE: the `onClick` prop of `MazPullToRefresh` is renamed to `onRefresh`.

### 📖 Documentation

- **docs:** MazPullToRefresh - use onRefresh prop ([7f7dc3260](https://github.com/LouisMazel/maz-ui/commit/7f7dc3260))

#### ⚠️ Breaking Changes

- **maz-ui:** ⚠️ MazPullToRefresh - rename onClick prop to onRefresh ([b41bb1637](https://github.com/LouisMazel/maz-ui/commit/b41bb1637))

  The `onClick` prop is renamed to `onRefresh` to reflect what it actually does: the callback runs when the refresh is triggered on release, not on a click.
  Update your usage from `:on-click="..."` to `:on-refresh="..."`.
  BREAKING CHANGE: the `onClick` prop of `MazPullToRefresh` is renamed to `onRefresh`.

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v5.0.0-beta.35 (2026-06-20)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.0.0-beta.34...v5.0.0-beta.35)

### 🩹 Fixes

- **maz-ui:** MazDropdown - enable dismiss behaviors by default ([404a5d0bd](https://github.com/LouisMazel/maz-ui/commit/404a5d0bd))

  The dropdown now closes on outside click and on `Escape`, and traps focus while open, without needing to set `close-on-click-outside`, `close-on-escape` or `trap-focus` explicitly.

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v5.0.0-beta.34 (2026-06-20)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.0.0-beta.33...v5.0.0-beta.34)

### 🩹 Fixes

- **maz-ui:** MazPopover - dismiss reliably on outside click and touch ([ef9ec9793](https://github.com/LouisMazel/maz-ui/commit/ef9ec9793))

  The popover now closes correctly on an outside click or tap, including on touch and mobile devices.

- **docs:** Increase top layout height on small screens ([2c8782170](https://github.com/LouisMazel/maz-ui/commit/2c8782170))

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v5.0.0-beta.33 (2026-06-18)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.0.0-beta.32...v5.0.0-beta.33)

### 🚀 Features

- **maz-ui:** MazTabsBar - add standalone prop to detach from a parent MazTabs ([e09eb4589](https://github.com/LouisMazel/maz-ui/commit/e09eb4589))

  Add a `standalone` prop to `MazTabsBar`. When set, the tabs bar ignores any surrounding `MazTabs` - its selection, `size`, `rounded-size` and `color` are no longer inherited - and is driven only by its own `v-model`. Use it for an independent switcher nested inside a page already wrapped by `MazTabs` (e.g. `<MazTabsBar v-model="selected" :items="items" standalone />`).

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v5.0.0-beta.32 (2026-06-18)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.0.0-beta.31...v5.0.0-beta.32)

### 🚀 Features

- **maz-ui:** MazTabsBar - standalone usage, size, rounded-size and active color ([f0a3b95dd](https://github.com/LouisMazel/maz-ui/commit/f0a3b95dd))

  `MazTabsBar` can now be used on its own, without `MazTabs`, as a standalone switcher with its own `v-model`. The model returns the selected tab index (1-based), or the item `value` when you provide one - declare your items `as const` to get a strict union type for the model and the `@update:model-value` event.
  Each tab is now rendered as a `MazBtn`, so you can set the `size` (`mini` to `xl`) and the `rounded-size` (`none` to `full`) of the bar, and pick the active tab `color`. These props work on `MazTabsBar`, on `MazTabs` (which forwards them to the bar), or globally via the `defaults` config. Each item also accepts `MazBtn` props (icons, `outlined`, `pastel`, etc.).
  Badges are still supported, and there is no breaking change.

### 🩹 Fixes

- **maz-ui:** MazLazyImg - do not stretch the error image when image-height-full is set ([789baa247](https://github.com/LouisMazel/maz-ui/commit/789baa247))

  When `image-height-full` is set, the error placeholder image is no longer forced to full height.

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v5.0.0-beta.31 (2026-06-15)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.0.0-beta.30...v5.0.0-beta.31)

### 🩹 Fixes

- **maz-ui:** MazAvatar & MazLazyImg - image-height-full apply height 100 to img element ([a7ec6106e](https://github.com/LouisMazel/maz-ui/commit/a7ec6106e))

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v5.0.0-beta.30 (2026-06-15)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.0.0-beta.29...v5.0.0-beta.30)

### 🚀 Features

- **maz-ui:** UseFormField - make ref option reactive and accept raw HTMLElement ([3ae99b940](https://github.com/LouisMazel/maz-ui/commit/3ae99b940))

  The `ref` option of `useFormField` is now reactive: a field rendered with `v-if` attaches its blur listeners automatically once it appears in the DOM, and removes them when unmounted. You can also pass a raw `HTMLElement` (e.g. `document.querySelector('input')`) in addition to a `Ref` or template ref.

### 🩹 Fixes

- **maz-ui:** UseFormValidator - revalidate eager fields on input after blur ([2145239cb](https://github.com/LouisMazel/maz-ui/commit/2145239cb))

  In `eager` mode, editing a field after it had been blurred now revalidates it on every change, so the field state and the form `isValid` stay in sync. The `scrollToError` returned by `useFormValidator` now also accepts an optional selector and respects the configured `scrollToError` option.

### 📖 Documentation

- **docs:** UseFormValidator - document reactive ref option ([3168a85ee](https://github.com/LouisMazel/maz-ui/commit/3168a85ee))

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v5.0.0-beta.29 (2026-06-14)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.0.0-beta.28...v5.0.0-beta.29)

### 🚀 Features

- **maz-ui:** MazAvatar - support size keywords, fix size scale and rework initials ([19f403e30](https://github.com/LouisMazel/maz-ui/commit/19f403e30))

  The `size` prop now accepts `MazSize` keywords in addition to CSS units: `mini` (24px), `xs` (32px), `sm` (40px), `md` (48px), `lg` (56px), `xl` (64px).
  CSS unit sizes now render at their real value: `size="2rem"` produces a 32px avatar (it was 3x too large before).
  Caption initials are now clearer:
  - single word: the first `letter-count` characters (`admin` with `letter-count="3"` gives `ADM`)
  - multiple words: the first letter of the first `letter-count` words (`Louis Mazel` gives `LM`)
    `letter-count` now defaults to `2` and initials are always uppercased.

- **maz-ui:** MazAnimatedElement - respect prefers-reduced-motion ([cefd1a98f](https://github.com/LouisMazel/maz-ui/commit/cefd1a98f))

  When `prefers-reduced-motion: reduce` is set, the element is now shown immediately without playing the intersection animation.

- **maz-ui:** MazContainer - add contentClass prop ([c648fb6a2](https://github.com/LouisMazel/maz-ui/commit/c648fb6a2))

  New `content-class` prop to pass custom classes to the inner content wrapper.

- **@maz-ui/upgrade:** MazAvatar - auto-multiply static size units by 3 ([6763fb255](https://github.com/LouisMazel/maz-ui/commit/6763fb255))

  The upgrade tool now rewrites `MazAvatar` static `size` values to match the v5 scale fix: a CSS-unit `size` no longer renders 3x too large, so the codemod multiplies the value by 3 to preserve the exact render (`size="2rem"` becomes `size="6rem"`). Every CSS unit is supported. `MazSize` keywords are left as-is, and bound `:size` expressions are reported as a warning for manual review.

### 📖 Documentation

- **docs:** Document MazAvatar size scale change in v5 migration guide ([4755722ca](https://github.com/LouisMazel/maz-ui/commit/4755722ca))

### 🧪 Tests

- **maz-ui:** Adjust coverage thresholds ([81b05d30b](https://github.com/LouisMazel/maz-ui/commit/81b05d30b))

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v5.0.0-beta.28 (2026-06-10)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.0.0-beta.27...v5.0.0-beta.28)

### 💅 Refactors

- **maz-ui:** MazDropdown - linked item can have a click action ([6edaf2f97](https://github.com/LouisMazel/maz-ui/commit/6edaf2f97))

### 📦 Build

- **deps:** Upgrade dependencies ([82851e195](https://github.com/LouisMazel/maz-ui/commit/82851e195))

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v5.0.0-beta.27 (2026-06-10)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.0.0-beta.26...v5.0.0-beta.27)

### 🚀 Features

- **maz-ui:** MazBtn - now you can choose the color of the button text label ([20d0699ee](https://github.com/LouisMazel/maz-ui/commit/20d0699ee))
- **maz-ui:** MazDropdown - add prepend and append slots, items-size ([10f87686a](https://github.com/LouisMazel/maz-ui/commit/10f87686a))

### 💅 Refactors

- **maz-ui:** MazMarkdownEditor - auto close heading dropdown on click ([f6ed82d36](https://github.com/LouisMazel/maz-ui/commit/f6ed82d36))

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v5.0.0-beta.26 (2026-06-10)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.0.0-beta.25...v5.0.0-beta.26)

### 🚀 Features

- **@maz-ui/node:** ExecPromise - add timeout option ([db545d0a2](https://github.com/LouisMazel/maz-ui/commit/db545d0a2))

  Pass a `timeout` (in milliseconds) to abort a command once it exceeds the given
  duration: the process is killed and the promise rejects with a `timed out after <ms>ms` error. No timeout is applied by default.

- **@maz-ui/node:** ExecPromise - support env, maxBuffer, killSignal, shell and signal options ([5867a6876](https://github.com/LouisMazel/maz-ui/commit/5867a6876))

  New options forwarded to the command:
  - `env`: extra environment variables, merged on top of `process.env`
  - `maxBuffer`: max bytes on stdout/stderr before the command is killed (default 1 MiB)
  - `killSignal`: signal used to kill the command on timeout/abort (default SIGTERM)
  - `shell`: shell used to run the command
  - `signal`: an `AbortSignal` to cancel the command
    The options type is now exported as `ExecPromiseOptions`.

### 🩹 Fixes

- **@maz-ui/node:** ExecPromise - redact secrets in command logs and errors ([903cbc080](https://github.com/LouisMazel/maz-ui/commit/903cbc080))

  Secrets (npm auth tokens, --token/--password flags, provider tokens like
  npm*/ghp*, JWTs, basic-auth URLs) are now masked in execPromise logs and in
  the rejected error, instead of being printed in clear. Long tokens keep their
  first and last 4 characters visible (e.g. `npm_***J1iF`) so the right
  credential stays recognizable.
  The `redactSecrets` and `redactError` helpers are also exported for reuse.

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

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
- **@maz-ui/eslint-config:** Add maz/tailwind-no-arbitrary-px rule and maz plugin ([00ff1b837](https://github.com/LouisMazel/maz-ui/commit/00ff1b837))

  Ships a new ESLint plugin under the `maz/*` namespace, starting with `maz/tailwind-no-arbitrary-px` which forbids `px` units inside Tailwind arbitrary value classes (`w-[16px]`, `[gap:24px]`, …) and autofixes them to `rem` (or `em`).
  The plugin and rule are registered automatically when `tailwindcss` is enabled in `defineConfig`. Configure via the `tailwindcss.noArbitraryPx` shortcut or via a standard ESLint `rules` override:

  ```ts
  defineConfig({
    tailwindcss: {
      preset: 'recommended',
      noArbitraryPx: { baseFontSize: 16, unit: 'rem', severity: 'error' },
    },
  })
  ```

  `mazPlugin` is also exported for users who want to wire the rule manually without enabling the full Tailwind preset.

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

- **maz-ui:** Improve MazSidebar ([da1e2627d](https://github.com/LouisMazel/maz-ui/commit/da1e2627d))
- **maz-ui:** MazSidebar - close/open persistent ([#1581](https://github.com/LouisMazel/maz-ui/pull/1581))
  - feat(maz-ui): MazSidebar - close/open persistent
  - test(maz-ui): improve coverage for MazSidebar persistence and MazCheckbox keyboard handler

- **maz-ui:** MazSidebar - close/open persistent on SSR ([2cdfe37df](https://github.com/LouisMazel/maz-ui/commit/2cdfe37df))
- Move cookie utils from themes to utils ([4f711709d](https://github.com/LouisMazel/maz-ui/commit/4f711709d))
- **docs:** Ecosystem documentations ([#1582](https://github.com/LouisMazel/maz-ui/pull/1582))
- **maz-ui:** MazSidebar - add 'hover' collapsible mode ([#1586](https://github.com/LouisMazel/maz-ui/pull/1586))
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
- **@maz-ui/eslint-config:** Add maz/tailwind-no-arbitrary-px rule and maz plugin ([7aba9ace3](https://github.com/LouisMazel/maz-ui/commit/7aba9ace3))

  Ships a new ESLint plugin under the `maz/*` namespace, starting with `maz/tailwind-no-arbitrary-px` which forbids `px` units inside Tailwind arbitrary value classes (`w-[16px]`, `[gap:24px]`, …) and autofixes them to `rem` (or `em`).
  The plugin and rule are registered automatically when `tailwindcss` is enabled in `defineConfig`. Configure via the `tailwindcss.noArbitraryPx` shortcut or via a standard ESLint `rules` override:

  ```ts
  defineConfig({
    tailwindcss: {
      preset: 'recommended',
      noArbitraryPx: { baseFontSize: 16, unit: 'rem', severity: 'error' },
    },
  })
  ```

  `mazPlugin` is also exported for users who want to wire the rule manually without enabling the full Tailwind preset.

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

- **maz-ui:** Improve MazSidebar ([d7e88ece5](https://github.com/LouisMazel/maz-ui/commit/d7e88ece5))
- **maz-ui:** MazSidebar - close/open persistent ([#1581](https://github.com/LouisMazel/maz-ui/pull/1581))
  - feat(maz-ui): MazSidebar - close/open persistent
  - test(maz-ui): improve coverage for MazSidebar persistence and MazCheckbox keyboard handler

- **maz-ui:** MazSidebar - close/open persistent on SSR ([cde8b9312](https://github.com/LouisMazel/maz-ui/commit/cde8b9312))
- Move cookie utils from themes to utils ([62766a6ee](https://github.com/LouisMazel/maz-ui/commit/62766a6ee))
- **docs:** Ecosystem documentations ([#1582](https://github.com/LouisMazel/maz-ui/pull/1582))
- **maz-ui:** MazSidebar - add 'hover' collapsible mode ([#1586](https://github.com/LouisMazel/maz-ui/pull/1586))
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
- **maz-ui:** MazBtn - fix loading layout ([79f0b8e9c](https://github.com/LouisMazel/maz-ui/commit/79f0b8e9c))
- **maz-ui:** MazDatePicker - use dayjs ESM instead of CJS ([62de448c4](https://github.com/LouisMazel/maz-ui/commit/62de448c4))
- **maz-ui:** MazDatePicker tests - align dayjs imports with ESM ([e1927a9a6](https://github.com/LouisMazel/maz-ui/commit/e1927a9a6))
- **docs:** Bundle dayjs for SSR to handle extension-less ESM imports ([d113d9083](https://github.com/LouisMazel/maz-ui/commit/d113d9083))
- **maz-ui:** MazTable - scrollable behaviour ([5a7f3977b](https://github.com/LouisMazel/maz-ui/commit/5a7f3977b))
- **maz-ui:** Inputs - auto-fill with SSR ([9da60f52b](https://github.com/LouisMazel/maz-ui/commit/9da60f52b))
- **@maz-ui/themes:** Auto color-scheme issue ([e9cc995af](https://github.com/LouisMazel/maz-ui/commit/e9cc995af))
- **@maz-ui/nuxt:** Color mode reverts to dark on client navigation ([#1587](https://github.com/LouisMazel/maz-ui/pull/1587))
- Add default condition to exports for CJS resolver fallback ([3d078772a](https://github.com/LouisMazel/maz-ui/commit/3d078772a))
- **maz-ui:** MazBtn - fix loading layout ([b7c715a00](https://github.com/LouisMazel/maz-ui/commit/b7c715a00))
- **maz-ui:** MazDatePicker - use dayjs ESM instead of CJS ([9557f0eab](https://github.com/LouisMazel/maz-ui/commit/9557f0eab))
- **maz-ui:** MazDatePicker tests - align dayjs imports with ESM ([26bc6b083](https://github.com/LouisMazel/maz-ui/commit/26bc6b083))
- **docs:** Bundle dayjs for SSR to handle extension-less ESM imports ([cbd408700](https://github.com/LouisMazel/maz-ui/commit/cbd408700))
- **maz-ui:** MazTable - scrollable behaviour ([bfb42aeba](https://github.com/LouisMazel/maz-ui/commit/bfb42aeba))
- **maz-ui:** Inputs - auto-fill with SSR ([9d0795031](https://github.com/LouisMazel/maz-ui/commit/9d0795031))
- **@maz-ui/themes:** Auto color-scheme issue ([b7d3c2baa](https://github.com/LouisMazel/maz-ui/commit/b7d3c2baa))
- **@maz-ui/nuxt:** Color mode reverts to dark on client navigation ([#1587](https://github.com/LouisMazel/maz-ui/pull/1587))

### 💅 Refactors

- **maz-ui:** MazSwitch - cursor color to be more visible when not active ([beb332941](https://github.com/LouisMazel/maz-ui/commit/beb332941))
- **maz-ui:** MazSwitch - cursor color to be more visible when not active ([bd8d4ea7d](https://github.com/LouisMazel/maz-ui/commit/bd8d4ea7d))

### 📦 Build

- Upgrade dependencies ([42df1a9f4](https://github.com/LouisMazel/maz-ui/commit/42df1a9f4))
- Upgrade relizy ([937ff7555](https://github.com/LouisMazel/maz-ui/commit/937ff7555))
- Upgrade dependencies ([#1583](https://github.com/LouisMazel/maz-ui/pull/1583))
  - build: upgrade dependencies
  - build: update pnpm-workspace.yaml
  - chore: add eslint-config dep to root package.json
  - build: upgrade major dependencies (#1584)

- Upgrade dependencies ([8ad3dd67f](https://github.com/LouisMazel/maz-ui/commit/8ad3dd67f))
- Upgrade relizy ([4e65e73a7](https://github.com/LouisMazel/maz-ui/commit/4e65e73a7))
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
- **@maz-ui/eslint-config:** Add maz/tailwind-no-arbitrary-px rule and maz plugin ([2b52d922d](https://github.com/LouisMazel/maz-ui/commit/2b52d922d))

  Ships a new ESLint plugin under the `maz/*` namespace, starting with `maz/tailwind-no-arbitrary-px` which forbids `px` units inside Tailwind arbitrary value classes (`w-[16px]`, `[gap:24px]`, …) and autofixes them to `rem` (or `em`).
  The plugin and rule are registered automatically when `tailwindcss` is enabled in `defineConfig`. Configure via the `tailwindcss.noArbitraryPx` shortcut or via a standard ESLint `rules` override:

  ```ts
  defineConfig({
    tailwindcss: {
      preset: 'recommended',
      noArbitraryPx: { baseFontSize: 16, unit: 'rem', severity: 'error' },
    },
  })
  ```

  `mazPlugin` is also exported for users who want to wire the rule manually without enabling the full Tailwind preset.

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

- **maz-ui:** Improve MazSidebar ([a71e0543a](https://github.com/LouisMazel/maz-ui/commit/a71e0543a))
- **maz-ui:** MazSidebar - close/open persistent ([#1581](https://github.com/LouisMazel/maz-ui/pull/1581))
  - feat(maz-ui): MazSidebar - close/open persistent
  - test(maz-ui): improve coverage for MazSidebar persistence and MazCheckbox keyboard handler

- **maz-ui:** MazSidebar - close/open persistent on SSR ([6839d8276](https://github.com/LouisMazel/maz-ui/commit/6839d8276))
- Move cookie utils from themes to utils ([352083972](https://github.com/LouisMazel/maz-ui/commit/352083972))
- **docs:** Ecosystem documentations ([#1582](https://github.com/LouisMazel/maz-ui/pull/1582))
- **maz-ui:** MazSidebar - add 'hover' collapsible mode ([#1586](https://github.com/LouisMazel/maz-ui/pull/1586))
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
- **@maz-ui/eslint-config:** Add maz/tailwind-no-arbitrary-px rule and maz plugin ([00ff1b837](https://github.com/LouisMazel/maz-ui/commit/00ff1b837))

  Ships a new ESLint plugin under the `maz/*` namespace, starting with `maz/tailwind-no-arbitrary-px` which forbids `px` units inside Tailwind arbitrary value classes (`w-[16px]`, `[gap:24px]`, …) and autofixes them to `rem` (or `em`).
  The plugin and rule are registered automatically when `tailwindcss` is enabled in `defineConfig`. Configure via the `tailwindcss.noArbitraryPx` shortcut or via a standard ESLint `rules` override:

  ```ts
  defineConfig({
    tailwindcss: {
      preset: 'recommended',
      noArbitraryPx: { baseFontSize: 16, unit: 'rem', severity: 'error' },
    },
  })
  ```

  `mazPlugin` is also exported for users who want to wire the rule manually without enabling the full Tailwind preset.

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

- **maz-ui:** Improve MazSidebar ([da1e2627d](https://github.com/LouisMazel/maz-ui/commit/da1e2627d))
- **maz-ui:** MazSidebar - close/open persistent ([#1581](https://github.com/LouisMazel/maz-ui/pull/1581))
  - feat(maz-ui): MazSidebar - close/open persistent
  - test(maz-ui): improve coverage for MazSidebar persistence and MazCheckbox keyboard handler

- **maz-ui:** MazSidebar - close/open persistent on SSR ([2cdfe37df](https://github.com/LouisMazel/maz-ui/commit/2cdfe37df))
- Move cookie utils from themes to utils ([4f711709d](https://github.com/LouisMazel/maz-ui/commit/4f711709d))
- **docs:** Ecosystem documentations ([#1582](https://github.com/LouisMazel/maz-ui/pull/1582))
- **maz-ui:** MazSidebar - add 'hover' collapsible mode ([#1586](https://github.com/LouisMazel/maz-ui/pull/1586))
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
- **maz-ui:** MazBtn - fix loading layout ([b7846572a](https://github.com/LouisMazel/maz-ui/commit/b7846572a))
- **maz-ui:** MazDatePicker - use dayjs ESM instead of CJS ([299d06662](https://github.com/LouisMazel/maz-ui/commit/299d06662))
- **maz-ui:** MazDatePicker tests - align dayjs imports with ESM ([e07a7bd15](https://github.com/LouisMazel/maz-ui/commit/e07a7bd15))
- **docs:** Bundle dayjs for SSR to handle extension-less ESM imports ([fc329c286](https://github.com/LouisMazel/maz-ui/commit/fc329c286))
- **maz-ui:** MazTable - scrollable behaviour ([6a45701be](https://github.com/LouisMazel/maz-ui/commit/6a45701be))
- **maz-ui:** Inputs - auto-fill with SSR ([da00bc2da](https://github.com/LouisMazel/maz-ui/commit/da00bc2da))
- **@maz-ui/themes:** Auto color-scheme issue ([58faa8e0e](https://github.com/LouisMazel/maz-ui/commit/58faa8e0e))
- **@maz-ui/nuxt:** Color mode reverts to dark on client navigation ([#1587](https://github.com/LouisMazel/maz-ui/pull/1587))
- Add default condition to exports for CJS resolver fallback ([d63f00ae2](https://github.com/LouisMazel/maz-ui/commit/d63f00ae2))
- **maz-ui:** MazBtn - fix loading layout ([79f0b8e9c](https://github.com/LouisMazel/maz-ui/commit/79f0b8e9c))
- **maz-ui:** MazDatePicker - use dayjs ESM instead of CJS ([62de448c4](https://github.com/LouisMazel/maz-ui/commit/62de448c4))
- **maz-ui:** MazDatePicker tests - align dayjs imports with ESM ([e1927a9a6](https://github.com/LouisMazel/maz-ui/commit/e1927a9a6))
- **docs:** Bundle dayjs for SSR to handle extension-less ESM imports ([d113d9083](https://github.com/LouisMazel/maz-ui/commit/d113d9083))
- **maz-ui:** MazTable - scrollable behaviour ([5a7f3977b](https://github.com/LouisMazel/maz-ui/commit/5a7f3977b))
- **maz-ui:** Inputs - auto-fill with SSR ([9da60f52b](https://github.com/LouisMazel/maz-ui/commit/9da60f52b))
- **@maz-ui/themes:** Auto color-scheme issue ([e9cc995af](https://github.com/LouisMazel/maz-ui/commit/e9cc995af))
- **@maz-ui/nuxt:** Color mode reverts to dark on client navigation ([#1587](https://github.com/LouisMazel/maz-ui/pull/1587))

### 💅 Refactors

- **maz-ui:** MazSwitch - cursor color to be more visible when not active ([66f0a16fd](https://github.com/LouisMazel/maz-ui/commit/66f0a16fd))
- **maz-ui:** MazSwitch - cursor color to be more visible when not active ([beb332941](https://github.com/LouisMazel/maz-ui/commit/beb332941))

### 📦 Build

- Upgrade dependencies ([69a1869b6](https://github.com/LouisMazel/maz-ui/commit/69a1869b6))
- Upgrade relizy ([a334bf17c](https://github.com/LouisMazel/maz-ui/commit/a334bf17c))
- Upgrade dependencies ([#1583](https://github.com/LouisMazel/maz-ui/pull/1583))
  - build: upgrade dependencies
  - build: update pnpm-workspace.yaml
  - chore: add eslint-config dep to root package.json
  - build: upgrade major dependencies (#1584)

- Upgrade dependencies ([42df1a9f4](https://github.com/LouisMazel/maz-ui/commit/42df1a9f4))
- Upgrade relizy ([937ff7555](https://github.com/LouisMazel/maz-ui/commit/937ff7555))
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

## v5.0.0-beta.23 (2026-06-04)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.0.0-beta.22...v5.0.0-beta.23)

### 💅 Refactors

- **maz-ui:** MazSwitch - cursor color to be more visible when not active ([66f0a16fd](https://github.com/LouisMazel/maz-ui/commit/66f0a16fd))

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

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

### 🩹 Fixes

- **@maz-ui/nuxt:** Color mode reverts to dark on client navigation ([#1587](https://github.com/LouisMazel/maz-ui/pull/1587))

### ❤️ Contributors

- Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v5.0.0-beta.21 (2026-05-20)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.0.0-beta.20...v5.0.0-beta.21)

### 🚀 Features

- **maz-ui:** MazSidebar - add 'hover' collapsible mode ([#1586](https://github.com/LouisMazel/maz-ui/pull/1586))

### ❤️ Contributors

- Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v5.0.0-beta.20 (2026-05-20)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.0.0-beta.19...v5.0.0-beta.20)

### 🩹 Fixes

- **@maz-ui/themes:** Auto color-scheme issue ([58faa8e0e](https://github.com/LouisMazel/maz-ui/commit/58faa8e0e))

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v5.0.0-beta.19 (2026-05-19)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.0.0-beta.18...v5.0.0-beta.19)

### 🩹 Fixes

- **maz-ui:** Inputs - auto-fill with SSR ([da00bc2da](https://github.com/LouisMazel/maz-ui/commit/da00bc2da))

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v5.0.0-beta.18 (2026-05-19)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.0.0-beta.17...v5.0.0-beta.18)

### 🚀 Features

- **docs:** Ecosystem documentations ([#1582](https://github.com/LouisMazel/maz-ui/pull/1582))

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

## v5.0.0-beta.15 (2026-05-18)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.0.0-beta.14...v5.0.0-beta.15)

### 🚀 Features

- **maz-ui:** MazSidebar - close/open persistent ([#1581](https://github.com/LouisMazel/maz-ui/pull/1581))
  - feat(maz-ui): MazSidebar - close/open persistent
  - test(maz-ui): improve coverage for MazSidebar persistence and MazCheckbox keyboard handler

### ❤️ Contributors

- Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v5.0.0-beta.14 (2026-05-18)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.0.0-beta.13...v5.0.0-beta.14)

### 🚀 Features

- **maz-ui:** Improve MazSidebar ([a71e0543a](https://github.com/LouisMazel/maz-ui/commit/a71e0543a))

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v5.0.0-beta.13 (2026-05-18)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.0.0-beta.12...v5.0.0-beta.13)

### 🩹 Fixes

- **maz-ui:** MazDatePicker tests - align dayjs imports with ESM ([e07a7bd15](https://github.com/LouisMazel/maz-ui/commit/e07a7bd15))
- **docs:** Bundle dayjs for SSR to handle extension-less ESM imports ([fc329c286](https://github.com/LouisMazel/maz-ui/commit/fc329c286))
- **maz-ui:** MazTable - scrollable behaviour ([6a45701be](https://github.com/LouisMazel/maz-ui/commit/6a45701be))

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v5.0.0-beta.12 (2026-05-16)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.0.0-beta.11...v5.0.0-beta.12)

### 🩹 Fixes

- **maz-ui:** MazDatePicker - use dayjs ESM instead of CJS ([299d06662](https://github.com/LouisMazel/maz-ui/commit/299d06662))

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v5.0.0-beta.11 (2026-05-15)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.0.0-beta.10...v5.0.0-beta.11)

No relevant changes since last release

## v5.0.0-beta.10 (2026-05-15)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.0.0-beta.9...v5.0.0-beta.10)

### 🩹 Fixes

- **maz-ui:** MazBtn - fix loading layout ([b7846572a](https://github.com/LouisMazel/maz-ui/commit/b7846572a))

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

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

### 📦 Build

- Upgrade relizy ([a334bf17c](https://github.com/LouisMazel/maz-ui/commit/a334bf17c))

### ❤️ Contributors

- Mazel ([@LouisMazel](https://github.com/LouisMazel))
- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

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

### 🚀 Features

- **@maz-ui/eslint-config:** Add maz/tailwind-no-arbitrary-px rule and maz plugin ([2b52d922](https://github.com/LouisMazel/maz-ui/commit/2b52d922))

  Ships a new ESLint plugin under the `maz/*` namespace, starting with `maz/tailwind-no-arbitrary-px` which forbids `px` units inside Tailwind arbitrary value classes (`w-[16px]`, `[gap:24px]`, …) and autofixes them to `rem` (or `em`).
  The plugin and rule are registered automatically when `tailwindcss` is enabled in `defineConfig`. Configure via the `tailwindcss.noArbitraryPx` shortcut or via a standard ESLint `rules` override:

  ```ts
  defineConfig({
    tailwindcss: {
      preset: 'recommended',
      noArbitraryPx: { baseFontSize: 16, unit: 'rem', severity: 'error' },
    },
  })
  ```

  `mazPlugin` is also exported for users who want to wire the rule manually without enabling the full Tailwind preset.

### 📦 Build

- Upgrade dependencies ([69a1869b](https://github.com/LouisMazel/maz-ui/commit/69a1869b))

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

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

### 🩹 Fixes

- **docs:** Display demos ([3364ce2f](https://github.com/LouisMazel/maz-ui/commit/3364ce2f))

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
- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.9.3 (2026-04-23)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.9.2...v4.9.3)

### 🩹 Fixes

- **maz-ui:** Prevent spurious router link warning on MazBtn, MazCard and MazAvatar ([235da67c](https://github.com/LouisMazel/maz-ui/commit/235da67c))

### 💅 Refactors

- **@maz-ui/mcp:** Use import attributes 'with' instead of deprecated 'assert' ([4eec201d](https://github.com/LouisMazel/maz-ui/commit/4eec201d))

### 📖 Documentation

- **maz-ui:** Update README icon import examples to per-icon paths ([d2b56e88](https://github.com/LouisMazel/maz-ui/commit/d2b56e88))

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.9.2 (2026-04-22)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.9.1...v4.9.2)

### 🩹 Fixes

- **lib:** Add TypeScript 6 compatibility for CSS subpath exports ([3c8210fc](https://github.com/LouisMazel/maz-ui/commit/3c8210fc))

  TypeScript 6 raises TS2882 when a side-effect import (e.g. `import
'maz-ui/styles'`) resolves to a subpath export that has no `types`
  field.
  Fixes #1531

- **maz-ui:** Sync MazInput state on browser autofill ([5c65c4bf](https://github.com/LouisMazel/maz-ui/commit/5c65c4bf))

  Fixes the floating label staying down and the value being wiped when the browser autofills the input.

- **maz-ui:** Sync MazTextarea state on browser autofill ([0a61d844](https://github.com/LouisMazel/maz-ui/commit/0a61d844))

  Applies the same autofill handling to MazTextarea.

### 💅 Refactors

- **maz-ui:** Reduce MazBtn CSS bundle size with CSS variables ([62ea9a12](https://github.com/LouisMazel/maz-ui/commit/62ea9a12))

  Replace 24 color-specific CSS blocks (8 colors x 3 variants) with 3
  generic rules driven by inline CSS variables. Style block 57% smaller.

- **maz-ui:** Reduce MazSpinner CSS bundle size with CSS variable ([55c0298f](https://github.com/LouisMazel/maz-ui/commit/55c0298f))
- **maz-ui:** Reduce MazBadge CSS bundle size with CSS variables ([745a470a](https://github.com/LouisMazel/maz-ui/commit/745a470a))
- **maz-ui:** Reduce MazSlider CSS bundle size with CSS variable ([ff1f833b](https://github.com/LouisMazel/maz-ui/commit/ff1f833b))

### 📦 Build

- Reset correctly vue peer dependencies versions ([23112bd2](https://github.com/LouisMazel/maz-ui/commit/23112bd2))

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))
- YOLO Agent <agent@yolo.dev>

## v4.9.2-beta.0 (2026-04-21)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.9.1...v4.9.2-beta.0)

### 🩹 Fixes

- **lib:** Add TypeScript 6 compatibility for CSS subpath exports ([69b73108](https://github.com/LouisMazel/maz-ui/commit/69b73108))

  TypeScript 6 raises TS2882 when a side-effect import (e.g. `import
'maz-ui/styles'`) resolves to a subpath export that has no `types`
  field.
  Fixes #1531

- **maz-ui:** Sync MazInput state on browser autofill ([d12c8bd2](https://github.com/LouisMazel/maz-ui/commit/d12c8bd2))

  Fixes the floating label staying down and the value being wiped when the browser autofills the input.

- **maz-ui:** Sync MazTextarea state on browser autofill ([eb36c32c](https://github.com/LouisMazel/maz-ui/commit/eb36c32c))

  Applies the same autofill handling to MazTextarea.

### 💅 Refactors

- **maz-ui:** Reduce MazBtn CSS bundle size with CSS variables ([de5d65bc](https://github.com/LouisMazel/maz-ui/commit/de5d65bc))

  Replace 24 color-specific CSS blocks (8 colors x 3 variants) with 3
  generic rules driven by inline CSS variables. Style block 57% smaller.

- **maz-ui:** Reduce MazSpinner CSS bundle size with CSS variable ([582bda1d](https://github.com/LouisMazel/maz-ui/commit/582bda1d))
- **maz-ui:** Reduce MazBadge CSS bundle size with CSS variables ([03109e27](https://github.com/LouisMazel/maz-ui/commit/03109e27))
- **maz-ui:** Reduce MazSlider CSS bundle size with CSS variable ([c61d2bb0](https://github.com/LouisMazel/maz-ui/commit/c61d2bb0))

### 📦 Build

- Reset correctly vue peer dependencies versions ([23112bd2](https://github.com/LouisMazel/maz-ui/commit/23112bd2))

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))
- YOLO Agent <agent@yolo.dev>

## v4.9.1 (2026-04-15)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.9.0...v4.9.1)

### 🚀 Features

- **maz-ui:** Add topLabel prop and autogrow toggle to MazTextarea ([808bc789](https://github.com/LouisMazel/maz-ui/commit/808bc789))
  - `topLabel`: displays a static label above the textarea, supports error/success/warning states
  - `autogrow` (default: true): set to `false` to disable auto-expand and use a fixed-height textarea with manual resize

- **maz-ui:** Add topLabel prop and autogrow toggle to MazTextarea ([28faa9cc](https://github.com/LouisMazel/maz-ui/commit/28faa9cc))
  - `topLabel`: displays a static label above the textarea, supports error/success/warning states
  - `autogrow` (default: true): set to `false` to disable auto-expand and use a fixed-height textarea with manual resize

### 🔥 Performance

- **maz-ui:** Replace JS autogrow with native CSS field-sizing in MazTextarea ([63a1ee7b](https://github.com/LouisMazel/maz-ui/commit/63a1ee7b))

  Use the native CSS `field-sizing: content` property instead of the JavaScript
  TextareaAutogrow class. This eliminates resize/focus event listeners, DOM height
  recalculations, and the MutationObserver overhead — resulting in zero JS cost
  for textarea auto-sizing.

### 🩹 Fixes

- **@maz-ui/nuxt:** SSR build with toast plugin anc Vite@8 (Rolldown) ([1e063c17](https://github.com/LouisMazel/maz-ui/commit/1e063c17))
- **@maz-ui/nuxt:** ColorMode config option overrides user cookie preference on page reload ([94ac2b65](https://github.com/LouisMazel/maz-ui/commit/94ac2b65))

### 💅 Refactors

- **maz-ui:** Check slot content to render the slot ([323c609b](https://github.com/LouisMazel/maz-ui/commit/323c609b))
- **maz-ui:** Use base rounded size in all components to inherits theme value ([444c24fc](https://github.com/LouisMazel/maz-ui/commit/444c24fc))
- **maz-ui:** Use base rounded size in all components to inherits theme value ([c5bdf98a](https://github.com/LouisMazel/maz-ui/commit/c5bdf98a))

### 📦 Build

- Upgrade dependencies ([58c9be1e](https://github.com/LouisMazel/maz-ui/commit/58c9be1e))
- Upgrade dependencies ([b43bbf17](https://github.com/LouisMazel/maz-ui/commit/b43bbf17))

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.9.1-beta.7 (2026-03-25)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.9.1-beta.6...v4.9.1-beta.7)

### 🚀 Features

- **maz-ui:** Add topLabel prop and autogrow toggle to MazTextarea ([9abda53f](https://github.com/LouisMazel/maz-ui/commit/9abda53f))
  - `topLabel`: displays a static label above the textarea, supports error/success/warning states
  - `autogrow` (default: true): set to `false` to disable auto-expand and use a fixed-height textarea with manual resize

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.9.1-beta.6 (2026-03-25)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.9.1-beta.5...v4.9.1-beta.6)

### 🚀 Features

- **maz-ui:** Add topLabel prop and autogrow toggle to MazTextarea ([db19dcfd](https://github.com/LouisMazel/maz-ui/commit/db19dcfd))
  - `topLabel`: displays a static label above the textarea, supports error/success/warning states
  - `autogrow` (default: true): set to `false` to disable auto-expand and use a fixed-height textarea with manual resize

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.9.1-beta.5 (2026-03-25)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.9.1-beta.4...v4.9.1-beta.5)

### 🔥 Performance

- **maz-ui:** Replace JS autogrow with native CSS field-sizing in MazTextarea ([b35d8bfd](https://github.com/LouisMazel/maz-ui/commit/b35d8bfd))

  Use the native CSS `field-sizing: content` property instead of the JavaScript
  TextareaAutogrow class. This eliminates resize/focus event listeners, DOM height
  recalculations, and the MutationObserver overhead — resulting in zero JS cost
  for textarea auto-sizing.

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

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

### 💅 Refactors

- **maz-ui:** Use base rounded size in all components to inherits theme value ([1158e9a3](https://github.com/LouisMazel/maz-ui/commit/1158e9a3))

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.9.1-beta.1 (2026-03-21)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.9.1-beta.0...v4.9.1-beta.1)

### 💅 Refactors

- **maz-ui:** Use base rounded size in all components to inherits theme value ([232b241f](https://github.com/LouisMazel/maz-ui/commit/232b241f))

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.9.1-beta.0 (2026-03-21)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.9.0...v4.9.1-beta.0)

### 💅 Refactors

- **maz-ui:** Check slot content to render the slot ([3d668ebb](https://github.com/LouisMazel/maz-ui/commit/3d668ebb))

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.9.0 (2026-03-19)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.8.0...v4.9.0)

### 🚀 Features

- **@maz-ui/mcp:** Search engine improvements ([dc7d67e0](https://github.com/LouisMazel/maz-ui/commit/dc7d67e0))
- **@maz-ui/nuxt:** Provide NuxtLink component via maz-link-component plugin ([3a409ba9](https://github.com/LouisMazel/maz-ui/commit/3a409ba9))

  New plugin that uses defineNuxtLink({}) and provides it via app.provide('mazLinkComponent'). This allows maz-ui components (MazLink, MazBtn, MazCard, MazAvatar) to automatically use NuxtLink when the @maz-ui/nuxt module is installed, enabling prefetching and proper SSR href rendering.

- **@maz-ui/themes:** Persist resolved color mode in cookie for SSR dark mode detection ([abfb1bb8](https://github.com/LouisMazel/maz-ui/commit/abfb1bb8))

### 🩹 Fixes

- **maz-ui:** Use provide/inject to resolve NuxtLink in resolveLinkComponent ([5a84767c](https://github.com/LouisMazel/maz-ui/commit/5a84767c))

  resolveLinkComponent now checks for a provided link component via inject('mazLinkComponent') before falling back to RouterLink from appContext.components. This fixes NuxtLink not being detected in Nuxt apps because it is auto-imported and not registered in the global component registry. The @maz-ui/nuxt module provides NuxtLink automatically via a new plugin.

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

### 🩹 Fixes

- **@maz-ui/eslint-config:** Don't apply vue rules on MD files ([de28ef07d](https://github.com/LouisMazel/maz-ui/commit/de28ef07d))

### 📦 Build

- **@maz-ui/eslint-config:** Upggrade @antfu/eslint-config to v7.7.2 ([4014c0a56](https://github.com/LouisMazel/maz-ui/commit/4014c0a56))

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.7.10-beta.0 (2026-03-16)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.7.9...v4.7.10-beta.0)

### 🩹 Fixes

- **@maz-ui/eslint-config:** Don't apply vue rules on MD files ([9850e815](https://github.com/LouisMazel/maz-ui/commit/9850e815))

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

### 🩹 Fixes

- **maz-ui:** Replace icons barrel imports by selective imports ([72b3299c](https://github.com/LouisMazel/maz-ui/commit/72b3299c))

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.7.7 (2026-03-15)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.7.6...v4.7.7)

### 🩹 Fixes

- **@maz-ui/eslint-config:** Restrict sonarjs config to JS/TS/Vue files ([7584744c](https://github.com/LouisMazel/maz-ui/commit/7584744c))

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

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

### 🩹 Fixes

- **maz-ui:** MazInputPhoneNumber - The 'required' attribute was not applied to the select and input elements - #1496 ([#1496](https://github.com/LouisMazel/maz-ui/issues/1496))

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.7.3...v4.7.4

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.7.3...v4.7.4)

### 🔥 Performance

- **maz-ui:** Improving performances of JS code ([7b17e7c8](https://github.com/LouisMazel/maz-ui/commit/7b17e7c8))
- **@maz-ui/utils:** Improving performances of JS code ([3307ee3c](https://github.com/LouisMazel/maz-ui/commit/3307ee3c))

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.7.2...v4.7.3

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.7.2...v4.7.3)

### 🩹 Fixes

- **maz-ui:** Prevent duplicate dialogs opening with same identifier - fix #1485 ([#1486](https://github.com/LouisMazel/maz-ui/pull/1486), [#1485](https://github.com/LouisMazel/maz-ui/issues/1485))

### 📦 Build

- Upgrade dependencies ([68a1671b](https://github.com/LouisMazel/maz-ui/commit/68a1671b))

### ❤️ Contributors

- Mazel ([@LouisMazel](https://github.com/LouisMazel))
- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.7.1...v4.7.2

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.7.1...v4.7.2)

### 📦 Build

- Update dependencies ([#1470](https://github.com/LouisMazel/maz-ui/pull/1470))
  - build: upgrade dependencies
  - ci: add canary release workflow
  - chore: use relizy canary version
  - chore: use relizy beta version

- Migrate to eslint v10 ([#1474](https://github.com/LouisMazel/maz-ui/pull/1474))
- Upgrade dependencies ([#1476](https://github.com/LouisMazel/maz-ui/pull/1476))

### ❤️ Contributors

- Mazel ([@LouisMazel](https://github.com/LouisMazel))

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

### 🩹 Fixes

- **@maz-ui/themes:** Make setupTheme always return synchronously to fix plugin state injection ([86b98e81](https://github.com/LouisMazel/maz-ui/commit/86b98e81))

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.6.2...v4.7.0

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.6.2...v4.7.0)

### 🚀 Features

- **maz-ui:** MazUiProvider - alternative to MazUi plugin ([aa9f599b](https://github.com/LouisMazel/maz-ui/commit/aa9f599b))
- **maz-ui:** Enforce locale presence in MazUiProvider translations prop ([861e9e9a](https://github.com/LouisMazel/maz-ui/commit/861e9e9a))

  The `translations` prop is now required and uses a generic `TLocale` parameter to ensure
  that `messages` contains at least the specified locale's translations at compile time.

  ```vue
  <!-- TypeScript will error if 'fr' key is missing from messages -->
  <MazUiProvider
    :theme="{ preset: mazUi }"
    :translations="{ locale: 'fr', messages: { fr } }"
  />
  ```

  New exported type: `MazUiProviderTranslations<T>`

### 🩹 Fixes

- **maz-ui:** Use component-level provide instead of app.provide in MazUiProvider ([7abcd7c4](https://github.com/LouisMazel/maz-ui/commit/7abcd7c4))
- **maz-ui:** Remove vue-router imports to be used without the vue-router dependency - fix #1396 ([#1396](https://github.com/LouisMazel/maz-ui/issues/1396))

### 💅 Refactors

- **@maz-ui/icons:** Exports static and dynamic icon svg components ([1ac39983](https://github.com/LouisMazel/maz-ui/commit/1ac39983))

  How to use?

  ```ts
  import { LazyMazCheck, MazCheck } from '@maz-ui/icons'
  import { MazCheck } from '@maz-ui/icons/lazy'
  import { MazCheck } from '@maz-ui/icons/lazy/MazCheck'
  // or
  import { MazCheck } from '@maz-ui/icons/static'
  // or
  import { MazCheck } from '@maz-ui/icons/static/MazCheck'
  ```

- **maz-ui:** Optimize icon imports with static and lazy sub-paths ([b3aad665](https://github.com/LouisMazel/maz-ui/commit/b3aad665))
- **@maz-ui/themes:** Extract theme setup into modular utilities ([c803cd73](https://github.com/LouisMazel/maz-ui/commit/c803cd73))
- **@maz-ui/translations:** Restructure to modular architecture with vite build ([0b00771f](https://github.com/LouisMazel/maz-ui/commit/0b00771f))

### 📖 Documentation

- **@maz-ui/icons:** Set icon set count in README ([758bd9c4](https://github.com/LouisMazel/maz-ui/commit/758bd9c4))

### 📦 Build

- Upgrade dependencies ([6332ddd8](https://github.com/LouisMazel/maz-ui/commit/6332ddd8))
- **@maz-ui/utils:** Fix types output path in build config ([3332d487](https://github.com/LouisMazel/maz-ui/commit/3332d487))
- Upgrade dependencies ([7053722b](https://github.com/LouisMazel/maz-ui/commit/7053722b))

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.7.0-beta.1...v4.7.0-beta.2

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.7.0-beta.1...v4.7.0-beta.2)

### 🚀 Features

- **maz-ui:** Enforce locale presence in MazUiProvider translations prop ([ea657089](https://github.com/LouisMazel/maz-ui/commit/ea657089))

  The `translations` prop is now required and uses a generic `TLocale` parameter to ensure
  that `messages` contains at least the specified locale's translations at compile time.

  ```vue
  <!-- TypeScript will error if 'fr' key is missing from messages -->
  <MazUiProvider
    :theme="{ preset: mazUi }"
    :translations="{ locale: 'fr', messages: { fr } }"
  />
  ```

  New exported type: `MazUiProviderTranslations<T>`

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.7.0-beta.0...v4.7.0-beta.1

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.7.0-beta.0...v4.7.0-beta.1)

### 🩹 Fixes

- **maz-ui:** Use component-level provide instead of app.provide in MazUiProvider ([35676984](https://github.com/LouisMazel/maz-ui/commit/35676984))

### 📦 Build

- Upgrade dependencies ([02cacb32](https://github.com/LouisMazel/maz-ui/commit/02cacb32))

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.6.2...v4.7.0-beta.0

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.6.2...v4.7.0-beta.0)

### 🚀 Features

- **maz-ui:** MazUiProvider - alternative to MazUi plugin ([3a2018cc](https://github.com/LouisMazel/maz-ui/commit/3a2018cc))

### 💅 Refactors

- **@maz-ui/icons:** Exports static and dynamic icon svg components ([a679884e](https://github.com/LouisMazel/maz-ui/commit/a679884e))

  How to use?

  ```ts
  import { LazyMazCheck, MazCheck } from '@maz-ui/icons'
  import { MazCheck } from '@maz-ui/icons/lazy'
  import { MazCheck } from '@maz-ui/icons/lazy/MazCheck'
  // or
  import { MazCheck } from '@maz-ui/icons/static'
  // or
  import { MazCheck } from '@maz-ui/icons/static/MazCheck'
  ```

- **maz-ui:** Optimize icon imports with static and lazy sub-paths ([db48dd5a](https://github.com/LouisMazel/maz-ui/commit/db48dd5a))
- **@maz-ui/themes:** Extract theme setup into modular utilities ([cc2b8924](https://github.com/LouisMazel/maz-ui/commit/cc2b8924))
- **@maz-ui/translations:** Restructure to modular architecture with vite build ([84b3454f](https://github.com/LouisMazel/maz-ui/commit/84b3454f))

### 📖 Documentation

- **@maz-ui/icons:** Set icon set count in README ([dad863c2](https://github.com/LouisMazel/maz-ui/commit/dad863c2))

### 📦 Build

- Upgrade dependencies ([f10305a9](https://github.com/LouisMazel/maz-ui/commit/f10305a9))
- **@maz-ui/utils:** Fix types output path in build config ([e62d3e3d](https://github.com/LouisMazel/maz-ui/commit/e62d3e3d))

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.6.1...v4.6.2

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.6.1...v4.6.2)

### 🩹 Fixes

- **maz-ui:** Bundle dayjs plugins to fix CJS interop issues in SSR ([baa4f52f](https://github.com/LouisMazel/maz-ui/commit/baa4f52f))

  Closes #1447

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.6.0...v4.6.1

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.6.0...v4.6.1)

### 📦 Build

- Update peer dependencies versions - fix #1443 ([#1443](https://github.com/LouisMazel/maz-ui/issues/1443))
- Upgrade dependencies ([5dd041ed6](https://github.com/LouisMazel/maz-ui/commit/5dd041ed6))
- Upgrade to nuxt 4.3.0 ([132e5dc97](https://github.com/LouisMazel/maz-ui/commit/132e5dc97))

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.5.0...v4.6.0

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.5.0...v4.6.0)

### 🚀 Features

- **maz-ui:** UseFormValidator - add onError callback option to handleSubmit method ([843ee04b](https://github.com/LouisMazel/maz-ui/commit/843ee04b))

  More info: [https://maz-ui.com/composables/use-form-validator#return](https://maz-ui.com/composables/use-form-validator#return)

- **maz-ui:** MazAlert - new component to display messages ([0a3d4d2d](https://github.com/LouisMazel/maz-ui/commit/0a3d4d2d))
- **maz-ui:** MazContainer - new lightweight component to wrap content, a simpler alternative to MazCard ([fe2e944a](https://github.com/LouisMazel/maz-ui/commit/fe2e944a))
- **@maz-ui/nuxt:** Add auto import support for MazAlert and MazContainer components ([48642c66](https://github.com/LouisMazel/maz-ui/commit/48642c66))
- **maz-ui:** MazInputPhoneNumber - add support of top-label ([431a4fa8](https://github.com/LouisMazel/maz-ui/commit/431a4fa8))

### 💅 Refactors

- **maz-ui:** MazChecklist - increase padding-block of no results container ([75a3f02b](https://github.com/LouisMazel/maz-ui/commit/75a3f02b))
- **@maz-ui/eslint-config:** Improve vue detection ([fd6505a7](https://github.com/LouisMazel/maz-ui/commit/fd6505a7))
- **maz-ui:** Improve support of html direction (ltr, rtl) in comopnents ([43cb07b9](https://github.com/LouisMazel/maz-ui/commit/43cb07b9))

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.4.0...v4.5.0

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.4.0...v4.5.0)

### 🚀 Features

- **@maz-ui/icons:** Add new iconsAdded icons: MazFacebook, MazInstagram, MazLinkedin MazNpm, MazTwitter and MazQuote ([aaf0acdd](https://github.com/LouisMazel/maz-ui/commit/aaf0acdd))
- **maz-ui:** MazReadMore - new component to truncate long text ([3d4b4e32](https://github.com/LouisMazel/maz-ui/commit/3d4b4e32))

  Truncate text or slot content with "Read more" / "Read less" toggle.
  Features:
  - maxLines: truncate by line count (CSS line-clamp)
  - maxChars: truncate by character count (works with text prop and slot)
  - Customizable colors, expand/collapse text
  - Full accessibility support (aria-expanded, aria-controls)

- **maz-ui:** MazSkeleton - new component for loading placeholders ([05133f82](https://github.com/LouisMazel/maz-ui/commit/05133f82))

  Display loading placeholders with animated shimmer effect.
  Features:
  - Shapes: rectangle, circle, square
  - Customizable size, width, height
  - Rounded sizes: none, sm, md, lg, xl, full
  - Disable animation option
  - Accessibility support (role="status", aria-live)

- **@maz-ui/translations:** Add translations for MazReadMore and MazSkeleton ([a9e75006](https://github.com/LouisMazel/maz-ui/commit/a9e75006))
- **@maz-ui/nuxt:** Auto-import MazReadMore and MazSkeleton ([08832f4f](https://github.com/LouisMazel/maz-ui/commit/08832f4f))

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.3.3...v4.4.0

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.3.3...v4.4.0)

### 🚀 Features

- **maz-ui:** Add resetForm function and auto-reset on submit success ([2f0e40bb](https://github.com/LouisMazel/maz-ui/commit/2f0e40bb))

  This commit introduces a new resetForm() function in useFormValidator
  that completely resets the form to its initial state.
  The form is now automatically reset after successful submission by
  default. This behavior can be controlled using the resetOnSuccess option.
  Usage:
  - Automatic reset (default): The form resets automatically after
    handleSubmit succeeds
  - Manual reset: Call resetForm() at any time to reset the form
  - Disable auto-reset: Pass { resetOnSuccess: false } to handleSubmit
    options or to useFormValidator options
    When the form is reset, all fields return to their default values,
    all validation errors are cleared, and all state flags (isDirty,
    isSubmitted, isSubmitting) are reset.

- **maz-ui:** MazStepper - add content property and point slot ([17b8285d](https://github.com/LouisMazel/maz-ui/commit/17b8285d))

  Add ability to define step content directly via steps property instead of using slots.
  Support HTML in all step properties (title, subtitle, titleInfo, content) using v-html.
  Add new "point" slot to customize step number/icon display.
  Optimize component loading with async imports.
  Usage:
  - Use content property: :steps="[{ content: 'My content' }]"
  - Customize point: `<template #point="{ step }">...</template>`
  - Use HTML in properties: `{ title: '<span class="text-primary">Title</span>' }`

- **maz-ui:** MazBtnGroup - new component to group MazBtn components ([1f525753](https://github.com/LouisMazel/maz-ui/commit/1f525753))
- **maz-ui:** MazBtn - add active prop and active state styles ([54b08bef](https://github.com/LouisMazel/maz-ui/commit/54b08bef))

  Use the `active` prop to programmatically set an active visual state on the button.

### 🔥 Performance

- **maz-ui:** Optimize MazCardSpotlight animation performance ([fb48f617](https://github.com/LouisMazel/maz-ui/commit/fb48f617))

  The MazCardSpotlight component now has significantly better performance when used in
  lists with multiple cards. The spotlight animation is now much smoother and consumes
  less resources, especially when scrolling through long lists.
  The animation is automatically paused when the component is not visible in the viewport.

### 🩹 Fixes

- **maz-ui:** MazDropdown - add support of accent color for menu item ([e7a392b1](https://github.com/LouisMazel/maz-ui/commit/e7a392b1))
- **maz-ui:** MazAnimateCounter - hydration issue with SSR ([70e2feec](https://github.com/LouisMazel/maz-ui/commit/70e2feec))
- **maz-ui:** MazDropdown - accessibility issues with aria attributes ([69569a0f](https://github.com/LouisMazel/maz-ui/commit/69569a0f))
- **maz-ui:** MazPagination - accessibility issues with aria attributes ([32465823](https://github.com/LouisMazel/maz-ui/commit/32465823))
- **maz-ui:** MazRadioButtons - items alignment ([9fc4e064](https://github.com/LouisMazel/maz-ui/commit/9fc4e064))

### 💅 Refactors

- **@maz-ui/node:** Add noError option to execPromise logger ([0cff1147](https://github.com/LouisMazel/maz-ui/commit/0cff1147))
  - Add optional noError parameter to suppress error logging
  - Add JSDoc comments for all logging control parameters (noSuccess, noStdout, noStderr, noError)

- **maz-ui:** MazAnimatedText - you can now choose the gradient colors ([d54fe39e](https://github.com/LouisMazel/maz-ui/commit/d54fe39e))
- **@maz-ui/themes:** MazUi & pristine - increase border-width from 0.5px to 1px ([e0a8c1c7](https://github.com/LouisMazel/maz-ui/commit/e0a8c1c7))
- **maz-ui:** MazAnimatedText - make gradientVia prop optionnal ([de8b2e29](https://github.com/LouisMazel/maz-ui/commit/de8b2e29))

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.3.3...v4.4.0-beta.1

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.3.3...v4.4.0-beta.1)

### 🚀 Features

- **maz-ui:** Add resetForm function and auto-reset on submit success ([9eb89c52d](https://github.com/LouisMazel/maz-ui/commit/9eb89c52d))

  This commit introduces a new resetForm() function in useFormValidator
  that completely resets the form to its initial state.
  The form is now automatically reset after successful submission by
  default. This behavior can be controlled using the resetOnSuccess option.
  Usage:
  - Automatic reset (default): The form resets automatically after
    handleSubmit succeeds
  - Manual reset: Call resetForm() at any time to reset the form
  - Disable auto-reset: Pass { resetOnSuccess: false } to handleSubmit
    options or to useFormValidator options
    When the form is reset, all fields return to their default values,
    all validation errors are cleared, and all state flags (isDirty,
    isSubmitted, isSubmitting) are reset.

- **maz-ui:** MazStepper - add content property and point slot ([f7519f23b](https://github.com/LouisMazel/maz-ui/commit/f7519f23b))

  Add ability to define step content directly via steps property instead of using slots.
  Support HTML in all step properties (title, subtitle, titleInfo, content) using v-html.
  Add new "point" slot to customize step number/icon display.
  Optimize component loading with async imports.
  Usage:
  - Use content property: :steps="[{ content: 'My content' }]"
  - Customize point: `<template #point="{ step }">...</template>`
  - Use HTML in properties: `{ title: '<span class="text-primary">Title</span>' }`

- **maz-ui:** MazBtnGroup - new component to group MazBtn components ([496de3c4a](https://github.com/LouisMazel/maz-ui/commit/496de3c4a))
- **maz-ui:** MazBtn - add active prop and active state styles ([6a538d6c4](https://github.com/LouisMazel/maz-ui/commit/6a538d6c4))

  Use the `active` prop to programmatically set an active visual state on the button.

### 🔥 Performance

- **maz-ui:** Optimize MazCardSpotlight animation performance ([ccf1bfa6e](https://github.com/LouisMazel/maz-ui/commit/ccf1bfa6e))

  The MazCardSpotlight component now has significantly better performance when used in
  lists with multiple cards. The spotlight animation is now much smoother and consumes
  less resources, especially when scrolling through long lists.
  The animation is automatically paused when the component is not visible in the viewport.

### 🩹 Fixes

- **maz-ui:** MazDropdown - add support of accent color for menu item ([4cd49edb5](https://github.com/LouisMazel/maz-ui/commit/4cd49edb5))
- **maz-ui:** MazAnimateCounter - hydration issue with SSR ([7c54eccd5](https://github.com/LouisMazel/maz-ui/commit/7c54eccd5))
- **maz-ui:** MazDropdown - accessibility issues with aria attributes ([2b77b7ff3](https://github.com/LouisMazel/maz-ui/commit/2b77b7ff3))
- **maz-ui:** MazPagination - accessibility issues with aria attributes ([fbc437d82](https://github.com/LouisMazel/maz-ui/commit/fbc437d82))
- **maz-ui:** MazRadioButtons - items alignment ([f66286c93](https://github.com/LouisMazel/maz-ui/commit/f66286c93))

### 💅 Refactors

- **@maz-ui/node:** Add noError option to execPromise logger ([ddbed1f91](https://github.com/LouisMazel/maz-ui/commit/ddbed1f91))
  - Add optional noError parameter to suppress error logging
  - Add JSDoc comments for all logging control parameters (noSuccess, noStdout, noStderr, noError)

- **maz-ui:** MazAnimatedText - you can now choose the gradient colors ([9e46d9ffa](https://github.com/LouisMazel/maz-ui/commit/9e46d9ffa))
- **@maz-ui/themes:** MazUi & pristine - increase border-width from 0.5px to 1px ([1151a7baf](https://github.com/LouisMazel/maz-ui/commit/1151a7baf))

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.3.4-beta.6...v4.3.4-beta.7

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.3.4-beta.6...v4.3.4-beta.7)

### 🩹 Fixes

- **maz-ui:** MazDropdown - accessibility issues with aria attributes ([2b77b7ff](https://github.com/LouisMazel/maz-ui/commit/2b77b7ff))
- **maz-ui:** MazPagination - accessibility issues with aria attributes ([fbc437d8](https://github.com/LouisMazel/maz-ui/commit/fbc437d8))

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.3.4-beta.5...v4.3.4-beta.6

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.3.4-beta.5...v4.3.4-beta.6)

### 🚀 Features

- **maz-ui:** MazStepper - add content property and point slot ([f7519f23](https://github.com/LouisMazel/maz-ui/commit/f7519f23))

  Add ability to define step content directly via steps property instead of using slots.
  Support HTML in all step properties (title, subtitle, titleInfo, content) using v-html.
  Add new "point" slot to customize step number/icon display.
  Optimize component loading with async imports.
  Usage:
  - Use content property: :steps="[{ content: 'My content' }]"
  - Customize point: `<template #point="{ step }">...</template>`
  - Use HTML in properties: `{ title: '<span class="text-primary">Title</span>' }`

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.3.4-beta.4...v4.3.4-beta.5

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.3.4-beta.4...v4.3.4-beta.5)

### 🩹 Fixes

- **maz-ui:** MazAnimateCounter - hydration issue with SSR ([7c54eccd](https://github.com/LouisMazel/maz-ui/commit/7c54eccd))

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.3.4-beta.3...v4.3.4-beta.4

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.3.4-beta.3...v4.3.4-beta.4)

### 🚀 Features

- **maz-ui:** Add resetForm function and auto-reset on submit success ([9eb89c52](https://github.com/LouisMazel/maz-ui/commit/9eb89c52))

  This commit introduces a new resetForm() function in useFormValidator
  that completely resets the form to its initial state.
  The form is now automatically reset after successful submission by
  default. This behavior can be controlled using the resetOnSuccess option.
  Usage:
  - Automatic reset (default): The form resets automatically after
    handleSubmit succeeds
  - Manual reset: Call resetForm() at any time to reset the form
  - Disable auto-reset: Pass { resetOnSuccess: false } to handleSubmit
    options or to useFormValidator options
    When the form is reset, all fields return to their default values,
    all validation errors are cleared, and all state flags (isDirty,
    isSubmitted, isSubmitting) are reset.

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.3.4-beta.2...v4.3.4-beta.3

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.3.4-beta.2...v4.3.4-beta.3)

### 🩹 Fixes

- **maz-ui:** MazDropdown - add support of accent color for menu item ([4cd49edb](https://github.com/LouisMazel/maz-ui/commit/4cd49edb))

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.3.4-beta.1...v4.3.4-beta.2

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.3.4-beta.1...v4.3.4-beta.2)

### 🔥 Performance

- **maz-ui:** Optimize MazCardSpotlight animation performance ([ccf1bfa6](https://github.com/LouisMazel/maz-ui/commit/ccf1bfa6))

  The MazCardSpotlight component now has significantly better performance when used in
  lists with multiple cards. The spotlight animation is now much smoother and consumes
  less resources, especially when scrolling through long lists.
  The animation is automatically paused when the component is not visible in the viewport.

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.3.4-beta.0...v4.3.4-beta.1

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.3.4-beta.0...v4.3.4-beta.1)

### 💅 Refactors

- **maz-ui:** MazAnimatedText - you can now choose the gradient colors ([9e46d9ff](https://github.com/LouisMazel/maz-ui/commit/9e46d9ff))

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.3.3...v4.3.4-beta.0

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.3.3...v4.3.4-beta.0)

### 💅 Refactors

- **@maz-ui/node:** Add noError option to execPromise logger ([ddbed1f9](https://github.com/LouisMazel/maz-ui/commit/ddbed1f9))
  - Add optional noError parameter to suppress error logging
  - Add JSDoc comments for all logging control parameters (noSuccess, noStdout, noStderr, noError)

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.3.2...v4.3.3

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.3.2...v4.3.3)

### 🩹 Fixes

- **maz-ui:** MazSelect - cannot open the option list when disabled - #1404 ([#1404](https://github.com/LouisMazel/maz-ui/issues/1404))
- **maz-ui:** MazDropdown - don't close dropdown panel when close-on-click is false - #1403 ([#1403](https://github.com/LouisMazel/maz-ui/issues/1403))
- **maz-ui:** MazTable - The selected rows are no longer reset when changing pages - #1402 ([#1402](https://github.com/LouisMazel/maz-ui/issues/1402))

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.3.1...v4.3.2

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.3.1...v4.3.2)

### 🩹 Fixes

- **@maz-ui/node:** Logger - break method break 2 lines when 1 requested ([f9e5449e](https://github.com/LouisMazel/maz-ui/commit/f9e5449e))
- **maz-ui:** MazInputPhoneNumber - emit correct country code when detected from phone input #1390 ([#1390](https://github.com/LouisMazel/maz-ui/issues/1390))

  When a user enters a phone number in international format, the component
  now correctly emits the detected country code. Previously, the country
  selector would update visually but the model would retain the original
  value because results.value.countryCode was not updated when updateResults
  was false.

- **maz-ui:** MazSelect - prevent focus loss in modals when using search feature #1378 ([#1378](https://github.com/LouisMazel/maz-ui/issues/1378))

  When MazSelect with search feature is placed inside a modal (e.g. Bootstrap Modal),
  prevent the keyboard event from propagating which caused focus management conflicts.
  The modal's focus trap was intercepting the focus transfer to the search input,
  causing the input to lose focus after a single character.

### 💅 Refactors

- **@maz-ui/eslint-config:** Detecte vue from dependencies to add rules ([9b95ba34](https://github.com/LouisMazel/maz-ui/commit/9b95ba34))
- **@maz-ui/node:** ExecPromise - you can pass a cwd to execute the command ([4cdebdb8](https://github.com/LouisMazel/maz-ui/commit/4cdebdb8))
- **docs:** Improve MazInputPhoneNumber documentation with typing ([ec33fc97](https://github.com/LouisMazel/maz-ui/commit/ec33fc97))

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.3.1...v4.3.2-beta.2

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.3.1...v4.3.2-beta.2)

### 🩹 Fixes

- **@maz-ui/node:** Logger - break method break 2 lines when 1 requested ([a58415a9](https://github.com/LouisMazel/maz-ui/commit/a58415a9))
- **maz-ui:** MazInputPhoneNumber - emit correct country code when detected from phone input #1390 ([#1390](https://github.com/LouisMazel/maz-ui/issues/1390))

  When a user enters a phone number in international format, the component
  now correctly emits the detected country code. Previously, the country
  selector would update visually but the model would retain the original
  value because results.value.countryCode was not updated when updateResults
  was false.

- **maz-ui:** MazSelect - prevent focus loss in modals when using search feature #1378 ([#1378](https://github.com/LouisMazel/maz-ui/issues/1378))

  When MazSelect with search feature is placed inside a modal (e.g. Bootstrap Modal),
  prevent the keyboard event from propagating which caused focus management conflicts.
  The modal's focus trap was intercepting the focus transfer to the search input,
  causing the input to lose focus after a single character.

### 💅 Refactors

- **@maz-ui/eslint-config:** Detecte vue from dependencies to add rules ([b607ca41](https://github.com/LouisMazel/maz-ui/commit/b607ca41))
- **@maz-ui/node:** ExecPromise - you can pass a cwd to execute the command ([d48c8faa](https://github.com/LouisMazel/maz-ui/commit/d48c8faa))
- **docs:** Improve MazInputPhoneNumber documentation with typing ([788c8671](https://github.com/LouisMazel/maz-ui/commit/788c8671))

### ❤️ Contributors

- LouisMazel <me@loicmazuel.com>

## v4.3.1...v4.3.2-beta.1

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.3.1...v4.3.2-beta.1)

### 🩹 Fixes

- **@maz-ui/node:** Logger - break method break 2 lines when 1 requested ([a58415a9](https://github.com/LouisMazel/maz-ui/commit/a58415a9))

### 💅 Refactors

- **@maz-ui/eslint-config:** Detecte vue from dependencies to add rules ([b607ca41](https://github.com/LouisMazel/maz-ui/commit/b607ca41))
- **@maz-ui/node:** ExecPromise - you can pass a cwd to execute the command ([d48c8faa](https://github.com/LouisMazel/maz-ui/commit/d48c8faa))

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.3.1...v4.3.2-beta.0

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.3.1...v4.3.2-beta.0)

### 🩹 Fixes

- **@maz-ui/node:** Logger - break method break 2 lines when 1 requested ([a58415a9](https://github.com/LouisMazel/maz-ui/commit/a58415a9))

### 💅 Refactors

- **@maz-ui/eslint-config:** Detecte vue from dependencies to add rules ([b607ca41](https://github.com/LouisMazel/maz-ui/commit/b607ca41))

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.3.1

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.3.1...v4.3.1)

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

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.3.1-beta.0...v4.3.1-beta.0)

### 🩹 Fixes

- **@maz-ui/node:** Update execPromise type handling ([4f2ab147](https://github.com/LouisMazel/maz-ui/commit/4f2ab147))
- **@maz-ui/eslint-config:** Add vue rules only if vue is enabled or detected in dependencies ([ec90fea0](https://github.com/LouisMazel/maz-ui/commit/ec90fea0))

### 🧹 Clean

- Remove package changelogen-monorepo ([63db3a3f](https://github.com/LouisMazel/maz-ui/commit/63db3a3f))

  It's moved and replaced by Relizy: [https://relizy.dev/](https://relizy.dev/)

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.2.1...v4.3.0

### 🚀 Features

- **@maz-ui/changelogen-monorepo:** Remove and replace commands 'gitlab' and 'github' by 'provider-release' ([b79f0eb5](https://github.com/LouisMazel/maz-ui/commit/b79f0eb5))
- **@maz-ui/changelogen-monorepo:** Add 'yes' option to bump config to have a confirmation prompt to accept new versions ([259f9e4b](https://github.com/LouisMazel/maz-ui/commit/259f9e4b))
- **@maz-ui/changelogen-monorepo:** Add support for multiple configuration files ([3b067cc9](https://github.com/LouisMazel/maz-ui/commit/3b067cc9))

  This enables users to manage different release workflows using separate config files.
  Use --config flag to specify custom config name (e.g., --config changelog.standalone).
  Supports all c12 formats: .ts, .js, .json, .yaml, .toml, etc.

- **@maz-ui/utils:** Add new utility - upperFirst ([5f6ca7b9](https://github.com/LouisMazel/maz-ui/commit/5f6ca7b9))
- **@maz-ui/changelogen-monorepo:** Add support for commit body in changelog ([b7df0a05](https://github.com/LouisMazel/maz-ui/commit/b7df0a05))

  Allows including commit body content in changelog entries for richer context.

- **@maz-ui/changelogen-monorepo:** Support prerelease graduation between different preids ([713ad8c7](https://github.com/LouisMazel/maz-ui/commit/713ad8c7))

  Allow bumping packages from one prerelease channel to another without new
  commits (e.g., alpha to beta). This enables better control over release
  workflows when transitioning between prerelease stages.

- **@maz-ui/changelogen-monorepo:** Remove and replace commands 'gitlab' and 'github' by 'provider-release' ([b1329137](https://github.com/LouisMazel/maz-ui/commit/b1329137))
- **@maz-ui/changelogen-monorepo:** Add 'yes' option to bump config to have a confirmation prompt to accept new versions ([d676f2f9](https://github.com/LouisMazel/maz-ui/commit/d676f2f9))
- **@maz-ui/changelogen-monorepo:** Add support for multiple configuration files ([0d2a2251](https://github.com/LouisMazel/maz-ui/commit/0d2a2251))

  This enables users to manage different release workflows using separate config files.
  Use --config flag to specify custom config name (e.g., --config changelog.standalone).
  Supports all c12 formats: .ts, .js, .json, .yaml, .toml, etc.

- **@maz-ui/utils:** Add new utility - upperFirst ([52467ce8](https://github.com/LouisMazel/maz-ui/commit/52467ce8))
- **@maz-ui/changelogen-monorepo:** Add support for commit body in changelog ([64537ba4](https://github.com/LouisMazel/maz-ui/commit/64537ba4))

  Allows including commit body content in changelog entries for richer context.

- **@maz-ui/changelogen-monorepo:** Support prerelease graduation between different preids ([a3e553b9](https://github.com/LouisMazel/maz-ui/commit/a3e553b9))

  Allow bumping packages from one prerelease channel to another without new
  commits (e.g., alpha to beta). This enables better control over release
  workflows when transitioning between prerelease stages.

### 🩹 Fixes

- **@maz-ui/changelogen-monorepo:** Store fromTag during bump to fix empty changelogs ([2fde3763](https://github.com/LouisMazel/maz-ui/commit/2fde3763))

  Store fromTag in PackageInfo during bump and reuse it in GitHub/GitLab
  releases instead of calling resolveTags which returned from===to

- **@maz-ui/changelogen-monorepo:** Prevent version inlining by reading package.json at runtime ([ecb263c6](https://github.com/LouisMazel/maz-ui/commit/ecb263c6))

  Read package.json dynamically instead of import to prevent unbuild
  from inlining the version at build time

- **@maz-ui/changelogen-monorepo:** Sort tags by date instead of version refname ([e88ee503](https://github.com/LouisMazel/maz-ui/commit/e88ee503))
- **@maz-ui/changelogen-monorepo:** Improve error handling in version confirmation prompt ([cbdf5db3](https://github.com/LouisMazel/maz-ui/commit/cbdf5db3))
- **@maz-ui/eslint-config:** Markdown rules was applied to all files ([3d6cbcb8](https://github.com/LouisMazel/maz-ui/commit/3d6cbcb8))
- **maz-ui:** MazDatePicker - correct check if model is range value and not null - #1366 ([#1366](https://github.com/LouisMazel/maz-ui/issues/1366))
- **@maz-ui/changelogen-monorepo:** Improve fromTag resolution by using config template as fallback ([cbe31407](https://github.com/LouisMazel/maz-ui/commit/cbe31407))
- **@maz-ui/changelogen-monorepo:** Store fromTag during bump to fix empty changelogs ([3d836f77](https://github.com/LouisMazel/maz-ui/commit/3d836f77))

  Store fromTag in PackageInfo during bump and reuse it in GitHub/GitLab
  releases instead of calling resolveTags which returned from===to

- **@maz-ui/changelogen-monorepo:** Prevent version inlining by reading package.json at runtime ([0f4e5c0f](https://github.com/LouisMazel/maz-ui/commit/0f4e5c0f))

  Read package.json dynamically instead of import to prevent unbuild
  from inlining the version at build time

- **@maz-ui/changelogen-monorepo:** Sort tags by date instead of version refname ([7c2947b6](https://github.com/LouisMazel/maz-ui/commit/7c2947b6))
- **@maz-ui/changelogen-monorepo:** Improve error handling in version confirmation prompt ([d550a072](https://github.com/LouisMazel/maz-ui/commit/d550a072))
- **@maz-ui/eslint-config:** Markdown rules was applied to all files ([c5e711f7](https://github.com/LouisMazel/maz-ui/commit/c5e711f7))
- **maz-ui:** MazDatePicker - correct check if model is range value and not null - #1366 ([#1366](https://github.com/LouisMazel/maz-ui/issues/1366))
- **@maz-ui/changelogen-monorepo:** Improve fromTag resolution by using config template as fallback ([d5950e0c](https://github.com/LouisMazel/maz-ui/commit/d5950e0c))

### 💅 Refactors

- **@maz-ui/changelogen-monorepo:** Introduce new options: buildCmd to build your packages before publishing and dependencyTypes to choose how depends package should be bump ([9c5ce827](https://github.com/LouisMazel/maz-ui/commit/9c5ce827))
- **@maz-ui/changelogen-monorepo:** Extract tag resolution logic into dedicated module ([2fecb674](https://github.com/LouisMazel/maz-ui/commit/2fecb674))

  Create new tags.ts module to centralize all tag resolution logic:
  - resolveTags() for unified tag resolution across all version modes
  - getLastRepoTag() for repository-level tag queries
  - getLastPackageTag() for package-specific tags in independent mode
  - getCurrentGitRef() implementation adapted for monorepo usage

- **@maz-ui/changelogen-monorepo:** Simplify git utilities after tags extraction ([ec547d8d](https://github.com/LouisMazel/maz-ui/commit/ec547d8d))

  Remove tag-related functions moved to tags.ts module

- **@maz-ui/changelogen-monorepo:** Add interactive confirmation prompt before version bump ([e5854340](https://github.com/LouisMazel/maz-ui/commit/e5854340))

  Add @inquirer/prompts dependency and implement confirmBump
  function with display helpers for all version modes

- **@maz-ui/changelogen-monorepo:** Add dependencyTypes option ([1030e52b](https://github.com/LouisMazel/maz-ui/commit/1030e52b))

  Allow users to configure which dependency types (dependencies,
  devDependencies, peerDependencies) trigger dependent package bumping

- **@maz-ui/changelogen-monorepo:** Unify provider commands under provider-release ([0a0959d9](https://github.com/LouisMazel/maz-ui/commit/0a0959d9))

  Move github.ts and gitlab.ts to core/ and create unified
  provider-release command replacing separate github/gitlab commands

- **@maz-ui/changelogen-monorepo:** Add default values to command function parameters ([f2f04187](https://github.com/LouisMazel/maz-ui/commit/f2f04187))
  - Make command function options optional with default empty object
  - Improves API flexibility for programmatic usage

- **@maz-ui/changelogen-monorepo:** Show dry run mode in bump prompt ([e9c29a10](https://github.com/LouisMazel/maz-ui/commit/e9c29a10))
- **@maz-ui/changelogen-monorepo:** Use prerelease type to bump when specified ([d47b4397](https://github.com/LouisMazel/maz-ui/commit/d47b4397))
- **@maz-ui/changelogen-monorepo:** Typo - replace files by packages ([b7afbae3](https://github.com/LouisMazel/maz-ui/commit/b7afbae3))
- **@maz-ui/changelogen-monorepo:** Introduce new options: buildCmd to build your packages before publishing and dependencyTypes to choose how depends package should be bump ([099197c1](https://github.com/LouisMazel/maz-ui/commit/099197c1))
- **@maz-ui/changelogen-monorepo:** Extract tag resolution logic into dedicated module ([189226f1](https://github.com/LouisMazel/maz-ui/commit/189226f1))

  Create new tags.ts module to centralize all tag resolution logic:
  - resolveTags() for unified tag resolution across all version modes
  - getLastRepoTag() for repository-level tag queries
  - getLastPackageTag() for package-specific tags in independent mode
  - getCurrentGitRef() implementation adapted for monorepo usage

- **@maz-ui/changelogen-monorepo:** Simplify git utilities after tags extraction ([43e876fc](https://github.com/LouisMazel/maz-ui/commit/43e876fc))

  Remove tag-related functions moved to tags.ts module

- **@maz-ui/changelogen-monorepo:** Add interactive confirmation prompt before version bump ([e1db15aa](https://github.com/LouisMazel/maz-ui/commit/e1db15aa))

  Add @inquirer/prompts dependency and implement confirmBump
  function with display helpers for all version modes

- **@maz-ui/changelogen-monorepo:** Add dependencyTypes option ([a1cf556c](https://github.com/LouisMazel/maz-ui/commit/a1cf556c))

  Allow users to configure which dependency types (dependencies,
  devDependencies, peerDependencies) trigger dependent package bumping

- **@maz-ui/changelogen-monorepo:** Unify provider commands under provider-release ([24b71cb8](https://github.com/LouisMazel/maz-ui/commit/24b71cb8))

  Move github.ts and gitlab.ts to core/ and create unified
  provider-release command replacing separate github/gitlab commands

- **@maz-ui/changelogen-monorepo:** Add default values to command function parameters ([20673a9d](https://github.com/LouisMazel/maz-ui/commit/20673a9d))
  - Make command function options optional with default empty object
  - Improves API flexibility for programmatic usage

- **@maz-ui/changelogen-monorepo:** Show dry run mode in bump prompt ([45d1f29b](https://github.com/LouisMazel/maz-ui/commit/45d1f29b))
- **@maz-ui/changelogen-monorepo:** Use prerelease type to bump when specified ([eacba536](https://github.com/LouisMazel/maz-ui/commit/eacba536))
- **@maz-ui/changelogen-monorepo:** Typo - replace files by packages ([fdef9005](https://github.com/LouisMazel/maz-ui/commit/fdef9005))

### 📖 Documentation

- **@maz-ui/changelogen-monorepo:** Improve readme about configuration ([45c78fc8](https://github.com/LouisMazel/maz-ui/commit/45c78fc8))
- **@maz-ui/changelogen-monorepo:** Add comprehensive guide for multiple configuration files ([24ad9699](https://github.com/LouisMazel/maz-ui/commit/24ad9699))

  Includes real-world examples for:
  - Separating core packages from standalone utilities
  - Managing different registries
  - Using different version modes per package group
    Documents all supported config formats by c12.

- **@maz-ui/changelogen-monorepo:** Restructure README with improved formatting and completeness ([950bf9e6](https://github.com/LouisMazel/maz-ui/commit/950bf9e6))
  - Restructure Configuration section with compact table format for better readability
  - Add Package Manager Support section documenting npm, yarn, pnpm, bun auto-detection
  - Document all missing CLI options (--yes, --build-cmd, --no-clean, --no-commit, --no-changelog)
  - Add new 'tokens' configuration section with environment variable documentation
  - Add 'Inherited from Changelogen' section for inherited configuration options
  - Improve overall organization and consistency of documentation
  - Maintain all existing information while improving presentation

- **@maz-ui/changelogen-monorepo:** Improve readme about configuration ([2670a876](https://github.com/LouisMazel/maz-ui/commit/2670a876))
- **@maz-ui/changelogen-monorepo:** Add comprehensive guide for multiple configuration files ([031a6adf](https://github.com/LouisMazel/maz-ui/commit/031a6adf))

  Includes real-world examples for:
  - Separating core packages from standalone utilities
  - Managing different registries
  - Using different version modes per package group
    Documents all supported config formats by c12.

- **@maz-ui/changelogen-monorepo:** Restructure README with improved formatting and completeness ([77673de3](https://github.com/LouisMazel/maz-ui/commit/77673de3))
  - Restructure Configuration section with compact table format for better readability
  - Add Package Manager Support section documenting npm, yarn, pnpm, bun auto-detection
  - Document all missing CLI options (--yes, --build-cmd, --no-clean, --no-commit, --no-changelog)
  - Add new 'tokens' configuration section with environment variable documentation
  - Add 'Inherited from Changelogen' section for inherited configuration options
  - Improve overall organization and consistency of documentation
  - Maintain all existing information while improving presentation

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.3.0-rc.3...v4.3.0-rc.3

No relevant changes since last release

## v4.3.0-rc.2...v4.3.0-rc.2

### 💅 Refactors

- **@maz-ui/changelogen-monorepo:** Typo - replace files by packages ([b7afbae33](https://github.com/LouisMazel/maz-ui/commit/b7afbae33))

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.3.0-rc.1...v4.3.0-rc.1

### 🩹 Fixes

- **@maz-ui/changelogen-monorepo:** Improve fromTag resolution by using config template as fallback ([cbe314071](https://github.com/LouisMazel/maz-ui/commit/cbe314071))

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.3.0-beta.0...v4.3.0-rc.0

### 🚀 Features

- **@maz-ui/changelogen-monorepo:** Support prerelease graduation between different preids ([713ad8c74](https://github.com/LouisMazel/maz-ui/commit/713ad8c74))

  Allow bumping packages from one prerelease channel to another without new
  commits (e.g., alpha to beta). This enables better control over release
  workflows when transitioning between prerelease stages.

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.3.0-alpha.1...v4.3.0-beta.0

### 🩹 Fixes

- **maz-ui:** MazDatePicker - correct check if model is range value and not null - #1366 ([#1366](https://github.com/LouisMazel/maz-ui/issues/1366))

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.3.0-alpha.0...v4.3.0-alpha.1

### 🚀 Features

- **@maz-ui/utils:** Add new utility - upperFirst ([5f6ca7b96](https://github.com/LouisMazel/maz-ui/commit/5f6ca7b96))
- **@maz-ui/changelogen-monorepo:** Add support for commit body in changelog ([b7df0a054](https://github.com/LouisMazel/maz-ui/commit/b7df0a054))

  Allows including commit body content in changelog entries for richer context.

### 🩹 Fixes

- **@maz-ui/eslint-config:** Markdown rules was applied to all files ([3d6cbcb80](https://github.com/LouisMazel/maz-ui/commit/3d6cbcb80))

### 💅 Refactors

- **@maz-ui/changelogen-monorepo:** Add default values to command function parameters ([f2f04187a](https://github.com/LouisMazel/maz-ui/commit/f2f04187a))
  - Make command function options optional with default empty object
  - Improves API flexibility for programmatic usage

- **@maz-ui/changelogen-monorepo:** Show dry run mode in bump prompt ([e9c29a106](https://github.com/LouisMazel/maz-ui/commit/e9c29a106))
- **@maz-ui/changelogen-monorepo:** Use prerelease type to bump when specified ([d47b43976](https://github.com/LouisMazel/maz-ui/commit/d47b43976))

### 📖 Documentation

- **@maz-ui/changelogen-monorepo:** Restructure README with improved formatting and completeness ([950bf9e65](https://github.com/LouisMazel/maz-ui/commit/950bf9e65))
  - Restructure Configuration section with compact table format for better readability
  - Add Package Manager Support section documenting npm, yarn, pnpm, bun auto-detection
  - Document all missing CLI options (--yes, --build-cmd, --no-clean, --no-commit, --no-changelog)
  - Add new 'tokens' configuration section with environment variable documentation
  - Add 'Inherited from Changelogen' section for inherited configuration options
  - Improve overall organization and consistency of documentation
  - Maintain all existing information while improving presentation

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.2.1...v4.3.0-alpha.0

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.2.1...v4.3.0-alpha.0)

### 🚀 Features

- **@maz-ui/changelogen-monorepo:** Remove and replace commands 'gitlab' and 'github' by 'provider-release' ([b79f0eb5d](https://github.com/LouisMazel/maz-ui/commit/b79f0eb5d))
- **@maz-ui/changelogen-monorepo:** Add 'yes' option to bump config to have a confirmation prompt to accept new versions ([259f9e4bd](https://github.com/LouisMazel/maz-ui/commit/259f9e4bd))
- **@maz-ui/changelogen-monorepo:** Add support for multiple configuration files ([3b067cc92](https://github.com/LouisMazel/maz-ui/commit/3b067cc92))

### 🩹 Fixes

- **@maz-ui/changelogen-monorepo:** Store fromTag during bump to fix empty changelogs ([2fde3763f](https://github.com/LouisMazel/maz-ui/commit/2fde3763f))
- **@maz-ui/changelogen-monorepo:** Prevent version inlining by reading package.json at runtime ([ecb263c69](https://github.com/LouisMazel/maz-ui/commit/ecb263c69))
- **@maz-ui/changelogen-monorepo:** Sort tags by date instead of version refname ([e88ee503f](https://github.com/LouisMazel/maz-ui/commit/e88ee503f))
- **@maz-ui/changelogen-monorepo:** Improve error handling in version confirmation prompt ([cbdf5db30](https://github.com/LouisMazel/maz-ui/commit/cbdf5db30))

### 💅 Refactors

- **@maz-ui/changelogen-monorepo:** Introduce new options: buildCmd to build your packages before publishing and dependencyTypes to choose how depends package should be bump ([9c5ce8279](https://github.com/LouisMazel/maz-ui/commit/9c5ce8279))
- **@maz-ui/changelogen-monorepo:** Extract tag resolution logic into dedicated module ([2fecb674d](https://github.com/LouisMazel/maz-ui/commit/2fecb674d))
- **@maz-ui/changelogen-monorepo:** Simplify git utilities after tags extraction ([ec547d8d2](https://github.com/LouisMazel/maz-ui/commit/ec547d8d2))
- **@maz-ui/changelogen-monorepo:** Add interactive confirmation prompt before version bump ([e58543402](https://github.com/LouisMazel/maz-ui/commit/e58543402))
- **@maz-ui/changelogen-monorepo:** Add dependencyTypes option ([1030e52b7](https://github.com/LouisMazel/maz-ui/commit/1030e52b7))
- **@maz-ui/changelogen-monorepo:** Unify provider commands under provider-release ([0a0959d9a](https://github.com/LouisMazel/maz-ui/commit/0a0959d9a))

### 📖 Documentation

- **@maz-ui/changelogen-monorepo:** Improve readme about configuration ([45c78fc84](https://github.com/LouisMazel/maz-ui/commit/45c78fc84))
- **@maz-ui/changelogen-monorepo:** Add comprehensive guide for multiple configuration files ([24ad96997](https://github.com/LouisMazel/maz-ui/commit/24ad96997))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.2.1-beta.2...v4.2.1

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.2.1-beta.2...v4.2.1)

### 🩹 Fixes

- **@maz-ui/changelogen-monorepo:** Add lerna to commit release only if lerna exists ([42bdecdb](https://github.com/LouisMazel/maz-ui/commit/42bdecdb))
- **@maz-ui/changelogen-monorepo:** Gitlab release - support of CI_JOB_TOKEN environment variable ([9a0e0d38](https://github.com/LouisMazel/maz-ui/commit/9a0e0d38))
- **@maz-ui/changelogen-monorepo:** Release - generate changelog only for bumped packages ([05d0f08f](https://github.com/LouisMazel/maz-ui/commit/05d0f08f))
- **@maz-ui/changelogen-monorepo:** Improvement getting last tag ([6f58b437](https://github.com/LouisMazel/maz-ui/commit/6f58b437))
- **@maz-ui/changelogen-monorepo:** Add all changelog files to release commit ([5f106d4f](https://github.com/LouisMazel/maz-ui/commit/5f106d4f))
- **@maz-ui/changelogen-monorepo:** Add all changelog files to release commit ([38e08a93](https://github.com/LouisMazel/maz-ui/commit/38e08a93))
- **@maz-ui/node:** Not set log level by default ([d3cdd1b6](https://github.com/LouisMazel/maz-ui/commit/d3cdd1b6))
- **@maz-ui/changelogen-monorepo:** Config should not override tokens ([6d917587](https://github.com/LouisMazel/maz-ui/commit/6d917587))
- **@maz-ui/changelogen-monorepo:** User config was not apply for boolean properties ([9658123b](https://github.com/LouisMazel/maz-ui/commit/9658123b))
- **@maz-ui/themes:** Safari issue with requestIdleCallback - fix #1361 ([#1361](https://github.com/LouisMazel/maz-ui/issues/1361))
- **@maz-ui/changelogen-monorepo:** Release bugs with independent mode ([b32af65f](https://github.com/LouisMazel/maz-ui/commit/b32af65f))
- **@maz-ui/changelogen-monorepo:** Independent mode ([050df0f4](https://github.com/LouisMazel/maz-ui/commit/050df0f4))
- **@maz-ui/changelogen-monorepo:** Path to node package ([24a934cb](https://github.com/LouisMazel/maz-ui/commit/24a934cb))
- **@maz-ui/changelogen-monorepo:** Selective mode - changelog generation ([748f5a19](https://github.com/LouisMazel/maz-ui/commit/748f5a19))
- **@maz-ui/changelogen-monorepo:** Add lerna to commit release only if lerna exists ([5061bd2a](https://github.com/LouisMazel/maz-ui/commit/5061bd2a))
- **@maz-ui/changelogen-monorepo:** Gitlab release - support of CI_JOB_TOKEN environment variable ([2dfc37c5](https://github.com/LouisMazel/maz-ui/commit/2dfc37c5))
- **@maz-ui/changelogen-monorepo:** Release - generate changelog only for bumped packages ([9ea17178](https://github.com/LouisMazel/maz-ui/commit/9ea17178))
- **@maz-ui/changelogen-monorepo:** Improvement getting last tag ([dd5350e5](https://github.com/LouisMazel/maz-ui/commit/dd5350e5))
- **@maz-ui/changelogen-monorepo:** Add all changelog files to release commit ([e6719346](https://github.com/LouisMazel/maz-ui/commit/e6719346))
- **@maz-ui/changelogen-monorepo:** Add all changelog files to release commit ([c8a11701](https://github.com/LouisMazel/maz-ui/commit/c8a11701))
- **@maz-ui/node:** Not set log level by default ([c9983ae6](https://github.com/LouisMazel/maz-ui/commit/c9983ae6))
- **@maz-ui/changelogen-monorepo:** Config should not override tokens ([aefdfb5c](https://github.com/LouisMazel/maz-ui/commit/aefdfb5c))
- **@maz-ui/changelogen-monorepo:** User config was not apply for boolean properties ([4a113789](https://github.com/LouisMazel/maz-ui/commit/4a113789))
- **@maz-ui/themes:** Safari issue with requestIdleCallback - fix #1361 ([#1361](https://github.com/LouisMazel/maz-ui/issues/1361))
- **@maz-ui/changelogen-monorepo:** Release bugs with independent mode ([32420452](https://github.com/LouisMazel/maz-ui/commit/32420452))
- **@maz-ui/changelogen-monorepo:** Independent mode ([1922e37f](https://github.com/LouisMazel/maz-ui/commit/1922e37f))
- **@maz-ui/changelogen-monorepo:** Path to node package ([02b764ff](https://github.com/LouisMazel/maz-ui/commit/02b764ff))
- **@maz-ui/changelogen-monorepo:** Selective mode - changelog generation ([1634a005](https://github.com/LouisMazel/maz-ui/commit/1634a005))

### 💅 Refactors

- **@maz-ui/changelogen-monorepo:** Build for node20 instead of node18 ([9d2af238](https://github.com/LouisMazel/maz-ui/commit/9d2af238))
- **@maz-ui/changelogen-monorepo:** Doc improvement ([b381d6b2](https://github.com/LouisMazel/maz-ui/commit/b381d6b2))
- **@maz-ui/changelogen-monorepo:** Doc improvement ([da19900c](https://github.com/LouisMazel/maz-ui/commit/da19900c))
- **@maz-ui/node:** Improve logger by using consola ([e9614e87](https://github.com/LouisMazel/maz-ui/commit/e9614e87))
- **@maz-ui/utils:** Add formatJson utility method ([a29dfe21](https://github.com/LouisMazel/maz-ui/commit/a29dfe21))
- **@maz-ui/changelogen-monorepo:** Add log-level options ([c3045e85](https://github.com/LouisMazel/maz-ui/commit/c3045e85))
- **maz-ui:** MazModulesResolver - add formatJson to auto imported modules ([b62ff36c](https://github.com/LouisMazel/maz-ui/commit/b62ff36c))
- **@maz-ui/node:** Improve logging of execPromise utility ([4264c45b](https://github.com/LouisMazel/maz-ui/commit/4264c45b))
- **@maz-ui/changelogen-monorepo:** Logging flow improvements ([4b231b0c](https://github.com/LouisMazel/maz-ui/commit/4b231b0c))
- **@maz-ui/utils:** Add helper type 'DeepRequired' ([5c5b903e](https://github.com/LouisMazel/maz-ui/commit/5c5b903e))
- **@maz-ui/changelogen-monorepo:** Config loading improvements ([3d4e85bc](https://github.com/LouisMazel/maz-ui/commit/3d4e85bc))
- **@maz-ui/node:** Choose log level of execPromise ([ece81b27](https://github.com/LouisMazel/maz-ui/commit/ece81b27))
- **@maz-ui/changelogen-monorepo:** Change log level for getting packages ([2ecad195](https://github.com/LouisMazel/maz-ui/commit/2ecad195))
- **@maz-ui/changelogen-monorepo:** Disable success log for get tag command ([7fcd3dde](https://github.com/LouisMazel/maz-ui/commit/7fcd3dde))
- **@maz-ui/changelogen-monorepo:** Add option to force packages bump ([c347fb84](https://github.com/LouisMazel/maz-ui/commit/c347fb84))
- **@maz-ui/node:** Logger - add method to get current log level ([fe3b9a64](https://github.com/LouisMazel/maz-ui/commit/fe3b9a64))
- **@maz-ui/changelogen-monorepo:** Manage graduating versions ([fee8d347](https://github.com/LouisMazel/maz-ui/commit/fee8d347))
- **@maz-ui/node:** Add utility to print banner (useful for CLI) ([044aa02f](https://github.com/LouisMazel/maz-ui/commit/044aa02f))
- **@maz-ui/changelogen-monorepo:** Add banner ([b6eafacb](https://github.com/LouisMazel/maz-ui/commit/b6eafacb))
- **@maz-ui/utils:** Add option to choose indentation with formatJson ([0d854b82](https://github.com/LouisMazel/maz-ui/commit/0d854b82))
- **@maz-ui/node:** PrintBanner - add option to add break line before and after banner ([c85127c6](https://github.com/LouisMazel/maz-ui/commit/c85127c6))
- **@maz-ui/eslint-config:** Disable sonar rules for mardown files ([d9e4738f](https://github.com/LouisMazel/maz-ui/commit/d9e4738f))
- **@maz-ui/changelogen-monorepo:** Build for node20 instead of node18 ([d442f65d](https://github.com/LouisMazel/maz-ui/commit/d442f65d))
- **@maz-ui/changelogen-monorepo:** Doc improvement ([63980fa5](https://github.com/LouisMazel/maz-ui/commit/63980fa5))
- **@maz-ui/changelogen-monorepo:** Doc improvement ([1836be19](https://github.com/LouisMazel/maz-ui/commit/1836be19))
- **@maz-ui/node:** Improve logger by using consola ([d8a0c350](https://github.com/LouisMazel/maz-ui/commit/d8a0c350))
- **@maz-ui/utils:** Add formatJson utility method ([2fa26a39](https://github.com/LouisMazel/maz-ui/commit/2fa26a39))
- **@maz-ui/changelogen-monorepo:** Add log-level options ([dc4dac95](https://github.com/LouisMazel/maz-ui/commit/dc4dac95))
- **maz-ui:** MazModulesResolver - add formatJson to auto imported modules ([2de93fe5](https://github.com/LouisMazel/maz-ui/commit/2de93fe5))
- **@maz-ui/node:** Improve logging of execPromise utility ([a53ab14e](https://github.com/LouisMazel/maz-ui/commit/a53ab14e))
- **@maz-ui/changelogen-monorepo:** Logging flow improvements ([7cfafb28](https://github.com/LouisMazel/maz-ui/commit/7cfafb28))
- **@maz-ui/utils:** Add helper type 'DeepRequired' ([ed82b303](https://github.com/LouisMazel/maz-ui/commit/ed82b303))
- **@maz-ui/changelogen-monorepo:** Config loading improvements ([f67ddc6a](https://github.com/LouisMazel/maz-ui/commit/f67ddc6a))
- **@maz-ui/node:** Choose log level of execPromise ([491bf63e](https://github.com/LouisMazel/maz-ui/commit/491bf63e))
- **@maz-ui/changelogen-monorepo:** Change log level for getting packages ([8ffbfc12](https://github.com/LouisMazel/maz-ui/commit/8ffbfc12))
- **@maz-ui/changelogen-monorepo:** Disable success log for get tag command ([e356a3fb](https://github.com/LouisMazel/maz-ui/commit/e356a3fb))
- **@maz-ui/changelogen-monorepo:** Add option to force packages bump ([a019327f](https://github.com/LouisMazel/maz-ui/commit/a019327f))
- **@maz-ui/node:** Logger - add method to get current log level ([2579c675](https://github.com/LouisMazel/maz-ui/commit/2579c675))
- **@maz-ui/changelogen-monorepo:** Manage graduating versions ([3a0bc873](https://github.com/LouisMazel/maz-ui/commit/3a0bc873))
- **@maz-ui/node:** Add utility to print banner (useful for CLI) ([47356edd](https://github.com/LouisMazel/maz-ui/commit/47356edd))
- **@maz-ui/changelogen-monorepo:** Add banner ([9f8d866f](https://github.com/LouisMazel/maz-ui/commit/9f8d866f))
- **@maz-ui/utils:** Add option to choose indentation with formatJson ([9e130398](https://github.com/LouisMazel/maz-ui/commit/9e130398))
- **@maz-ui/node:** PrintBanner - add option to add break line before and after banner ([77cdc303](https://github.com/LouisMazel/maz-ui/commit/77cdc303))
- **@maz-ui/eslint-config:** Disable sonar rules for mardown files ([af550581](https://github.com/LouisMazel/maz-ui/commit/af550581))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.2.1-beta.0...v4.2.1-beta.2

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.2.1-beta.0...v4.2.1-beta.2)

### 🩹 Fixes

- **@maz-ui/changelogen-monorepo:** User config was not apply for boolean properties ([9658123bf](https://github.com/LouisMazel/maz-ui/commit/9658123bf))
- **@maz-ui/themes:** Safari issue with requestIdleCallback - fix #1361 ([#1361](https://github.com/LouisMazel/maz-ui/issues/1361))
- **@maz-ui/changelogen-monorepo:** Release bugs with independent mode ([b32af65f6](https://github.com/LouisMazel/maz-ui/commit/b32af65f6))
- **@maz-ui/changelogen-monorepo:** Independent mode ([050df0f46](https://github.com/LouisMazel/maz-ui/commit/050df0f46))
- **@maz-ui/changelogen-monorepo:** Path to node package ([24a934cb0](https://github.com/LouisMazel/maz-ui/commit/24a934cb0))
- **@maz-ui/changelogen-monorepo:** Selective mode - changelog generation ([748f5a19e](https://github.com/LouisMazel/maz-ui/commit/748f5a19e))

### 💅 Refactors

- **@maz-ui/node:** PrintBanner - add option to add break line before and after banner ([c85127c64](https://github.com/LouisMazel/maz-ui/commit/c85127c64))
- **@maz-ui/eslint-config:** Disable sonar rules for mardown files ([d9e4738f3](https://github.com/LouisMazel/maz-ui/commit/d9e4738f3))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.2.1-beta.0...v4.2.1-beta.1

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.2.1-beta.0...v4.2.1-beta.1)

### 🩹 Fixes

- **@maz-ui/changelogen-monorepo:** User config was not apply for boolean properties ([9658123b](https://github.com/LouisMazel/maz-ui/commit/9658123b))

### 💅 Refactors

- **@maz-ui/node:** PrintBanner - add option to add break line before and after banner ([c85127c6](https://github.com/LouisMazel/maz-ui/commit/c85127c6))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.2.1-alpha.16...v4.2.1-beta.0

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.2.1-alpha.16...v4.2.1-beta.0)

### 💅 Refactors

- **@maz-ui/node:** Add utility to print banner (useful for CLI) ([044aa02f](https://github.com/LouisMazel/maz-ui/commit/044aa02f))
- **@maz-ui/changelogen-monorepo:** Add banner ([b6eafacb](https://github.com/LouisMazel/maz-ui/commit/b6eafacb))
- **@maz-ui/utils:** Add option to choose indentation with formatJson ([0d854b82](https://github.com/LouisMazel/maz-ui/commit/0d854b82))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.2.1-alpha.15...v4.2.1-alpha.16

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.2.1-alpha.15...v4.2.1-alpha.16)

### 💅 Refactors

- **@maz-ui/changelogen-monorepo:** Manage graduating versions ([fee8d3479](https://github.com/LouisMazel/maz-ui/commit/fee8d3479))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.2.1-alpha.14...v4.2.1-alpha.14

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.2.1-alpha.14...v4.2.1-alpha.14)

No relevant changes for this release

## v4.2.1-alpha.13...v4.2.1-alpha.14

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.2.1-alpha.13...v4.2.1-alpha.14)

### 🩹 Fixes

- **@maz-ui/changelogen-monorepo:** Config should not override tokens ([6d917587d](https://github.com/LouisMazel/maz-ui/commit/6d917587d))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.2.1-alpha.12...v4.2.1-alpha.13

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.2.1-alpha.12...v4.2.1-alpha.13)

### 🩹 Fixes

- **@maz-ui/node:** Not set log level by default ([d3cdd1b69](https://github.com/LouisMazel/maz-ui/commit/d3cdd1b69))

### 💅 Refactors

- **@maz-ui/changelogen-monorepo:** Add option to force packages bump ([c347fb84a](https://github.com/LouisMazel/maz-ui/commit/c347fb84a))
- **@maz-ui/node:** Logger - add method to get current log level ([fe3b9a64b](https://github.com/LouisMazel/maz-ui/commit/fe3b9a64b))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.2.1-alpha.11...v4.2.1-alpha.12

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.2.1-alpha.11...v4.2.1-alpha.12)

### 💅 Refactors

- **@maz-ui/changelogen-monorepo:** Disable success log for get tag command ([7fcd3dde2](https://github.com/LouisMazel/maz-ui/commit/7fcd3dde2))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.2.1-alpha.10...v4.2.1-alpha.11

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.2.1-alpha.10...v4.2.1-alpha.11)

### 💅 Refactors

- **@maz-ui/changelogen-monorepo:** Change log level for getting packages ([2ecad195f](https://github.com/LouisMazel/maz-ui/commit/2ecad195f))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.2.1-alpha.9...v4.2.1-alpha.10

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.2.1-alpha.9...v4.2.1-alpha.10)

### 💅 Refactors

- **@maz-ui/node:** Improve logging of execPromise utility ([4264c45b7](https://github.com/LouisMazel/maz-ui/commit/4264c45b7))
- **@maz-ui/changelogen-monorepo:** Logging flow improvements ([4b231b0c2](https://github.com/LouisMazel/maz-ui/commit/4b231b0c2))
- **@maz-ui/utils:** Add helper type 'DeepRequired' ([5c5b903e6](https://github.com/LouisMazel/maz-ui/commit/5c5b903e6))
- **@maz-ui/changelogen-monorepo:** Config loading improvements ([3d4e85bc9](https://github.com/LouisMazel/maz-ui/commit/3d4e85bc9))
- **@maz-ui/node:** Choose log level of execPromise ([ece81b276](https://github.com/LouisMazel/maz-ui/commit/ece81b276))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.2.1-alpha.8...v4.2.1-alpha.9

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.2.1-alpha.8...v4.2.1-alpha.9)

### 💅 Refactors

- **@maz-ui/node:** Improve logger by using consola ([e9614e873](https://github.com/LouisMazel/maz-ui/commit/e9614e873))
- **@maz-ui/utils:** Add formatJson utility method ([a29dfe21f](https://github.com/LouisMazel/maz-ui/commit/a29dfe21f))
- **@maz-ui/changelogen-monorepo:** Add log-level options ([c3045e859](https://github.com/LouisMazel/maz-ui/commit/c3045e859))
- **maz-ui:** MazModulesResolver - add formatJson to auto imported modules ([b62ff36cf](https://github.com/LouisMazel/maz-ui/commit/b62ff36cf))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.2.1-alpha.7...v4.2.1-alpha.8

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.2.1-alpha.7...v4.2.1-alpha.8)

### 🩹 Fixes

- **@maz-ui/changelogen-monorepo:** Add all changelog files to release commit ([38e08a93a](https://github.com/LouisMazel/maz-ui/commit/38e08a93a))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.2.1-alpha.6...v4.2.1-alpha.7

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.2.1-alpha.6...v4.2.1-alpha.7)

### 🩹 Fixes

- **@maz-ui/changelogen-monorepo:** Add all changelog files to release commit ([5f106d4f2](https://github.com/LouisMazel/maz-ui/commit/5f106d4f2))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.2.1-alpha.5...v4.2.1-alpha.6

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.2.1-alpha.5...v4.2.1-alpha.6)

### 🩹 Fixes

- **@maz-ui/changelogen-monorepo:** Release - generate changelog only for bumped packages ([05d0f08f4](https://github.com/LouisMazel/maz-ui/commit/05d0f08f4))
- **@maz-ui/changelogen-monorepo:** Improvement getting last tag ([6f58b4375](https://github.com/LouisMazel/maz-ui/commit/6f58b4375))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.2.1-alpha.4...v4.2.1-alpha.5

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.2.1-alpha.4...v4.2.1-alpha.5)

### 🩹 Fixes

- **@maz-ui/changelogen-monorepo:** Gitlab release - support of CI_JOB_TOKEN environment variable ([9a0e0d386](https://github.com/LouisMazel/maz-ui/commit/9a0e0d386))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.2.1-alpha.3...v4.2.1-alpha.4

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.2.1-alpha.3...v4.2.1-alpha.4)

### 💅 Refactors

- **@maz-ui/changelogen-monorepo:** Doc improvement ([da19900cd](https://github.com/LouisMazel/maz-ui/commit/da19900cd))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.2.1-alpha.2...v4.2.1-alpha.3

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.2.1-alpha.2...v4.2.1-alpha.3)

### 🩹 Fixes

- **@maz-ui/changelogen-monorepo:** Add lerna to commit release only if lerna exists ([42bdecdb4](https://github.com/LouisMazel/maz-ui/commit/42bdecdb4))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.2.1-alpha.1...v4.2.1-alpha.2

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.2.1-alpha.1...v4.2.1-alpha.2)

### 💅 Refactors

- **@maz-ui/changelogen-monorepo:** Doc improvement ([b381d6b22](https://github.com/LouisMazel/maz-ui/commit/b381d6b22))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.2.1-alpha.0...v4.2.1-alpha.1

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.2.1-alpha.0...v4.2.1-alpha.1)

### 💅 Refactors

- **@maz-ui/changelogen-monorepo:** Build for node20 instead of node18 ([9d2af2387](https://github.com/LouisMazel/maz-ui/commit/9d2af2387))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.2.0...v4.2.1-alpha.0

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.2.0...v4.2.1-alpha.0)

### 💅 Refactors

- **@maz-ui/changelogen-monorepo:** Logging improvements ([37144a9bc](https://github.com/LouisMazel/maz-ui/commit/37144a9bc))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.1.8...v4.2.0

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.1.8...v4.2.0)

### 🚀 Features

- **@maz-ui/changelogen-monorepo:** New package to manage monorepo with changelogen ([656033a1](https://github.com/LouisMazel/maz-ui/commit/656033a1))
- **@maz-ui/changelogen-monorepo:** New package to manage monorepo with changelogen ([1ca707d7](https://github.com/LouisMazel/maz-ui/commit/1ca707d7))

### 🩹 Fixes

- **@maz-ui/nuxt:** Type declarations of composables ([54fc2e1d](https://github.com/LouisMazel/maz-ui/commit/54fc2e1d))
- **maz-ui:** MazDropdown - popover should be closed on click outside ([efa438db](https://github.com/LouisMazel/maz-ui/commit/efa438db))
- **@maz-ui/changelogen-monorepo:** Publish command ([f714835f](https://github.com/LouisMazel/maz-ui/commit/f714835f))
- **@maz-ui/nuxt:** Type declarations of composables ([b32b9608](https://github.com/LouisMazel/maz-ui/commit/b32b9608))
- **maz-ui:** MazDropdown - popover should be closed on click outside ([06053305](https://github.com/LouisMazel/maz-ui/commit/06053305))
- **@maz-ui/changelogen-monorepo:** Publish command ([c49fe967](https://github.com/LouisMazel/maz-ui/commit/c49fe967))
- **@maz-ui/changelogen-monorepo:** Detect package manager to publish on npm - fix #1356 ([#1356](https://github.com/LouisMazel/maz-ui/issues/1356))

### 💅 Refactors

- **@maz-ui/translations:** Update dropzone translations - remove capitalization from translation selectFile ([4d47d853](https://github.com/LouisMazel/maz-ui/commit/4d47d853))
- **@maz-ui/changelogen-monorepo:** Bump improvements ([6cb2a706](https://github.com/LouisMazel/maz-ui/commit/6cb2a706))
- **@maz-ui/changelogen-monorepo:** Changelog generation improvements ([0f4e86fa](https://github.com/LouisMazel/maz-ui/commit/0f4e86fa))
- **@maz-ui/translations:** Update dropzone translations - remove capitalization from translation selectFile ([bf9a950b](https://github.com/LouisMazel/maz-ui/commit/bf9a950b))
- **@maz-ui/changelogen-monorepo:** Bump improvements ([229e2d8c](https://github.com/LouisMazel/maz-ui/commit/229e2d8c))
- **@maz-ui/changelogen-monorepo:** Changelog generation improvements ([73925ca4](https://github.com/LouisMazel/maz-ui/commit/73925ca4))
- **docs:** Correct description of made with page ([f195773f](https://github.com/LouisMazel/maz-ui/commit/f195773f))
- **@maz-ui/changelogen-monorepo:** Publish tag improvements - tag is set 'next' when no tag option is provided to avoid publish mistake ([64636d58](https://github.com/LouisMazel/maz-ui/commit/64636d58))
- **@maz-ui/changelogen-monorepo:** Publish tag improvements ([a7bd4ca3](https://github.com/LouisMazel/maz-ui/commit/a7bd4ca3))
- **@maz-ui/changelogen-monorepo:** Use resolved config instead writing options object ([0c666439](https://github.com/LouisMazel/maz-ui/commit/0c666439))

### 📖 Documentation

- **maz-ui:** MazBtn - update doc ([813fd51a](https://github.com/LouisMazel/maz-ui/commit/813fd51a))

### 💄 Styles

- **maz-ui:** MazBackdrop - make the overlay background darker ([41b90845](https://github.com/LouisMazel/maz-ui/commit/41b90845))
- **maz-ui:** MazDropzone - use a link instead of a button to select file ([535d409e](https://github.com/LouisMazel/maz-ui/commit/535d409e))
- **maz-ui:** MazBackdrop - make the overlay background darker ([cdd1a9b4](https://github.com/LouisMazel/maz-ui/commit/cdd1a9b4))
- **maz-ui:** MazDropzone - use a link instead of a button to select file ([7fa6843f](https://github.com/LouisMazel/maz-ui/commit/7fa6843f))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.1.9-alpha.0...v4.1.9-alpha.1

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.1.9-alpha.0...v4.1.9-alpha.1)

### 🩹 Fixes

- **@maz-ui/changelogen-monorepo:** Detect package manager to publish on npm - fix #1356 ([#1356](https://github.com/LouisMazel/maz-ui/issues/1356))

### 💅 Refactors

- **docs:** Correct description of made with page ([88d2b6aca](https://github.com/LouisMazel/maz-ui/commit/88d2b6aca))
- **@maz-ui/changelogen-monorepo:** Publish tag improvements - tag is set 'next' when no tag option is provided to avoid publish mistake ([ff527f62c](https://github.com/LouisMazel/maz-ui/commit/ff527f62c))
- **@maz-ui/changelogen-monorepo:** Publish tag improvements ([f4bca9397](https://github.com/LouisMazel/maz-ui/commit/f4bca9397))
- **@maz-ui/changelogen-monorepo:** Use resolved config instead writing options object ([84afa58b7](https://github.com/LouisMazel/maz-ui/commit/84afa58b7))

### 📖 Documentation

- **maz-ui:** MazBtn - update doc ([f25b9849d](https://github.com/LouisMazel/maz-ui/commit/f25b9849d))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.1.8-beta.4...v4.1.9-alpha.0

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.1.8-beta.4...v4.1.9-alpha.0)

### 🚀 Features

- **@maz-ui/changelogen-monorepo:** New package to manage monorepo with changelogen ([656033a15](https://github.com/LouisMazel/maz-ui/commit/656033a15))
- **@maz-ui/changelogen-monorepo:** New package to manage monorepo with changelogen ([835f2fdd4](https://github.com/LouisMazel/maz-ui/commit/835f2fdd4))

### 🩹 Fixes

- **@maz-ui/changelogen-monorepo:** Publish command ([81f0788b6](https://github.com/LouisMazel/maz-ui/commit/81f0788b6))

### 💅 Refactors

- **@maz-ui/changelogen-monorepo:** Bump improvements ([6cb2a7063](https://github.com/LouisMazel/maz-ui/commit/6cb2a7063))
- **@maz-ui/changelogen-monorepo:** Bump improvements ([ad49b02f1](https://github.com/LouisMazel/maz-ui/commit/ad49b02f1))
- **@maz-ui/changelogen-monorepo:** Changelog generation improvements ([a1bfacea6](https://github.com/LouisMazel/maz-ui/commit/a1bfacea6))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.1.7...v4.1.8

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.1.7...v4.1.8)

### 🚀 Features

- **@maz-ui/changelogen-monorepo:** New package to manage monorepo with changelogen ([656033a15](https://github.com/LouisMazel/maz-ui/commit/656033a15))

### 🩹 Fixes

- **@maz-ui/nuxt:** Type declarations of composables ([54fc2e1d3](https://github.com/LouisMazel/maz-ui/commit/54fc2e1d3))
- **maz-ui:** MazDropdown - popover should be closed on click outside ([efa438db9](https://github.com/LouisMazel/maz-ui/commit/efa438db9))
- **@maz-ui/changelogen-monorepo:** Publish command ([f714835f7](https://github.com/LouisMazel/maz-ui/commit/f714835f7))

### 💅 Refactors

- **@maz-ui/translations:** Update dropzone translations - remove capitalization from translation selectFile ([4d47d8531](https://github.com/LouisMazel/maz-ui/commit/4d47d8531))
- **@maz-ui/changelogen-monorepo:** Bump improvements ([6cb2a7063](https://github.com/LouisMazel/maz-ui/commit/6cb2a7063))
- **@maz-ui/changelogen-monorepo:** Changelog generation improvements ([0f4e86fa3](https://github.com/LouisMazel/maz-ui/commit/0f4e86fa3))

### 💄 Styles

- **maz-ui:** MazBackdrop - make the overlay background darker ([41b90845e](https://github.com/LouisMazel/maz-ui/commit/41b90845e))
- **maz-ui:** MazDropzone - use a link instead of a button to select file ([535d409ee](https://github.com/LouisMazel/maz-ui/commit/535d409ee))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.1.8-beta.2...v4.1.8-beta.3

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.1.8-beta.2...v4.1.8-beta.3)

### 🩹 Fixes

- **maz-ui:** MazDropdown - popover should be closed on click outside ([efa438db](https://github.com/LouisMazel/maz-ui/commit/efa438db))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.1.8-beta.1...v4.1.8-beta.2

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.1.8-beta.1...v4.1.8-beta.2)

**Note:** No relevant commits found

## v4.1.8-beta.0...v4.1.8-beta.1

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.1.8-beta.0...v4.1.8-beta.1)

**Note:** No relevant commits found

## v4.1.7-beta.8...v4.1.8-beta.0

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.1.7-beta.8...v4.1.8-beta.0)

### 🚀 Features

- **@maz-ui/icons:** Add 15 file type logos and 2 new icons ([695bf91f](https://github.com/LouisMazel/maz-ui/commit/695bf91f))
- **maz-ui:** Add parallel upload with worker pool and enhanced file type detection in MazDropzone ([fe9b489c](https://github.com/LouisMazel/maz-ui/commit/fe9b489c))
- **@maz-ui/translations:** Add dropzone translation keys ([cd9c24b4](https://github.com/LouisMazel/maz-ui/commit/cd9c24b4))
- **@maz-ui/icons:** Add 15 file type logos and 2 new icons ([c6c119ea](https://github.com/LouisMazel/maz-ui/commit/c6c119ea))
- **maz-ui:** Add parallel upload with worker pool and enhanced file type detection in MazDropzone ([5e28bb23](https://github.com/LouisMazel/maz-ui/commit/5e28bb23))
- **@maz-ui/translations:** Add dropzone translation keys ([b5f56a89](https://github.com/LouisMazel/maz-ui/commit/b5f56a89))

### 🔥 Performance

- Tree-shaking improvements of packages ([4dd42ba4](https://github.com/LouisMazel/maz-ui/commit/4dd42ba4))

### 🩹 Fixes

- **docs:** Rendering issue with dev server ([12c07d40](https://github.com/LouisMazel/maz-ui/commit/12c07d40))
- **maz-ui:** MazCard - a linked card should not have zoom feature on the gallery ([863fb1cf](https://github.com/LouisMazel/maz-ui/commit/863fb1cf))
- **maz-ui:** MazDropdown - correct prop heritage to popover component ([cd679d9d](https://github.com/LouisMazel/maz-ui/commit/cd679d9d))
- **maz-ui:** MazSelect - selected option should be focus on open & selected option focused has outline style ([5807d3bf](https://github.com/LouisMazel/maz-ui/commit/5807d3bf))
- **docs:** Add components folder to tailwindcss content ([7786faf1](https://github.com/LouisMazel/maz-ui/commit/7786faf1))
- **maz-ui:** MazSelect - multiple not working, correct declaration type of props ([0fe6791f](https://github.com/LouisMazel/maz-ui/commit/0fe6791f))
- **maz-ui:** MazDatePicker - custom shortcuts was not displayed ([f232da95](https://github.com/LouisMazel/maz-ui/commit/f232da95))
- Plugin declarations component custom properties - fix #1331 ([#1331](https://github.com/LouisMazel/maz-ui/issues/1331))
- **maz-ui:** MazInput - reduce complexity of css selectors - fix #1319 ([#1319](https://github.com/LouisMazel/maz-ui/issues/1319))
- **maz-ui:** MazSelect - search input padding and scroll to option behavior ([cdd1fdbb](https://github.com/LouisMazel/maz-ui/commit/cdd1fdbb))
- **maz-ui:** MazDatePicker - popover won't open when MazDatePicker is lazy loaded ([8e29f870](https://github.com/LouisMazel/maz-ui/commit/8e29f870))
- **docs:** Rendering issue with dev server ([325839e6](https://github.com/LouisMazel/maz-ui/commit/325839e6))
- **maz-ui:** MazCard - a linked card should not have zoom feature on the gallery ([7379bed1](https://github.com/LouisMazel/maz-ui/commit/7379bed1))
- **maz-ui:** MazDropdown - correct prop heritage to popover component ([f1296857](https://github.com/LouisMazel/maz-ui/commit/f1296857))
- **maz-ui:** MazSelect - selected option should be focus on open & selected option focused has outline style ([0ef32339](https://github.com/LouisMazel/maz-ui/commit/0ef32339))
- **docs:** Add components folder to tailwindcss content ([cd8e6177](https://github.com/LouisMazel/maz-ui/commit/cd8e6177))
- **maz-ui:** MazSelect - multiple not working, correct declaration type of props ([cf262929](https://github.com/LouisMazel/maz-ui/commit/cf262929))
- **maz-ui:** MazDatePicker - custom shortcuts was not displayed ([cdf4e954](https://github.com/LouisMazel/maz-ui/commit/cdf4e954))
- Plugin declarations component custom properties - fix #1331 ([#1331](https://github.com/LouisMazel/maz-ui/issues/1331))
- **maz-ui:** MazInput - reduce complexity of css selectors - fix #1319 ([#1319](https://github.com/LouisMazel/maz-ui/issues/1319))
- **maz-ui:** MazSelect - search input padding and scroll to option behavior ([6235d52a](https://github.com/LouisMazel/maz-ui/commit/6235d52a))
- **maz-ui:** MazDatePicker - popover won't open when MazDatePicker is lazy loaded ([e2476f03](https://github.com/LouisMazel/maz-ui/commit/e2476f03))
- **maz-ui:** Fix invalid country code detection from browser locale in MazInputPhoneNumber ([80a9fe26](https://github.com/LouisMazel/maz-ui/commit/80a9fe26))
- **maz-ui:** MazSelect - remove search wrapper when search is not enabled ([6f6752c1](https://github.com/LouisMazel/maz-ui/commit/6f6752c1))
- **@maz-ui/nuxt:** Type declarations of composables ([54fc2e1d](https://github.com/LouisMazel/maz-ui/commit/54fc2e1d))

### 💅 Refactors

- **maz-ui:** MazDatePicker - prefer-position and fallback-position are controllable with props ([30935856](https://github.com/LouisMazel/maz-ui/commit/30935856))
- **maz-ui:** MazLink - supports background, muted and contrast colors ([b44858f5](https://github.com/LouisMazel/maz-ui/commit/b44858f5))
- **maz-ui:** MazLink - supports colors 'none' to inherits color from parent ([e46367f0](https://github.com/LouisMazel/maz-ui/commit/e46367f0))
- **maz-ui:** MazLink - rename 'none' to 'inherit' ([a69f356a](https://github.com/LouisMazel/maz-ui/commit/a69f356a))
- **maz-ui:** MazPopover - remove width max-content ([b2abc9f6](https://github.com/LouisMazel/maz-ui/commit/b2abc9f6))
- **maz-ui:** MazCard - ensure card has no zoom feature on gallery when it's linked ([0dd16faa](https://github.com/LouisMazel/maz-ui/commit/0dd16faa))
- **@maz-ui/mcp:** Improve tools, descriptions and add search to help agents ([db9e45a2](https://github.com/LouisMazel/maz-ui/commit/db9e45a2))
- **@maz-ui/themes:** Introduce darkClass option & fix some bugs with current colorMode and auto update theme when browser color scheme changes ([58e973eb](https://github.com/LouisMazel/maz-ui/commit/58e973eb))
- **maz-ui:** UseMutationObserver - can be used outside from setup function ([32f0ee5b](https://github.com/LouisMazel/maz-ui/commit/32f0ee5b))
- **@maz-ui/nuxt:** Improve theme reactivity and get browser color scheme on server side ([bf24581f](https://github.com/LouisMazel/maz-ui/commit/bf24581f))
- **maz-ui:** MazAnimatedElement & MazAnimatedText - animation optimization with requestAnimationFrame ([719a4002](https://github.com/LouisMazel/maz-ui/commit/719a4002))
- **maz-ui:** Accessibilty - support of rtl direction ([9bd1a3d9](https://github.com/LouisMazel/maz-ui/commit/9bd1a3d9))
- **docs:** Accessibilty - support of rtl direction ([b7c04c49](https://github.com/LouisMazel/maz-ui/commit/b7c04c49))
- **maz-ui:** MazDatePicker - show hour in input only if time picker is enabled ([a020562b](https://github.com/LouisMazel/maz-ui/commit/a020562b))
- **maz-ui:** Minor improvements in MazBtn, MazIcon and composables ([1186d201](https://github.com/LouisMazel/maz-ui/commit/1186d201))
- **@maz-ui/icons:** Improve tree-shaking with individual icon files ([c0838f05](https://github.com/LouisMazel/maz-ui/commit/c0838f05))
- **maz-ui:** MazDatePicker - prefer-position and fallback-position are controllable with props ([87f1be02](https://github.com/LouisMazel/maz-ui/commit/87f1be02))
- **maz-ui:** MazLink - supports background, muted and contrast colors ([07a65ffd](https://github.com/LouisMazel/maz-ui/commit/07a65ffd))
- **maz-ui:** MazLink - supports colors 'none' to inherits color from parent ([b21f8c0a](https://github.com/LouisMazel/maz-ui/commit/b21f8c0a))
- **maz-ui:** MazLink - rename 'none' to 'inherit' ([6268c49e](https://github.com/LouisMazel/maz-ui/commit/6268c49e))
- **maz-ui:** MazPopover - remove width max-content ([e7fbc35c](https://github.com/LouisMazel/maz-ui/commit/e7fbc35c))
- **maz-ui:** MazCard - ensure card has no zoom feature on gallery when it's linked ([d44ab79c](https://github.com/LouisMazel/maz-ui/commit/d44ab79c))
- **@maz-ui/mcp:** Improve tools, descriptions and add search to help agents ([05cf7939](https://github.com/LouisMazel/maz-ui/commit/05cf7939))
- **@maz-ui/themes:** Introduce darkClass option & fix some bugs with current colorMode and auto update theme when browser color scheme changes ([ba0a1a28](https://github.com/LouisMazel/maz-ui/commit/ba0a1a28))
- **maz-ui:** UseMutationObserver - can be used outside from setup function ([a0a6ccd5](https://github.com/LouisMazel/maz-ui/commit/a0a6ccd5))
- **@maz-ui/nuxt:** Improve theme reactivity and get browser color scheme on server side ([a5c069a0](https://github.com/LouisMazel/maz-ui/commit/a5c069a0))
- **maz-ui:** MazAnimatedElement & MazAnimatedText - animation optimization with requestAnimationFrame ([e519aad9](https://github.com/LouisMazel/maz-ui/commit/e519aad9))
- **maz-ui:** Accessibilty - support of rtl direction ([8cc99bf5](https://github.com/LouisMazel/maz-ui/commit/8cc99bf5))
- **docs:** Accessibilty - support of rtl direction ([aa715eda](https://github.com/LouisMazel/maz-ui/commit/aa715eda))
- **maz-ui:** MazDatePicker - show hour in input only if time picker is enabled ([5a4701c8](https://github.com/LouisMazel/maz-ui/commit/5a4701c8))
- **maz-ui:** Minor improvements in MazBtn, MazIcon and composables ([b4fec020](https://github.com/LouisMazel/maz-ui/commit/b4fec020))
- **@maz-ui/icons:** Improve tree-shaking with individual icon files ([dc0bd1f8](https://github.com/LouisMazel/maz-ui/commit/dc0bd1f8))
- **@maz-ui/translations:** Update dropzone translations - remove capitalization from translation selectFile ([4d47d853](https://github.com/LouisMazel/maz-ui/commit/4d47d853))

### 📖 Documentation

- **docs:** MazLink - add new colors in demo ([99abc23b](https://github.com/LouisMazel/maz-ui/commit/99abc23b))
- **docs:** MazLink - add new colors in demo ([7467ffd4](https://github.com/LouisMazel/maz-ui/commit/7467ffd4))

### 💄 Styles

- **maz-ui:** MazBtn - adjust text color of background and contrast colors ([6db8243b](https://github.com/LouisMazel/maz-ui/commit/6db8243b))
- **maz-ui:** MazPopover - use text foreground for background color ([7f594790](https://github.com/LouisMazel/maz-ui/commit/7f594790))
- **docs:** Use good text color for exported code ([abd2916a](https://github.com/LouisMazel/maz-ui/commit/abd2916a))
- **maz-ui:** MazRadioButtons - use provided color for the button borders ([0e52a678](https://github.com/LouisMazel/maz-ui/commit/0e52a678))
- **maz-ui:** Toaster - toast has different style between dark and light ([bded3e77](https://github.com/LouisMazel/maz-ui/commit/bded3e77))
- **maz-ui:** MazBtn - adjust text color of background and contrast colors ([84b265c5](https://github.com/LouisMazel/maz-ui/commit/84b265c5))
- **maz-ui:** MazPopover - use text foreground for background color ([a1f40d8e](https://github.com/LouisMazel/maz-ui/commit/a1f40d8e))
- **docs:** Use good text color for exported code ([251e1304](https://github.com/LouisMazel/maz-ui/commit/251e1304))
- **maz-ui:** MazRadioButtons - use provided color for the button borders ([0cf90bfc](https://github.com/LouisMazel/maz-ui/commit/0cf90bfc))
- **maz-ui:** Toaster - toast has different style between dark and light ([81afe160](https://github.com/LouisMazel/maz-ui/commit/81afe160))
- **maz-ui:** MazBackdrop - make the overlay background darker ([41b90845](https://github.com/LouisMazel/maz-ui/commit/41b90845))
- **maz-ui:** MazDropzone - use a link instead of a button to select file ([535d409e](https://github.com/LouisMazel/maz-ui/commit/535d409e))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.1.6...v4.1.7

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.1.6...v4.1.7)

### 🚀 Features

- **@maz-ui/icons:** Add 15 file type logos and 2 new icons ([c6c119ea](https://github.com/LouisMazel/maz-ui/commit/c6c119ea))
- **maz-ui:** Add parallel upload with worker pool and enhanced file type detection in MazDropzone ([5e28bb23](https://github.com/LouisMazel/maz-ui/commit/5e28bb23))
- **@maz-ui/translations:** Add dropzone translation keys ([b5f56a89](https://github.com/LouisMazel/maz-ui/commit/b5f56a89))

### 🔥 Performance

- Tree-shaking improvements of packages ([4dd42ba4](https://github.com/LouisMazel/maz-ui/commit/4dd42ba4))

### 🩹 Fixes

- **docs:** Rendering issue with dev server ([325839e6](https://github.com/LouisMazel/maz-ui/commit/325839e6))
- **maz-ui:** MazCard - a linked card should not have zoom feature on the gallery ([7379bed1](https://github.com/LouisMazel/maz-ui/commit/7379bed1))
- **maz-ui:** MazDropdown - correct prop heritage to popover component ([f1296857](https://github.com/LouisMazel/maz-ui/commit/f1296857))
- **maz-ui:** MazSelect - selected option should be focus on open & selected option focused has outline style ([0ef32339](https://github.com/LouisMazel/maz-ui/commit/0ef32339))
- **docs:** Add components folder to tailwindcss content ([cd8e6177](https://github.com/LouisMazel/maz-ui/commit/cd8e6177))
- **maz-ui:** MazSelect - multiple not working, correct declaration type of props ([cf262929](https://github.com/LouisMazel/maz-ui/commit/cf262929))
- **maz-ui:** MazDatePicker - custom shortcuts was not displayed ([cdf4e954](https://github.com/LouisMazel/maz-ui/commit/cdf4e954))
- Plugin declarations component custom properties - fix #1331 ([#1331](https://github.com/LouisMazel/maz-ui/issues/1331))
- **maz-ui:** MazInput - reduce complexity of css selectors - fix #1319 ([#1319](https://github.com/LouisMazel/maz-ui/issues/1319))
- **maz-ui:** MazSelect - search input padding and scroll to option behavior ([6235d52a](https://github.com/LouisMazel/maz-ui/commit/6235d52a))
- **maz-ui:** MazDatePicker - popover won't open when MazDatePicker is lazy loaded ([e2476f03](https://github.com/LouisMazel/maz-ui/commit/e2476f03))
- **maz-ui:** Fix invalid country code detection from browser locale in MazInputPhoneNumber ([80a9fe26](https://github.com/LouisMazel/maz-ui/commit/80a9fe26))
- **maz-ui:** MazSelect - remove search wrapper when search is not enabled ([6f6752c1](https://github.com/LouisMazel/maz-ui/commit/6f6752c1))

### 💅 Refactors

- **maz-ui:** MazDatePicker - prefer-position and fallback-position are controllable with props ([87f1be02](https://github.com/LouisMazel/maz-ui/commit/87f1be02))
- **maz-ui:** MazLink - supports background, muted and contrast colors ([07a65ffd](https://github.com/LouisMazel/maz-ui/commit/07a65ffd))
- **maz-ui:** MazLink - supports colors 'none' to inherits color from parent ([b21f8c0a](https://github.com/LouisMazel/maz-ui/commit/b21f8c0a))
- **maz-ui:** MazLink - rename 'none' to 'inherit' ([6268c49e](https://github.com/LouisMazel/maz-ui/commit/6268c49e))
- **maz-ui:** MazPopover - remove width max-content ([e7fbc35c](https://github.com/LouisMazel/maz-ui/commit/e7fbc35c))
- **maz-ui:** MazCard - ensure card has no zoom feature on gallery when it's linked ([d44ab79c](https://github.com/LouisMazel/maz-ui/commit/d44ab79c))
- **@maz-ui/mcp:** Improve tools, descriptions and add search to help agents ([05cf7939](https://github.com/LouisMazel/maz-ui/commit/05cf7939))
- **@maz-ui/themes:** Introduce darkClass option & fix some bugs with current colorMode and auto update theme when browser color scheme changes ([ba0a1a28](https://github.com/LouisMazel/maz-ui/commit/ba0a1a28))
- **maz-ui:** UseMutationObserver - can be used outside from setup function ([a0a6ccd5](https://github.com/LouisMazel/maz-ui/commit/a0a6ccd5))
- **@maz-ui/nuxt:** Improve theme reactivity and get browser color scheme on server side ([a5c069a0](https://github.com/LouisMazel/maz-ui/commit/a5c069a0))
- **maz-ui:** MazAnimatedElement & MazAnimatedText - animation optimization with requestAnimationFrame ([e519aad9](https://github.com/LouisMazel/maz-ui/commit/e519aad9))
- **maz-ui:** Accessibilty - support of rtl direction ([8cc99bf5](https://github.com/LouisMazel/maz-ui/commit/8cc99bf5))
- **docs:** Accessibilty - support of rtl direction ([aa715eda](https://github.com/LouisMazel/maz-ui/commit/aa715eda))
- **maz-ui:** MazDatePicker - show hour in input only if time picker is enabled ([5a4701c8](https://github.com/LouisMazel/maz-ui/commit/5a4701c8))
- **maz-ui:** Minor improvements in MazBtn, MazIcon and composables ([b4fec020](https://github.com/LouisMazel/maz-ui/commit/b4fec020))
- **@maz-ui/icons:** Improve tree-shaking with individual icon files ([dc0bd1f8](https://github.com/LouisMazel/maz-ui/commit/dc0bd1f8))

### 📖 Documentation

- **docs:** MazLink - add new colors in demo ([7467ffd4](https://github.com/LouisMazel/maz-ui/commit/7467ffd4))

### 💄 Styles

- **maz-ui:** MazBtn - adjust text color of background and contrast colors ([84b265c5](https://github.com/LouisMazel/maz-ui/commit/84b265c5))
- **maz-ui:** MazPopover - use text foreground for background color ([a1f40d8e](https://github.com/LouisMazel/maz-ui/commit/a1f40d8e))
- **docs:** Use good text color for exported code ([251e1304](https://github.com/LouisMazel/maz-ui/commit/251e1304))
- **maz-ui:** MazRadioButtons - use provided color for the button borders ([0cf90bfc](https://github.com/LouisMazel/maz-ui/commit/0cf90bfc))
- **maz-ui:** Toaster - toast has different style between dark and light ([81afe160](https://github.com/LouisMazel/maz-ui/commit/81afe160))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.1.7-beta.7...v4.1.7-beta.8

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.1.7-beta.7...v4.1.7-beta.8)

### 💅 Refactors

- **@maz-ui/icons:** Improve tree-shaking with individual icon files ([c0838f05](https://github.com/LouisMazel/maz-ui/commit/c0838f05))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.1.7-beta.6...v4.1.7-beta.7

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.1.7-beta.6...v4.1.7-beta.7)

### 🚀 Features

- **@maz-ui/icons:** Add 15 file type logos and 2 new icons ([695bf91f](https://github.com/LouisMazel/maz-ui/commit/695bf91f))
- **maz-ui:** Add parallel upload with worker pool and enhanced file type detection in MazDropzone ([fe9b489c](https://github.com/LouisMazel/maz-ui/commit/fe9b489c))
- **@maz-ui/translations:** Add dropzone translation keys ([cd9c24b4](https://github.com/LouisMazel/maz-ui/commit/cd9c24b4))

### 💅 Refactors

- **maz-ui:** Minor improvements in MazBtn, MazIcon and composables ([1186d201](https://github.com/LouisMazel/maz-ui/commit/1186d201))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.1.7-beta.5...v4.1.7-beta.6

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.1.7-beta.5...v4.1.7-beta.6)

### 🩹 Fixes

- **maz-ui:** MazSelect - search input padding and scroll to option behavior ([cdd1fdbb](https://github.com/LouisMazel/maz-ui/commit/cdd1fdbb))
- **maz-ui:** MazDatePicker - popover won't open when MazDatePicker is lazy loaded ([8e29f870](https://github.com/LouisMazel/maz-ui/commit/8e29f870))

### 💅 Refactors

- **maz-ui:** MazAnimatedElement & MazAnimatedText - animation optimization with requestAnimationFrame ([719a4002](https://github.com/LouisMazel/maz-ui/commit/719a4002))
- **maz-ui:** Accessibilty - support of rtl direction ([9bd1a3d9](https://github.com/LouisMazel/maz-ui/commit/9bd1a3d9))
- **docs:** Accessibilty - support of rtl direction ([b7c04c49](https://github.com/LouisMazel/maz-ui/commit/b7c04c49))
- **maz-ui:** MazDatePicker - show hour in input only if time picker is enabled ([a020562b](https://github.com/LouisMazel/maz-ui/commit/a020562b))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.1.7-beta.4...v4.1.7-beta.5

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.1.7-beta.4...v4.1.7-beta.5)

### 🩹 Fixes

- Plugin declarations component custom properties - fix #1331 ([#1331](https://github.com/LouisMazel/maz-ui/issues/1331))
- **maz-ui:** MazInput - reduce complexity of css selectors - fix #1319 ([#1319](https://github.com/LouisMazel/maz-ui/issues/1319))

### 💅 Refactors

- **@maz-ui/themes:** Introduce darkClass option & fix some bugs with current colorMode and auto update theme when browser color scheme changes ([58e973eb](https://github.com/LouisMazel/maz-ui/commit/58e973eb))
- **maz-ui:** UseMutationObserver - can be used outside from setup function ([32f0ee5b](https://github.com/LouisMazel/maz-ui/commit/32f0ee5b))
- **@maz-ui/nuxt:** Improve theme reactivity and get browser color scheme on server side ([bf24581f](https://github.com/LouisMazel/maz-ui/commit/bf24581f))

### 💄 Styles

- **maz-ui:** MazRadioButtons - use provided color for the button borders ([0e52a678](https://github.com/LouisMazel/maz-ui/commit/0e52a678))
- **maz-ui:** Toaster - toast has different style between dark and light ([bded3e77](https://github.com/LouisMazel/maz-ui/commit/bded3e77))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.1.7-beta.3...v4.1.7-beta.4

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.1.7-beta.3...v4.1.7-beta.4)

### 🩹 Fixes

- **maz-ui:** MazDatePicker - custom shortcuts was not displayed ([f232da95](https://github.com/LouisMazel/maz-ui/commit/f232da95))

### 💅 Refactors

- **@maz-ui/mcp:** Improve tools, descriptions and add search to help agents ([db9e45a2](https://github.com/LouisMazel/maz-ui/commit/db9e45a2))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.1.7-beta.2...v4.1.7-beta.3

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.1.7-beta.2...v4.1.7-beta.3)

### 🩹 Fixes

- **maz-ui:** MazSelect - multiple not working, correct declaration type of props ([0fe6791f](https://github.com/LouisMazel/maz-ui/commit/0fe6791f))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.1.7-beta.1...v4.1.7-beta.2

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.1.7-beta.1...v4.1.7-beta.2)

### 💅 Refactors

- **maz-ui:** MazCard - ensure card has no zoom feature on gallery when it's linked ([0dd16faa](https://github.com/LouisMazel/maz-ui/commit/0dd16faa))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.1.7-beta.0...v4.1.7-beta.1

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.1.7-beta.0...v4.1.7-beta.1)

### 🩹 Fixes

- **maz-ui:** MazCard - a linked card should not have zoom feature on the gallery ([863fb1cf](https://github.com/LouisMazel/maz-ui/commit/863fb1cf))
- **maz-ui:** MazDropdown - correct prop heritage to popover component ([cd679d9d](https://github.com/LouisMazel/maz-ui/commit/cd679d9d))
- **maz-ui:** MazSelect - selected option should be focus on open & selected option focused has outline style ([5807d3bf](https://github.com/LouisMazel/maz-ui/commit/5807d3bf))
- **docs:** Add components folder to tailwindcss content ([7786faf1](https://github.com/LouisMazel/maz-ui/commit/7786faf1))

### 💅 Refactors

- **maz-ui:** MazDatePicker - prefer-position and fallback-position are controllable with props ([30935856](https://github.com/LouisMazel/maz-ui/commit/30935856))
- **maz-ui:** MazLink - supports background, muted and contrast colors ([b44858f5](https://github.com/LouisMazel/maz-ui/commit/b44858f5))
- **maz-ui:** MazLink - supports colors 'none' to inherits color from parent ([e46367f0](https://github.com/LouisMazel/maz-ui/commit/e46367f0))
- **maz-ui:** MazLink - rename 'none' to 'inherit' ([a69f356a](https://github.com/LouisMazel/maz-ui/commit/a69f356a))
- **maz-ui:** MazPopover - remove width max-content ([b2abc9f6](https://github.com/LouisMazel/maz-ui/commit/b2abc9f6))

### 📖 Documentation

- **docs:** MazLink - add new colors in demo ([99abc23b](https://github.com/LouisMazel/maz-ui/commit/99abc23b))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.1.6...v4.1.7-beta.0

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.1.6...v4.1.7-beta.0)

### 🩹 Fixes

- **docs:** Rendering issue with dev server ([12c07d40](https://github.com/LouisMazel/maz-ui/commit/12c07d40))

### 💄 Styles

- **maz-ui:** MazBtn - adjust text color of background and contrast colors ([6db8243b](https://github.com/LouisMazel/maz-ui/commit/6db8243b))
- **maz-ui:** MazPopover - use text foreground for background color ([7f594790](https://github.com/LouisMazel/maz-ui/commit/7f594790))
- **docs:** Use good text color for exported code ([abd2916a](https://github.com/LouisMazel/maz-ui/commit/abd2916a))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.1.5...v4.1.6

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.1.5...v4.1.6)

### 📖 Documentation

- **docs:** Themes - add all CSS generated variables ([6d01faf99](https://github.com/LouisMazel/maz-ui/commit/6d01faf99))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.1.4...v4.1.5

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.1.4...v4.1.5)

### 🩹 Fixes

- **@maz-ui/themes:** Infinite loop when html class changed during the color mode switching ([d919e5225](https://github.com/LouisMazel/maz-ui/commit/d919e5225))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.1.3...v4.1.4

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.1.3...v4.1.4)

### 🩹 Fixes

- **docs:** Theme switching in theme editor ([ee76e0034](https://github.com/LouisMazel/maz-ui/commit/ee76e0034))

### 💅 Refactors

- **@maz-ui/themes:** UseTheme expose currentPreset ([80b4274a0](https://github.com/LouisMazel/maz-ui/commit/80b4274a0))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.1.2...v4.1.3

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.1.2...v4.1.3)

### 🚀 Features

- **docs:** Add theme editor page ([d5db89a38](https://github.com/LouisMazel/maz-ui/commit/d5db89a38))

### 💅 Refactors

- **maz-ui:** MazRadioButtons - introduce size prop option ([4f52fb43d](https://github.com/LouisMazel/maz-ui/commit/4f52fb43d))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.1.1-beta.1...v4.1.2

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.1.1-beta.1...v4.1.2)

### 🩹 Fixes

- **maz-ui:** MazSelect - reactivity warning with useTemplateRef - fix #1305 ([#1305](https://github.com/LouisMazel/maz-ui/issues/1305))
- **maz-ui:** MazSelect - reactivity warning with useTemplateRef - fix #1305 ([#1305](https://github.com/LouisMazel/maz-ui/issues/1305))
- **maz-ui:** MazBtn - remove width max-content CSS rule ([2b3d69f9a](https://github.com/LouisMazel/maz-ui/commit/2b3d69f9a))

### 💅 Refactors

- **@maz-ui/themes:** Preset is only required when strategy is runtime or hybrid ([a1585f765](https://github.com/LouisMazel/maz-ui/commit/a1585f765))
- **@maz-ui/themes:** Preset is only required when strategy is runtime or hybrid ([f4c0d1ecf](https://github.com/LouisMazel/maz-ui/commit/f4c0d1ecf))
- **@maz-ui/icons:** Correct typo into icon list export ([94756b7f2](https://github.com/LouisMazel/maz-ui/commit/94756b7f2))
- **docs:** Add v4 annoucement ([264d13e27](https://github.com/LouisMazel/maz-ui/commit/264d13e27))

### 📖 Documentation

- **maz-ui:** Updte readme with plugin installation ([305be8a89](https://github.com/LouisMazel/maz-ui/commit/305be8a89))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.1.1-beta.0...v4.1.1

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.1.1-beta.0...v4.1.1)

### 🩹 Fixes

- **maz-ui:** MazSelect - reactivity warning with useTemplateRef - fix #1305 ([#1305](https://github.com/LouisMazel/maz-ui/issues/1305))
- **maz-ui:** MazSelect - reactivity warning with useTemplateRef - fix #1305 ([#1305](https://github.com/LouisMazel/maz-ui/issues/1305))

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

### 🩹 Fixes

- **maz-ui:** MazSelect - reactivity warning with useTemplateRef - fix #1305 ([#1305](https://github.com/LouisMazel/maz-ui/issues/1305))

### 💅 Refactors

- **@maz-ui/themes:** Preset is only required when strategy is runtime or hybrid ([a1585f765](https://github.com/LouisMazel/maz-ui/commit/a1585f765))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.0.1...v4.1.0

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.0.1...v4.1.0)

### 🚀 Features

- **maz-ui:** Add new composable - useMutationObserver ([01f6edc84](https://github.com/LouisMazel/maz-ui/commit/01f6edc84))
- **@maz-ui/nuxt:** Add auto import support of useMutationObserver ([4a4b1afbd](https://github.com/LouisMazel/maz-ui/commit/4a4b1afbd))
- **@maz-ui/nuxt:** State of isDark is automatically updated when dark class is added on the html element ([c244721b9](https://github.com/LouisMazel/maz-ui/commit/c244721b9))

### 🩹 Fixes

- **maz-ui:** MazDatePicker - correct position ref selector for popover ([bc8e729c7](https://github.com/LouisMazel/maz-ui/commit/bc8e729c7))
- **maz-ui:** MazSelect - reactivity warning with optionList ref - fix #1305 ([#1305](https://github.com/LouisMazel/maz-ui/issues/1305))
- **@maz-ui/themes:** Theme switching when multiples style element existing ([aa7d8d3e4](https://github.com/LouisMazel/maz-ui/commit/aa7d8d3e4))

### 💅 Refactors

- **maz-ui:** MazBtn - add with max-content to fit with content ([62c125832](https://github.com/LouisMazel/maz-ui/commit/62c125832))

### 💄 Styles

- **maz-ui:** MazInput - adjust position of floating label ([319a6200e](https://github.com/LouisMazel/maz-ui/commit/319a6200e))
- **maz-ui:** MazBtn - adjust icon sizing/spacing and pastel variant colors ([6ff110469](https://github.com/LouisMazel/maz-ui/commit/6ff110469))
- **maz-ui:** MazBadge - adujst color of pastel variant ([29a6cc3fa](https://github.com/LouisMazel/maz-ui/commit/29a6cc3fa))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.0.0-beta.39...v4.0.1

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.0.0-beta.39...v4.0.1)

### 💅 Refactors

- **maz-ui:** Disable heritage attributs for some components ([8222257d4](https://github.com/LouisMazel/maz-ui/commit/8222257d4))
- **@maz-ui/themes:** Preset can be optional for buildtime strategie ([55d124287](https://github.com/LouisMazel/maz-ui/commit/55d124287))
- **docs:** Use buildtime strategy to inject theme ([f271e533e](https://github.com/LouisMazel/maz-ui/commit/f271e533e))
- **maz-ui:** Adjust destructive color to be darker ([f9bef9710](https://github.com/LouisMazel/maz-ui/commit/f9bef9710))
- **maz-ui:** MazBtn, MazBadge - adjust colors of pastel variant ([23e5cfed2](https://github.com/LouisMazel/maz-ui/commit/23e5cfed2))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.0.0-beta.39...v4.0.0

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.0.0-beta.39...v4.0.0)

**Note:** No relevant commits found

## v4.0.0-beta.37...v4.0.0-beta.38

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.0.0-beta.37...v4.0.0-beta.38)

### 🚀 Features

- **@maz-ui/icons:** Add country flags ([faee5d8df](https://github.com/LouisMazel/maz-ui/commit/faee5d8df))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.0.0-beta.36...v4.0.0-beta.37

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.0.0-beta.36...v4.0.0-beta.37)

### 🚀 Features

- **maz-ui:** MazDropdown - Add transition option to choose customize the animation ([7c0ebe468](https://github.com/LouisMazel/maz-ui/commit/7c0ebe468))

### 🩹 Fixes

- **@maz-ui/nuxt:** Type inference of composables ([822452095](https://github.com/LouisMazel/maz-ui/commit/822452095))

### 📖 Documentation

- **docs:** Add nuxt command to install module ([89fc8e905](https://github.com/LouisMazel/maz-ui/commit/89fc8e905))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.0.0-beta.35...v4.0.0-beta.36

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.0.0-beta.35...v4.0.0-beta.36)

**Note:** No relevant commits found

## v4.0.0-beta.34...v4.0.0-beta.35

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.0.0-beta.34...v4.0.0-beta.35)

### 🩹 Fixes

- **maz-ui:** MazBackdrop - listen pointerdown instead click on backdrop to close the dialog - fix #1211 ([#1211](https://github.com/LouisMazel/maz-ui/issues/1211))

### 💅 Refactors

- **maz-ui:** MazBackdrop - accessibility and UX improvements ([34fe331f2](https://github.com/LouisMazel/maz-ui/commit/34fe331f2))
- **maz-ui:** MazDialog - remove onBackdropClicked from slot properties ([72746bc25](https://github.com/LouisMazel/maz-ui/commit/72746bc25))
- **maz-ui:** Adjust colors after theme changes ([b6138450e](https://github.com/LouisMazel/maz-ui/commit/b6138450e))
- **@maz-ui/themes:** Adjust color generation with min max color luminosity ([d26a0f17b](https://github.com/LouisMazel/maz-ui/commit/d26a0f17b))
- **@maz-ui/translations:** Load english language by default ([95a9593ac](https://github.com/LouisMazel/maz-ui/commit/95a9593ac))
- **@maz-ui/translations:** Rename MazTranslations to MazUiTranslations ([cfa322703](https://github.com/LouisMazel/maz-ui/commit/cfa322703))

### 📖 Documentation

- **docs:** MazBackdrop - add demo and documentation ([1bcdc9d2b](https://github.com/LouisMazel/maz-ui/commit/1bcdc9d2b))
- **@maz-ui/utils:** Add README.md ([7eecb6ffd](https://github.com/LouisMazel/maz-ui/commit/7eecb6ffd))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.0.0-beta.33...v4.0.0-beta.34

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.0.0-beta.33...v4.0.0-beta.34)

### 💅 Refactors

- **maz-ui:** MazCardSpotlight - set padding min to 1px ([11d5861cf](https://github.com/LouisMazel/maz-ui/commit/11d5861cf))
- **maz-ui:** Toast - set progress bar position min to 1px from bottom ([b5acb1724](https://github.com/LouisMazel/maz-ui/commit/b5acb1724))
- **maz-ui:** MazPopover - set trap focus for dropdown menu ([04630b4fe](https://github.com/LouisMazel/maz-ui/commit/04630b4fe))
- **maz-ui:** UseDisplayNames - add type descriptions and improve reactivity ([b0556695c](https://github.com/LouisMazel/maz-ui/commit/b0556695c))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.0.0-beta.32...v4.0.0-beta.33

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.0.0-beta.32...v4.0.0-beta.33)

### 🩹 Fixes

- **maz-ui:** VTooltip - destroy instances not open ([05f48c1db](https://github.com/LouisMazel/maz-ui/commit/05f48c1db))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.0.0-beta.31...v4.0.0-beta.32

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.0.0-beta.31...v4.0.0-beta.32)

### 📖 Documentation

- **docs:** Improve documentation ([ee65cf3cd](https://github.com/LouisMazel/maz-ui/commit/ee65cf3cd))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.0.0-beta.30...v4.0.0-beta.31

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.0.0-beta.30...v4.0.0-beta.31)

### 🚀 Features

- **maz-ui:** MazDatePicker - add a new option 'min-max-auto' to set or not set the current date to the minimum or maximum date when it is not in between ([8a2a8455a](https://github.com/LouisMazel/maz-ui/commit/8a2a8455a))

### 🩹 Fixes

- **maz-ui:** MazBtn - add background color for 'background' color instead of transparent ([d7e32cd74](https://github.com/LouisMazel/maz-ui/commit/d7e32cd74))

### 💅 Refactors

- **maz-ui:** VTooltip - remove useless container to avoid DOM injection ([5bf2a62ee](https://github.com/LouisMazel/maz-ui/commit/5bf2a62ee))
- **maz-ui:** MazPopover - render trigger slot only if element is provided and add transition animation ([e42087f44](https://github.com/LouisMazel/maz-ui/commit/e42087f44))
- **maz-ui:** MazCard - update style of title and subtitle ([5d5f9ecd0](https://github.com/LouisMazel/maz-ui/commit/5d5f9ecd0))
- **maz-ui:** MazCarousel - add title prop and customize scroll bar ([9749b01d6](https://github.com/LouisMazel/maz-ui/commit/9749b01d6))
- **maz-ui:** MazDropdown - use 'background' color by default ([64157821c](https://github.com/LouisMazel/maz-ui/commit/64157821c))
- **maz-ui:** MazSelect - add prop 'transition' to choose the animation of the list option ([43d9855b1](https://github.com/LouisMazel/maz-ui/commit/43d9855b1))

### 📖 Documentation

- **docs:** Replace loremflickr by placedog ([1493985d5](https://github.com/LouisMazel/maz-ui/commit/1493985d5))
- **docs:** Improve documentation ([6551d0f41](https://github.com/LouisMazel/maz-ui/commit/6551d0f41))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.0.0-beta.29...v4.0.0-beta.30

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.0.0-beta.29...v4.0.0-beta.30)

### 📖 Documentation

- **docs:** Improve documentation about theme strategies ([365d61139](https://github.com/LouisMazel/maz-ui/commit/365d61139))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.0.0-beta.28...v4.0.0-beta.29

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.0.0-beta.28...v4.0.0-beta.29)

### 🩹 Fixes

- **@maz-ui/mcp:** Fix dirname folder ([9f3692a6a](https://github.com/LouisMazel/maz-ui/commit/9f3692a6a))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.0.0-beta.27...v4.0.0-beta.28

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.0.0-beta.27...v4.0.0-beta.28)

### 🩹 Fixes

- **@maz-ui/mcp:** Get doc resources ([e37243362](https://github.com/LouisMazel/maz-ui/commit/e37243362))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.0.0-beta.26...v4.0.0-beta.27

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.0.0-beta.26...v4.0.0-beta.27)

### 🩹 Fixes

- **@maz-ui/nuxt:** CSS injection logic between client and server ([4ea9e0f8f](https://github.com/LouisMazel/maz-ui/commit/4ea9e0f8f))
- **maz-ui:** UseInstanceUniqId - hydration issue with nuxt ([3ec0c846b](https://github.com/LouisMazel/maz-ui/commit/3ec0c846b))

### 📖 Documentation

- **docs:** MazInputPhoneNumber - add documentation about auto-format prop ([79c990c1c](https://github.com/LouisMazel/maz-ui/commit/79c990c1c))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.0.0-beta.25...v4.0.0-beta.26

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.0.0-beta.25...v4.0.0-beta.26)

**Note:** No relevant commits found

## v4.0.0-beta.24...v4.0.0-beta.25

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.0.0-beta.24...v4.0.0-beta.25)

### 🚀 Features

- **@maz-ui/utils:** Add case option to normalizeString and add kebabCase utility ([de70afd31](https://github.com/LouisMazel/maz-ui/commit/de70afd31))
- **mcp:** Add mcp server for AI agents ([949eb6595](https://github.com/LouisMazel/maz-ui/commit/949eb6595))
- **@maz-ui/mcp:** Transform http server to stdio server ([9aeeb4804](https://github.com/LouisMazel/maz-ui/commit/9aeeb4804))

### 💅 Refactors

- **@maz-ui/mcp:** Remove search tools ([17ce1c126](https://github.com/LouisMazel/maz-ui/commit/17ce1c126))
- **@maz-ui/utils:** Improve pascalCase method and add test units ([41823d498](https://github.com/LouisMazel/maz-ui/commit/41823d498))

### 📖 Documentation

- **@maz-ui/mcp:** Update README.md ([7de4c1ec7](https://github.com/LouisMazel/maz-ui/commit/7de4c1ec7))
- **docs:** Add documentation pages of kebabCase and snakeCase ([41409e361](https://github.com/LouisMazel/maz-ui/commit/41409e361))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.0.0-beta.23...v4.0.0-beta.24

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.0.0-beta.23...v4.0.0-beta.24)

### 🩹 Fixes

- **maz-ui:** Enhanced positioning in MazPopover component ([4b00355af](https://github.com/LouisMazel/maz-ui/commit/4b00355af))
- **maz-ui:** Add position reference to MazDatePicker for improved positioning of panel ([6d08f2efe](https://github.com/LouisMazel/maz-ui/commit/6d08f2efe))

### 💅 Refactors

- **maz-ui:** Update MazPopover component to support autoPlacement and improve positioning logic ([efd4450c7](https://github.com/LouisMazel/maz-ui/commit/efd4450c7))
- **maz-ui:** Update position handling in MazDatePicker, MazSelect, and MazSelectCountry components to support new positioning values and improve default behavior ([3008e4a93](https://github.com/LouisMazel/maz-ui/commit/3008e4a93))

### 📖 Documentation

- **docs:** Upgrade nuxt installation ([a5aa00ba1](https://github.com/LouisMazel/maz-ui/commit/a5aa00ba1))
- **docs:** Add vTooltip directive reference ([7aa431c27](https://github.com/LouisMazel/maz-ui/commit/7aa431c27))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.0.0-beta.22...v4.0.0-beta.23

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.0.0-beta.22...v4.0.0-beta.23)

### 🩹 Fixes

- **maz-ui:** MazDatePicker, MazDropdown, MazInput, MazSelect - should follow parent sizes ([8f2b58058](https://github.com/LouisMazel/maz-ui/commit/8f2b58058))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.0.0-beta.21...v4.0.0-beta.22

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.0.0-beta.21...v4.0.0-beta.22)

### 🚀 Features

- **vue-app:** Add theme selector and udpate theme handling ([ebcbad550](https://github.com/LouisMazel/maz-ui/commit/ebcbad550))

### 🩹 Fixes

- **maz-ui:** Update MazDropdown component to disable closeOnClick and enhance trigger handling ([a6fa4d874](https://github.com/LouisMazel/maz-ui/commit/a6fa4d874))
- **maz-ui:** Update file data binding types in MazDropzone component ([069ecaf75](https://github.com/LouisMazel/maz-ui/commit/069ecaf75))

### 💅 Refactors

- **@maz-ui/themes:** Update theme system and improve color mode handling ([034d009e9](https://github.com/LouisMazel/maz-ui/commit/034d009e9))
- **@maz-ui/nuxt:** Improve CSS injection logic to support SPA application ([51eb6d533](https://github.com/LouisMazel/maz-ui/commit/51eb6d533))
- **maz-ui:** Update MazPopover component to enhance type definitions and improve hover delay ([bc7a74b56](https://github.com/LouisMazel/maz-ui/commit/bc7a74b56))
- **maz-ui:** Enhance type definitions in MazRadioButtons component for improved flexibility ([c6566be07](https://github.com/LouisMazel/maz-ui/commit/c6566be07))
- **maz-ui:** Update MazToast component styles and button handling for improved UI consistency ([623fa238b](https://github.com/LouisMazel/maz-ui/commit/623fa238b))
- **maz-ui:** Improve positioning logic and cleanup in MazPopover component for better performance and reliability ([25004046a](https://github.com/LouisMazel/maz-ui/commit/25004046a))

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

- **maz-ui:** V4.0.0 ([c5309b260](https://github.com/LouisMazel/maz-ui/commit/c5309b260))
- **maz-ui:** MazDropzone - new version - completely rewritten without deps (BREAKING_CHANGES) ([#1189](https://github.com/LouisMazel/maz-ui/pull/1189))
- **maz-ui:** MazSlider - add step option ([eafb4cf56](https://github.com/LouisMazel/maz-ui/commit/eafb4cf56))
- **@maz-ui/icons:** Add new @maz-ui/icons package to export SVG icons and Vue JS components icons ([cb1a243dd](https://github.com/LouisMazel/maz-ui/commit/cb1a243dd))
- **maz-ui:** Plugin Toaster and useToast - improve UI and UX of toast (BREAKING_CHANGES) ([414e1c6b5](https://github.com/LouisMazel/maz-ui/commit/414e1c6b5))
- **@maz-ui/icons:** Add resolver to auto-import icons as Vue Components ([6254ffa7e](https://github.com/LouisMazel/maz-ui/commit/6254ffa7e))
- **@maz-ui/nuxt:** New standalone package for the nuxt module (no longer included in maz-ui bundle) ([2922aed6a](https://github.com/LouisMazel/maz-ui/commit/2922aed6a))
- **@maz-ui/eslint-config:** New package - share custom and customizable eslint config ([ba60b6b9d](https://github.com/LouisMazel/maz-ui/commit/ba60b6b9d))
- **@maz-ui/themes:** New package - create and manage theme with maz-ui ([d81463fc0](https://github.com/LouisMazel/maz-ui/commit/d81463fc0))
- **@maz-ui/nuxt:** Implemente @maz-ui/themes - set and manage themes with nuxt ([0dc3d8656](https://github.com/LouisMazel/maz-ui/commit/0dc3d8656))
- **maz-ui:** Implement new theme manager provided by @maz-ui/themes ([f6978f418](https://github.com/LouisMazel/maz-ui/commit/f6978f418))
- **maz-ui:** MazPopover - new component to display content as overlay ([e84fc95fa](https://github.com/LouisMazel/maz-ui/commit/e84fc95fa))
- **@maz-ui/themes:** New package - create and manage theme with maz-ui ([41516f9af](https://github.com/LouisMazel/maz-ui/commit/41516f9af))
- **@maz-ui/themes:** Adding new theme named obsidian ([3337ba6aa](https://github.com/LouisMazel/maz-ui/commit/3337ba6aa))
- **maz-ui:** MazSelect - use popover to display option list ([5383c51e4](https://github.com/LouisMazel/maz-ui/commit/5383c51e4))
- **maz-ui:** MazDropdown - use popover to display the dropdown menu ([3b0ac1188](https://github.com/LouisMazel/maz-ui/commit/3b0ac1188))
- **maz-ui:** MazInputPhoneNumber - display formatted number as input value ([96741a145](https://github.com/LouisMazel/maz-ui/commit/96741a145))
- **maz-ui:** MazInputPhoneNumber, MazSelect, MazDropdown and vTooltip display the content in a popover ([d92eed803](https://github.com/LouisMazel/maz-ui/commit/d92eed803))
- **@maz-ui/translations:** New packages to manage maz-ui's translations easily ([05f936be9](https://github.com/LouisMazel/maz-ui/commit/05f936be9))
- **maz-ui:** MazSelectCountry - new form component to select country and languages ([c04555fa1](https://github.com/LouisMazel/maz-ui/commit/c04555fa1))
- **@maz-ui/themes:** Use cookie to store color mode ([e9853bec1](https://github.com/LouisMazel/maz-ui/commit/e9853bec1))
- **maz-ui:** MazUi plugin can install plugins and directives ([2c4c6436b](https://github.com/LouisMazel/maz-ui/commit/2c4c6436b))
- **maz-ui:** MazGallery - add prop option to choose background color ([2986c9425](https://github.com/LouisMazel/maz-ui/commit/2986c9425))
- **maz-ui:** MazDropdown, Mazpopover - new trigger mode 'adaptive' for desktop and mobile ([9d5b51a6a](https://github.com/LouisMazel/maz-ui/commit/9d5b51a6a))
- **maz-ui:** UseFormValidator, useFormField - Type improvements and performance optimizations ([99a4d0f3b](https://github.com/LouisMazel/maz-ui/commit/99a4d0f3b))
- **maz-ui:** MazBtn, MazCheckbox, MazInput, MazRadio, MazSwitch - improve UX when focused and disable style apply within fieldset disable ([10258f4ae](https://github.com/LouisMazel/maz-ui/commit/10258f4ae))
- **maz-ui:** UseDisplayNames - improve cache to avoid memory leaks ([7c5b6827d](https://github.com/LouisMazel/maz-ui/commit/7c5b6827d))
- **maz-ui:** MazPopover - improve popover position placement and animations ([5eadd40f8](https://github.com/LouisMazel/maz-ui/commit/5eadd40f8))
- **vue-app:** Add test code ([7ce2318db](https://github.com/LouisMazel/maz-ui/commit/7ce2318db))
- **maz-ui:** Add vite/client types into tsconfig ([a0ff04adc](https://github.com/LouisMazel/maz-ui/commit/a0ff04adc))
- **@maz-ui/utils:** Add new ts helpers to infer generic component type ([ad2500bfc](https://github.com/LouisMazel/maz-ui/commit/ad2500bfc))
- **maz-ui:** Rename MazDialogPromise component to MazDialogConfirm and add more button options ([e175d0d64](https://github.com/LouisMazel/maz-ui/commit/e175d0d64))
- **maz-ui:** MazInput - add loading state component with spinner support ([5be37b824](https://github.com/LouisMazel/maz-ui/commit/5be37b824))
- **@maz-ui/translations:** Load intial locale and fallback locale synchronously ([1c502b43c](https://github.com/LouisMazel/maz-ui/commit/1c502b43c))
- **maz-ui:** MazDialogConfirm - add option to hide default buttons ([faaec8d5f](https://github.com/LouisMazel/maz-ui/commit/faaec8d5f))
- **@maz-ui/nuxt:** Add spa mode option to inject all CSS on client side ([d2dc8c2c1](https://github.com/LouisMazel/maz-ui/commit/d2dc8c2c1))
- **maz-ui:** Replace alpha color used as background color in components ([af41870a6](https://github.com/LouisMazel/maz-ui/commit/af41870a6))
- **@maz-ui/themes:** Add new option to choose the color modes supported ([2bdde86e0](https://github.com/LouisMazel/maz-ui/commit/2bdde86e0))
- **maz-ui:** V4.0.0 ([e160a883b](https://github.com/LouisMazel/maz-ui/commit/e160a883b))
- **maz-ui:** MazDropzone - new version - completely rewritten without deps (BREAKING_CHANGES) ([#1189](https://github.com/LouisMazel/maz-ui/pull/1189))
- **maz-ui:** MazSlider - add step option ([af399673a](https://github.com/LouisMazel/maz-ui/commit/af399673a))
- **@maz-ui/icons:** Add new @maz-ui/icons package to export SVG icons and Vue JS components icons ([3d4701bdd](https://github.com/LouisMazel/maz-ui/commit/3d4701bdd))
- **maz-ui:** Plugin Toaster and useToast - improve UI and UX of toast (BREAKING_CHANGES) ([7ad14ee68](https://github.com/LouisMazel/maz-ui/commit/7ad14ee68))
- **@maz-ui/icons:** Add resolver to auto-import icons as Vue Components ([84366e00b](https://github.com/LouisMazel/maz-ui/commit/84366e00b))
- **@maz-ui/nuxt:** New standalone package for the nuxt module (no longer included in maz-ui bundle) ([9b1439661](https://github.com/LouisMazel/maz-ui/commit/9b1439661))
- **@maz-ui/eslint-config:** New package - share custom and customizable eslint config ([3036fe051](https://github.com/LouisMazel/maz-ui/commit/3036fe051))
- **@maz-ui/themes:** New package - create and manage theme with maz-ui ([5c5a8f4f4](https://github.com/LouisMazel/maz-ui/commit/5c5a8f4f4))
- **@maz-ui/nuxt:** Implemente @maz-ui/themes - set and manage themes with nuxt ([7915d1e73](https://github.com/LouisMazel/maz-ui/commit/7915d1e73))
- **maz-ui:** Implement new theme manager provided by @maz-ui/themes ([58344db69](https://github.com/LouisMazel/maz-ui/commit/58344db69))
- **maz-ui:** MazPopover - new component to display content as overlay ([e36029d4b](https://github.com/LouisMazel/maz-ui/commit/e36029d4b))
- **@maz-ui/themes:** New package - create and manage theme with maz-ui ([a1cdaf475](https://github.com/LouisMazel/maz-ui/commit/a1cdaf475))
- **@maz-ui/themes:** Adding new theme named obsidian ([f697d2bf8](https://github.com/LouisMazel/maz-ui/commit/f697d2bf8))
- **maz-ui:** MazSelect - use popover to display option list ([d5292e71c](https://github.com/LouisMazel/maz-ui/commit/d5292e71c))
- **maz-ui:** MazDropdown - use popover to display the dropdown menu ([14c614bd4](https://github.com/LouisMazel/maz-ui/commit/14c614bd4))
- **maz-ui:** MazInputPhoneNumber - display formatted number as input value ([28e323b76](https://github.com/LouisMazel/maz-ui/commit/28e323b76))
- **maz-ui:** MazInputPhoneNumber, MazSelect, MazDropdown and vTooltip display the content in a popover ([9ec5e3a99](https://github.com/LouisMazel/maz-ui/commit/9ec5e3a99))
- **@maz-ui/translations:** New packages to manage maz-ui's translations easily ([edebcbf3d](https://github.com/LouisMazel/maz-ui/commit/edebcbf3d))
- **maz-ui:** MazSelectCountry - new form component to select country and languages ([38111a052](https://github.com/LouisMazel/maz-ui/commit/38111a052))
- **@maz-ui/themes:** Use cookie to store color mode ([f20621394](https://github.com/LouisMazel/maz-ui/commit/f20621394))
- **maz-ui:** MazUi plugin can install plugins and directives ([ddc43c81d](https://github.com/LouisMazel/maz-ui/commit/ddc43c81d))
- **maz-ui:** MazGallery - add prop option to choose background color ([05ffe009e](https://github.com/LouisMazel/maz-ui/commit/05ffe009e))
- **maz-ui:** MazDropdown, Mazpopover - new trigger mode 'adaptive' for desktop and mobile ([c20abbad6](https://github.com/LouisMazel/maz-ui/commit/c20abbad6))
- **maz-ui:** UseFormValidator, useFormField - Type improvements and performance optimizations ([25facb424](https://github.com/LouisMazel/maz-ui/commit/25facb424))
- **maz-ui:** MazBtn, MazCheckbox, MazInput, MazRadio, MazSwitch - improve UX when focused and disable style apply within fieldset disable ([809916edc](https://github.com/LouisMazel/maz-ui/commit/809916edc))
- **maz-ui:** UseDisplayNames - improve cache to avoid memory leaks ([0ae52a962](https://github.com/LouisMazel/maz-ui/commit/0ae52a962))
- **maz-ui:** MazPopover - improve popover position placement and animations ([4985cf3b3](https://github.com/LouisMazel/maz-ui/commit/4985cf3b3))
- **vue-app:** Add test code ([978b6f8f0](https://github.com/LouisMazel/maz-ui/commit/978b6f8f0))
- **maz-ui:** Add vite/client types into tsconfig ([dae257b2d](https://github.com/LouisMazel/maz-ui/commit/dae257b2d))
- **@maz-ui/utils:** Add new ts helpers to infer generic component type ([6034866af](https://github.com/LouisMazel/maz-ui/commit/6034866af))
- **maz-ui:** Rename MazDialogPromise component to MazDialogConfirm and add more button options ([15d054acc](https://github.com/LouisMazel/maz-ui/commit/15d054acc))
- **maz-ui:** MazInput - add loading state component with spinner support ([09efa2d90](https://github.com/LouisMazel/maz-ui/commit/09efa2d90))
- **@maz-ui/translations:** Load intial locale and fallback locale synchronously ([12ec8291a](https://github.com/LouisMazel/maz-ui/commit/12ec8291a))
- **maz-ui:** MazDialogConfirm - add option to hide default buttons ([2950bbe6a](https://github.com/LouisMazel/maz-ui/commit/2950bbe6a))
- **@maz-ui/nuxt:** Add spa mode option to inject all CSS on client side ([87be9fe1e](https://github.com/LouisMazel/maz-ui/commit/87be9fe1e))
- **maz-ui:** Replace alpha color used as background color in components ([e04eab776](https://github.com/LouisMazel/maz-ui/commit/e04eab776))
- **@maz-ui/themes:** Add new option to choose the color modes supported ([f516e9eeb](https://github.com/LouisMazel/maz-ui/commit/f516e9eeb))

### 🔥 Performance

- **maz-ui:** Toast uses passive event to improve perf ([fbc2d5f11](https://github.com/LouisMazel/maz-ui/commit/fbc2d5f11))
- **maz-ui:** VTooltip - use element reference and do not recreate tooltip on update ([f2f4f275a](https://github.com/LouisMazel/maz-ui/commit/f2f4f275a))
- **maz-ui:** Toast uses passive event to improve perf ([31fbb3b75](https://github.com/LouisMazel/maz-ui/commit/31fbb3b75))
- **maz-ui:** VTooltip - use element reference and do not recreate tooltip on update ([78911e4cf](https://github.com/LouisMazel/maz-ui/commit/78911e4cf))

### 🩹 Fixes

- Update component paths and improve documentation references ([c1fe6d72c](https://github.com/LouisMazel/maz-ui/commit/c1fe6d72c))
- **@maz-ui/themes:** Correct bad typing of definePreset method ([dbddb3627](https://github.com/LouisMazel/maz-ui/commit/dbddb3627))
- **@maz-ui/nuxt:** Use color mode config ([5cf2035a8](https://github.com/LouisMazel/maz-ui/commit/5cf2035a8))
- **@maz-ui/icons:** Export svg files correctly ([5ede33435](https://github.com/LouisMazel/maz-ui/commit/5ede33435))
- Package config to be published on npm ([c4569ba86](https://github.com/LouisMazel/maz-ui/commit/c4569ba86))
- **@maz-ui/themes:** Force dark or light mode with colorMode config ([4fda941c4](https://github.com/LouisMazel/maz-ui/commit/4fda941c4))
- **maz-ui:** Utilities export path ([6bb55de9c](https://github.com/LouisMazel/maz-ui/commit/6bb55de9c))
- **@maz-ui/icons:** Export svg files correctly ([b3464c31a](https://github.com/LouisMazel/maz-ui/commit/b3464c31a))
- **@maz-ui/nuxt:** Do not load translation plugin asynchronously ([56b889596](https://github.com/LouisMazel/maz-ui/commit/56b889596))
- Add --concurrency=1 to nx:affected:pre-commit to fix lint-staged backup issue ([c85f3d3d1](https://github.com/LouisMazel/maz-ui/commit/c85f3d3d1))
- **@maz-ui/nuxt:** Type inference of plugin composables ([8458c94a4](https://github.com/LouisMazel/maz-ui/commit/8458c94a4))
- **maz-ui:** UseFormField - improve types ([0c18dd1ad](https://github.com/LouisMazel/maz-ui/commit/0c18dd1ad))
- **maz-ui:** UseFormField & useFormValidator - improve types ([71b32a04f](https://github.com/LouisMazel/maz-ui/commit/71b32a04f))
- **@maz-ui/nuxt:** Inject initial color choosen ([b5b9d3d2f](https://github.com/LouisMazel/maz-ui/commit/b5b9d3d2f))
- Update component paths and improve documentation references ([b6a7101c8](https://github.com/LouisMazel/maz-ui/commit/b6a7101c8))
- **@maz-ui/themes:** Correct bad typing of definePreset method ([f13148edd](https://github.com/LouisMazel/maz-ui/commit/f13148edd))
- **@maz-ui/nuxt:** Use color mode config ([e5d240c91](https://github.com/LouisMazel/maz-ui/commit/e5d240c91))
- **@maz-ui/icons:** Export svg files correctly ([eb654c44c](https://github.com/LouisMazel/maz-ui/commit/eb654c44c))
- Package config to be published on npm ([64f4c6740](https://github.com/LouisMazel/maz-ui/commit/64f4c6740))
- **@maz-ui/themes:** Force dark or light mode with colorMode config ([d7ce92f61](https://github.com/LouisMazel/maz-ui/commit/d7ce92f61))
- **maz-ui:** Utilities export path ([93c84ce9f](https://github.com/LouisMazel/maz-ui/commit/93c84ce9f))
- **@maz-ui/icons:** Export svg files correctly ([03b8f87a8](https://github.com/LouisMazel/maz-ui/commit/03b8f87a8))
- **@maz-ui/nuxt:** Do not load translation plugin asynchronously ([7147a828a](https://github.com/LouisMazel/maz-ui/commit/7147a828a))
- Add --concurrency=1 to nx:affected:pre-commit to fix lint-staged backup issue ([bac680821](https://github.com/LouisMazel/maz-ui/commit/bac680821))
- **@maz-ui/nuxt:** Type inference of plugin composables ([40cedca33](https://github.com/LouisMazel/maz-ui/commit/40cedca33))
- **maz-ui:** UseFormField - improve types ([a919a7614](https://github.com/LouisMazel/maz-ui/commit/a919a7614))
- **maz-ui:** UseFormField & useFormValidator - improve types ([452d07b43](https://github.com/LouisMazel/maz-ui/commit/452d07b43))
- **@maz-ui/nuxt:** Inject initial color choosen ([4d24387d4](https://github.com/LouisMazel/maz-ui/commit/4d24387d4))

### 💅 Refactors

- **maz-ui:** MazPicker - improve UI and UX ([03b5a6fe6](https://github.com/LouisMazel/maz-ui/commit/03b5a6fe6))
- **maz-ui:** MazInput - improve UI and UX (BREAKING_CHANGES) ([413c2688c](https://github.com/LouisMazel/maz-ui/commit/413c2688c))
- **maz-ui:** Apply default border color to components ([98566be9c](https://github.com/LouisMazel/maz-ui/commit/98566be9c))
- **@maz-ui/themes:** Compatibility with vue and nuxt improvements ([53ccfd3c9](https://github.com/LouisMazel/maz-ui/commit/53ccfd3c9))
- **maz-ui:** MazBtn, MazBadge - rename props outline to outlined ([f750b2616](https://github.com/LouisMazel/maz-ui/commit/f750b2616))
- **maz-ui:** Rename toaster plugin to toast ([a69040c61](https://github.com/LouisMazel/maz-ui/commit/a69040c61))
- **@maz-ui/nuxt:** Make directives not installed by default ([0f6af6665](https://github.com/LouisMazel/maz-ui/commit/0f6af6665))
- **docs:** Split vue and nuxt guides ([863cd5495](https://github.com/LouisMazel/maz-ui/commit/863cd5495))
- **maz-ui:** MazLink can be a button ([e97412aa2](https://github.com/LouisMazel/maz-ui/commit/e97412aa2))
- **@maz-ui/nuxt:** Translations and themes plugin can't be disable ([fd6d87471](https://github.com/LouisMazel/maz-ui/commit/fd6d87471))
- **nuxt-app:** Lint app ([48afa5bec](https://github.com/LouisMazel/maz-ui/commit/48afa5bec))
- **@maz-ui/nuxt:** Themes and translations plugins can't be disabled ([5dd4af32e](https://github.com/LouisMazel/maz-ui/commit/5dd4af32e))
- **@maz-ui/nuxt:** Add new property option to install plugins ([c345fbf7a](https://github.com/LouisMazel/maz-ui/commit/c345fbf7a))
- **@maz-ui/nuxt:** Improve typescript support of directives ([046d18637](https://github.com/LouisMazel/maz-ui/commit/046d18637))
- **maz-ui:** Typescript support improvements for directives ([320436e4d](https://github.com/LouisMazel/maz-ui/commit/320436e4d))
- **@maz-ui/icons:** Improve typescript support with vite-svg-loader ([4165c44d1](https://github.com/LouisMazel/maz-ui/commit/4165c44d1))
- **@maz-ui/translations:** Improve locale messages lazy loading ([daae8c871](https://github.com/LouisMazel/maz-ui/commit/daae8c871))
- **maz-ui:** MazPicker - improve UI and UX ([5963014d3](https://github.com/LouisMazel/maz-ui/commit/5963014d3))
- **maz-ui:** MazInput - improve UI and UX (BREAKING_CHANGES) ([ed98285ad](https://github.com/LouisMazel/maz-ui/commit/ed98285ad))
- **maz-ui:** Apply default border color to components ([99d7956a9](https://github.com/LouisMazel/maz-ui/commit/99d7956a9))
- **@maz-ui/themes:** Compatibility with vue and nuxt improvements ([7201434c3](https://github.com/LouisMazel/maz-ui/commit/7201434c3))
- **maz-ui:** MazBtn, MazBadge - rename props outline to outlined ([c2361c9bf](https://github.com/LouisMazel/maz-ui/commit/c2361c9bf))
- **maz-ui:** Rename toaster plugin to toast ([e75c44553](https://github.com/LouisMazel/maz-ui/commit/e75c44553))
- **@maz-ui/nuxt:** Make directives not installed by default ([c3b103682](https://github.com/LouisMazel/maz-ui/commit/c3b103682))
- **docs:** Split vue and nuxt guides ([00549430c](https://github.com/LouisMazel/maz-ui/commit/00549430c))
- **maz-ui:** MazLink can be a button ([9412e72e8](https://github.com/LouisMazel/maz-ui/commit/9412e72e8))
- **@maz-ui/nuxt:** Translations and themes plugin can't be disable ([429b18c2b](https://github.com/LouisMazel/maz-ui/commit/429b18c2b))
- **nuxt-app:** Lint app ([0f39a97cc](https://github.com/LouisMazel/maz-ui/commit/0f39a97cc))
- **@maz-ui/nuxt:** Themes and translations plugins can't be disabled ([5545730c8](https://github.com/LouisMazel/maz-ui/commit/5545730c8))
- **@maz-ui/nuxt:** Add new property option to install plugins ([fff41d25c](https://github.com/LouisMazel/maz-ui/commit/fff41d25c))
- **@maz-ui/nuxt:** Improve typescript support of directives ([c2895b44f](https://github.com/LouisMazel/maz-ui/commit/c2895b44f))
- **maz-ui:** Typescript support improvements for directives ([23ae58472](https://github.com/LouisMazel/maz-ui/commit/23ae58472))
- **@maz-ui/icons:** Improve typescript support with vite-svg-loader ([acd0f3ace](https://github.com/LouisMazel/maz-ui/commit/acd0f3ace))
- **@maz-ui/translations:** Improve locale messages lazy loading ([6c64cfec2](https://github.com/LouisMazel/maz-ui/commit/6c64cfec2))

### 📖 Documentation

- **docs:** @maz-ui/nuxt - new documentation ([47ebb0a99](https://github.com/LouisMazel/maz-ui/commit/47ebb0a99))
- **docs:** Rewrite getting started page ([18809dcd9](https://github.com/LouisMazel/maz-ui/commit/18809dcd9))
- **docs:** Add documentation about resolvers ([bef76e9ea](https://github.com/LouisMazel/maz-ui/commit/bef76e9ea))
- **docs:** Modules and components organization + add new documentation pages for utility modules ([2d2fa251b](https://github.com/LouisMazel/maz-ui/commit/2d2fa251b))
- **docs:** Improve vue, nuxt and migration documentations ([7fc610a84](https://github.com/LouisMazel/maz-ui/commit/7fc610a84))
- **@maz-ui/translations:** Add documentation into type definitions ([b1a2c08f7](https://github.com/LouisMazel/maz-ui/commit/b1a2c08f7))
- **docs:** Improve documentation about plugins and directives ([25a2af75c](https://github.com/LouisMazel/maz-ui/commit/25a2af75c))
- **docs:** Improve documentation of useFormValidator ([2908ea789](https://github.com/LouisMazel/maz-ui/commit/2908ea789))
- **docs:** Tooltip - how to change tooltip position with modifier ([2ddb23679](https://github.com/LouisMazel/maz-ui/commit/2ddb23679))
- **docs:** Enhance use-form-validator documentation with async validation examples ([dcc17c7b0](https://github.com/LouisMazel/maz-ui/commit/dcc17c7b0))
- **docs:** Add documentation about translations ([301163f92](https://github.com/LouisMazel/maz-ui/commit/301163f92))
- **docs:** Update migration guide v3 to v4 ([511f9fe7b](https://github.com/LouisMazel/maz-ui/commit/511f9fe7b))
- **docs:** @maz-ui/nuxt - new documentation ([4294d5f9a](https://github.com/LouisMazel/maz-ui/commit/4294d5f9a))
- **docs:** Rewrite getting started page ([e81e3c532](https://github.com/LouisMazel/maz-ui/commit/e81e3c532))
- **docs:** Add documentation about resolvers ([05e79969c](https://github.com/LouisMazel/maz-ui/commit/05e79969c))
- **docs:** Modules and components organization + add new documentation pages for utility modules ([e78e9c8c5](https://github.com/LouisMazel/maz-ui/commit/e78e9c8c5))
- **docs:** Improve vue, nuxt and migration documentations ([a6a11b925](https://github.com/LouisMazel/maz-ui/commit/a6a11b925))
- **@maz-ui/translations:** Add documentation into type definitions ([7b9214c98](https://github.com/LouisMazel/maz-ui/commit/7b9214c98))
- **docs:** Improve documentation about plugins and directives ([32a77b94d](https://github.com/LouisMazel/maz-ui/commit/32a77b94d))
- **docs:** Improve documentation of useFormValidator ([0fb1861e1](https://github.com/LouisMazel/maz-ui/commit/0fb1861e1))
- **docs:** Tooltip - how to change tooltip position with modifier ([c9dd00e7c](https://github.com/LouisMazel/maz-ui/commit/c9dd00e7c))
- **docs:** Enhance use-form-validator documentation with async validation examples ([ce9d6e0b6](https://github.com/LouisMazel/maz-ui/commit/ce9d6e0b6))
- **docs:** Add documentation about translations ([bf7bc8ce9](https://github.com/LouisMazel/maz-ui/commit/bf7bc8ce9))
- **docs:** Update migration guide v3 to v4 ([9bfae9d2d](https://github.com/LouisMazel/maz-ui/commit/9bfae9d2d))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.0.0-beta.17...v4.0.0-beta.18

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.0.0-beta.17...v4.0.0-beta.18)

### 🚀 Features

- **maz-ui:** V4.0.0 ([c5309b260](https://github.com/LouisMazel/maz-ui/commit/c5309b260))
- **maz-ui:** MazDropzone - new version - completely rewritten without deps (BREAKING_CHANGES) ([#1189](https://github.com/LouisMazel/maz-ui/pull/1189))
- **maz-ui:** MazSlider - add step option ([eafb4cf56](https://github.com/LouisMazel/maz-ui/commit/eafb4cf56))
- **@maz-ui/icons:** Add new @maz-ui/icons package to export SVG icons and Vue JS components icons ([cb1a243dd](https://github.com/LouisMazel/maz-ui/commit/cb1a243dd))
- **maz-ui:** Plugin Toaster and useToast - improve UI and UX of toast (BREAKING_CHANGES) ([414e1c6b5](https://github.com/LouisMazel/maz-ui/commit/414e1c6b5))
- **@maz-ui/icons:** Add resolver to auto-import icons as Vue Components ([6254ffa7e](https://github.com/LouisMazel/maz-ui/commit/6254ffa7e))
- **@maz-ui/nuxt:** New standalone package for the nuxt module (no longer included in maz-ui bundle) ([2922aed6a](https://github.com/LouisMazel/maz-ui/commit/2922aed6a))
- **@maz-ui/eslint-config:** New package - share custom and customizable eslint config ([ba60b6b9d](https://github.com/LouisMazel/maz-ui/commit/ba60b6b9d))
- **@maz-ui/themes:** New package - create and manage theme with maz-ui ([d81463fc0](https://github.com/LouisMazel/maz-ui/commit/d81463fc0))
- **@maz-ui/nuxt:** Implemente @maz-ui/themes - set and manage themes with nuxt ([0dc3d8656](https://github.com/LouisMazel/maz-ui/commit/0dc3d8656))
- **maz-ui:** Implement new theme manager provided by @maz-ui/themes ([f6978f418](https://github.com/LouisMazel/maz-ui/commit/f6978f418))
- **maz-ui:** MazPopover - new component to display content as overlay ([e84fc95fa](https://github.com/LouisMazel/maz-ui/commit/e84fc95fa))
- **@maz-ui/themes:** New package - create and manage theme with maz-ui ([41516f9af](https://github.com/LouisMazel/maz-ui/commit/41516f9af))
- **@maz-ui/themes:** Adding new theme named obsidian ([3337ba6aa](https://github.com/LouisMazel/maz-ui/commit/3337ba6aa))
- **maz-ui:** MazSelect - use popover to display option list ([5383c51e4](https://github.com/LouisMazel/maz-ui/commit/5383c51e4))
- **maz-ui:** MazDropdown - use popover to display the dropdown menu ([3b0ac1188](https://github.com/LouisMazel/maz-ui/commit/3b0ac1188))
- **maz-ui:** MazInputPhoneNumber - display formatted number as input value ([96741a145](https://github.com/LouisMazel/maz-ui/commit/96741a145))
- **maz-ui:** MazInputPhoneNumber, MazSelect, MazDropdown and vTooltip display the content in a popover ([d92eed803](https://github.com/LouisMazel/maz-ui/commit/d92eed803))
- **@maz-ui/translations:** New packages to manage maz-ui's translations easily ([05f936be9](https://github.com/LouisMazel/maz-ui/commit/05f936be9))
- **maz-ui:** MazSelectCountry - new form component to select country and languages ([c04555fa1](https://github.com/LouisMazel/maz-ui/commit/c04555fa1))
- **@maz-ui/themes:** Use cookie to store color mode ([e9853bec1](https://github.com/LouisMazel/maz-ui/commit/e9853bec1))
- **maz-ui:** MazUi plugin can install plugins and directives ([2c4c6436b](https://github.com/LouisMazel/maz-ui/commit/2c4c6436b))
- **maz-ui:** MazGallery - add prop option to choose background color ([2986c9425](https://github.com/LouisMazel/maz-ui/commit/2986c9425))
- **maz-ui:** MazDropdown, Mazpopover - new trigger mode 'adaptive' for desktop and mobile ([9d5b51a6a](https://github.com/LouisMazel/maz-ui/commit/9d5b51a6a))
- **maz-ui:** UseFormValidator, useFormField - Type improvements and performance optimizations ([99a4d0f3b](https://github.com/LouisMazel/maz-ui/commit/99a4d0f3b))
- **maz-ui:** MazBtn, MazCheckbox, MazInput, MazRadio, MazSwitch - improve UX when focused and disable style apply within fieldset disable ([10258f4ae](https://github.com/LouisMazel/maz-ui/commit/10258f4ae))
- **maz-ui:** UseDisplayNames - improve cache to avoid memory leaks ([7c5b6827d](https://github.com/LouisMazel/maz-ui/commit/7c5b6827d))
- **maz-ui:** MazPopover - improve popover position placement and animations ([5eadd40f8](https://github.com/LouisMazel/maz-ui/commit/5eadd40f8))
- **vue-app:** Add test code ([7ce2318db](https://github.com/LouisMazel/maz-ui/commit/7ce2318db))
- **maz-ui:** Add vite/client types into tsconfig ([a0ff04adc](https://github.com/LouisMazel/maz-ui/commit/a0ff04adc))
- **@maz-ui/utils:** Add new ts helpers to infer generic component type ([ad2500bfc](https://github.com/LouisMazel/maz-ui/commit/ad2500bfc))
- **maz-ui:** Rename MazDialogPromise component to MazDialogConfirm and add more button options ([e175d0d64](https://github.com/LouisMazel/maz-ui/commit/e175d0d64))
- **maz-ui:** MazInput - add loading state component with spinner support ([5be37b824](https://github.com/LouisMazel/maz-ui/commit/5be37b824))
- **@maz-ui/translations:** Load intial locale and fallback locale synchronously ([1c502b43c](https://github.com/LouisMazel/maz-ui/commit/1c502b43c))
- **maz-ui:** MazDialogConfirm - add option to hide default buttons ([faaec8d5f](https://github.com/LouisMazel/maz-ui/commit/faaec8d5f))
- **@maz-ui/nuxt:** Add spa mode option to inject all CSS on client side ([d2dc8c2c1](https://github.com/LouisMazel/maz-ui/commit/d2dc8c2c1))
- **maz-ui:** V4.0.0 ([e160a883b](https://github.com/LouisMazel/maz-ui/commit/e160a883b))
- **maz-ui:** MazDropzone - new version - completely rewritten without deps (BREAKING_CHANGES) ([#1189](https://github.com/LouisMazel/maz-ui/pull/1189))
- **maz-ui:** MazSlider - add step option ([af399673a](https://github.com/LouisMazel/maz-ui/commit/af399673a))
- **@maz-ui/icons:** Add new @maz-ui/icons package to export SVG icons and Vue JS components icons ([3d4701bdd](https://github.com/LouisMazel/maz-ui/commit/3d4701bdd))
- **maz-ui:** Plugin Toaster and useToast - improve UI and UX of toast (BREAKING_CHANGES) ([7ad14ee68](https://github.com/LouisMazel/maz-ui/commit/7ad14ee68))
- **@maz-ui/icons:** Add resolver to auto-import icons as Vue Components ([84366e00b](https://github.com/LouisMazel/maz-ui/commit/84366e00b))
- **@maz-ui/nuxt:** New standalone package for the nuxt module (no longer included in maz-ui bundle) ([9b1439661](https://github.com/LouisMazel/maz-ui/commit/9b1439661))
- **@maz-ui/eslint-config:** New package - share custom and customizable eslint config ([3036fe051](https://github.com/LouisMazel/maz-ui/commit/3036fe051))
- **@maz-ui/themes:** New package - create and manage theme with maz-ui ([5c5a8f4f4](https://github.com/LouisMazel/maz-ui/commit/5c5a8f4f4))
- **@maz-ui/nuxt:** Implemente @maz-ui/themes - set and manage themes with nuxt ([7915d1e73](https://github.com/LouisMazel/maz-ui/commit/7915d1e73))
- **maz-ui:** Implement new theme manager provided by @maz-ui/themes ([58344db69](https://github.com/LouisMazel/maz-ui/commit/58344db69))
- **maz-ui:** MazPopover - new component to display content as overlay ([e36029d4b](https://github.com/LouisMazel/maz-ui/commit/e36029d4b))
- **@maz-ui/themes:** New package - create and manage theme with maz-ui ([a1cdaf475](https://github.com/LouisMazel/maz-ui/commit/a1cdaf475))
- **@maz-ui/themes:** Adding new theme named obsidian ([f697d2bf8](https://github.com/LouisMazel/maz-ui/commit/f697d2bf8))
- **maz-ui:** MazSelect - use popover to display option list ([d5292e71c](https://github.com/LouisMazel/maz-ui/commit/d5292e71c))
- **maz-ui:** MazDropdown - use popover to display the dropdown menu ([14c614bd4](https://github.com/LouisMazel/maz-ui/commit/14c614bd4))
- **maz-ui:** MazInputPhoneNumber - display formatted number as input value ([28e323b76](https://github.com/LouisMazel/maz-ui/commit/28e323b76))
- **maz-ui:** MazInputPhoneNumber, MazSelect, MazDropdown and vTooltip display the content in a popover ([9ec5e3a99](https://github.com/LouisMazel/maz-ui/commit/9ec5e3a99))
- **@maz-ui/translations:** New packages to manage maz-ui's translations easily ([edebcbf3d](https://github.com/LouisMazel/maz-ui/commit/edebcbf3d))
- **maz-ui:** MazSelectCountry - new form component to select country and languages ([38111a052](https://github.com/LouisMazel/maz-ui/commit/38111a052))
- **@maz-ui/themes:** Use cookie to store color mode ([f20621394](https://github.com/LouisMazel/maz-ui/commit/f20621394))
- **maz-ui:** MazUi plugin can install plugins and directives ([ddc43c81d](https://github.com/LouisMazel/maz-ui/commit/ddc43c81d))
- **maz-ui:** MazGallery - add prop option to choose background color ([05ffe009e](https://github.com/LouisMazel/maz-ui/commit/05ffe009e))
- **maz-ui:** MazDropdown, Mazpopover - new trigger mode 'adaptive' for desktop and mobile ([c20abbad6](https://github.com/LouisMazel/maz-ui/commit/c20abbad6))
- **maz-ui:** UseFormValidator, useFormField - Type improvements and performance optimizations ([25facb424](https://github.com/LouisMazel/maz-ui/commit/25facb424))
- **maz-ui:** MazBtn, MazCheckbox, MazInput, MazRadio, MazSwitch - improve UX when focused and disable style apply within fieldset disable ([809916edc](https://github.com/LouisMazel/maz-ui/commit/809916edc))
- **maz-ui:** UseDisplayNames - improve cache to avoid memory leaks ([0ae52a962](https://github.com/LouisMazel/maz-ui/commit/0ae52a962))
- **maz-ui:** MazPopover - improve popover position placement and animations ([4985cf3b3](https://github.com/LouisMazel/maz-ui/commit/4985cf3b3))
- **vue-app:** Add test code ([978b6f8f0](https://github.com/LouisMazel/maz-ui/commit/978b6f8f0))
- **maz-ui:** Add vite/client types into tsconfig ([dae257b2d](https://github.com/LouisMazel/maz-ui/commit/dae257b2d))
- **@maz-ui/utils:** Add new ts helpers to infer generic component type ([6034866af](https://github.com/LouisMazel/maz-ui/commit/6034866af))
- **maz-ui:** Rename MazDialogPromise component to MazDialogConfirm and add more button options ([15d054acc](https://github.com/LouisMazel/maz-ui/commit/15d054acc))
- **maz-ui:** MazInput - add loading state component with spinner support ([09efa2d90](https://github.com/LouisMazel/maz-ui/commit/09efa2d90))
- **@maz-ui/translations:** Load intial locale and fallback locale synchronously ([12ec8291a](https://github.com/LouisMazel/maz-ui/commit/12ec8291a))
- **maz-ui:** MazDialogConfirm - add option to hide default buttons ([2950bbe6a](https://github.com/LouisMazel/maz-ui/commit/2950bbe6a))
- **@maz-ui/nuxt:** Add spa mode option to inject all CSS on client side ([87be9fe1e](https://github.com/LouisMazel/maz-ui/commit/87be9fe1e))
- **maz-ui:** Replace alpha color used as background color in components ([e04eab776](https://github.com/LouisMazel/maz-ui/commit/e04eab776))
- **@maz-ui/themes:** Add new option to choose the color modes supported ([f516e9eeb](https://github.com/LouisMazel/maz-ui/commit/f516e9eeb))

### 🔥 Performance

- **maz-ui:** Toast uses passive event to improve perf ([fbc2d5f11](https://github.com/LouisMazel/maz-ui/commit/fbc2d5f11))
- **maz-ui:** VTooltip - use element reference and do not recreate tooltip on update ([f2f4f275a](https://github.com/LouisMazel/maz-ui/commit/f2f4f275a))
- **maz-ui:** Toast uses passive event to improve perf ([31fbb3b75](https://github.com/LouisMazel/maz-ui/commit/31fbb3b75))
- **maz-ui:** VTooltip - use element reference and do not recreate tooltip on update ([78911e4cf](https://github.com/LouisMazel/maz-ui/commit/78911e4cf))

### 🩹 Fixes

- Update component paths and improve documentation references ([c1fe6d72c](https://github.com/LouisMazel/maz-ui/commit/c1fe6d72c))
- **@maz-ui/themes:** Correct bad typing of definePreset method ([dbddb3627](https://github.com/LouisMazel/maz-ui/commit/dbddb3627))
- **@maz-ui/nuxt:** Use color mode config ([5cf2035a8](https://github.com/LouisMazel/maz-ui/commit/5cf2035a8))
- **@maz-ui/icons:** Export svg files correctly ([5ede33435](https://github.com/LouisMazel/maz-ui/commit/5ede33435))
- Package config to be published on npm ([c4569ba86](https://github.com/LouisMazel/maz-ui/commit/c4569ba86))
- **@maz-ui/themes:** Force dark or light mode with colorMode config ([4fda941c4](https://github.com/LouisMazel/maz-ui/commit/4fda941c4))
- **maz-ui:** Utilities export path ([6bb55de9c](https://github.com/LouisMazel/maz-ui/commit/6bb55de9c))
- **@maz-ui/icons:** Export svg files correctly ([b3464c31a](https://github.com/LouisMazel/maz-ui/commit/b3464c31a))
- **@maz-ui/nuxt:** Do not load translation plugin asynchronously ([56b889596](https://github.com/LouisMazel/maz-ui/commit/56b889596))
- Add --concurrency=1 to nx:affected:pre-commit to fix lint-staged backup issue ([c85f3d3d1](https://github.com/LouisMazel/maz-ui/commit/c85f3d3d1))
- **@maz-ui/nuxt:** Type inference of plugin composables ([8458c94a4](https://github.com/LouisMazel/maz-ui/commit/8458c94a4))
- **maz-ui:** UseFormField - improve types ([0c18dd1ad](https://github.com/LouisMazel/maz-ui/commit/0c18dd1ad))
- **maz-ui:** UseFormField & useFormValidator - improve types ([71b32a04f](https://github.com/LouisMazel/maz-ui/commit/71b32a04f))
- Update component paths and improve documentation references ([b6a7101c8](https://github.com/LouisMazel/maz-ui/commit/b6a7101c8))
- **@maz-ui/themes:** Correct bad typing of definePreset method ([f13148edd](https://github.com/LouisMazel/maz-ui/commit/f13148edd))
- **@maz-ui/nuxt:** Use color mode config ([e5d240c91](https://github.com/LouisMazel/maz-ui/commit/e5d240c91))
- **@maz-ui/icons:** Export svg files correctly ([eb654c44c](https://github.com/LouisMazel/maz-ui/commit/eb654c44c))
- Package config to be published on npm ([64f4c6740](https://github.com/LouisMazel/maz-ui/commit/64f4c6740))
- **@maz-ui/themes:** Force dark or light mode with colorMode config ([d7ce92f61](https://github.com/LouisMazel/maz-ui/commit/d7ce92f61))
- **maz-ui:** Utilities export path ([93c84ce9f](https://github.com/LouisMazel/maz-ui/commit/93c84ce9f))
- **@maz-ui/icons:** Export svg files correctly ([03b8f87a8](https://github.com/LouisMazel/maz-ui/commit/03b8f87a8))
- **@maz-ui/nuxt:** Do not load translation plugin asynchronously ([7147a828a](https://github.com/LouisMazel/maz-ui/commit/7147a828a))
- Add --concurrency=1 to nx:affected:pre-commit to fix lint-staged backup issue ([bac680821](https://github.com/LouisMazel/maz-ui/commit/bac680821))
- **@maz-ui/nuxt:** Type inference of plugin composables ([40cedca33](https://github.com/LouisMazel/maz-ui/commit/40cedca33))
- **maz-ui:** UseFormField - improve types ([a919a7614](https://github.com/LouisMazel/maz-ui/commit/a919a7614))
- **maz-ui:** UseFormField & useFormValidator - improve types ([452d07b43](https://github.com/LouisMazel/maz-ui/commit/452d07b43))
- **@maz-ui/nuxt:** Inject initial color choosen ([4d24387d4](https://github.com/LouisMazel/maz-ui/commit/4d24387d4))

### 💅 Refactors

- **maz-ui:** MazPicker - improve UI and UX ([03b5a6fe6](https://github.com/LouisMazel/maz-ui/commit/03b5a6fe6))
- **maz-ui:** MazInput - improve UI and UX (BREAKING_CHANGES) ([413c2688c](https://github.com/LouisMazel/maz-ui/commit/413c2688c))
- **maz-ui:** Apply default border color to components ([98566be9c](https://github.com/LouisMazel/maz-ui/commit/98566be9c))
- **@maz-ui/themes:** Compatibility with vue and nuxt improvements ([53ccfd3c9](https://github.com/LouisMazel/maz-ui/commit/53ccfd3c9))
- **maz-ui:** MazBtn, MazBadge - rename props outline to outlined ([f750b2616](https://github.com/LouisMazel/maz-ui/commit/f750b2616))
- **maz-ui:** Rename toaster plugin to toast ([a69040c61](https://github.com/LouisMazel/maz-ui/commit/a69040c61))
- **@maz-ui/nuxt:** Make directives not installed by default ([0f6af6665](https://github.com/LouisMazel/maz-ui/commit/0f6af6665))
- **docs:** Split vue and nuxt guides ([863cd5495](https://github.com/LouisMazel/maz-ui/commit/863cd5495))
- **maz-ui:** MazLink can be a button ([e97412aa2](https://github.com/LouisMazel/maz-ui/commit/e97412aa2))
- **@maz-ui/nuxt:** Translations and themes plugin can't be disable ([fd6d87471](https://github.com/LouisMazel/maz-ui/commit/fd6d87471))
- **nuxt-app:** Lint app ([48afa5bec](https://github.com/LouisMazel/maz-ui/commit/48afa5bec))
- **@maz-ui/nuxt:** Themes and translations plugins can't be disabled ([5dd4af32e](https://github.com/LouisMazel/maz-ui/commit/5dd4af32e))
- **@maz-ui/nuxt:** Add new property option to install plugins ([c345fbf7a](https://github.com/LouisMazel/maz-ui/commit/c345fbf7a))
- **@maz-ui/nuxt:** Improve typescript support of directives ([046d18637](https://github.com/LouisMazel/maz-ui/commit/046d18637))
- **maz-ui:** Typescript support improvements for directives ([320436e4d](https://github.com/LouisMazel/maz-ui/commit/320436e4d))
- **@maz-ui/icons:** Improve typescript support with vite-svg-loader ([4165c44d1](https://github.com/LouisMazel/maz-ui/commit/4165c44d1))
- **@maz-ui/translations:** Improve locale messages lazy loading ([daae8c871](https://github.com/LouisMazel/maz-ui/commit/daae8c871))
- **maz-ui:** MazPicker - improve UI and UX ([5963014d3](https://github.com/LouisMazel/maz-ui/commit/5963014d3))
- **maz-ui:** MazInput - improve UI and UX (BREAKING_CHANGES) ([ed98285ad](https://github.com/LouisMazel/maz-ui/commit/ed98285ad))
- **maz-ui:** Apply default border color to components ([99d7956a9](https://github.com/LouisMazel/maz-ui/commit/99d7956a9))
- **@maz-ui/themes:** Compatibility with vue and nuxt improvements ([7201434c3](https://github.com/LouisMazel/maz-ui/commit/7201434c3))
- **maz-ui:** MazBtn, MazBadge - rename props outline to outlined ([c2361c9bf](https://github.com/LouisMazel/maz-ui/commit/c2361c9bf))
- **maz-ui:** Rename toaster plugin to toast ([e75c44553](https://github.com/LouisMazel/maz-ui/commit/e75c44553))
- **@maz-ui/nuxt:** Make directives not installed by default ([c3b103682](https://github.com/LouisMazel/maz-ui/commit/c3b103682))
- **docs:** Split vue and nuxt guides ([00549430c](https://github.com/LouisMazel/maz-ui/commit/00549430c))
- **maz-ui:** MazLink can be a button ([9412e72e8](https://github.com/LouisMazel/maz-ui/commit/9412e72e8))
- **@maz-ui/nuxt:** Translations and themes plugin can't be disable ([429b18c2b](https://github.com/LouisMazel/maz-ui/commit/429b18c2b))
- **nuxt-app:** Lint app ([0f39a97cc](https://github.com/LouisMazel/maz-ui/commit/0f39a97cc))
- **@maz-ui/nuxt:** Themes and translations plugins can't be disabled ([5545730c8](https://github.com/LouisMazel/maz-ui/commit/5545730c8))
- **@maz-ui/nuxt:** Add new property option to install plugins ([fff41d25c](https://github.com/LouisMazel/maz-ui/commit/fff41d25c))
- **@maz-ui/nuxt:** Improve typescript support of directives ([c2895b44f](https://github.com/LouisMazel/maz-ui/commit/c2895b44f))
- **maz-ui:** Typescript support improvements for directives ([23ae58472](https://github.com/LouisMazel/maz-ui/commit/23ae58472))
- **@maz-ui/icons:** Improve typescript support with vite-svg-loader ([acd0f3ace](https://github.com/LouisMazel/maz-ui/commit/acd0f3ace))
- **@maz-ui/translations:** Improve locale messages lazy loading ([6c64cfec2](https://github.com/LouisMazel/maz-ui/commit/6c64cfec2))

### 📖 Documentation

- **docs:** @maz-ui/nuxt - new documentation ([47ebb0a99](https://github.com/LouisMazel/maz-ui/commit/47ebb0a99))
- **docs:** Rewrite getting started page ([18809dcd9](https://github.com/LouisMazel/maz-ui/commit/18809dcd9))
- **docs:** Add documentation about resolvers ([bef76e9ea](https://github.com/LouisMazel/maz-ui/commit/bef76e9ea))
- **docs:** Modules and components organization + add new documentation pages for utility modules ([2d2fa251b](https://github.com/LouisMazel/maz-ui/commit/2d2fa251b))
- **docs:** Improve vue, nuxt and migration documentations ([7fc610a84](https://github.com/LouisMazel/maz-ui/commit/7fc610a84))
- **@maz-ui/translations:** Add documentation into type definitions ([b1a2c08f7](https://github.com/LouisMazel/maz-ui/commit/b1a2c08f7))
- **docs:** Improve documentation about plugins and directives ([25a2af75c](https://github.com/LouisMazel/maz-ui/commit/25a2af75c))
- **docs:** Improve documentation of useFormValidator ([2908ea789](https://github.com/LouisMazel/maz-ui/commit/2908ea789))
- **docs:** Tooltip - how to change tooltip position with modifier ([2ddb23679](https://github.com/LouisMazel/maz-ui/commit/2ddb23679))
- **docs:** Enhance use-form-validator documentation with async validation examples ([dcc17c7b0](https://github.com/LouisMazel/maz-ui/commit/dcc17c7b0))
- **docs:** Add documentation about translations ([301163f92](https://github.com/LouisMazel/maz-ui/commit/301163f92))
- **docs:** Update migration guide v3 to v4 ([511f9fe7b](https://github.com/LouisMazel/maz-ui/commit/511f9fe7b))
- **docs:** @maz-ui/nuxt - new documentation ([4294d5f9a](https://github.com/LouisMazel/maz-ui/commit/4294d5f9a))
- **docs:** Rewrite getting started page ([e81e3c532](https://github.com/LouisMazel/maz-ui/commit/e81e3c532))
- **docs:** Add documentation about resolvers ([05e79969c](https://github.com/LouisMazel/maz-ui/commit/05e79969c))
- **docs:** Modules and components organization + add new documentation pages for utility modules ([e78e9c8c5](https://github.com/LouisMazel/maz-ui/commit/e78e9c8c5))
- **docs:** Improve vue, nuxt and migration documentations ([a6a11b925](https://github.com/LouisMazel/maz-ui/commit/a6a11b925))
- **@maz-ui/translations:** Add documentation into type definitions ([7b9214c98](https://github.com/LouisMazel/maz-ui/commit/7b9214c98))
- **docs:** Improve documentation about plugins and directives ([32a77b94d](https://github.com/LouisMazel/maz-ui/commit/32a77b94d))
- **docs:** Improve documentation of useFormValidator ([0fb1861e1](https://github.com/LouisMazel/maz-ui/commit/0fb1861e1))
- **docs:** Tooltip - how to change tooltip position with modifier ([c9dd00e7c](https://github.com/LouisMazel/maz-ui/commit/c9dd00e7c))
- **docs:** Enhance use-form-validator documentation with async validation examples ([ce9d6e0b6](https://github.com/LouisMazel/maz-ui/commit/ce9d6e0b6))
- **docs:** Add documentation about translations ([bf7bc8ce9](https://github.com/LouisMazel/maz-ui/commit/bf7bc8ce9))
- **docs:** Update migration guide v3 to v4 ([9bfae9d2d](https://github.com/LouisMazel/maz-ui/commit/9bfae9d2d))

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

- **maz-ui:** V4.0.0 ([d59c08f2a](https://github.com/LouisMazel/maz-ui/commit/d59c08f2a))
- **maz-ui:** MazDropzone - new version - completely rewritten without deps (BREAKING_CHANGES) ([#1189](https://github.com/LouisMazel/maz-ui/pull/1189))
- **maz-ui:** MazSlider - add step option ([9becb79c2](https://github.com/LouisMazel/maz-ui/commit/9becb79c2))
- **@maz-ui/icons:** Add new @maz-ui/icons package to export SVG icons and Vue JS components icons ([9e3955d6b](https://github.com/LouisMazel/maz-ui/commit/9e3955d6b))
- **maz-ui:** Plugin Toaster and useToast - improve UI and UX of toast (BREAKING_CHANGES) ([d7617bd74](https://github.com/LouisMazel/maz-ui/commit/d7617bd74))
- **@maz-ui/icons:** Add resolver to auto-import icons as Vue Components ([b76f65c52](https://github.com/LouisMazel/maz-ui/commit/b76f65c52))
- **@maz-ui/nuxt:** New standalone package for the nuxt module (no longer included in maz-ui bundle) ([d8e4dd466](https://github.com/LouisMazel/maz-ui/commit/d8e4dd466))
- **@maz-ui/eslint-config:** New package - share custom and customizable eslint config ([d975107b8](https://github.com/LouisMazel/maz-ui/commit/d975107b8))
- **@maz-ui/themes:** New package - create and manage theme with maz-ui ([7726ff8e7](https://github.com/LouisMazel/maz-ui/commit/7726ff8e7))
- **@maz-ui/nuxt:** Implemente @maz-ui/themes - set and manage themes with nuxt ([d369b1f62](https://github.com/LouisMazel/maz-ui/commit/d369b1f62))
- **maz-ui:** Implement new theme manager provided by @maz-ui/themes ([bc23c6a66](https://github.com/LouisMazel/maz-ui/commit/bc23c6a66))
- **maz-ui:** MazPopover - new component to display content as overlay ([22d61d056](https://github.com/LouisMazel/maz-ui/commit/22d61d056))
- **@maz-ui/themes:** New package - create and manage theme with maz-ui ([a6ce6e642](https://github.com/LouisMazel/maz-ui/commit/a6ce6e642))
- **@maz-ui/themes:** Adding new theme named obsidian ([ffa642146](https://github.com/LouisMazel/maz-ui/commit/ffa642146))
- **maz-ui:** MazSelect - use popover to display option list ([4bf8d747e](https://github.com/LouisMazel/maz-ui/commit/4bf8d747e))
- **maz-ui:** MazDropdown - use popover to display the dropdown menu ([c3b324e95](https://github.com/LouisMazel/maz-ui/commit/c3b324e95))
- **maz-ui:** MazInputPhoneNumber - display formatted number as input value ([754d1677f](https://github.com/LouisMazel/maz-ui/commit/754d1677f))
- **maz-ui:** MazInputPhoneNumber, MazSelect, MazDropdown and vTooltip display the content in a popover ([44406d094](https://github.com/LouisMazel/maz-ui/commit/44406d094))
- **@maz-ui/translations:** New packages to manage maz-ui's translations easily ([f8c2518f0](https://github.com/LouisMazel/maz-ui/commit/f8c2518f0))
- **maz-ui:** MazSelectCountry - new form component to select country and languages ([97fedf75e](https://github.com/LouisMazel/maz-ui/commit/97fedf75e))
- **@maz-ui/themes:** Use cookie to store color mode ([780157cd7](https://github.com/LouisMazel/maz-ui/commit/780157cd7))
- **maz-ui:** MazUi plugin can install plugins and directives ([68c43f6d4](https://github.com/LouisMazel/maz-ui/commit/68c43f6d4))
- **maz-ui:** MazGallery - add prop option to choose background color ([b1a37eeb6](https://github.com/LouisMazel/maz-ui/commit/b1a37eeb6))
- **maz-ui:** MazDropdown, Mazpopover - new trigger mode 'adaptive' for desktop and mobile ([2ed51aaa9](https://github.com/LouisMazel/maz-ui/commit/2ed51aaa9))
- **maz-ui:** UseFormValidator, useFormField - Type improvements and performance optimizations ([26e1c7b10](https://github.com/LouisMazel/maz-ui/commit/26e1c7b10))
- **maz-ui:** MazBtn, MazCheckbox, MazInput, MazRadio, MazSwitch - improve UX when focused and disable style apply within fieldset disable ([98d415cc7](https://github.com/LouisMazel/maz-ui/commit/98d415cc7))
- **maz-ui:** UseDisplayNames - improve cache to avoid memory leaks ([68fdcbf60](https://github.com/LouisMazel/maz-ui/commit/68fdcbf60))
- **maz-ui:** MazPopover - improve popover position placement and animations ([fb9d89cfc](https://github.com/LouisMazel/maz-ui/commit/fb9d89cfc))
- **vue-app:** Add test code ([27344c3b3](https://github.com/LouisMazel/maz-ui/commit/27344c3b3))
- **maz-ui:** Add vite/client types into tsconfig ([f93eb4045](https://github.com/LouisMazel/maz-ui/commit/f93eb4045))
- **@maz-ui/utils:** Add new ts helpers to infer generic component type ([53a8b32a2](https://github.com/LouisMazel/maz-ui/commit/53a8b32a2))
- **maz-ui:** Rename MazDialogPromise component to MazDialogConfirm and add more button options ([3e0f76de7](https://github.com/LouisMazel/maz-ui/commit/3e0f76de7))
- **maz-ui:** MazInput - add loading state component with spinner support ([ec4e0cfef](https://github.com/LouisMazel/maz-ui/commit/ec4e0cfef))
- **@maz-ui/translations:** Load intial locale and fallback locale synchronously ([ccff5df7d](https://github.com/LouisMazel/maz-ui/commit/ccff5df7d))
- **maz-ui:** MazDialogConfirm - add option to hide default buttons ([6606917cb](https://github.com/LouisMazel/maz-ui/commit/6606917cb))
- **maz-ui:** V4.0.0 ([c5309b260](https://github.com/LouisMazel/maz-ui/commit/c5309b260))
- **maz-ui:** MazDropzone - new version - completely rewritten without deps (BREAKING_CHANGES) ([#1189](https://github.com/LouisMazel/maz-ui/pull/1189))
- **maz-ui:** MazSlider - add step option ([eafb4cf56](https://github.com/LouisMazel/maz-ui/commit/eafb4cf56))
- **@maz-ui/icons:** Add new @maz-ui/icons package to export SVG icons and Vue JS components icons ([cb1a243dd](https://github.com/LouisMazel/maz-ui/commit/cb1a243dd))
- **maz-ui:** Plugin Toaster and useToast - improve UI and UX of toast (BREAKING_CHANGES) ([414e1c6b5](https://github.com/LouisMazel/maz-ui/commit/414e1c6b5))
- **@maz-ui/icons:** Add resolver to auto-import icons as Vue Components ([6254ffa7e](https://github.com/LouisMazel/maz-ui/commit/6254ffa7e))
- **@maz-ui/nuxt:** New standalone package for the nuxt module (no longer included in maz-ui bundle) ([2922aed6a](https://github.com/LouisMazel/maz-ui/commit/2922aed6a))
- **@maz-ui/eslint-config:** New package - share custom and customizable eslint config ([ba60b6b9d](https://github.com/LouisMazel/maz-ui/commit/ba60b6b9d))
- **@maz-ui/themes:** New package - create and manage theme with maz-ui ([d81463fc0](https://github.com/LouisMazel/maz-ui/commit/d81463fc0))
- **@maz-ui/nuxt:** Implemente @maz-ui/themes - set and manage themes with nuxt ([0dc3d8656](https://github.com/LouisMazel/maz-ui/commit/0dc3d8656))
- **maz-ui:** Implement new theme manager provided by @maz-ui/themes ([f6978f418](https://github.com/LouisMazel/maz-ui/commit/f6978f418))
- **maz-ui:** MazPopover - new component to display content as overlay ([e84fc95fa](https://github.com/LouisMazel/maz-ui/commit/e84fc95fa))
- **@maz-ui/themes:** New package - create and manage theme with maz-ui ([41516f9af](https://github.com/LouisMazel/maz-ui/commit/41516f9af))
- **@maz-ui/themes:** Adding new theme named obsidian ([3337ba6aa](https://github.com/LouisMazel/maz-ui/commit/3337ba6aa))
- **maz-ui:** MazSelect - use popover to display option list ([5383c51e4](https://github.com/LouisMazel/maz-ui/commit/5383c51e4))
- **maz-ui:** MazDropdown - use popover to display the dropdown menu ([3b0ac1188](https://github.com/LouisMazel/maz-ui/commit/3b0ac1188))
- **maz-ui:** MazInputPhoneNumber - display formatted number as input value ([96741a145](https://github.com/LouisMazel/maz-ui/commit/96741a145))
- **maz-ui:** MazInputPhoneNumber, MazSelect, MazDropdown and vTooltip display the content in a popover ([d92eed803](https://github.com/LouisMazel/maz-ui/commit/d92eed803))
- **@maz-ui/translations:** New packages to manage maz-ui's translations easily ([05f936be9](https://github.com/LouisMazel/maz-ui/commit/05f936be9))
- **maz-ui:** MazSelectCountry - new form component to select country and languages ([c04555fa1](https://github.com/LouisMazel/maz-ui/commit/c04555fa1))
- **@maz-ui/themes:** Use cookie to store color mode ([e9853bec1](https://github.com/LouisMazel/maz-ui/commit/e9853bec1))
- **maz-ui:** MazUi plugin can install plugins and directives ([2c4c6436b](https://github.com/LouisMazel/maz-ui/commit/2c4c6436b))
- **maz-ui:** MazGallery - add prop option to choose background color ([2986c9425](https://github.com/LouisMazel/maz-ui/commit/2986c9425))
- **maz-ui:** MazDropdown, Mazpopover - new trigger mode 'adaptive' for desktop and mobile ([9d5b51a6a](https://github.com/LouisMazel/maz-ui/commit/9d5b51a6a))
- **maz-ui:** UseFormValidator, useFormField - Type improvements and performance optimizations ([99a4d0f3b](https://github.com/LouisMazel/maz-ui/commit/99a4d0f3b))
- **maz-ui:** MazBtn, MazCheckbox, MazInput, MazRadio, MazSwitch - improve UX when focused and disable style apply within fieldset disable ([10258f4ae](https://github.com/LouisMazel/maz-ui/commit/10258f4ae))
- **maz-ui:** UseDisplayNames - improve cache to avoid memory leaks ([7c5b6827d](https://github.com/LouisMazel/maz-ui/commit/7c5b6827d))
- **maz-ui:** MazPopover - improve popover position placement and animations ([5eadd40f8](https://github.com/LouisMazel/maz-ui/commit/5eadd40f8))
- **vue-app:** Add test code ([7ce2318db](https://github.com/LouisMazel/maz-ui/commit/7ce2318db))
- **maz-ui:** Add vite/client types into tsconfig ([a0ff04adc](https://github.com/LouisMazel/maz-ui/commit/a0ff04adc))
- **@maz-ui/utils:** Add new ts helpers to infer generic component type ([ad2500bfc](https://github.com/LouisMazel/maz-ui/commit/ad2500bfc))
- **maz-ui:** Rename MazDialogPromise component to MazDialogConfirm and add more button options ([e175d0d64](https://github.com/LouisMazel/maz-ui/commit/e175d0d64))
- **maz-ui:** MazInput - add loading state component with spinner support ([5be37b824](https://github.com/LouisMazel/maz-ui/commit/5be37b824))
- **@maz-ui/translations:** Load intial locale and fallback locale synchronously ([1c502b43c](https://github.com/LouisMazel/maz-ui/commit/1c502b43c))
- **maz-ui:** MazDialogConfirm - add option to hide default buttons ([faaec8d5f](https://github.com/LouisMazel/maz-ui/commit/faaec8d5f))

### 🔥 Performance

- **maz-ui:** Toast uses passive event to improve perf ([8bd22a1b6](https://github.com/LouisMazel/maz-ui/commit/8bd22a1b6))
- **maz-ui:** VTooltip - use element reference and do not recreate tooltip on update ([7f96b720f](https://github.com/LouisMazel/maz-ui/commit/7f96b720f))
- **maz-ui:** Toast uses passive event to improve perf ([fbc2d5f11](https://github.com/LouisMazel/maz-ui/commit/fbc2d5f11))
- **maz-ui:** VTooltip - use element reference and do not recreate tooltip on update ([f2f4f275a](https://github.com/LouisMazel/maz-ui/commit/f2f4f275a))

### 🩹 Fixes

- Update component paths and improve documentation references ([2a970a176](https://github.com/LouisMazel/maz-ui/commit/2a970a176))
- **@maz-ui/themes:** Correct bad typing of definePreset method ([e2324fe3b](https://github.com/LouisMazel/maz-ui/commit/e2324fe3b))
- **@maz-ui/nuxt:** Use color mode config ([cd5837b2c](https://github.com/LouisMazel/maz-ui/commit/cd5837b2c))
- **@maz-ui/icons:** Export svg files correctly ([dd760f3d0](https://github.com/LouisMazel/maz-ui/commit/dd760f3d0))
- Package config to be published on npm ([ceb1f68f2](https://github.com/LouisMazel/maz-ui/commit/ceb1f68f2))
- **@maz-ui/themes:** Force dark or light mode with colorMode config ([6b333d206](https://github.com/LouisMazel/maz-ui/commit/6b333d206))
- **maz-ui:** Utilities export path ([d31aee3ea](https://github.com/LouisMazel/maz-ui/commit/d31aee3ea))
- **@maz-ui/icons:** Export svg files correctly ([c84ad5c32](https://github.com/LouisMazel/maz-ui/commit/c84ad5c32))
- **@maz-ui/nuxt:** Do not load translation plugin asynchronously ([af2c96756](https://github.com/LouisMazel/maz-ui/commit/af2c96756))
- Add --concurrency=1 to nx:affected:pre-commit to fix lint-staged backup issue ([da73cb0c1](https://github.com/LouisMazel/maz-ui/commit/da73cb0c1))
- **@maz-ui/nuxt:** Type inference of plugin composables ([3bd71df7f](https://github.com/LouisMazel/maz-ui/commit/3bd71df7f))
- **maz-ui:** UseFormField - improve types ([ad3d9db43](https://github.com/LouisMazel/maz-ui/commit/ad3d9db43))
- **maz-ui:** UseFormField & useFormValidator - improve types ([c5e1e91ed](https://github.com/LouisMazel/maz-ui/commit/c5e1e91ed))
- Update component paths and improve documentation references ([c1fe6d72c](https://github.com/LouisMazel/maz-ui/commit/c1fe6d72c))
- **@maz-ui/themes:** Correct bad typing of definePreset method ([dbddb3627](https://github.com/LouisMazel/maz-ui/commit/dbddb3627))
- **@maz-ui/nuxt:** Use color mode config ([5cf2035a8](https://github.com/LouisMazel/maz-ui/commit/5cf2035a8))
- **@maz-ui/icons:** Export svg files correctly ([5ede33435](https://github.com/LouisMazel/maz-ui/commit/5ede33435))
- Package config to be published on npm ([c4569ba86](https://github.com/LouisMazel/maz-ui/commit/c4569ba86))
- **@maz-ui/themes:** Force dark or light mode with colorMode config ([4fda941c4](https://github.com/LouisMazel/maz-ui/commit/4fda941c4))
- **maz-ui:** Utilities export path ([6bb55de9c](https://github.com/LouisMazel/maz-ui/commit/6bb55de9c))
- **@maz-ui/icons:** Export svg files correctly ([b3464c31a](https://github.com/LouisMazel/maz-ui/commit/b3464c31a))
- **@maz-ui/nuxt:** Do not load translation plugin asynchronously ([56b889596](https://github.com/LouisMazel/maz-ui/commit/56b889596))
- Add --concurrency=1 to nx:affected:pre-commit to fix lint-staged backup issue ([c85f3d3d1](https://github.com/LouisMazel/maz-ui/commit/c85f3d3d1))
- **@maz-ui/nuxt:** Type inference of plugin composables ([8458c94a4](https://github.com/LouisMazel/maz-ui/commit/8458c94a4))
- **maz-ui:** UseFormField - improve types ([0c18dd1ad](https://github.com/LouisMazel/maz-ui/commit/0c18dd1ad))
- **maz-ui:** UseFormField & useFormValidator - improve types ([71b32a04f](https://github.com/LouisMazel/maz-ui/commit/71b32a04f))

### 💅 Refactors

- **maz-ui:** MazPicker - improve UI and UX ([26b827210](https://github.com/LouisMazel/maz-ui/commit/26b827210))
- **maz-ui:** MazInput - improve UI and UX (BREAKING_CHANGES) ([0c979efe7](https://github.com/LouisMazel/maz-ui/commit/0c979efe7))
- **maz-ui:** Apply default border color to components ([9254573d0](https://github.com/LouisMazel/maz-ui/commit/9254573d0))
- **@maz-ui/themes:** Compatibility with vue and nuxt improvements ([cd369d2f0](https://github.com/LouisMazel/maz-ui/commit/cd369d2f0))
- **maz-ui:** MazBtn, MazBadge - rename props outline to outlined ([5de3baf27](https://github.com/LouisMazel/maz-ui/commit/5de3baf27))
- **maz-ui:** Rename toaster plugin to toast ([48386006a](https://github.com/LouisMazel/maz-ui/commit/48386006a))
- **@maz-ui/nuxt:** Make directives not installed by default ([aa43e45cf](https://github.com/LouisMazel/maz-ui/commit/aa43e45cf))
- **docs:** Split vue and nuxt guides ([bc89b1b55](https://github.com/LouisMazel/maz-ui/commit/bc89b1b55))
- **maz-ui:** MazLink can be a button ([507ca66ff](https://github.com/LouisMazel/maz-ui/commit/507ca66ff))
- **@maz-ui/nuxt:** Translations and themes plugin can't be disable ([72db58c6f](https://github.com/LouisMazel/maz-ui/commit/72db58c6f))
- **nuxt-app:** Lint app ([eb0b10b60](https://github.com/LouisMazel/maz-ui/commit/eb0b10b60))
- **@maz-ui/nuxt:** Themes and translations plugins can't be disabled ([68985b620](https://github.com/LouisMazel/maz-ui/commit/68985b620))
- **@maz-ui/nuxt:** Add new property option to install plugins ([baef755b1](https://github.com/LouisMazel/maz-ui/commit/baef755b1))
- **@maz-ui/nuxt:** Improve typescript support of directives ([ecb0b612b](https://github.com/LouisMazel/maz-ui/commit/ecb0b612b))
- **maz-ui:** Typescript support improvements for directives ([5d79004e0](https://github.com/LouisMazel/maz-ui/commit/5d79004e0))
- **@maz-ui/icons:** Improve typescript support with vite-svg-loader ([089880186](https://github.com/LouisMazel/maz-ui/commit/089880186))
- **@maz-ui/translations:** Improve locale messages lazy loading ([4a4e16d6c](https://github.com/LouisMazel/maz-ui/commit/4a4e16d6c))
- **maz-ui:** MazPicker - improve UI and UX ([03b5a6fe6](https://github.com/LouisMazel/maz-ui/commit/03b5a6fe6))
- **maz-ui:** MazInput - improve UI and UX (BREAKING_CHANGES) ([413c2688c](https://github.com/LouisMazel/maz-ui/commit/413c2688c))
- **maz-ui:** Apply default border color to components ([98566be9c](https://github.com/LouisMazel/maz-ui/commit/98566be9c))
- **@maz-ui/themes:** Compatibility with vue and nuxt improvements ([53ccfd3c9](https://github.com/LouisMazel/maz-ui/commit/53ccfd3c9))
- **maz-ui:** MazBtn, MazBadge - rename props outline to outlined ([f750b2616](https://github.com/LouisMazel/maz-ui/commit/f750b2616))
- **maz-ui:** Rename toaster plugin to toast ([a69040c61](https://github.com/LouisMazel/maz-ui/commit/a69040c61))
- **@maz-ui/nuxt:** Make directives not installed by default ([0f6af6665](https://github.com/LouisMazel/maz-ui/commit/0f6af6665))
- **docs:** Split vue and nuxt guides ([863cd5495](https://github.com/LouisMazel/maz-ui/commit/863cd5495))
- **maz-ui:** MazLink can be a button ([e97412aa2](https://github.com/LouisMazel/maz-ui/commit/e97412aa2))
- **@maz-ui/nuxt:** Translations and themes plugin can't be disable ([fd6d87471](https://github.com/LouisMazel/maz-ui/commit/fd6d87471))
- **nuxt-app:** Lint app ([48afa5bec](https://github.com/LouisMazel/maz-ui/commit/48afa5bec))
- **@maz-ui/nuxt:** Themes and translations plugins can't be disabled ([5dd4af32e](https://github.com/LouisMazel/maz-ui/commit/5dd4af32e))
- **@maz-ui/nuxt:** Add new property option to install plugins ([c345fbf7a](https://github.com/LouisMazel/maz-ui/commit/c345fbf7a))
- **@maz-ui/nuxt:** Improve typescript support of directives ([046d18637](https://github.com/LouisMazel/maz-ui/commit/046d18637))
- **maz-ui:** Typescript support improvements for directives ([320436e4d](https://github.com/LouisMazel/maz-ui/commit/320436e4d))
- **@maz-ui/icons:** Improve typescript support with vite-svg-loader ([4165c44d1](https://github.com/LouisMazel/maz-ui/commit/4165c44d1))
- **@maz-ui/translations:** Improve locale messages lazy loading ([daae8c871](https://github.com/LouisMazel/maz-ui/commit/daae8c871))

### 📖 Documentation

- **docs:** @maz-ui/nuxt - new documentation ([275746bcc](https://github.com/LouisMazel/maz-ui/commit/275746bcc))
- **docs:** Rewrite getting started page ([1a9a3f8c4](https://github.com/LouisMazel/maz-ui/commit/1a9a3f8c4))
- **docs:** Add documentation about resolvers ([f3ed70232](https://github.com/LouisMazel/maz-ui/commit/f3ed70232))
- **docs:** Modules and components organization + add new documentation pages for utility modules ([9191b6d7b](https://github.com/LouisMazel/maz-ui/commit/9191b6d7b))
- **docs:** Improve vue, nuxt and migration documentations ([6511995fa](https://github.com/LouisMazel/maz-ui/commit/6511995fa))
- **@maz-ui/translations:** Add documentation into type definitions ([63e98f2e9](https://github.com/LouisMazel/maz-ui/commit/63e98f2e9))
- **docs:** Improve documentation about plugins and directives ([3685003db](https://github.com/LouisMazel/maz-ui/commit/3685003db))
- **docs:** Improve documentation of useFormValidator ([091c5c389](https://github.com/LouisMazel/maz-ui/commit/091c5c389))
- **docs:** Tooltip - how to change tooltip position with modifier ([79049b488](https://github.com/LouisMazel/maz-ui/commit/79049b488))
- **docs:** Enhance use-form-validator documentation with async validation examples ([942d152ba](https://github.com/LouisMazel/maz-ui/commit/942d152ba))
- **docs:** Add documentation about translations ([9789765cb](https://github.com/LouisMazel/maz-ui/commit/9789765cb))
- **docs:** Update migration guide v3 to v4 ([2af761a28](https://github.com/LouisMazel/maz-ui/commit/2af761a28))
- **docs:** @maz-ui/nuxt - new documentation ([47ebb0a99](https://github.com/LouisMazel/maz-ui/commit/47ebb0a99))
- **docs:** Rewrite getting started page ([18809dcd9](https://github.com/LouisMazel/maz-ui/commit/18809dcd9))
- **docs:** Add documentation about resolvers ([bef76e9ea](https://github.com/LouisMazel/maz-ui/commit/bef76e9ea))
- **docs:** Modules and components organization + add new documentation pages for utility modules ([2d2fa251b](https://github.com/LouisMazel/maz-ui/commit/2d2fa251b))
- **docs:** Improve vue, nuxt and migration documentations ([7fc610a84](https://github.com/LouisMazel/maz-ui/commit/7fc610a84))
- **@maz-ui/translations:** Add documentation into type definitions ([b1a2c08f7](https://github.com/LouisMazel/maz-ui/commit/b1a2c08f7))
- **docs:** Improve documentation about plugins and directives ([25a2af75c](https://github.com/LouisMazel/maz-ui/commit/25a2af75c))
- **docs:** Improve documentation of useFormValidator ([2908ea789](https://github.com/LouisMazel/maz-ui/commit/2908ea789))
- **docs:** Tooltip - how to change tooltip position with modifier ([2ddb23679](https://github.com/LouisMazel/maz-ui/commit/2ddb23679))
- **docs:** Enhance use-form-validator documentation with async validation examples ([dcc17c7b0](https://github.com/LouisMazel/maz-ui/commit/dcc17c7b0))
- **docs:** Add documentation about translations ([301163f92](https://github.com/LouisMazel/maz-ui/commit/301163f92))
- **docs:** Update migration guide v3 to v4 ([511f9fe7b](https://github.com/LouisMazel/maz-ui/commit/511f9fe7b))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.0.0-beta.14...v4.0.0-beta.15

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.0.0-beta.14...v4.0.0-beta.15)

### 📖 Documentation

- **docs:** Update migration guide v3 to v4 ([2af761a28](https://github.com/LouisMazel/maz-ui/commit/2af761a28))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.0.0-beta.13...v4.0.0-beta.14

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.0.0-beta.13...v4.0.0-beta.14)

**Note:** No relevant commits found

## v4.0.0-beta.12...v4.0.0-beta.13

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.0.0-beta.12...v4.0.0-beta.13)

### 🩹 Fixes

- **maz-ui:** UseFormField - improve types ([ad3d9db43](https://github.com/LouisMazel/maz-ui/commit/ad3d9db43))
- **maz-ui:** UseFormField & useFormValidator - improve types ([c5e1e91ed](https://github.com/LouisMazel/maz-ui/commit/c5e1e91ed))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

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

### 🚀 Features

- **maz-ui:** MazDialogConfirm - add option to hide default buttons ([6606917cb](https://github.com/LouisMazel/maz-ui/commit/6606917cb))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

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

### 🚀 Features

- **maz-ui:** UseFormValidator, useFormField - Type improvements and performance optimizations ([f0ef47ebe](https://github.com/LouisMazel/maz-ui/commit/f0ef47ebe))
- **maz-ui:** MazBtn, MazCheckbox, MazInput, MazRadio, MazSwitch - improve UX when focused and disable style apply within fieldset disable ([be6a80cc0](https://github.com/LouisMazel/maz-ui/commit/be6a80cc0))
- **maz-ui:** UseDisplayNames - improve cache to avoid memory leaks ([488f05d42](https://github.com/LouisMazel/maz-ui/commit/488f05d42))
- **maz-ui:** MazPopover - improve popover position placement and animations ([69853d82e](https://github.com/LouisMazel/maz-ui/commit/69853d82e))
- **vue-app:** Add test code ([d1ed20be5](https://github.com/LouisMazel/maz-ui/commit/d1ed20be5))
- **maz-ui:** Add vite/client types into tsconfig ([5e729c42b](https://github.com/LouisMazel/maz-ui/commit/5e729c42b))
- **@maz-ui/utils:** Add new ts helpers to infer generic component type ([08991733a](https://github.com/LouisMazel/maz-ui/commit/08991733a))
- **maz-ui:** UseFormValidator, useFormField - Type improvements and performance optimizations ([26e1c7b10](https://github.com/LouisMazel/maz-ui/commit/26e1c7b10))
- **maz-ui:** MazBtn, MazCheckbox, MazInput, MazRadio, MazSwitch - improve UX when focused and disable style apply within fieldset disable ([98d415cc7](https://github.com/LouisMazel/maz-ui/commit/98d415cc7))
- **maz-ui:** UseDisplayNames - improve cache to avoid memory leaks ([68fdcbf60](https://github.com/LouisMazel/maz-ui/commit/68fdcbf60))
- **maz-ui:** MazPopover - improve popover position placement and animations ([fb9d89cfc](https://github.com/LouisMazel/maz-ui/commit/fb9d89cfc))
- **vue-app:** Add test code ([27344c3b3](https://github.com/LouisMazel/maz-ui/commit/27344c3b3))
- **maz-ui:** Add vite/client types into tsconfig ([f93eb4045](https://github.com/LouisMazel/maz-ui/commit/f93eb4045))
- **@maz-ui/utils:** Add new ts helpers to infer generic component type ([53a8b32a2](https://github.com/LouisMazel/maz-ui/commit/53a8b32a2))
- **maz-ui:** Rename MazDialogPromise component to MazDialogConfirm and add more button options ([3e0f76de7](https://github.com/LouisMazel/maz-ui/commit/3e0f76de7))
- **maz-ui:** MazInput - add loading state component with spinner support ([ec4e0cfef](https://github.com/LouisMazel/maz-ui/commit/ec4e0cfef))
- **@maz-ui/translations:** Load intial locale and fallback locale synchronously ([ccff5df7d](https://github.com/LouisMazel/maz-ui/commit/ccff5df7d))

### 🔥 Performance

- **maz-ui:** Toast uses passive event to improve perf ([c8420c152](https://github.com/LouisMazel/maz-ui/commit/c8420c152))
- **maz-ui:** VTooltip - use element reference and do not recreate tooltip on update ([602cbe2a8](https://github.com/LouisMazel/maz-ui/commit/602cbe2a8))
- **maz-ui:** Toast uses passive event to improve perf ([8bd22a1b6](https://github.com/LouisMazel/maz-ui/commit/8bd22a1b6))
- **maz-ui:** VTooltip - use element reference and do not recreate tooltip on update ([7f96b720f](https://github.com/LouisMazel/maz-ui/commit/7f96b720f))

### 🩹 Fixes

- **@maz-ui/icons:** Export svg files correctly ([757867b02](https://github.com/LouisMazel/maz-ui/commit/757867b02))
- **@maz-ui/nuxt:** Do not load translation plugin asynchronously ([65d2fdef0](https://github.com/LouisMazel/maz-ui/commit/65d2fdef0))
- **@maz-ui/icons:** Export svg files correctly ([c84ad5c32](https://github.com/LouisMazel/maz-ui/commit/c84ad5c32))
- **@maz-ui/nuxt:** Do not load translation plugin asynchronously ([af2c96756](https://github.com/LouisMazel/maz-ui/commit/af2c96756))

### 💅 Refactors

- **@maz-ui/translations:** Improve locale messages lazy loading ([4a4e16d6c](https://github.com/LouisMazel/maz-ui/commit/4a4e16d6c))

### 📖 Documentation

- **docs:** Improve documentation of useFormValidator ([073cc49bb](https://github.com/LouisMazel/maz-ui/commit/073cc49bb))
- **docs:** Tooltip - how to change tooltip position with modifier ([c4de40f24](https://github.com/LouisMazel/maz-ui/commit/c4de40f24))
- **docs:** Improve documentation of useFormValidator ([091c5c389](https://github.com/LouisMazel/maz-ui/commit/091c5c389))
- **docs:** Tooltip - how to change tooltip position with modifier ([79049b488](https://github.com/LouisMazel/maz-ui/commit/79049b488))
- **docs:** Enhance use-form-validator documentation with async validation examples ([942d152ba](https://github.com/LouisMazel/maz-ui/commit/942d152ba))
- **docs:** Add documentation about translations ([9789765cb](https://github.com/LouisMazel/maz-ui/commit/9789765cb))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.0.0-beta.5...v4.0.0-beta.6

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.0.0-beta.5...v4.0.0-beta.6)

### 🚀 Features

- **maz-ui:** UseFormValidator, useFormField - Type improvements and performance optimizations ([f0ef47ebe](https://github.com/LouisMazel/maz-ui/commit/f0ef47ebe))
- **maz-ui:** MazBtn, MazCheckbox, MazInput, MazRadio, MazSwitch - improve UX when focused and disable style apply within fieldset disable ([be6a80cc0](https://github.com/LouisMazel/maz-ui/commit/be6a80cc0))
- **maz-ui:** UseDisplayNames - improve cache to avoid memory leaks ([488f05d42](https://github.com/LouisMazel/maz-ui/commit/488f05d42))
- **maz-ui:** MazPopover - improve popover position placement and animations ([69853d82e](https://github.com/LouisMazel/maz-ui/commit/69853d82e))
- **vue-app:** Add test code ([d1ed20be5](https://github.com/LouisMazel/maz-ui/commit/d1ed20be5))
- **maz-ui:** Add vite/client types into tsconfig ([5e729c42b](https://github.com/LouisMazel/maz-ui/commit/5e729c42b))
- **@maz-ui/utils:** Add new ts helpers to infer generic component type ([08991733a](https://github.com/LouisMazel/maz-ui/commit/08991733a))

### 🔥 Performance

- **maz-ui:** Toast uses passive event to improve perf ([c8420c152](https://github.com/LouisMazel/maz-ui/commit/c8420c152))
- **maz-ui:** VTooltip - use element reference and do not recreate tooltip on update ([602cbe2a8](https://github.com/LouisMazel/maz-ui/commit/602cbe2a8))

### 🩹 Fixes

- **@maz-ui/icons:** Export svg files correctly ([757867b02](https://github.com/LouisMazel/maz-ui/commit/757867b02))
- **@maz-ui/nuxt:** Do not load translation plugin asynchronously ([65d2fdef0](https://github.com/LouisMazel/maz-ui/commit/65d2fdef0))

### 📖 Documentation

- **docs:** Improve documentation of useFormValidator ([073cc49bb](https://github.com/LouisMazel/maz-ui/commit/073cc49bb))
- **docs:** Tooltip - how to change tooltip position with modifier ([c4de40f24](https://github.com/LouisMazel/maz-ui/commit/c4de40f24))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## [4.0.0-beta.5](https://github.com/LouisMazel/maz-ui/compare/v4.0.0-beta.4...v4.0.0-beta.5) (2025-07-10)

### Bug Fixes

- **maz-ui:** utilities export path ([d31aee3](https://github.com/LouisMazel/maz-ui/commit/d31aee3ea6d466de41ba1fbbcdb2cd39dbc6fcc2))

## [4.0.0-beta.4](https://github.com/LouisMazel/maz-ui/compare/v4.0.0-beta.3...v4.0.0-beta.4) (2025-07-10)

### Bug Fixes

- **@maz-ui/themes:** force dark or light mode with colorMode config ([6b333d2](https://github.com/LouisMazel/maz-ui/commit/6b333d206b0340828e621e52047cb92362641e44))

### Features

- **maz-ui:** MazDropdown, Mazpopover - new trigger mode 'adaptive' for desktop and mobile ([2ed51aa](https://github.com/LouisMazel/maz-ui/commit/2ed51aaa9b2853a0eab0b5ca77b5e0f786e1a74b))

## 4.0.0-beta.3 (2025-07-10)

**Note:** Version bump only

## 4.0.0-beta.2 (2025-07-09)

**Note:** Version bump only

## 4.0.0-beta.1 (2025-07-09)

**Note:** Version bump only

## 4.0.0-beta.0 (2025-07-09)

### ✨ Features

#### 🧱 New packages

- [`@maz-ui/icons`](https://github.com/LouisMazel/maz-ui/commit/9e3955d) – Export SVG and Vue component icons
- [`@maz-ui/themes`](https://github.com/LouisMazel/maz-ui/commit/a6ce6e6) – Manage themes in Vue/Nuxt projects
- [`@maz-ui/translations`](https://github.com/LouisMazel/maz-ui/commit/f8c2518) – Translation system for Maz-UI
- [`@maz-ui/eslint-config`](https://github.com/LouisMazel/maz-ui/commit/d975107) – Shareable ESLint config
- [`@maz-ui/nuxt`](https://github.com/LouisMazel/maz-ui/commit/d8e4dd4) – Nuxt integration of Maz-UI

#### 🧩 New components

- [`MazPopover`](https://github.com/LouisMazel/maz-ui/commit/22d61d0) – Floating overlay system
- [`MazSelectCountry`](https://github.com/LouisMazel/maz-ui/commit/97fedf7) – Country/language selector
- [`MazDropzone`](https://github.com/LouisMazel/maz-ui/commit/cfabd9b) – Rewritten upload zone ⚠️ **BREAKING**

#### 🎨 Enhancements

- [`MazSlider`](https://github.com/LouisMazel/maz-ui/commit/9becb79) – Add `step` option
- [`MazDropdown`](https://github.com/LouisMazel/maz-ui/commit/c3b324e) – Now uses popover
- [`MazSelect`](https://github.com/LouisMazel/maz-ui/commit/4bf8d74) – Now uses popover
- [`MazGallery`](https://github.com/LouisMazel/maz-ui/commit/b1a37ee) – Background color prop
- [`MazInputPhoneNumber`](https://github.com/LouisMazel/maz-ui/commit/754d167) – Formatted value in input
- [`MazUi plugin`](https://github.com/LouisMazel/maz-ui/commit/68c43f6) – Apply themes and translations
- [`Toast plugin`](https://github.com/LouisMazel/maz-ui/commit/d7617bd) – Improved UX ⚠️ **BREAKING**
- [`Theme manager`](https://github.com/LouisMazel/maz-ui/commit/bc23c6a) – Centralized theming
- [`Obsidian theme`](https://github.com/LouisMazel/maz-ui/commit/ffa6421) – Added new preset
- [`MazLink`](https://github.com/LouisMazel/maz-ui/commit/507ca66) – Can now be a `<button>`

---

### 💅 Refactors

- [`MazBtn`, `MazBadge`](https://github.com/LouisMazel/maz-ui/commit/5de3baf) – `outline` → `outlined`
- [`MazInput`](https://github.com/LouisMazel/maz-ui/commit/0c979ef) – Full UI/UX overhaul ⚠️ **BREAKING**
- [`MazPicker`](https://github.com/LouisMazel/maz-ui/commit/26b8272) – UI/UX improvements
- [`Toaster`](https://github.com/LouisMazel/maz-ui/commit/4838600) – Renamed to `toast`

---

### 📝 Documentation

- [`Nuxt module`](https://github.com/LouisMazel/maz-ui/commit/275746b) – Initial docs
- [`Resolvers`](https://github.com/LouisMazel/maz-ui/commit/f3ed702) – Usage examples
- [`Migration guide`](https://github.com/LouisMazel/maz-ui/commit/4583d85) – v4 upgrade path
- [`Getting Started`](https://github.com/LouisMazel/maz-ui/commit/1a9a3f8) – Full rewrite

---

### ⚠️ Breaking Changes Summary

- [`MazDropzone`](https://github.com/LouisMazel/maz-ui/commit/cfabd9b) – Completely rewritten with no external deps
- [`MazInput`](https://github.com/LouisMazel/maz-ui/commit/0c979ef) – Major UI/UX overhaul
- [`Toast`](https://github.com/LouisMazel/maz-ui/commit/d7617bd) – Renamed and reworked

## v3.50.0...v3.50.1

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v3.50.0...v3.50.1)

### 🩹 Fixes

- **maz-ui:** MazPicker - js errors while lazy loading of children components ([7a75f72f4](https://github.com/LouisMazel/maz-ui/commit/7a75f72f4))

### 💅 Refactors

- **docs:** Move MazChart into data section ([5d84d77a3](https://github.com/LouisMazel/maz-ui/commit/5d84d77a3))

### 🏡 Chore

- **docs:** Improve error handling ([3d25123a9](https://github.com/LouisMazel/maz-ui/commit/3d25123a9))
- **docs:** Improve deployment - can be deployed outside from github actions ([559971162](https://github.com/LouisMazel/maz-ui/commit/559971162))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v3.49.3...v3.50.0

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v3.49.3...v3.50.0)

### 🚀 Enhancements

- **maz-ui:** MazAnimatedCounter - add an option to replay or not the animation when the component is visible again ([6b392802a](https://github.com/LouisMazel/maz-ui/commit/6b392802a))
- **maz-ui:** MazAnimatedText - add an option to replay or not the animation when the component is visible again ([a293456d4](https://github.com/LouisMazel/maz-ui/commit/a293456d4))
- **maz-ui:** MazAnimatedElement - add an option to replay or not the animation when the component is visible again ([2f2b27a2b](https://github.com/LouisMazel/maz-ui/commit/2f2b27a2b))
- **maz-ui:** MazCircularProgressBar - add an option to replay or not the animation when the component is visible again ([345b9c7bc](https://github.com/LouisMazel/maz-ui/commit/345b9c7bc))

### 🩹 Fixes

- **maz-ui:** MazSlider - remove warning log when component is not visible ([912c2b4f0](https://github.com/LouisMazel/maz-ui/commit/912c2b4f0))

### 💅 Refactors

- **docs:** Add screenshot of demonstrations for mobile and tablet ([87327704c](https://github.com/LouisMazel/maz-ui/commit/87327704c))
- **maz-ui:** MazTable - use inputSize for pagination button to fit with input size ([b5701b0cd](https://github.com/LouisMazel/maz-ui/commit/b5701b0cd))

### 🏡 Chore

- **deps:** Upgrade dependencies ([f5899b67c](https://github.com/LouisMazel/maz-ui/commit/f5899b67c))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v3.49.2...v3.49.3

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v3.49.2...v3.49.3)

### 🩹 Fixes

- **maz-ui:** Add hash to css files to avoid overriding ([09e7a35a8](https://github.com/LouisMazel/maz-ui/commit/09e7a35a8))

### 📖 Documentation

- Update README ([0a50bf1f8](https://github.com/LouisMazel/maz-ui/commit/0a50bf1f8))

### 🏡 Chore

- **deps:** Upgrade dependencies ([bb218e371](https://github.com/LouisMazel/maz-ui/commit/bb218e371))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v3.49.1...v3.49.2

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v3.49.1...v3.49.2)

### 💅 Refactors

- **maz-ui:** MazAnimateCounter - make it SSR friendly ([6187cc2b0](https://github.com/LouisMazel/maz-ui/commit/6187cc2b0))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v3.49.0...v3.49.1

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v3.49.0...v3.49.1)

### 🩹 Fixes

- **maz-ui:** MazAnimateCounter - animation on mobile browsers ([984ec3731](https://github.com/LouisMazel/maz-ui/commit/984ec3731))

### 📖 Documentation

- Add demonstration page on home page ([4aeb5ca58](https://github.com/LouisMazel/maz-ui/commit/4aeb5ca58))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v3.48.3...v3.49.0

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v3.48.3...v3.49.0)

### 🚀 Enhancements

- **maz-ui:** MazCheckList - add search-function option to replace the default search function ([053b3a1d8](https://github.com/LouisMazel/maz-ui/commit/053b3a1d8))
- **maz-ui:** MazSelect - add search-function option to replace the default search function ([32aa42d81](https://github.com/LouisMazel/maz-ui/commit/32aa42d81))
- **maz-ui:** MazAnimatedElement: new component to animated elements ([e26e2e214](https://github.com/LouisMazel/maz-ui/commit/e26e2e214))
- **maz-ui:** MazAnimatedText: new component to animated text ([7878ce9ad](https://github.com/LouisMazel/maz-ui/commit/7878ce9ad))
- **maz-ui:** MazAnimatedCounter - add delay option to run the animation ([b274ff63b](https://github.com/LouisMazel/maz-ui/commit/b274ff63b))

### 💅 Refactors

- **nuxt-module:** Add import prefix to avoid conflicts with other libs or existing modules ([d37120bdc](https://github.com/LouisMazel/maz-ui/commit/d37120bdc))
- **maz-ui:** Theme - change the contrast color (used by text) of success color to improve contrast ratio ([97708bd76](https://github.com/LouisMazel/maz-ui/commit/97708bd76))
- **maz-ui:** MazBtn - remove the default font-weight on button text ([f166d2d98](https://github.com/LouisMazel/maz-ui/commit/f166d2d98))

### 📖 Documentation

- Documentation improvement of @mazui/cli ([e513cbda7](https://github.com/LouisMazel/maz-ui/commit/e513cbda7))
- New hero section of maz-ui documentation ([6edd6669c](https://github.com/LouisMazel/maz-ui/commit/6edd6669c))

### ✅ Tests

- **maz-ui:** MazSelect - fix search tests ([c4a3acfd2](https://github.com/LouisMazel/maz-ui/commit/c4a3acfd2))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v3.48.2...v3.48.3

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v3.48.2...v3.48.3)

### 🩹 Fixes

- **maz-ui:** MazDialog - add padding to bottom when no footer ([1a774556a](https://github.com/LouisMazel/maz-ui/commit/1a774556a))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v3.48.1-beta.1...v3.48.2

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v3.48.1-beta.1...v3.48.2)

### 🩹 Fixes

- **maz-ui:** MazPhoneNumberInput - generate type definition file ([bab1b0139](https://github.com/LouisMazel/maz-ui/commit/bab1b0139))

### 🏡 Chore

- Improve changelogen script ([2d7bb4b98](https://github.com/LouisMazel/maz-ui/commit/2d7bb4b98))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v3.48.1-beta.1...v3.48.1

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v3.48.1-beta.1...v3.48.1)

### 🏡 Chore

- Improve changelogen script ([2d7bb4b98](https://github.com/LouisMazel/maz-ui/commit/2d7bb4b98))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v3.48.0...v3.48.1-beta.1

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v3.48.0...v3.48.1-beta.1)

### 🩹 Fixes

- **docs:** MazChecklist documentation page ([b24e9b422](https://github.com/LouisMazel/maz-ui/commit/b24e9b422))
- **maz-ui:** Rename tailwind CSS variables to avoid conflicts with other libraries also using tailwind ([fc313a386](https://github.com/LouisMazel/maz-ui/commit/fc313a386))

### 💅 Refactors

- **maz-ui:** UseLanguageDisplayNames - improve performances ([8b7a815b0](https://github.com/LouisMazel/maz-ui/commit/8b7a815b0))

### 🏡 Chore

- **deps:** Upgrade dependencies ([bb411ff26](https://github.com/LouisMazel/maz-ui/commit/bb411ff26))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v3.47.1...v3.48.0

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v3.47.1...v3.48.0)

### 🚀 Enhancements

- **maz-ui:** Add new CSS variables - maz-bg-color-dark-dark, maz-bg-color-dark-darker, maz-bg-surface-400-dark and maz-bg-color-dark-darker ([a6b653042](https://github.com/LouisMazel/maz-ui/commit/a6b653042))
- **docs:** Add new sections for populare and latest components and module ([5337d336d](https://github.com/LouisMazel/maz-ui/commit/5337d336d))
- **maz-ui:** MazInput - add new options: topLabel (label above the input) and assistiveText (text below the input) ([9ac994c75](https://github.com/LouisMazel/maz-ui/commit/9ac994c75))
- **maz-ui:** MazTextarea - add new prop options: padding (bool), transparent, border (bool), roundedSize. add slots: label and append (with appendJustify props) ([986dcf5d9](https://github.com/LouisMazel/maz-ui/commit/986dcf5d9))
- **maz-ui:** MazTextarea - make it a generic component ([54669c454](https://github.com/LouisMazel/maz-ui/commit/54669c454))
- **maz-ui:** VToolip - add offset option ([50fd5dc34](https://github.com/LouisMazel/maz-ui/commit/50fd5dc34))
- **maz-ui:** UseFormValidator - expose the onBlur method ([cc66cffbd](https://github.com/LouisMazel/maz-ui/commit/cc66cffbd))
- **maz-ui:** Styles - can disable reset CSS ([#1180](https://github.com/LouisMazel/maz-ui/pull/1180))

### 🩹 Fixes

- **maz-ui:** MazDialogPromise - cancelText and confirmText display by default in the button if provided ([1b6c09289](https://github.com/LouisMazel/maz-ui/commit/1b6c09289))
- **maz-ui:** UseFormValidator - not required property in partial model in the schema ([69b42dae1](https://github.com/LouisMazel/maz-ui/commit/69b42dae1))
- **maz-ui:** MazPhoneNumberInput - the phone number should be displayed on mount ([10ec4a6e1](https://github.com/LouisMazel/maz-ui/commit/10ec4a6e1))
- **maz-ui:** MazPhoneNumberInput - country switching and formatting number ([65e131836](https://github.com/LouisMazel/maz-ui/commit/65e131836))
- **maz-ui:** MazPhoneNumberInput - fix some errors with formatted phone numbers ([2c51fee59](https://github.com/LouisMazel/maz-ui/commit/2c51fee59))
- **maz-ui:** MazPhoneNumberInput - fix some errors with formatted phone numbers ([79a81c02d](https://github.com/LouisMazel/maz-ui/commit/79a81c02d))
- **maz-ui:** Typescript issue with generate tailwind config ([b71c7496d](https://github.com/LouisMazel/maz-ui/commit/b71c7496d))
- **maz-ui:** MazDialog - add padding on the bottom to the content when no footer ([edd3113d5](https://github.com/LouisMazel/maz-ui/commit/edd3113d5))

### 💅 Refactors

- **maz-ui:** V-fullscreen-img - improve animation behavior and UX ([81c9596b5](https://github.com/LouisMazel/maz-ui/commit/81c9596b5))
- **maz-ui:** MazTable - make it a generic component (TS) ([276cf7fbc](https://github.com/LouisMazel/maz-ui/commit/276cf7fbc))
- **maz-ui:** Toaster - use primary color for message toast for the progress bar ([9074b70a1](https://github.com/LouisMazel/maz-ui/commit/9074b70a1))
- **maz-ui:** MazLink - href is undefined by default ([fe3be6bba](https://github.com/LouisMazel/maz-ui/commit/fe3be6bba))
- **maz-ui:** MazTable - add data row into the actions slot ([cef169c8a](https://github.com/LouisMazel/maz-ui/commit/cef169c8a))
- **maz-ui:** UseFormValidator - TS improvements: a non required key in model should not required in input schema ([c146c100c](https://github.com/LouisMazel/maz-ui/commit/c146c100c))
- **maz-ui:** MazSelect - not stop enter key event (to submit form) ([3c9e276ca](https://github.com/LouisMazel/maz-ui/commit/3c9e276ca))
- **maz-ui:** MazChecklist - item slot share all item payload ([a2a9e0bd6](https://github.com/LouisMazel/maz-ui/commit/a2a9e0bd6))
- **maz-ui:** MazDropdown - add dropdownIcon prop to replace the icon ([993c27870](https://github.com/LouisMazel/maz-ui/commit/993c27870))
- **maz-ui:** MazDropdown - add dropdownIconAnimation to disable the icon animation on open ([e4354e54c](https://github.com/LouisMazel/maz-ui/commit/e4354e54c))
- **maz-ui:** Reduce hydration warnings from Nuxt (use CSS variables instead of v-bind in style) ([9fc1f556f](https://github.com/LouisMazel/maz-ui/commit/9fc1f556f))
- **maz-ui:** MazTable - remove truncate prop option and add scrollable option ([117a4390a](https://github.com/LouisMazel/maz-ui/commit/117a4390a))
- **maz-ui:** MazBtn - use space-between, space-around and space-evenly instead of between, around, evenly for justify options ([6e1782da2](https://github.com/LouisMazel/maz-ui/commit/6e1782da2))
- **maz-ui:** MazBtn, MazAvatar, MazBadge, MazInput, MazTable: CSS - not apply a border radius to 0 when rounded-size is none to let the dev set his own border-radius without important ([5a330786e](https://github.com/LouisMazel/maz-ui/commit/5a330786e))
- **maz-ui:** UseLanguageDisplayNames - add all languages codes (BCP 47 & ISO 639 1) ad delete getAllPossibleLanguages ([151f3fd49](https://github.com/LouisMazel/maz-ui/commit/151f3fd49))
- **maz-ui:** MazCircularProgressBar - Add options to control the auto-color states ([14f1fe2f9](https://github.com/LouisMazel/maz-ui/commit/14f1fe2f9))
- **maz-ui:** VClosable - improve excluded element dectection ([36af1ed32](https://github.com/LouisMazel/maz-ui/commit/36af1ed32))
- **maz-ui:** MazBackdrop - improve behavior and UX for MazDialog, MarDrawer and MazBottomSheet ([84f7a1cab](https://github.com/LouisMazel/maz-ui/commit/84f7a1cab))

### 🏡 Chore

- **docs:** Linter parsing ([77d4e9d1e](https://github.com/LouisMazel/maz-ui/commit/77d4e9d1e))
- Linters parsing ([3f863cfa9](https://github.com/LouisMazel/maz-ui/commit/3f863cfa9))
- **maz-ui:** Remove useless async functions ([4043d9db4](https://github.com/LouisMazel/maz-ui/commit/4043d9db4))
- **deps:** Upgrade dependencies ([7d246fd6a](https://github.com/LouisMazel/maz-ui/commit/7d246fd6a))

### 🎨 Styles

- **maz-ui:** MazInputTags - tags button sizes ([bdee7f93f](https://github.com/LouisMazel/maz-ui/commit/bdee7f93f))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v3.47.0...v3.47.1

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v3.47.0...v3.47.1)

### 🩹 Fixes

- **docs:** UseIdleTimeout - fix JS errors ([e3c49ecaa](https://github.com/LouisMazel/maz-ui/commit/e3c49ecaa))
- **maz-ui:** MazDialogPromise - change button texts with options data.cancelText and data.confirmText ([13c26be37](https://github.com/LouisMazel/maz-ui/commit/13c26be37))

### 💅 Refactors

- **maz-ui:** MazLazyImg x MazAvatar - add bg color light when the img is in error ([28dbec3e4](https://github.com/LouisMazel/maz-ui/commit/28dbec3e4))
- **maz-ui:** MazSpinner - the default color is now 'theme' ([7132b6ffc](https://github.com/LouisMazel/maz-ui/commit/7132b6ffc))
- **maz-ui:** MazFullscreenLoader uses Teleport now (to body by default) ([e3335383f](https://github.com/LouisMazel/maz-ui/commit/e3335383f))

### 🏡 Chore

- Update changelog ([7e9b06605](https://github.com/LouisMazel/maz-ui/commit/7e9b06605))
- **deps:** Upgrade dependencies ([47a09d01a](https://github.com/LouisMazel/maz-ui/commit/47a09d01a))

### ✅ Tests

- **maz-ui:** Idle-timeout - fix ([cfa2ffe36](https://github.com/LouisMazel/maz-ui/commit/cfa2ffe36))
- **maz-ui:** MazDialogPromise - add more tests ([7b3ca68b4](https://github.com/LouisMazel/maz-ui/commit/7b3ca68b4))

### ❤️ Contributors

- Mazel <mazuel.loic@gmail.com>
- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v3.46.0...v3.47.0

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v3.46.0...v3.47.0)

### 🚀 Enhancements

- **maz-ui:** MazAvatar - add loading option to choose for SSR compatibilty ([8269acd01](https://github.com/LouisMazel/maz-ui/commit/8269acd01))
- **maz-ui:** MazDropdown - add options to apply class and style to menu panel ([866c3c502](https://github.com/LouisMazel/maz-ui/commit/866c3c502))
- **maz-ui:** MazDropdown - add block options ([fab52bf74](https://github.com/LouisMazel/maz-ui/commit/fab52bf74))
- **maz-ui:** MazTable - add translation prop, choose the rounded size of elements and size on search input components ([38c52b013](https://github.com/LouisMazel/maz-ui/commit/38c52b013))
- **maz-ui:** MazBtn - add justify options to choose how elements in button are aligned ([cbeb8d900](https://github.com/LouisMazel/maz-ui/commit/cbeb8d900))
- **maz-ui:** MazCheckList - new component ([fd935945c](https://github.com/LouisMazel/maz-ui/commit/fd935945c))
- **maz-ui:** UseLanguageDisplayNames - new composable get and manage languages ([77adc06a2](https://github.com/LouisMazel/maz-ui/commit/77adc06a2))

### 🩹 Fixes

- **maz-ui:** UseFormValidator - watch new values in schema ([fa2e85228](https://github.com/LouisMazel/maz-ui/commit/fa2e85228))

### 💅 Refactors

- **maz-ui:** MazDropdown - menu item by inherits MazLink props ([842e7b771](https://github.com/LouisMazel/maz-ui/commit/842e7b771))
- **maz-ui:** Use useId composable to generate component ids ([5c9b4d25a](https://github.com/LouisMazel/maz-ui/commit/5c9b4d25a))
- **maz-ui:** MazPhoneNumberInput - use flag from flagcdn and add possibility to disable auto-format ([b448a9dd5](https://github.com/LouisMazel/maz-ui/commit/b448a9dd5))
- **maz-ui:** MazBtn - add size ton icons, clean DOM and remove content-class prop ([b8b43a65d](https://github.com/LouisMazel/maz-ui/commit/b8b43a65d))
- **maz-ui:** MazCheckbox - add theme color ([96e8f5d7d](https://github.com/LouisMazel/maz-ui/commit/96e8f5d7d))
- **maz-ui:** MazSwitch - add theme color ([aa6485b1b](https://github.com/LouisMazel/maz-ui/commit/aa6485b1b))
- **maz-ui:** MazIcon - clean comments ([740eecac4](https://github.com/LouisMazel/maz-ui/commit/740eecac4))
- **maz-ui:** MazInputTags - display trash icon with MazBtn ([b0af9a476](https://github.com/LouisMazel/maz-ui/commit/b0af9a476))
- **docs:** Use v-show instead v-show ComponentDemo to index code part ([7be6e36f5](https://github.com/LouisMazel/maz-ui/commit/7be6e36f5))
- **nuxt-module:** Enable all features by default ([968bcfef4](https://github.com/LouisMazel/maz-ui/commit/968bcfef4))
- **maz-ui:** MazBtn - use min-height instead height to set the minimal height ([a0c0bdb17](https://github.com/LouisMazel/maz-ui/commit/a0c0bdb17))
- **maz-ui:** MazDialog - reduce size of the close button ([ddd7f0861](https://github.com/LouisMazel/maz-ui/commit/ddd7f0861))
- **maz-ui:** MazDialogPromise - by default, the reject button throw an new Error('cancel') ([ff4bd8de9](https://github.com/LouisMazel/maz-ui/commit/ff4bd8de9))

### 📖 Documentation

- **docs:** MazBtn - add exemple with icon custom component ([2ebe1b821](https://github.com/LouisMazel/maz-ui/commit/2ebe1b821))

### 🏡 Chore

- Pre-release script improvements ([ad26d9975](https://github.com/LouisMazel/maz-ui/commit/ad26d9975))
- **root:** Clean Makefile ([fd9e413ea](https://github.com/LouisMazel/maz-ui/commit/fd9e413ea))

### ✅ Tests

- **maz-ui:** Improve tests for MazBtn and MazTable ([c904e1fb4](https://github.com/LouisMazel/maz-ui/commit/c904e1fb4))

### 🎨 Styles

- **maz-ui:** MazSwitch - improve UX and UI ([3814a782b](https://github.com/LouisMazel/maz-ui/commit/3814a782b))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v3.46.1-beta.6...v3.47.0

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v3.46.1-beta.6...v3.47.0)

## v3.45.6...v3.46.0

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v3.45.6...v3.46.0)

### 🚀 Enhancements

- **maz-ui:** Add new dialog plugin to display dialog modals programmatically ([88b860391](https://github.com/LouisMazel/maz-ui/commit/88b860391))

### 🩹 Fixes

- **maz-ui:** MazPhoneNumberInput - auto-fill ([9533d0f19](https://github.com/LouisMazel/maz-ui/commit/9533d0f19))

### 🏡 Chore

- **deps:** Upgrade dependencies ([b6f7124fb](https://github.com/LouisMazel/maz-ui/commit/b6f7124fb))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v3.45.5...v3.45.6

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v3.45.5...v3.45.6)

### 🚀 Enhancements

- **maz-ui:** MazPhoneNumberInput - add search-threshold prop option to adjust search results ([6bfcaa938](https://github.com/LouisMazel/maz-ui/commit/6bfcaa938))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v3.45.4...v3.45.5

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v3.45.4...v3.45.5)

### 🚀 Enhancements

- **maz-ui:** MazSelect - add search-threshold prop option to adjust search results ([293f28151](https://github.com/LouisMazel/maz-ui/commit/293f28151))

### 🩹 Fixes

- **docs:** UseSwipe - correct type of element ([aa85ff58d](https://github.com/LouisMazel/maz-ui/commit/aa85ff58d))

### 🏡 Chore

- **deps:** Upgrade dependencies and exec linter ([894315066](https://github.com/LouisMazel/maz-ui/commit/894315066))

### ✅ Tests

- **maz-ui:** UseFormValidator - add tests ([9f74464c7](https://github.com/LouisMazel/maz-ui/commit/9f74464c7))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v3.45.3...v3.45.4

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v3.45.3...v3.45.4)

### 💅 Refactors

- **maz-ui:** UseSwipe - add documentation and SSR compatibility ([131dbb6fa](https://github.com/LouisMazel/maz-ui/commit/131dbb6fa))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v3.45.2...v3.45.3

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v3.45.2...v3.45.3)

### 🩹 Fixes

- **maz-ui:** MazTabsBar - current tabs init when model value is defined ([3d84bea9f](https://github.com/LouisMazel/maz-ui/commit/3d84bea9f))

### 🏡 Chore

- **deps:** Upgrade dependencies ([797d58131](https://github.com/LouisMazel/maz-ui/commit/797d58131))
- **deps:** Upgrade dependencies ([0b2490396](https://github.com/LouisMazel/maz-ui/commit/0b2490396))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v3.45.1...v3.45.2

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v3.45.1...v3.45.2)

### 🩹 Fixes

- **docs:** UseFormValidator - eager form reactivity ([f87aee488](https://github.com/LouisMazel/maz-ui/commit/f87aee488))

### 🏡 Chore

- **deps:** Fix peer dependencies supported version on valibot, unplugin-auto-import & unplugin-vue-components ([c94d9ae25](https://github.com/LouisMazel/maz-ui/commit/c94d9ae25))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v3.45.0...v3.45.1

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v3.45.0...v3.45.1)

### 🩹 Fixes

- **docs:** Add missing env var in doc deploy CI ([c61268421](https://github.com/LouisMazel/maz-ui/commit/c61268421))
- **docs:** Deploy doc with ftp ([fdef5c90e](https://github.com/LouisMazel/maz-ui/commit/fdef5c90e))

### 📖 Documentation

- **docs:** UseFormValidator - improve documentation ([58708077e](https://github.com/LouisMazel/maz-ui/commit/58708077e))

### 🏡 Chore

- **deps:** Upgrade dependencies ([fc968c71c](https://github.com/LouisMazel/maz-ui/commit/fc968c71c))

### 🎨 Styles

- **maz-ui:** MazCardSpotlight - correct inner container border radius ([baac41555](https://github.com/LouisMazel/maz-ui/commit/baac41555))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v3.44.3...v3.45.0

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v3.44.3...v3.45.0)

### 🚀 Enhancements

- **maz-ui:** UseFormValidator - composable to simplify form validation with Valibot ([9fc1725d2](https://github.com/LouisMazel/maz-ui/commit/9fc1725d2))
- **maz-ui:** UseFormValidator - improve types ([3e8c06565](https://github.com/LouisMazel/maz-ui/commit/3e8c06565))
- **maz-ui:** UseFormValidator - support no reactive schema ([bf147cf49](https://github.com/LouisMazel/maz-ui/commit/bf147cf49))
- **maz-ui:** UseFormValidator - make valibot not mandatory ([4e98945ce](https://github.com/LouisMazel/maz-ui/commit/4e98945ce))
- **maz-ui:** UseFormValidator - can use multiple forms on the same component ([cdcf27799](https://github.com/LouisMazel/maz-ui/commit/cdcf27799))
- **maz-ui:** UseFormValidator - get refs from component instance ([b8bea2730](https://github.com/LouisMazel/maz-ui/commit/b8bea2730))
- **maz-ui:** Add hint and states to all form components ([c9455a60b](https://github.com/LouisMazel/maz-ui/commit/c9455a60b))
- **maz-ui:** UseFormValidator - use watch instead of input HTML event ([ed176a965](https://github.com/LouisMazel/maz-ui/commit/ed176a965))
- **maz-ui:** UseFormValidator - add progressive mode ([826d8d739](https://github.com/LouisMazel/maz-ui/commit/826d8d739))
- **maz-ui:** Add modules resolver for unplugin-auto-import ([05059eeb9](https://github.com/LouisMazel/maz-ui/commit/05059eeb9))
- **maz-ui:** MazPicker - add transformer function option to format value displayed into input field ([656fee421](https://github.com/LouisMazel/maz-ui/commit/656fee421))

### 🩹 Fixes

- **maz-ui:** MazSelect - increase thresold of search results #1120 ([#1120](https://github.com/LouisMazel/maz-ui/issues/1120))
- **maz-ui:** MazSelect - should not select option with space key while searching #1121 ([#1121](https://github.com/LouisMazel/maz-ui/issues/1121))

### 💅 Refactors

- Linter configs ([0ee50bd5b](https://github.com/LouisMazel/maz-ui/commit/0ee50bd5b))
- **maz-ui:** UseFormValidator - reduce complexity ([01212e3f4](https://github.com/LouisMazel/maz-ui/commit/01212e3f4))

### 🏡 Chore

- **deps:** Upgrade dependencies ([1bcd4f6f7](https://github.com/LouisMazel/maz-ui/commit/1bcd4f6f7))
- **deps:** Upgrade dependencies ([2516fc63c](https://github.com/LouisMazel/maz-ui/commit/2516fc63c))

### 🎨 Styles

- **docs:** Re-design homepage ([760e7753c](https://github.com/LouisMazel/maz-ui/commit/760e7753c))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v3.44.2...v3.44.3

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v3.44.2...v3.44.3)

### 💅 Refactors

- **maz-ui:** Add reset css file ([8a02e99e5](https://github.com/LouisMazel/maz-ui/commit/8a02e99e5))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v3.44.1...v3.44.2

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v3.44.1...v3.44.2)

### 🏡 Chore

- Indicate compatibility with new v4 major ([e55f49810](https://github.com/LouisMazel/maz-ui/commit/e55f49810))

### ❤️ Contributors

- Daniel Roe ([@danielroe](http://github.com/danielroe))

## v3.44.0...v3.44.1

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v3.44.0...v3.44.1)

### 💅 Refactors

- **maz-ui:** Tailwind - enable preflight css ([da6e6fae6](https://github.com/LouisMazel/maz-ui/commit/da6e6fae6))
- **maz-ui:** Toaster - close toast when timeout is ended ([3295c74e0](https://github.com/LouisMazel/maz-ui/commit/3295c74e0))

### 🏡 Chore

- **deps:** Upgrade dependencies ([807e67237](https://github.com/LouisMazel/maz-ui/commit/807e67237))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v3.43.4...v3.44.0

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v3.43.4...v3.44.0)

### 🩹 Fixes

- **maz-ui:** MazRadioButtons - identify input with his name ([7dc57f63e](https://github.com/LouisMazel/maz-ui/commit/7dc57f63e))
- **maz-ui:** MazPhoneNumberInput - can reinitialize v-model value to null ([394f2b431](https://github.com/LouisMazel/maz-ui/commit/394f2b431))
- **maz-ui:** MazInput - import/export errors ([eb1b2c818](https://github.com/LouisMazel/maz-ui/commit/eb1b2c818))

### 💅 Refactors

- **maz-ui:** Remove reset css file ([cb71a3182](https://github.com/LouisMazel/maz-ui/commit/cb71a3182))
- **maz-ui:** MazRadioButtons - add funciton to get the option id ([189ec7850](https://github.com/LouisMazel/maz-ui/commit/189ec7850))
- **maz-ui:** MazInputTags - add tags on blur ([72aab2a0b](https://github.com/LouisMazel/maz-ui/commit/72aab2a0b))

### 🏡 Chore

- Upgrade dependencies ([a0c6928f1](https://github.com/LouisMazel/maz-ui/commit/a0c6928f1))
- Upgrade dependencies ([91532b938](https://github.com/LouisMazel/maz-ui/commit/91532b938))

### ✅ Tests

- **maz-ui:** Upgrade snapshoot ([1309c1413](https://github.com/LouisMazel/maz-ui/commit/1309c1413))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v3.43.3...v3.43.4

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v3.43.3...v3.43.4)

### 💅 Refactors

- **maz-ui:** MazPhoneNumberInput - Add possibility to choose between label or placeholder for phone number input ([#1081](https://github.com/LouisMazel/maz-ui/pull/1081))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v3.43.2...v3.43.3

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v3.43.2...v3.43.3)

### 💅 Refactors

- **maz-ui:** MazInputCode - keyboard accessibility - support ArrowLeft and ArrowRight to switch input ([506211965](https://github.com/LouisMazel/maz-ui/commit/506211965))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v3.43.1...v3.43.2

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v3.43.1...v3.43.2)

### 💅 Refactors

- **maz-ui:** MazExpandAnimation - use transition event to set overflow hidden ([7198dd9d1](https://github.com/LouisMazel/maz-ui/commit/7198dd9d1))

### 🏡 Chore

- **deps:** Remove eslint from maz-ui's dependencies ([cdde5502e](https://github.com/LouisMazel/maz-ui/commit/cdde5502e))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v3.43.0...v3.43.1

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v3.43.0...v3.43.1)

### 💅 Refactors

- **maz-ui:** MazExpandAnimation - remove the overflow hidden when open and animation is finished ([d85a35039](https://github.com/LouisMazel/maz-ui/commit/d85a35039))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v3.42.8...v3.43.0

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v3.42.8...v3.43.0)

### 🚀 Enhancements

- MazExpandAnimation - new component 🎉 ([8c2a63d7d](https://github.com/LouisMazel/maz-ui/commit/8c2a63d7d))

### 🩹 Fixes

- **docs:** Vue component doc generation while building vitepress ([a5158aa73](https://github.com/LouisMazel/maz-ui/commit/a5158aa73))

### 💅 Refactors

- **maz-ui:** MazDialog - make modelValue prop not required ([30672744f](https://github.com/LouisMazel/maz-ui/commit/30672744f))

### 🏡 Chore

- **deps:** Upgrade dependencies ([83bf16363](https://github.com/LouisMazel/maz-ui/commit/83bf16363))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v3.42.7...v3.42.8

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v3.42.7...v3.42.8)

### 🩹 Fixes

- **maz-ui:** MazPicker - lazy loading of children components ([b09c35595](https://github.com/LouisMazel/maz-ui/commit/b09c35595))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v3.42.6...v3.42.7

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v3.42.6...v3.42.7)

### 🩹 Fixes

- Documentation deployment ([3adbb324a](https://github.com/LouisMazel/maz-ui/commit/3adbb324a))
- **maz-ui:** MazInputTags - don't remove tags on backspace key if value ([fe63d1b26](https://github.com/LouisMazel/maz-ui/commit/fe63d1b26))

### 💅 Refactors

- **maz-ui:** MazAccordion - increase size of clickable area of each items ([2f0800642](https://github.com/LouisMazel/maz-ui/commit/2f0800642))
- **maz-ui:** MazInput - type export ([99b91d43b](https://github.com/LouisMazel/maz-ui/commit/99b91d43b))

### 🏡 Chore

- Dependabot config - check weekly instead of daily ([44859ebaa](https://github.com/LouisMazel/maz-ui/commit/44859ebaa))
- **deps:** Upgrade dependencies ([c5e2cabb0](https://github.com/LouisMazel/maz-ui/commit/c5e2cabb0))

### 🎨 Styles

- **maz-ui:** MazInputTags - tags button sizes ([9abdda9de](https://github.com/LouisMazel/maz-ui/commit/9abdda9de))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v3.42.5...v3.42.6

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v3.42.5...v3.42.6)

### 💅 Refactors

- **maz-ui:** MazDialogPromise - support custom buttons from composable data ([7b31feb9a](https://github.com/LouisMazel/maz-ui/commit/7b31feb9a))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v3.42.4...v3.42.5

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v3.42.4...v3.42.5)

### 💅 Refactors

- **maz-ui:** MazDialogPromise - support custom buttons from composable data ([025c524b7](https://github.com/LouisMazel/maz-ui/commit/025c524b7))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v3.42.3...v3.42.4

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v3.42.3...v3.42.4)

### 💅 Refactors

- **maz-ui:** MazDialogPromise - enrich options to give more option of button actions ([6674373af](https://github.com/LouisMazel/maz-ui/commit/6674373af))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v3.42.2...v3.42.3

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v3.42.2...v3.42.3)

### 🩹 Fixes

- **maz-ui:** MazSelect - search with accented writing ([b2f2dc66e](https://github.com/LouisMazel/maz-ui/commit/b2f2dc66e))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v3.42.1...v3.42.2

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v3.42.1...v3.42.2)

### 🩹 Fixes

- **maz-ui:** MazDialogPromise - use dialog data from composable ([d6d53c5b](https://github.com/LouisMazel/maz-ui/commit/d6d53c5b))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v3.42.0...v3.42.1

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v3.42.0...v3.42.1)

### 🩹 Fixes

- **maz-ui:** Copy declaration file types of resolvers in dist build ([38fe2d0b](https://github.com/LouisMazel/maz-ui/commit/38fe2d0b))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v3.41.1...v3.42.0

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v3.41.1...v3.42.0)

### 🚀 Enhancements

- **maz-ui:** VToolip - new directive 🎉 ([5b46e809](https://github.com/LouisMazel/maz-ui/commit/5b46e809))

### 📖 Documentation

- Add documentation page of vTooltip ([a1d40d1c](https://github.com/LouisMazel/maz-ui/commit/a1d40d1c))

### 🏡 Chore

- **deps:** Upgrade dependencies ([26f06d9e](https://github.com/LouisMazel/maz-ui/commit/26f06d9e))

### ✅ Tests

- **maz-ui:** VTooltip - add integration tests ([9851e4bb](https://github.com/LouisMazel/maz-ui/commit/9851e4bb))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v3.41.0...v3.41.1

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v3.41.0...v3.41.1)

### 💅 Refactors

- **maz-ui:** UseThemeHandler - add watcher to update theme when you set selectedTheme value ([888d2b67](https://github.com/LouisMazel/maz-ui/commit/888d2b67))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v3.40.4...v3.41.0

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v3.40.4...v3.41.0)

### 🚀 Enhancements

- MazAnimatedCounter - new component 🎉 ([f65c3b4e](https://github.com/LouisMazel/maz-ui/commit/f65c3b4e))
- MazCircularProgressBar - new component 🎉 ([a79d7324](https://github.com/LouisMazel/maz-ui/commit/a79d7324))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v3.40.3...v3.40.4

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v3.40.3...v3.40.4)

### 🩹 Fixes

- **maz-ui:** MazBtn - apply rounded size only if it's not a fab button ([259a485d](https://github.com/LouisMazel/maz-ui/commit/259a485d))

### 💅 Refactors

- **maz-ui:** MazCardSpotlight - remove default content-class ([afcfe56f](https://github.com/LouisMazel/maz-ui/commit/afcfe56f))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v3.40.2...v3.40.3

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v3.40.2...v3.40.3)

### 💅 Refactors

- **maz-ui:** MazCardSpotlight - add default padding to content and make it more customizable ([b081380d](https://github.com/LouisMazel/maz-ui/commit/b081380d))
- **maz-ui:** MazCard - typo correction collapsable --> collapsible and make collapsable deprecated ([684f6b99](https://github.com/LouisMazel/maz-ui/commit/684f6b99))
- **maz-ui:** Remove focus effects on elements to use outline style of browser ([e6e7f4b7](https://github.com/LouisMazel/maz-ui/commit/e6e7f4b7))

### 📖 Documentation

- Update README with theme generator mention for @mazui/cli ([e0656a74](https://github.com/LouisMazel/maz-ui/commit/e0656a74))
- Update sidebar documentation to add mention about theme generator ([c1a4ba7b](https://github.com/LouisMazel/maz-ui/commit/c1a4ba7b))
- Improvement documentation about theme generator with @mazui/cli ([65809e32](https://github.com/LouisMazel/maz-ui/commit/65809e32))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v3.40.1...v3.40.2

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v3.40.1...v3.40.2)

### 🩹 Fixes

- **maz-ui:** MazStepper - add missing import of MazIcon component ([5ba14df3](https://github.com/LouisMazel/maz-ui/commit/5ba14df3))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v3.40.0...v3.40.1

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v3.40.0...v3.40.1)

### 💅 Refactors

- **maz-ui:** MazStepper - disabled step has gray text title and add new slot and option to replace step number by icon ([5ec1e23d](https://github.com/LouisMazel/maz-ui/commit/5ec1e23d))

### 📖 Documentation

- MazSelect - add documentation about exposed methods ([9e65d426](https://github.com/LouisMazel/maz-ui/commit/9e65d426))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v3.39.1...v3.40.0

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v3.39.1...v3.40.0)

### 🚀 Enhancements

- **maz-ui:** Toaster - add option to remove icon in toast ([289ee3e5](https://github.com/LouisMazel/maz-ui/commit/289ee3e5))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v3.39.0...v3.39.1

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v3.39.0...v3.39.1)

### 🏡 Chore

- **deps:** Upgrade dependencies ([8e5024f8](https://github.com/LouisMazel/maz-ui/commit/8e5024f8))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v3.38.0...v3.39.0

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v3.38.0...v3.39.0)

### 🚀 Enhancements

- **maz-ui:** MazInput - make it a generic component ([2ed0c964](https://github.com/LouisMazel/maz-ui/commit/2ed0c964))
- **maz-ui:** MazSelect - make it a generic component ([e77f6342](https://github.com/LouisMazel/maz-ui/commit/e77f6342))

### 🩹 Fixes

- **maz-ui:** MazInput - debounce method never emit the new value ([190b3de5](https://github.com/LouisMazel/maz-ui/commit/190b3de5))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v3.37.8...v3.38.0

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v3.37.8...v3.38.0)

### 🚀 Enhancements

- **maz-ui:** MazLink - new component ([649468c0](https://github.com/LouisMazel/maz-ui/commit/649468c0))
- **maz-ui:** MazBtn - add prop option to choose the rounded size ([9dbefe27](https://github.com/LouisMazel/maz-ui/commit/9dbefe27))

### 🏡 Chore

- **deps:** Upgrage chalk to v5 ([47152bdb](https://github.com/LouisMazel/maz-ui/commit/47152bdb))
- **deps:** Upgrade dependencies ([564acb45](https://github.com/LouisMazel/maz-ui/commit/564acb45))

### ✅ Tests

- **maz-ui:** Improve TS support of tests ([5ed1eaad](https://github.com/LouisMazel/maz-ui/commit/5ed1eaad))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v3.37.7...v3.37.8

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v3.37.7...v3.37.8)

### 💅 Refactors

- **docs:** UseThemeHandler - remove default theme ([594a53be](https://github.com/LouisMazel/maz-ui/commit/594a53be))
- **nuxt-module:** Add auto-import of useStringMatching and improve implementation of useThemeHandler to pass options ([2995c0ac](https://github.com/LouisMazel/maz-ui/commit/2995c0ac))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v3.37.6...v3.37.7

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v3.37.6...v3.37.7)

### 🩹 Fixes

- **docs:** MazPhoneNumberInput - internal links to translations sections in feature list ([3ad1daaa](https://github.com/LouisMazel/maz-ui/commit/3ad1daaa))

### 💅 Refactors

- **docs:** MazInputNumber - documentation improvement ([a471e698](https://github.com/LouisMazel/maz-ui/commit/a471e698))
- **maz-ui:** UseThemeHandler - add defaultTheme option to set theme if no theme is already set by the user ([bd0dac8c](https://github.com/LouisMazel/maz-ui/commit/bd0dac8c))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v3.37.5...v3.37.6

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v3.37.5...v3.37.6)

### 🩹 Fixes

- **maz-ui:** MazPhoneNumberInput - use provide/inject for data to not sharing state between instances - issue #1024 ([#1024](https://github.com/LouisMazel/maz-ui/issues/1024))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v3.37.4...v3.37.5

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v3.37.4...v3.37.5)

### 🩹 Fixes

- **maz-ui:** MazSelect - check exclude selectors to avoid glitch on click ([b5994392](https://github.com/LouisMazel/maz-ui/commit/b5994392))
- **maz-ui:** VLazyImg - make options optional ([3ccc3b50](https://github.com/LouisMazel/maz-ui/commit/3ccc3b50))

### 💅 Refactors

- **maz-ui:** Directives - improve support of typescript ([c5399d81](https://github.com/LouisMazel/maz-ui/commit/c5399d81))
- **maz-ui:** Use new path to lazy img directive ([af081ab6](https://github.com/LouisMazel/maz-ui/commit/af081ab6))
- **maz-ui:** Composables - function syntax instead of arrow function ([39c4ac25](https://github.com/LouisMazel/maz-ui/commit/39c4ac25))
- **maz-ui:** MazSelect - use closable directive to handle close option list ([eedcdf8f](https://github.com/LouisMazel/maz-ui/commit/eedcdf8f))
- **maz-ui:** MazPhoneNumberInput - use closable directive to handle the close of countries list ([1a49445b](https://github.com/LouisMazel/maz-ui/commit/1a49445b))
- **maz-ui:** MazPhoneNumberInput - improve responsive and add orientation prop option to choose the input orientation ([2381b09e](https://github.com/LouisMazel/maz-ui/commit/2381b09e))

### 📖 Documentation

- **docs:** Directives - add documentation for closable and improve others by adding types ([aec078ac](https://github.com/LouisMazel/maz-ui/commit/aec078ac))

### 🏡 Chore

- Eslint config for path import style ([34b1aafa](https://github.com/LouisMazel/maz-ui/commit/34b1aafa))
- **deps:** Upgrade dependencies ([d8692dd4](https://github.com/LouisMazel/maz-ui/commit/d8692dd4))
- **deps:** Fix version of eslint ([a501a8cf](https://github.com/LouisMazel/maz-ui/commit/a501a8cf))

### ✅ Tests

- **maz-ui:** Add test for closable directive ([b3ec9101](https://github.com/LouisMazel/maz-ui/commit/b3ec9101))

### 🎨 Styles

- **maz-ui:** MazPicker - rounded style for date in calendar ([cec09120](https://github.com/LouisMazel/maz-ui/commit/cec09120))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v3.37.3...v3.37.4

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v3.37.3...v3.37.4)

### 🩹 Fixes

- **maz-ui:** MazPhoneNumberInput - support of country selector slots ([19071ccd](https://github.com/LouisMazel/maz-ui/commit/19071ccd))

### 💅 Refactors

- **maz-ui:** MazRadioButtons - imrpove style and add selector prop to display a selector icon ([ce9bed41](https://github.com/LouisMazel/maz-ui/commit/ce9bed41))
- **maz-ui:** MazCard - add 'block' prop option ([2865ccf5](https://github.com/LouisMazel/maz-ui/commit/2865ccf5))
- **maz-ui:** MazRadioButtons - use CSS variables directly in style attributes ([716b21e0](https://github.com/LouisMazel/maz-ui/commit/716b21e0))
- **docs:** Create ComponentDemo to wrapp component and highlight code ([29d56f29](https://github.com/LouisMazel/maz-ui/commit/29d56f29))

### 🏡 Chore

- **deps:** Upgrade dependencies ([efcc0891](https://github.com/LouisMazel/maz-ui/commit/efcc0891))
- **deps:** Upgrade dependencies ([373d1a52](https://github.com/LouisMazel/maz-ui/commit/373d1a52))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v3.37.2...v3.37.3

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v3.37.2...v3.37.3)

### 🩹 Fixes

- **maz-ui:** MazSelect - fix scroll behavior of options list ([fc9aa28f](https://github.com/LouisMazel/maz-ui/commit/fc9aa28f))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v3.37.1...v3.37.2

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v3.37.1...v3.37.2)

### 🩹 Fixes

- **maz-ui:** MazPhoneNumberInput - add missing import of MazInput ([eb0e40e9](https://github.com/LouisMazel/maz-ui/commit/eb0e40e9))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v3.37.0...v3.37.1

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v3.37.0...v3.37.1)

### 💅 Refactors

- **maz-ui:** Inputs - add block prop option to display component in full width ([6b57da78](https://github.com/LouisMazel/maz-ui/commit/6b57da78))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v3.36.5...v3.37.0

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v3.36.5...v3.37.0)

### 🚀 Enhancements

- **maz-ui:** UseStringMatching - add new composable to make string matching ([a0b10922](https://github.com/LouisMazel/maz-ui/commit/a0b10922))

### 🩹 Fixes

- **maz-ui:** MazPhoneNumberInput - formatting ([679f6abe](https://github.com/LouisMazel/maz-ui/commit/679f6abe))

### 💅 Refactors

- **maz-ui:** MazPhoneNumberInput - add id to country selector ([bd3b2942](https://github.com/LouisMazel/maz-ui/commit/bd3b2942))
- **maz-ui:** MazPhoneNumberInput - simplify phone number sanitizer method ([fdca0457](https://github.com/LouisMazel/maz-ui/commit/fdca0457))
- **maz-ui:** MazPhoneNumberInput - add error in log when loading examples fail ([6b64df07](https://github.com/LouisMazel/maz-ui/commit/6b64df07))
- **maz-ui:** Put inline-flex components that are natively inline (input, button, img, etc) ([5e12b4f4](https://github.com/LouisMazel/maz-ui/commit/5e12b4f4))
- **maz-ui:** MazSelect - improve close method on blur input ([eb768b1d](https://github.com/LouisMazel/maz-ui/commit/eb768b1d))
- **maz-ui:** MazInputTags - improve tag sizes to avoid glitch ([023a5555](https://github.com/LouisMazel/maz-ui/commit/023a5555))
- **maz-ui:** Decrease globale animation durations ([a56c14e3](https://github.com/LouisMazel/maz-ui/commit/a56c14e3))
- **maz-ui:** MazPhoneNumberInput - rewrite the component to improve it and fix bugs ([6617b2ea](https://github.com/LouisMazel/maz-ui/commit/6617b2ea))

### 🏡 Chore

- **deps:** Upgrade dependencies ([879deaee](https://github.com/LouisMazel/maz-ui/commit/879deaee))
- **deps:** Use plugin of typescript-eslint instead of standard-with-typescript ([ca1ccc0e](https://github.com/LouisMazel/maz-ui/commit/ca1ccc0e))
- **maz-ui:** Edit eslint config to add vue parser ([812c7b49](https://github.com/LouisMazel/maz-ui/commit/812c7b49))
- **deps:** Upgrade dependencies ([39b35639](https://github.com/LouisMazel/maz-ui/commit/39b35639))
- **deps:** Upgrade dependencies ([1de8b42d](https://github.com/LouisMazel/maz-ui/commit/1de8b42d))

### ✅ Tests

- **maz-ui:** Fix ([a85e4472](https://github.com/LouisMazel/maz-ui/commit/a85e4472))
- **maz-ui:** Fix ([73f090bd](https://github.com/LouisMazel/maz-ui/commit/73f090bd))
- **maz-ui:** Fix tests ([3905fef8](https://github.com/LouisMazel/maz-ui/commit/3905fef8))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v3.36.4...v3.36.5

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v3.36.4...v3.36.5)

### 🩹 Fixes

- Opt in to `import.meta.*` properties ([f3a5498f](https://github.com/LouisMazel/maz-ui/commit/f3a5498f))

### 📖 Documentation

- Add nuxt module documentation in readme ([a4dd683c](https://github.com/LouisMazel/maz-ui/commit/a4dd683c))

### 🏡 Chore

- **deps:** Upgrade dependencies ([76bffa04](https://github.com/LouisMazel/maz-ui/commit/76bffa04))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))
- Daniel Roe ([@danielroe](http://github.com/danielroe))

## v3.36.3...v3.36.4

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v3.36.3...v3.36.4)

### 🩹 Fixes

- **maz-ui:** MazDialog - remove close button when persistent props is true ([90439b98](https://github.com/LouisMazel/maz-ui/commit/90439b98))

### ✅ Tests

- **maz-ui:** MazSelect - missing property of opt-group ([58fdd2ed](https://github.com/LouisMazel/maz-ui/commit/58fdd2ed))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v3.36.2...v3.36.3

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v3.36.2...v3.36.3)

### 💅 Refactors

- **maz-ui:** MazTable - add data row into the actions slot ([59f717a3](https://github.com/LouisMazel/maz-ui/commit/59f717a3))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v3.36.1...v3.36.2

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v3.36.1...v3.36.2)

### 🩹 Fixes

- **maz-ui:** MazSelect - show label in input for false value ([cf989805](https://github.com/LouisMazel/maz-ui/commit/cf989805))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v3.36.0...v3.36.1

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v3.36.0...v3.36.1)

### 🩹 Fixes

- **maz-ui:** MazDialog - add light border to dialog with dark mode ([15fe570b](https://github.com/LouisMazel/maz-ui/commit/15fe570b))
- Doc generation error with MazPagination component ([d459b2c6](https://github.com/LouisMazel/maz-ui/commit/d459b2c6))

### 🏡 Chore

- **deps:** Upgrade dependencies ([4cd55172](https://github.com/LouisMazel/maz-ui/commit/4cd55172))
- **deps:** Upgrade dependencies ([0222de36](https://github.com/LouisMazel/maz-ui/commit/0222de36))
- **deps:** Downgrade vue-docgen-cli to 4.67 ([e46d40f6](https://github.com/LouisMazel/maz-ui/commit/e46d40f6))

### 🤖 CI

- Add job to test doc generation by vue-docgen ([6ba24e05](https://github.com/LouisMazel/maz-ui/commit/6ba24e05))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v3.35.2...v3.36.0

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v3.35.2...v3.36.0)

### 🚀 Enhancements

- **maz-ui:** Toaster - add close to toast and pass timeout to false to disable auto close ([454020f0](https://github.com/LouisMazel/maz-ui/commit/454020f0))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v3.35.1...v3.35.2

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v3.35.1...v3.35.2)

### 🩹 Fixes

- **maz-ui:** MazSelect - can select an option with false value ([0e5b0e96](https://github.com/LouisMazel/maz-ui/commit/0e5b0e96))

### 💅 Refactors

- **docs:** Not apply vitepress style to components ([ffdf6c67](https://github.com/LouisMazel/maz-ui/commit/ffdf6c67))

### 🏡 Chore

- **docs:** Replace placekitten by loremflickr ([625401b7](https://github.com/LouisMazel/maz-ui/commit/625401b7))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v3.35.0...v3.35.1

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v3.35.0...v3.35.1)

### 💅 Refactors

- **maz-ui:** MazTabsBar - improve animations ([dc1b06e8](https://github.com/LouisMazel/maz-ui/commit/dc1b06e8))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v3.34.1...v3.35.0

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v3.34.1...v3.35.0)

### 🚀 Enhancements

- **maz-ui:** MazSelect - add optgroup ([b1053340](https://github.com/LouisMazel/maz-ui/commit/b1053340))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v3.34.0...v3.34.1

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v3.34.0...v3.34.1)

### 🩹 Fixes

- **docs:** Generated docs of components ([46db81b2](https://github.com/LouisMazel/maz-ui/commit/46db81b2))
- **docs:** Generated docs of components ([a430f110](https://github.com/LouisMazel/maz-ui/commit/a430f110))

### 💅 Refactors

- Add CSS variables to choose color of component's borders ([6cc84d9f](https://github.com/LouisMazel/maz-ui/commit/6cc84d9f))
- **maz-ui:** MazPicker - enable auto-close feature for range date picker ([a3bbb23c](https://github.com/LouisMazel/maz-ui/commit/a3bbb23c))

### 🏡 Chore

- **deps:** Upgrade dependencies ([befca9f9](https://github.com/LouisMazel/maz-ui/commit/befca9f9))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v3.33.0...v3.34.0

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v3.33.0...v3.34.0)

### 🚀 Enhancements

- **maz-ui:** MazDropdown - add slot to replace dropdown menu ([0a06e150](https://github.com/LouisMazel/maz-ui/commit/0a06e150))
- **maz-ui:** UseThemeHandler - add listener to auto update theme when mode system changes ([bfcb6719](https://github.com/LouisMazel/maz-ui/commit/bfcb6719))

### 💅 Refactors

- **playground:** Header - move theme buttons in dropdown ([b4582a1a](https://github.com/LouisMazel/maz-ui/commit/b4582a1a))
- **playground:** Header - move theme buttons in dropdown ([d48241e3](https://github.com/LouisMazel/maz-ui/commit/d48241e3))
- **maz-ui:** UseWindowSize - remove listener when component is unmount ([74261fe3](https://github.com/LouisMazel/maz-ui/commit/74261fe3))
- **playground:** Header - dropdown menu closed by default ([500fe845](https://github.com/LouisMazel/maz-ui/commit/500fe845))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v3.32.2...v3.33.0

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v3.32.2...v3.33.0)

### 🚀 Enhancements

- **maz-ui:** MazPagination - add new component to manage pagination ([6033dbcd](https://github.com/LouisMazel/maz-ui/commit/6033dbcd))

### 🩹 Fixes

- **maz-ui:** MazSelect - toggle list button accessibility (add aria-label) ([#927](https://github.com/LouisMazel/maz-ui/pull/927))

### 🏡 Chore

- **deps:** Upgrade dependencies ([74ca0d93](https://github.com/LouisMazel/maz-ui/commit/74ca0d93))
- **deps:** Upgrade dependencies ([#937](https://github.com/LouisMazel/maz-ui/pull/937))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))
- Patrick Byrn

## v3.32.1...v3.32.2

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v3.32.1...v3.32.2)

### 🎨 Styles

- **maz-ui:** MazCard - border color in light mode ([ee5ab2ca](https://github.com/LouisMazel/maz-ui/commit/ee5ab2ca))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v3.32.0...v3.32.1

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v3.32.0...v3.32.1)

### 🩹 Fixes

- **maz-ui:** MazDropdown - remove lazy import of RouterLink ([e9fa8eac](https://github.com/LouisMazel/maz-ui/commit/e9fa8eac))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v3.31.6...v3.32.0

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v3.31.6...v3.32.0)

### 🚀 Enhancements

- **docs:** Generate images for page og:image meta ([f0e4669a](https://github.com/LouisMazel/maz-ui/commit/f0e4669a))
- **maz-ui:** Add throttle helper function ([bca9bd52](https://github.com/LouisMazel/maz-ui/commit/bca9bd52))
- **maz-ui:** MazReadingBar - new component ([8f662b97](https://github.com/LouisMazel/maz-ui/commit/8f662b97))
- **maz-ui:** UseReadingTime - new composable to get reading time of text ([b89fbb40](https://github.com/LouisMazel/maz-ui/commit/b89fbb40))
- **nuxt-module:** Add auto-import of useReadTime composable ([2914279f](https://github.com/LouisMazel/maz-ui/commit/2914279f))
- **maz-ui:** MazInput - add option to use custom rounded size ([45f8c39b](https://github.com/LouisMazel/maz-ui/commit/45f8c39b))
- **maz-ui:** MazCarousel - add option to hide scrollbar when component is not active, focused or hovered ([bfe2942c](https://github.com/LouisMazel/maz-ui/commit/bfe2942c))

### 🩹 Fixes

- **maz-ui:** Tailwing config - cap-f utility class not use prefix ([b9bbba0b](https://github.com/LouisMazel/maz-ui/commit/b9bbba0b))
- **docs:** Canonical urls of all pages ([7620f440](https://github.com/LouisMazel/maz-ui/commit/7620f440))
- **maz-ui:** MazCard - make props not required ([897910c8](https://github.com/LouisMazel/maz-ui/commit/897910c8))
- **maz-ui:** MazCard - make header props not required ([cca9da99](https://github.com/LouisMazel/maz-ui/commit/cca9da99))
- **maz-ui:** MazCard - scale animation for linked card with href or to ([83398bd7](https://github.com/LouisMazel/maz-ui/commit/83398bd7))
- **maz-ui:** MazInput - model value type ([0adaefad](https://github.com/LouisMazel/maz-ui/commit/0adaefad))
- **maz-ui:** MazInput - model value type ([5d12cd2a](https://github.com/LouisMazel/maz-ui/commit/5d12cd2a))
- **nuxt-module:** Path to modules types ([ef6e00fc](https://github.com/LouisMazel/maz-ui/commit/ef6e00fc))

### 💅 Refactors

- **docs:** Add link to SSR feature card in home page to nuxt module doc ([04384f36](https://github.com/LouisMazel/maz-ui/commit/04384f36))
- **docs:** Increase size of generate meta image to 1200x630 ([dfe9c0b2](https://github.com/LouisMazel/maz-ui/commit/dfe9c0b2))
- **maz-ui:** MazBtn - use light border for the theme outlined variant ([2ea8780f](https://github.com/LouisMazel/maz-ui/commit/2ea8780f))
- **maz-ui:** MazDrawer - remove bg-color-light from drawer content & remove shadow from header ([515ef047](https://github.com/LouisMazel/maz-ui/commit/515ef047))
- **maz-ui:** MazDrawer - reduce duration of open/close animation ([286af198](https://github.com/LouisMazel/maz-ui/commit/286af198))
- **maz-ui:** MazCarousel - improve accessibilty by adding aria-label to scroll buttons ([d6cffcef](https://github.com/LouisMazel/maz-ui/commit/d6cffcef))
- **maz-ui:** MazCard - use a darker color for the border in light mode ([44b591de](https://github.com/LouisMazel/maz-ui/commit/44b591de))
- **maz-ui:** Export props of components to facilitate overriding ([efc2d8dc](https://github.com/LouisMazel/maz-ui/commit/efc2d8dc))
- **maz-ui:** MazBadge - add support of theme color ([68e26830](https://github.com/LouisMazel/maz-ui/commit/68e26830))
- **maz-ui:** MazAvatar & MazLazyImg - add fallback-src option in props API ([442d675e](https://github.com/LouisMazel/maz-ui/commit/442d675e))
- **maz-ui:** MazCard - add support of vue-router for linked card ([2720381d](https://github.com/LouisMazel/maz-ui/commit/2720381d))
- **maz-ui:** MazInput - use new hook defineModel ([91081029](https://github.com/LouisMazel/maz-ui/commit/91081029))
- **docs:** MazInput - add all examples of rounded sizes ([81505624](https://github.com/LouisMazel/maz-ui/commit/81505624))
- **maz-ui:** MazInput - not use new hook defineModel ([3a38648e](https://github.com/LouisMazel/maz-ui/commit/3a38648e))
- **maz-ui:** MazInput - not use new hook defineModel ([40376c20](https://github.com/LouisMazel/maz-ui/commit/40376c20))
- **maz-ui:** MazPicker - enable open/close picker on click on chevron icon ([98d20d48](https://github.com/LouisMazel/maz-ui/commit/98d20d48))
- **maz-ui:** MazDropdown - add lazy import of RouterLink ([a97e5a74](https://github.com/LouisMazel/maz-ui/commit/a97e5a74))

### 📖 Documentation

- **docs:** Add mention about unicode flag polyfill ([4aab4ffd](https://github.com/LouisMazel/maz-ui/commit/4aab4ffd))
- **docs:** MazReadingProgressBar - add mention about Teleport ([12cd3d6c](https://github.com/LouisMazel/maz-ui/commit/12cd3d6c))

### 🏡 Chore

- Upgrade dependencies ([e8707f40](https://github.com/LouisMazel/maz-ui/commit/e8707f40))
- **deps:** Upgrade dependencies ([22ec1c0e](https://github.com/LouisMazel/maz-ui/commit/22ec1c0e))
- **deps:** Upgrade dependencies ([63d87d9e](https://github.com/LouisMazel/maz-ui/commit/63d87d9e))
- Update issue and feature github templates ([d9c081cc](https://github.com/LouisMazel/maz-ui/commit/d9c081cc))
- **deps:** Upgrade dependencies ([2f3b19b1](https://github.com/LouisMazel/maz-ui/commit/2f3b19b1))
- **maz-ui:** Edit eslitn config ([811f024f](https://github.com/LouisMazel/maz-ui/commit/811f024f))
- **deps:** Upgrade dependencies ([bf04ddf0](https://github.com/LouisMazel/maz-ui/commit/bf04ddf0))
- **deps:** Upgrade dependencies ([a5a21835](https://github.com/LouisMazel/maz-ui/commit/a5a21835))
- **deps:** Upgrade dependencies ([7ec42393](https://github.com/LouisMazel/maz-ui/commit/7ec42393))

### ✅ Tests

- **maz-ui:** MazAvatar - fix test unit ([e6ca1679](https://github.com/LouisMazel/maz-ui/commit/e6ca1679))
- **maz-ui:** MazInput - fix test unit ([be67ae24](https://github.com/LouisMazel/maz-ui/commit/be67ae24))
- **maz-ui:** MazInput - fix test unit ([4228ea3d](https://github.com/LouisMazel/maz-ui/commit/4228ea3d))

### 🎨 Styles

- **docs:** Color of block warning code ([591fe46a](https://github.com/LouisMazel/maz-ui/commit/591fe46a))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v3.31.5...v3.31.6

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v3.31.5...v3.31.6)

### 🩹 Fixes

- **maz-ui:** MazPhoneNumberInput - phone number model reactivity ([6486ec32](https://github.com/LouisMazel/maz-ui/commit/6486ec32))

### 🏡 Chore

- Upgrade dependencies ([cdb4ef77](https://github.com/LouisMazel/maz-ui/commit/cdb4ef77))

### 🤖 CI

- Run test unit coverage for PR except dependabot/\*\* ([4b06546c](https://github.com/LouisMazel/maz-ui/commit/4b06546c))
- Run test unit coverage for PR except dependabot/\*\* ([6d028acd](https://github.com/LouisMazel/maz-ui/commit/6d028acd))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v3.31.4...v3.31.5

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v3.31.4...v3.31.5)

### 🩹 Fixes

- **maz-ui:** MazPhoneNumberInput - make country locale option reactive ([edc2cab7](https://github.com/LouisMazel/maz-ui/commit/edc2cab7))

### 🏡 Chore

- **deps-dev:** Bump @nuxtjs/tailwindcss from 6.10.1 to 6.10.3 ([c9dc6186](https://github.com/LouisMazel/maz-ui/commit/c9dc6186))
- Upgrade dependencies ([95bcf65f](https://github.com/LouisMazel/maz-ui/commit/95bcf65f))

### 🤖 CI

- Fix test units with dependabot ([d93f7433](https://github.com/LouisMazel/maz-ui/commit/d93f7433))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v3.31.3...v3.31.4

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v3.31.3...v3.31.4)

### 🩹 Fixes

- **maz-ui:** MazPhoneNumberInput - use the country code provided to initialize the component ([e181093e](https://github.com/LouisMazel/maz-ui/commit/e181093e))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v3.31.2...v3.31.3

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v3.31.2...v3.31.3)

### 💅 Refactors

- **docs:** Add link to crontributing doc in header nav bar ([d3406a6d](https://github.com/LouisMazel/maz-ui/commit/d3406a6d))

### 🏡 Chore

- Upgrade dependencies ([2d562fc9](https://github.com/LouisMazel/maz-ui/commit/2d562fc9))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v3.31.1...v3.31.2

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v3.31.1...v3.31.2)

### 💅 Refactors

- **maz-ui:** MazTable - add possibility to add title in header ([f262f3ce](https://github.com/LouisMazel/maz-ui/commit/f262f3ce))
- **maz-ui:** MazAccordion - align text to left in button ([b4067bf7](https://github.com/LouisMazel/maz-ui/commit/b4067bf7))

- **deps:** Upgrade dependencies ([74907ee2](https://github.com/LouisMazel/maz-ui/commit/74907ee2))

### 🎨 Styles

- **maz-ui:** MazSelect - improve list UI ([92f6a5e7](https://github.com/LouisMazel/maz-ui/commit/92f6a5e7))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v3.31.0...v3.31.1

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v3.31.0...v3.31.1)

### 💅 Refactors

- **docs:** Use sitemap generator of vitepress ([7c551fc6](https://github.com/LouisMazel/maz-ui/commit/7c551fc6))
- **maz-ui:** MazDropdown & MazAccordion - remove default prop id ([5a57c3f5](https://github.com/LouisMazel/maz-ui/commit/5a57c3f5))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v3.30.1...v3.31.0

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v3.30.1...v3.31.0)

### 🚀 Enhancements

- **maz-ui:** MazBtn - use components into icon props ([a12ee3bd](https://github.com/LouisMazel/maz-ui/commit/a12ee3bd))
- **maz-ui:** MazInput - use components into icon props ([afcc7648](https://github.com/LouisMazel/maz-ui/commit/afcc7648))

### 🏡 Chore

- **deps:** Upgrade dependencies ([d915762b](https://github.com/LouisMazel/maz-ui/commit/d915762b))

### 🤖 CI

- Add pull repo to get last version of packages ([eaaf19a8](https://github.com/LouisMazel/maz-ui/commit/eaaf19a8))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v3.30.0...v3.30.1

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v3.30.0...v3.30.1)

### 💅 Refactors

- **docs:** MazTable - add examples and types ([1040042d](https://github.com/LouisMazel/maz-ui/commit/1040042d))
- **maz-ui:** MazIcon - add JSDoc of props and events for documentation ([d02f4033](https://github.com/LouisMazel/maz-ui/commit/d02f4033))
- **maz-ui:** MazTable - improve support of align option to headers and rows ([85de420e](https://github.com/LouisMazel/maz-ui/commit/85de420e))

### 🏡 Chore

- Improve doc generation ([c392e31e](https://github.com/LouisMazel/maz-ui/commit/c392e31e))

### 🤖 CI

- Not running lib publish workflow on push commit ([70cdf990](https://github.com/LouisMazel/maz-ui/commit/70cdf990))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v3.29.12...v3.30.0

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v3.29.12...v3.30.0)

### 🚀 Enhancements

- **maz-ui:** UseSwipe - new composable to handling mobile swipe ([a1a4e949](https://github.com/LouisMazel/maz-ui/commit/a1a4e949))
- **maz-ui:** MazTabsBar - possibitily to add a badge in items or use a template to have a custom HTML ([c47ab86b](https://github.com/LouisMazel/maz-ui/commit/c47ab86b))
- **maz-ui:** MazTable - new component ([77aa0844](https://github.com/LouisMazel/maz-ui/commit/77aa0844))
- **docs:** MazTable and children documentation ([0c265d6d](https://github.com/LouisMazel/maz-ui/commit/0c265d6d))

### 🩹 Fixes

- **docs:** MazCard - typo in prop description ([efd7428f](https://github.com/LouisMazel/maz-ui/commit/efd7428f))
- **maz-ui:** MazDropdown - apply only necessary props on each item to avoid router-link errors ([e363a7eb](https://github.com/LouisMazel/maz-ui/commit/e363a7eb))
- **maz-ui:** MazSelect - type of options ([3e1b2d72](https://github.com/LouisMazel/maz-ui/commit/3e1b2d72))

### 💅 Refactors

- **maz-ui:** Toaster - force animation timing function ([3dd72076](https://github.com/LouisMazel/maz-ui/commit/3dd72076))
- **maz-ui:** Inputs - add support of inputmode attribut ([dfa35b3c](https://github.com/LouisMazel/maz-ui/commit/dfa35b3c))
- **maz-ui:** MazInputNumber - emit input event (blur, focus, update, change, click) ([0c4b7a6f](https://github.com/LouisMazel/maz-ui/commit/0c4b7a6f))
- **maz-ui:** MazTabsBar - add autoscroll to active tab if it not visible ([03449295](https://github.com/LouisMazel/maz-ui/commit/03449295))
- **maz-ui:** MazTabsBar - add delay before run animations ([a4847603](https://github.com/LouisMazel/maz-ui/commit/a4847603))
- **maz-ui:** MazDropdown - use v-click-outside to close dropdown if trigger=click, useful for mobile ([4fa32fa5](https://github.com/LouisMazel/maz-ui/commit/4fa32fa5))
- **maz-ui:** MazDropdown - add slot to add a screen reader label ([bf7e1034](https://github.com/LouisMazel/maz-ui/commit/bf7e1034))
- **maz-ui:** MazAccordion - improve accessibility ([db4d0e07](https://github.com/LouisMazel/maz-ui/commit/db4d0e07))
- **maz-ui:** Icons - update icons pack ([641ae182](https://github.com/LouisMazel/maz-ui/commit/641ae182))
- **maz-ui:** MazBtn - use gap instead margin between text and icons - use bg alpha-05 color for outlined style ([dc9abbb8](https://github.com/LouisMazel/maz-ui/commit/dc9abbb8))
- **maz-ui:** MazSelect - add support of simple array as options ([1b4c2f60](https://github.com/LouisMazel/maz-ui/commit/1b4c2f60))
- **maz-ui:** MazAvatar - add space between avatar and caption ([22f8ab40](https://github.com/LouisMazel/maz-ui/commit/22f8ab40))
- **maz-ui:** MazInputNumber - force border radius of elements ([9fb4a7fe](https://github.com/LouisMazel/maz-ui/commit/9fb4a7fe))

### 📖 Documentation

- **docs:** MazTabs - add example of custom item template ([55259088](https://github.com/LouisMazel/maz-ui/commit/55259088))

### 🏡 Chore

- **maz-ui:** MazBadge - rewrite props in typed props ([e2cb7490](https://github.com/LouisMazel/maz-ui/commit/e2cb7490))

### ✅ Tests

- **maz-ui:** Maz-loading-bar tests ([9ccf2bbc](https://github.com/LouisMazel/maz-ui/commit/9ccf2bbc))
- **maz-ui:** Maz-table tests ([e6ab263e](https://github.com/LouisMazel/maz-ui/commit/e6ab263e))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v3.29.11...v3.29.12

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v3.29.11...v3.29.12)

### 🩹 Fixes

- **maz-ui:** MazPhoneNumberInput - flag position when no placeholder & clear all values in phone number input ([7cdfa328](https://github.com/LouisMazel/maz-ui/commit/7cdfa328))

### 💅 Refactors

- **maz-ui:** MazTabsBar - add option to remove shadow ([fb8bd520](https://github.com/LouisMazel/maz-ui/commit/fb8bd520))
- **maz-ui:** MazBtn - use cursor wait when is loading=true ([18006d8c](https://github.com/LouisMazel/maz-ui/commit/18006d8c))
- **maz-ui:** MazDialogPromise - change promise response to 'accept' and 'cancel' ([a171dd91](https://github.com/LouisMazel/maz-ui/commit/a171dd91))
- **maz-ui:** MazInputNumber - add option to remove buttons ([53e3f0d4](https://github.com/LouisMazel/maz-ui/commit/53e3f0d4))
- **maz-ui:** MazInputNumber - add option to center text or not ([5a9ab4c5](https://github.com/LouisMazel/maz-ui/commit/5a9ab4c5))
- **maz-ui:** MazInputCode - add missing class inherits and export missing types ([7ea26cae](https://github.com/LouisMazel/maz-ui/commit/7ea26cae))
- **docs:** MazInputNumber - add input without buttons in docs ([23a85376](https://github.com/LouisMazel/maz-ui/commit/23a85376))

### 📖 Documentation

- **docs:** MazPhoneNumberInput - add example of v-model:country-input ([c2a0ba96](https://github.com/LouisMazel/maz-ui/commit/c2a0ba96))
- Update CONTRIBUTING.md ([99222e8e](https://github.com/LouisMazel/maz-ui/commit/99222e8e))
- Update CONTRIBUTING.md ([63871984](https://github.com/LouisMazel/maz-ui/commit/63871984))

### 🏡 Chore

- **deps:** Upgrade dependencies ([d51d4758](https://github.com/LouisMazel/maz-ui/commit/d51d4758))
- **deps:** Upgrade dependencies ([89a25242](https://github.com/LouisMazel/maz-ui/commit/89a25242))

### ✅ Tests

- **maz-ui:** MazPhoneNumberInput - fix ([b367cd7a](https://github.com/LouisMazel/maz-ui/commit/b367cd7a))

### 🎨 Styles

- **maz-ui:** CSS variables - modify bg-color-lighter for a lighter gray ([6f290c2f](https://github.com/LouisMazel/maz-ui/commit/6f290c2f))

### 🤖 CI

- Deploy packages on release published ([722bfe85](https://github.com/LouisMazel/maz-ui/commit/722bfe85))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v3.29.10...v3.29.11

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v3.29.10...v3.29.11)

### 🩹 Fixes

- **docs:** Generated docs ([3aacf798](https://github.com/LouisMazel/maz-ui/commit/3aacf798))

### 🏡 Chore

- Release flow - push tag after release commit ([054483ad](https://github.com/LouisMazel/maz-ui/commit/054483ad))
- **deps:** Upgrade dependencies ([115a31c1](https://github.com/LouisMazel/maz-ui/commit/115a31c1))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v3.29.9...v3.29.10

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v3.29.9...v3.29.10)

### 💅 Refactors

- **maz-ui:** MazGallery use vFullscreenImg ([f524a2cd](https://github.com/LouisMazel/maz-ui/commit/f524a2cd))

### 🏡 Chore

- New release flow to no break tags ([ce9b6282](https://github.com/LouisMazel/maz-ui/commit/ce9b6282))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v3.29.8...v3.29.9

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v3.29.8...v3.29.9)

## v3.29.7...v3.29.8

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v3.29.7...v3.29.8)

### 🩹 Fixes

- **maz-ui:** UseToast - make message method SSR friendly ([a02a487d](https://github.com/LouisMazel/maz-ui/commit/a02a487d))

### 💅 Refactors

- **maz-ui:** UseThemeHandler - option 'onlyWithStoredValue' supports system theme ([6ceb601f](https://github.com/LouisMazel/maz-ui/commit/6ceb601f))
- **maz-ui:** MazLazyImg - add props src and deprecate image to match with the HTMLImageElement ([4a23d5c2](https://github.com/LouisMazel/maz-ui/commit/4a23d5c2))
- **maz-ui:** VFullscreemImg - improve animation and zoom to works on all devices ([ecfa2deb](https://github.com/LouisMazel/maz-ui/commit/ecfa2deb))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v3.29.6...v3.29.7

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v3.29.6...v3.29.7)

### 💅 Refactors

- **maz-ui:** UseThemeHandler - add 'onlyWithStoredValue' option to autoSetTheme method ([a90d27d6](https://github.com/LouisMazel/maz-ui/commit/a90d27d6))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v3.29.5...v3.29.6

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v3.29.5...v3.29.6)

### 🏡 Chore

- Upgrade dependencies ([ba5fdf59](https://github.com/LouisMazel/maz-ui/commit/ba5fdf59))
- **maz-ui:** Enable type checking before build ([caf5c2aa](https://github.com/LouisMazel/maz-ui/commit/caf5c2aa))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v3.29.4...v3.29.5

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v3.29.4...v3.29.5)

### 🩹 Fixes

- **maz-ui:** Typing in tailwind utils ([3c441b9a](https://github.com/LouisMazel/maz-ui/commit/3c441b9a))
- **maz-ui:** MazTextarea - label should up when placeholder is provided and has hint ([5b7c0bbd](https://github.com/LouisMazel/maz-ui/commit/5b7c0bbd))

### 💅 Refactors

- **maz-ui:** MazChart - export types ChartType, ChartData and UpdateMode ([2698bef8](https://github.com/LouisMazel/maz-ui/commit/2698bef8))
- **maz-ui:** UseThemeHandler - make it SSR friendly ([21400df7](https://github.com/LouisMazel/maz-ui/commit/21400df7))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v3.29.3...v3.29.4

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v3.29.3...v3.29.4)

### 🩹 Fixes

- **maz-ui:** Tailwing config utils typescript errors ([c3b153a8](https://github.com/LouisMazel/maz-ui/commit/c3b153a8))
- **maz-ui:** MazDropzone - fix error with dropzone constructor ([5f271166](https://github.com/LouisMazel/maz-ui/commit/5f271166))

### 🏡 Chore

- **nuxt-module:** Specify build cmd ([e643ff9f](https://github.com/LouisMazel/maz-ui/commit/e643ff9f))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v3.29.2...v3.29.3

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v3.29.2...v3.29.3)

### 🩹 Fixes

- **maz-ui:** MazInputNumber - don't use Number.NEGATIVE_INFINITY when min and modelValue are not set to increment and decrement ([efe713c5](https://github.com/LouisMazel/maz-ui/commit/efe713c5))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v3.29.1...v3.29.2

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v3.29.1...v3.29.2)

### 🩹 Fixes

- **maz-ui:** MazPullToRefresh - add lazy import of MazSpinner ([767ed4bd](https://github.com/LouisMazel/maz-ui/commit/767ed4bd))

### 💅 Refactors

- **maz-ui:** MazDropdown - use v-show instead of v-if to be accessible by robots and not render menu on each open ([b38ef69b](https://github.com/LouisMazel/maz-ui/commit/b38ef69b))
- **maz-ui:** MazFullscreenLoader - the interface is no longer scrollable when it is present ([12b65110](https://github.com/LouisMazel/maz-ui/commit/12b65110))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v3.29.0...v3.29.1

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v3.29.0...v3.29.1)

### 🚀 Enhancements

- **maz-ui:** MazPullToRefresh - new component - <https://maz-ui.com/components/maz-pull-to-refresh> ([45be7d68](https://github.com/LouisMazel/maz-ui/commit/45be7d68))
- **maz-ui:** UseWindowSize - new composable to get width and height window size with reactivity ([7f0c7987](https://github.com/LouisMazel/maz-ui/commit/7f0c7987))
- **maz-ui:** UseBreakpoints - new composable to manage breakpoints - <https://maz-ui.com/composables/use-breakpoints> ([8a454942](https://github.com/LouisMazel/maz-ui/commit/8a454942))

### 💅 Refactors

- **maz-ui:** MazAvatar - chose the rounded size ([e930ae0c](https://github.com/LouisMazel/maz-ui/commit/e930ae0c))
- **maz-ui:** MazPullToRefrsh - add options and make it SSR friendly ([494b7fe5](https://github.com/LouisMazel/maz-ui/commit/494b7fe5))

### 🏡 Chore

- **docs:** Add screenshot to public assets ([1e0f6cb1](https://github.com/LouisMazel/maz-ui/commit/1e0f6cb1))

### ✅ Tests

- **maz-ui:** MazPullToRefresh - fix test ([2c316b68](https://github.com/LouisMazel/maz-ui/commit/2c316b68))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v3.28.9...v3.29.0

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v3.28.9...v3.29.0)

### 🚀 Enhancements

- **maz-ui:** MazInputCode - new component to validate code (ex: sms) - <https://maz-ui.com/components/maz-input-code> ([4a3fd4f7](https://github.com/LouisMazel/maz-ui/commit/4a3fd4f7))

### 🤖 CI

- Not run linters and builds check on push ([b77be598](https://github.com/LouisMazel/maz-ui/commit/b77be598))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v3.28.8...v3.28.9

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v3.28.8...v3.28.9)

### 🩹 Fixes

- **maz-ui:** MazTabsBar - current tabs init when persistent option is present ([6b49f089](https://github.com/LouisMazel/maz-ui/commit/6b49f089))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v3.28.7...v3.28.8

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v3.28.7...v3.28.8)

### 💅 Refactors

- **maz-ui:** Dark mode enable if parent element has 'dark' class ([34cc36ed](https://github.com/LouisMazel/maz-ui/commit/34cc36ed))

### 🏡 Chore

- Lerna config - check version ([8914e269](https://github.com/LouisMazel/maz-ui/commit/8914e269))

### 🤖 CI

- Run test pipelines only on push if is master branch ([d72cc1f0](https://github.com/LouisMazel/maz-ui/commit/d72cc1f0))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v3.28.6...v3.28.7

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v3.28.6...v3.28.7)

### 💅 Refactors

- **maz-ui:** MazTabs - add option 'persistent' to use query param and keep current tab on reload. 'useAnchor' is no longer supported ([13e8396a](https://github.com/LouisMazel/maz-ui/commit/13e8396a))
- **maz-ui:** MazTabsBar - remove support of use-anchor option ([ba96c6ae](https://github.com/LouisMazel/maz-ui/commit/ba96c6ae))

### 🏡 Chore

- Improve release flow ([3cb25379](https://github.com/LouisMazel/maz-ui/commit/3cb25379))

### 🎨 Styles

- **maz-ui:** MazStepper - improve ui ([0c0b532a](https://github.com/LouisMazel/maz-ui/commit/0c0b532a))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v3.28.4...v3.28.6

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v3.28.4...v3.28.6)

### 🩹 Fixes

- **maz-ui:** MazInputNumber - decrement and increment blocked when value ([c584b8fd](https://github.com/LouisMazel/maz-ui/commit/c584b8fd))

### 💅 Refactors

- **maz-ui:** MazInputNumber - use min value on first increment and decrement ([dad75a4f](https://github.com/LouisMazel/maz-ui/commit/dad75a4f))

### 🏡 Chore

- Update CHANGELOG.md ([cd57e303](https://github.com/LouisMazel/maz-ui/commit/cd57e303))
- Update commit message for changelog update ([8664b848](https://github.com/LouisMazel/maz-ui/commit/8664b848))
- **release:** Bump version to v3.28.5 ([ce00fbb1](https://github.com/LouisMazel/maz-ui/commit/ce00fbb1))
- **release:** Bump version to v3.28.6 ([7d645ec9](https://github.com/LouisMazel/maz-ui/commit/7d645ec9))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v3.28.4...v3.28.5

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v3.28.4...v3.28.5)

### 💅 Refactors

- **maz-ui:** MazInputNumber - use min value on first increment and decrement ([dad75a4f](https://github.com/LouisMazel/maz-ui/commit/dad75a4f))

### 🏡 Chore

- Update CHANGELOG.md ([cd57e303](https://github.com/LouisMazel/maz-ui/commit/cd57e303))
- Update commit message for changelog update ([8664b848](https://github.com/LouisMazel/maz-ui/commit/8664b848))
- **release:** Bump version to v3.28.5 ([806392c1](https://github.com/LouisMazel/maz-ui/commit/806392c1))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v3.28.3...v3.28.4

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v3.28.3...v3.28.4)

### 🩹 Fixes

- **maz-ui:** MazDialog - not using <dialog /> tag ([e08ca22e](https://github.com/LouisMazel/maz-ui/commit/e08ca22e))

### 🏡 Chore

- Update CHANGELOG.md ([7edf9b0a](https://github.com/LouisMazel/maz-ui/commit/7edf9b0a))
- **release:** Bump version to v3.28.4 ([c46580da](https://github.com/LouisMazel/maz-ui/commit/c46580da))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v3.28.2...v3.28.3

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v3.28.2...v3.28.3)

### 🩹 Fixes

- **maz-ui:** UseTimer - remove onBeforeMount to avoid vue warnings ([a212f600](https://github.com/LouisMazel/maz-ui/commit/a212f600))
- **maz-ui:** MazDialogPromise - correct declaration types of useMazDialogPromise composable ([40da6ff3](https://github.com/LouisMazel/maz-ui/commit/40da6ff3))

### 🏡 Chore

- Update CHANGELOG.md ([c3090b3c](https://github.com/LouisMazel/maz-ui/commit/c3090b3c))
- **release:** Bump version to v3.28.3 ([6a4c7c46](https://github.com/LouisMazel/maz-ui/commit/6a4c7c46))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v3.28.1...v3.28.2

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v3.28.1...v3.28.2)

### 🩹 Fixes

- **maz-ui:** UseAos - animation not stop with anchor option ([9a6faa16](https://github.com/LouisMazel/maz-ui/commit/9a6faa16))

### 🏡 Chore

- Update CHANGELOG.md ([14d04615](https://github.com/LouisMazel/maz-ui/commit/14d04615))
- **release:** Bump version to v3.28.2 ([ef4f860b](https://github.com/LouisMazel/maz-ui/commit/ef4f860b))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v3.28.0...v3.28.1

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v3.28.0...v3.28.1)

### 💅 Refactors

- **maz-ui:** MazInputNumber - not fix size and padding to elements ([c1abcf49](https://github.com/LouisMazel/maz-ui/commit/c1abcf49))

### 🏡 Chore

- Update CHANGELOG.md ([bbc3cbfb](https://github.com/LouisMazel/maz-ui/commit/bbc3cbfb))
- **release:** Bump version to v3.28.1 ([133caae0](https://github.com/LouisMazel/maz-ui/commit/133caae0))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v3.27.4...v3.28.0

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v3.27.4...v3.28.0)

### 🚀 Enhancements

- **maz-ui:** MazTabsBar - fix anchor ([0dc83f8a](https://github.com/LouisMazel/maz-ui/commit/0dc83f8a))

### 💅 Refactors

- **maz-ui:** MazAvatar - remove background color ([cc4f31fb](https://github.com/LouisMazel/maz-ui/commit/cc4f31fb))
- **maz-ui:** MazImg - remove background color ([1835c419](https://github.com/LouisMazel/maz-ui/commit/1835c419))

### 🏡 Chore

- Update CHANGELOG.md ([be0bbc9e](https://github.com/LouisMazel/maz-ui/commit/be0bbc9e))
- **release:** Bump version to v3.28.0 ([1940759e](https://github.com/LouisMazel/maz-ui/commit/1940759e))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v3.27.3...v3.27.4

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v3.27.3...v3.27.4)

### 🩹 Fixes

- **maz-ui:** MazTabs - fix anchor link ([b39d6551](https://github.com/LouisMazel/maz-ui/commit/b39d6551))
- **maz-ui:** MazBtn - apply CSS base font-size ([5e5dbc78](https://github.com/LouisMazel/maz-ui/commit/5e5dbc78))

### 🏡 Chore

- Update CHANGELOG.md ([78828259](https://github.com/LouisMazel/maz-ui/commit/78828259))
- **release:** Bump version to v3.27.4 ([b2f21c3c](https://github.com/LouisMazel/maz-ui/commit/b2f21c3c))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v3.27.2...v3.27.3

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v3.27.2...v3.27.3)

### 💅 Refactors

- **maz-ui:** MazAvatar: show initials if caption has multiple words ([33336263](https://github.com/LouisMazel/maz-ui/commit/33336263))
- **maz-ui:** Remove font-size CSS rules to all components to inherits font-size (md size only) ([94790813](https://github.com/LouisMazel/maz-ui/commit/94790813))

### 🏡 Chore

- Update CHANGELOG.md ([7a6f0e4d](https://github.com/LouisMazel/maz-ui/commit/7a6f0e4d))
- **release:** Bump version to v3.27.3 ([53db3452](https://github.com/LouisMazel/maz-ui/commit/53db3452))

### ✅ Tests

- **maz-ui:** MazAvatar - fix ([66a54771](https://github.com/LouisMazel/maz-ui/commit/66a54771))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v3.27.1...v3.27.2

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v3.27.1...v3.27.2)

### 🩹 Fixes

- **maz-ui:** MazTransition - do not apply animate duration to all childs ([cea6be8c](https://github.com/LouisMazel/maz-ui/commit/cea6be8c))

### 🏡 Chore

- Update CHANGELOG.md ([fc68d65f](https://github.com/LouisMazel/maz-ui/commit/fc68d65f))
- **release:** Bump version to v3.27.2 ([3d2cc358](https://github.com/LouisMazel/maz-ui/commit/3d2cc358))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v3.27.0...v3.27.1

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v3.27.0...v3.27.1)

### 🩹 Fixes

- **maz-ui:** MazCardSpotlight - animation not showing when used with maz-aos ([7fcbf86d](https://github.com/LouisMazel/maz-ui/commit/7fcbf86d))

### 📖 Documentation

- **docs:** MazAccordion - add example code ([0769299f](https://github.com/LouisMazel/maz-ui/commit/0769299f))

### 🏡 Chore

- Update CHANGELOG.md ([e4bac455](https://github.com/LouisMazel/maz-ui/commit/e4bac455))
- **release:** Bump version to v3.27.1 ([debbd963](https://github.com/LouisMazel/maz-ui/commit/debbd963))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v3.26.0...v3.27.0

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v3.26.0...v3.27.0)

### 🚀 Enhancements

- **maz-ui:** New component - MazAccordion ([15459c45](https://github.com/LouisMazel/maz-ui/commit/15459c45))

### 🩹 Fixes

- **cli:** Linter error ([34c0c039](https://github.com/LouisMazel/maz-ui/commit/34c0c039))

### 🏡 Chore

- Update CHANGELOG.md ([d519046f](https://github.com/LouisMazel/maz-ui/commit/d519046f))
- **release:** Bump version to v3.27.0 ([a1707bed](https://github.com/LouisMazel/maz-ui/commit/a1707bed))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v3.25.4...v3.26.0

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v3.25.4...v3.26.0)

### 🚀 Enhancements

- **maz-ui:** MazCardSpotlight - new component ([8f293017](https://github.com/LouisMazel/maz-ui/commit/8f293017))

### 🏡 Chore

- Update CHANGELOG.md ([40926ecc](https://github.com/LouisMazel/maz-ui/commit/40926ecc))
- Upgrade dependencies ([e5d0248f](https://github.com/LouisMazel/maz-ui/commit/e5d0248f))
- **release:** Bump version to v3.26.0 ([9b1420f3](https://github.com/LouisMazel/maz-ui/commit/9b1420f3))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v3.25.3...v3.25.4

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v3.25.3...v3.25.4)

### 🏡 Chore

- Update CHANGELOG.md ([b12d36cd](https://github.com/LouisMazel/maz-ui/commit/b12d36cd))
- **release:** Bump version to v3.25.4 ([a35c9144](https://github.com/LouisMazel/maz-ui/commit/a35c9144))

### 🎨 Styles

- **maz-ui:** MazCard - add radius to header for collapsible card ([414eabec](https://github.com/LouisMazel/maz-ui/commit/414eabec))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v3.25.2...v3.25.3

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v3.25.2...v3.25.3)

### 🏡 Chore

- Update CHANGELOG.md ([52122663](https://github.com/LouisMazel/maz-ui/commit/52122663))
- **release:** Bump version to v3.25.3 ([ce064c79](https://github.com/LouisMazel/maz-ui/commit/ce064c79))

### ✅ Tests

- **maz-ui:** MazCard - fix test ([c34e49f0](https://github.com/LouisMazel/maz-ui/commit/c34e49f0))

### 🎨 Styles

- **maz-ui:** MazCard - correct header color border and animation ([f6844e67](https://github.com/LouisMazel/maz-ui/commit/f6844e67))
- **maz-ui:** Decrease default border width to 1px (0.063rem) ([80b59011](https://github.com/LouisMazel/maz-ui/commit/80b59011))
- **maz-ui:** MazStepper - use default border ([c5ad8480](https://github.com/LouisMazel/maz-ui/commit/c5ad8480))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v3.25.1...v3.25.2

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v3.25.1...v3.25.2)

### 🩹 Fixes

- **maz-ui:** UseTimer - stop method reset the timer ([601dbafd](https://github.com/LouisMazel/maz-ui/commit/601dbafd))

### 🏡 Chore

- Update CHANGELOG.md ([d9a78834](https://github.com/LouisMazel/maz-ui/commit/d9a78834))
- **release:** Bump version to v3.25.2 ([f3b5fe91](https://github.com/LouisMazel/maz-ui/commit/f3b5fe91))

### 🎨 Styles

- **maz-ui:** MazCard - use default background color and add borders in dark mode ([83c3ec5d](https://github.com/LouisMazel/maz-ui/commit/83c3ec5d))
- **maz-ui:** MazTabs - update indicator style, use default background color and add borders in dark mode ([7e7bd10b](https://github.com/LouisMazel/maz-ui/commit/7e7bd10b))
- **maz-ui:** Increase default border-radius vars to 0.7rem ([3d09f74c](https://github.com/LouisMazel/maz-ui/commit/3d09f74c))
- **maz-ui:** MazBadge & MazCheckbox - adjust border-radius ([f257fae0](https://github.com/LouisMazel/maz-ui/commit/f257fae0))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v3.25.0...v3.25.1

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v3.25.0...v3.25.1)

### 🩹 Fixes

- **maz-ui:** MazDropdown - button container take full space ([9c92d35f](https://github.com/LouisMazel/maz-ui/commit/9c92d35f))

### 🏡 Chore

- Update CHANGELOG.md ([40113d24](https://github.com/LouisMazel/maz-ui/commit/40113d24))
- **release:** Bump version to v3.25.1 ([cf9ff0e2](https://github.com/LouisMazel/maz-ui/commit/cf9ff0e2))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v3.24.0...v3.25.0

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v3.24.0...v3.25.0)

### 🚀 Enhancements

- **maz-ui:** MazDropdown - can be trigger by a custom element or component ([f97a763f](https://github.com/LouisMazel/maz-ui/commit/f97a763f))

### 💅 Refactors

- **maz-ui:** Components inherits class and style on root element ([e357e687](https://github.com/LouisMazel/maz-ui/commit/e357e687))
- **cli:** Remove snapshot test in template ([ed3a2473](https://github.com/LouisMazel/maz-ui/commit/ed3a2473))

### 🏡 Chore

- Update CHANGELOG.md ([62a9bd19](https://github.com/LouisMazel/maz-ui/commit/62a9bd19))
- **docs:** Upgrade vitepress ([2e8f2763](https://github.com/LouisMazel/maz-ui/commit/2e8f2763))
- **maz-ui:** Upgrade vite to v5 ([87ca4646](https://github.com/LouisMazel/maz-ui/commit/87ca4646))
- **release:** Bump version to v3.25.0 ([7e147c11](https://github.com/LouisMazel/maz-ui/commit/7e147c11))

### ✅ Tests

- **maz-ui:** Remove snapshots ([9a40911f](https://github.com/LouisMazel/maz-ui/commit/9a40911f))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v3.23.5...v3.24.0

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v3.23.5...v3.24.0)

### 🚀 Enhancements

- UseTimer - add composable to manage timer ([c363f3e4](https://github.com/LouisMazel/maz-ui/commit/c363f3e4))
- **maz-ui:** Toaster - add message method, icons to other methods and progress bar ([73b9368f](https://github.com/LouisMazel/maz-ui/commit/73b9368f))
- **nuxt-module:** Add auto-import of useTimer composable ([9e7a62c8](https://github.com/LouisMazel/maz-ui/commit/9e7a62c8))

### 🩹 Fixes

- **nuxt-module:** Maz-icon-path - provide path to vueApp ([eaba4f4e](https://github.com/LouisMazel/maz-ui/commit/eaba4f4e))
- **docs:** Repo url to edit doc ([885b03ac](https://github.com/LouisMazel/maz-ui/commit/885b03ac))

### 💅 Refactors

- **maz-ui:** MazDropdown - add chevron icon ([83fb6e9f](https://github.com/LouisMazel/maz-ui/commit/83fb6e9f))
- **maz-ui:** MazInputTags - improve tag sizes to avoid glitch ([e08f395a](https://github.com/LouisMazel/maz-ui/commit/e08f395a))
- **maz-ui:** MazRadioButtons - accessibility - button focusables and can be selectable with keyboard (space) ([63526781](https://github.com/LouisMazel/maz-ui/commit/63526781))
- **maz-ui:** MazBtn - add better type for variant prop ([0de90030](https://github.com/LouisMazel/maz-ui/commit/0de90030))
- **maz-ui:** MazInput - use dark pseudo-class in css ([c30388bb](https://github.com/LouisMazel/maz-ui/commit/c30388bb))
- **maz-ui:** MazAvatar, MazCard, MazInputTags - use default border size for components ([0fe0d4bc](https://github.com/LouisMazel/maz-ui/commit/0fe0d4bc))

### 🏡 Chore

- Update CHANGELOG.md ([108c9784](https://github.com/LouisMazel/maz-ui/commit/108c9784))
- **maz-ui:** Lint & format code ([438b4cef](https://github.com/LouisMazel/maz-ui/commit/438b4cef))
- **maz-ui:** Tailwind.config - remove commented code ([ce7e8885](https://github.com/LouisMazel/maz-ui/commit/ce7e8885))
- Disable prettier in vscode settings ([a474c16a](https://github.com/LouisMazel/maz-ui/commit/a474c16a))
- Upgradedependencies ([6826c5ee](https://github.com/LouisMazel/maz-ui/commit/6826c5ee))
- **release:** Bump version to v3.24.0 ([39e35972](https://github.com/LouisMazel/maz-ui/commit/39e35972))

### ✅ Tests

- **maz-ui:** MazInputTags - add test unit ([fecc887c](https://github.com/LouisMazel/maz-ui/commit/fecc887c))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v3.23.4...v3.23.5

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v3.23.4...v3.23.5)

### 🏡 Chore

- Update CHANGELOG.md ([0574f4e3](https://github.com/LouisMazel/maz-ui/commit/0574f4e3))
- **maz-ui:** Bump version to 3.23.4 ([148cabd1](https://github.com/LouisMazel/maz-ui/commit/148cabd1))
- **release:** Bump version to v3.23.5 ([8dbcae97](https://github.com/LouisMazel/maz-ui/commit/8dbcae97))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v3.23.3...v3.23.4

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v3.23.3...v3.23.4)

### 🩹 Fixes

- **nuxt-module:** Aos - install plugin ([50733c6c](https://github.com/LouisMazel/maz-ui/commit/50733c6c))

### 🏡 Chore

- Update CHANGELOG.md ([d0b1c904](https://github.com/LouisMazel/maz-ui/commit/d0b1c904))
- **release:** Bump version to v3.23.4 ([0c6c864e](https://github.com/LouisMazel/maz-ui/commit/0c6c864e))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v3.23.2...v3.23.3

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v3.23.2...v3.23.3)

### 💅 Refactors

- **docs:** Use css package exports ([5f91cf57](https://github.com/LouisMazel/maz-ui/commit/5f91cf57))
- **nuxt-module:** Improve composables to support server side ([#752](https://github.com/LouisMazel/maz-ui/pull/752))

### 📖 Documentation

- **docs:** Remove typescript recommandation part in getting started ([d32bbe4e](https://github.com/LouisMazel/maz-ui/commit/d32bbe4e))

### 🏡 Chore

- Update CHANGELOG.md ([11d62f30](https://github.com/LouisMazel/maz-ui/commit/11d62f30))
- Upgrade dependencies ([#749](https://github.com/LouisMazel/maz-ui/pull/749))
- Upgrade dependencies ([#751](https://github.com/LouisMazel/maz-ui/pull/751))
- **release:** Bump version to v3.23.3 ([887a7f12](https://github.com/LouisMazel/maz-ui/commit/887a7f12))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v3.23.1...v3.23.2

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v3.23.1...v3.23.2)

### 🩹 Fixes

- **maz-ui:** Resolvers - add folder to npm pack ([9cb45f29](https://github.com/LouisMazel/maz-ui/commit/9cb45f29))

### 🏡 Chore

- Update CHANGELOG.md ([f58113a0](https://github.com/LouisMazel/maz-ui/commit/f58113a0))
- **release:** Bump version to v3.23.2 ([7f4a95a9](https://github.com/LouisMazel/maz-ui/commit/7f4a95a9))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v3.23.0...v3.23.1

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v3.23.0...v3.23.1)

### 🩹 Fixes

- **maz-ui:** Resolvers - correct format to be require with vite ([6d35ecb1](https://github.com/LouisMazel/maz-ui/commit/6d35ecb1))

### 🏡 Chore

- Update CHANGELOG.md ([a8ea0d04](https://github.com/LouisMazel/maz-ui/commit/a8ea0d04))
- **release:** Bump version to v3.23.1 ([9c4c9f08](https://github.com/LouisMazel/maz-ui/commit/9c4c9f08))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v3.22.4...v3.23.0

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v3.22.4...v3.23.0)

### 🚀 Enhancements

- **maz-ui:** Add resolvers for unplugin-vue-components ([bfcb2e84](https://github.com/LouisMazel/maz-ui/commit/bfcb2e84))

### 💅 Refactors

- **maz-ui:** MazSelect - improve search filter to support cyrilic alphabet ([dce86776](https://github.com/LouisMazel/maz-ui/commit/dce86776))

### 🏡 Chore

- Update CHANGELOG.md ([d2a71502](https://github.com/LouisMazel/maz-ui/commit/d2a71502))
- **release:** Bump version to v3.23.0 ([66187b20](https://github.com/LouisMazel/maz-ui/commit/66187b20))

### 🎨 Styles

- **maz-ui:** MazDialog\* - change open animation from translateY to scale ([1defb9ea](https://github.com/LouisMazel/maz-ui/commit/1defb9ea))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v3.22.3...v3.22.4

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v3.22.3...v3.22.4)

### 💅 Refactors

- **maz-ui:** MazGallery - add option to choose color of borders between images ([b20a0ae8](https://github.com/LouisMazel/maz-ui/commit/b20a0ae8))

### 🏡 Chore

- Update CHANGELOG.md ([0eba6496](https://github.com/LouisMazel/maz-ui/commit/0eba6496))
- Upgrade dependencies ([dca172f8](https://github.com/LouisMazel/maz-ui/commit/dca172f8))
- **release:** Bump version to v3.22.4 ([e1ce0f33](https://github.com/LouisMazel/maz-ui/commit/e1ce0f33))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v3.22.2...v3.22.3

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v3.22.2...v3.22.3)

### 🩹 Fixes

- **docs:** UseIdleTimeout - definition const ([d36cfa80](https://github.com/LouisMazel/maz-ui/commit/d36cfa80))

### 💅 Refactors

- **docs:** Country-code-to-unicode-flag - add documentation ([#730](https://github.com/LouisMazel/maz-ui/pull/730))
- **maz-ui:** MazPhoneNumberInput - add slots to replace flags ([f20915e0](https://github.com/LouisMazel/maz-ui/commit/f20915e0))

### 🏡 Chore

- Update CHANGELOG.md ([50c7b81a](https://github.com/LouisMazel/maz-ui/commit/50c7b81a))
- **release:** Bump version to v3.22.3 ([52f850f4](https://github.com/LouisMazel/maz-ui/commit/52f850f4))

### 🎨 Styles

- **docs:** Color of warning block for dark theme ([933a141d](https://github.com/LouisMazel/maz-ui/commit/933a141d))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v3.22.1...v3.22.2

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v3.22.1...v3.22.2)

### 🩹 Fixes

- **docs:** MazPhoneNumberInput - typo ([01eedf64](https://github.com/LouisMazel/maz-ui/commit/01eedf64))
- Import nuxt composables from #imports ([#727](https://github.com/LouisMazel/maz-ui/pull/727))

### 🏡 Chore

- Update CHANGELOG.md ([3f29a1ee](https://github.com/LouisMazel/maz-ui/commit/3f29a1ee))
- Upgrade dependencies ([#728](https://github.com/LouisMazel/maz-ui/pull/728))
- **release:** Bump version to v3.22.2 ([462a5e28](https://github.com/LouisMazel/maz-ui/commit/462a5e28))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))
- Daniel Roe ([@danielroe](http://github.com/danielroe))

## v3.22.0...v3.22.1

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v3.22.0...v3.22.1)

### 💅 Refactors

- **maz-ui:** MazInputTags - use same border color as MazInput ([c3fb08d3](https://github.com/LouisMazel/maz-ui/commit/c3fb08d3))
- **maz-ui:** MazInput - inherit class and style attributes in root element ([55651ff4](https://github.com/LouisMazel/maz-ui/commit/55651ff4))
- **maz-ui:** MazTextarea - inherit class and style attributes in root element ([adcb2a32](https://github.com/LouisMazel/maz-ui/commit/adcb2a32))
- **maz-ui:** MazSelect - inherit class and style attributes in root element ([e048bd06](https://github.com/LouisMazel/maz-ui/commit/e048bd06))
- **maz-ui:** MazPhoneNumberInput - Add new options to display country name & choose selector size ([7ec7d285](https://github.com/LouisMazel/maz-ui/commit/7ec7d285))

### 🏡 Chore

- Update CHANGELOG.md ([15cb195e](https://github.com/LouisMazel/maz-ui/commit/15cb195e))
- **release:** Bump version to v3.22.1 ([29cbceda](https://github.com/LouisMazel/maz-ui/commit/29cbceda))

### ✅ Tests

- **maz-ui:** Update snapshots ([95bdddde](https://github.com/LouisMazel/maz-ui/commit/95bdddde))

### 🎨 Styles

- **docs:** Color of link in detail blocks ([982d7238](https://github.com/LouisMazel/maz-ui/commit/982d7238))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v3.21.5...v3.22.0

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v3.21.5...v3.22.0)

### 🩹 Fixes

- **cli:** Create-files - fix typo ([b4d767f4](https://github.com/LouisMazel/maz-ui/commit/b4d767f4))

### 🏡 Chore

- Update CHANGELOG.md ([f5b0cdf2](https://github.com/LouisMazel/maz-ui/commit/f5b0cdf2))
- **release:** Bump version to v3.22.0 ([7041c313](https://github.com/LouisMazel/maz-ui/commit/7041c313))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v3.21.4...v3.21.5

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v3.21.4...v3.21.5)

### 🩹 Fixes

- **docs:** MazPhoneNumberInput - typo ([55f3e42f](https://github.com/LouisMazel/maz-ui/commit/55f3e42f))
- **maz-ui:** MazInput - align text label to the left ([fdab4549](https://github.com/LouisMazel/maz-ui/commit/fdab4549))

### 💅 Refactors

- **maz-ui:** UseThemeHandler - vars naming - internalTheme to selectedTheme ([3f8d2471](https://github.com/LouisMazel/maz-ui/commit/3f8d2471))
- **docs:** MazDropdown - add MenuItem type ([804ec4be](https://github.com/LouisMazel/maz-ui/commit/804ec4be))

### 🏡 Chore

- Update CHANGELOG.md ([d51c92e7](https://github.com/LouisMazel/maz-ui/commit/d51c92e7))
- **release:** Bump version to v3.21.5 ([cdc18653](https://github.com/LouisMazel/maz-ui/commit/cdc18653))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v3.21.3...v3.21.4

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v3.21.3...v3.21.4)

### 💅 Refactors

- **maz-ui:** MazPhoneNumberInput - add options to disable validation UI states ([#719](https://github.com/LouisMazel/maz-ui/pull/719))

### 🏡 Chore

- Update CHANGELOG.md ([051ef1ce](https://github.com/LouisMazel/maz-ui/commit/051ef1ce))
- Upgrade dependencies ([#720](https://github.com/LouisMazel/maz-ui/pull/720))
- **release:** Bump version to v3.21.4 ([7980b43a](https://github.com/LouisMazel/maz-ui/commit/7980b43a))

### ✅ Tests

- **maz-ui:** UseThemeHandler - fix tests ([dd524ace](https://github.com/LouisMazel/maz-ui/commit/dd524ace))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v3.21.2...v3.21.3

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v3.21.2...v3.21.3)

### 💅 Refactors

- **maz-ui:** MazDropdown - set default position to 'bottom left' ([6562a3f7](https://github.com/LouisMazel/maz-ui/commit/6562a3f7))

### 🏡 Chore

- Update CHANGELOG.md ([902a57a9](https://github.com/LouisMazel/maz-ui/commit/902a57a9))
- **release:** Bump version to v3.21.3 ([708322af](https://github.com/LouisMazel/maz-ui/commit/708322af))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v3.21.1...v3.21.2

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v3.21.1...v3.21.2)

### 💅 Refactors

- **maz-ui:** UseThemeHandler - not set theme.value with method autoSetTheme ([1e99f1e0](https://github.com/LouisMazel/maz-ui/commit/1e99f1e0))
- **maz-ui:** MazDropdown - option to add classes to menu item ([027fcc68](https://github.com/LouisMazel/maz-ui/commit/027fcc68))

### 🏡 Chore

- Update CHANGELOG.md ([91502a87](https://github.com/LouisMazel/maz-ui/commit/91502a87))
- **release:** Bump version to v3.21.2 ([700315bd](https://github.com/LouisMazel/maz-ui/commit/700315bd))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v3.21.0...v3.21.1

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v3.21.0...v3.21.1)

### 🩹 Fixes

- **docs:** MazDropdown - typo ([4fffb3e6](https://github.com/LouisMazel/maz-ui/commit/4fffb3e6))

### 💅 Refactors

- **maz-ui:** MazBtn - hover color for transparent color ([2fe1870a](https://github.com/LouisMazel/maz-ui/commit/2fe1870a))

### 🏡 Chore

- Update CHANGELOG.md ([28e9b01e](https://github.com/LouisMazel/maz-ui/commit/28e9b01e))
- **release:** Bump version to v3.21.1 ([df0b3052](https://github.com/LouisMazel/maz-ui/commit/df0b3052))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v3.20.0...v3.21.0

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v3.20.0...v3.21.0)

### 🚀 Enhancements

- **lib:** Maz-dropdown - new component ([2eeb7698](https://github.com/LouisMazel/maz-ui/commit/2eeb7698))
- **docs:** MazDropdown - add documentation ([11d03218](https://github.com/LouisMazel/maz-ui/commit/11d03218))
- **maz-ui:** MazDropdown - new component ([d0ff3166](https://github.com/LouisMazel/maz-ui/commit/d0ff3166))

### 💅 Refactors

- **lib:** Improve accessibility ([b43d1e9f](https://github.com/LouisMazel/maz-ui/commit/b43d1e9f))
- **maz-ui:** Refactor debounce helper to improve TS support ([8026819c](https://github.com/LouisMazel/maz-ui/commit/8026819c))

### 🏡 Chore

- Update CHANGELOG.md ([a986c159](https://github.com/LouisMazel/maz-ui/commit/a986c159))
- Bump eslint-plugin-sonarjs from 0.22.0 to 0.23.0 ([#712](https://github.com/LouisMazel/maz-ui/pull/712))
- Change commitlint scope lib to maz-ui ([c9e6e506](https://github.com/LouisMazel/maz-ui/commit/c9e6e506))
- Change commitlint scope mazui-cli to @mazui/cli ([ef804674](https://github.com/LouisMazel/maz-ui/commit/ef804674))
- **docs:** Add word to dictionnary ([1a55d335](https://github.com/LouisMazel/maz-ui/commit/1a55d335))
- **playground:** Reinit view ([ea2689c1](https://github.com/LouisMazel/maz-ui/commit/ea2689c1))
- Update dependencies ([47026acd](https://github.com/LouisMazel/maz-ui/commit/47026acd))
- **release:** Bump version to v3.21.0 ([fc47bcef](https://github.com/LouisMazel/maz-ui/commit/fc47bcef))

### ✅ Tests

- **maz-ui:** MazDropdown - add unit tests ([fdcdd6d1](https://github.com/LouisMazel/maz-ui/commit/fdcdd6d1))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v3.19.3...v3.20.0

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v3.19.3...v3.20.0)

### 🚀 Enhancements

- **lib:** Maz-select - add select multiple options ([bbb677b8](https://github.com/LouisMazel/maz-ui/commit/bbb677b8))
- **lib:** Maz-select - add select multiple options ([6e3b7c35](https://github.com/LouisMazel/maz-ui/commit/6e3b7c35))

### 💅 Refactors

- **lib:** MazCheckbox - style and animations improvements + size option support ([240fee3c](https://github.com/LouisMazel/maz-ui/commit/240fee3c))
- **docs:** MazCheckbox - improve and update doc with size option ([179a3361](https://github.com/LouisMazel/maz-ui/commit/179a3361))
- **docs:** Update doc theme colors ([f91be598](https://github.com/LouisMazel/maz-ui/commit/f91be598))
- **docs:** MazSelect - add documentation for multi-select input ([0de4717e](https://github.com/LouisMazel/maz-ui/commit/0de4717e))

### 🏡 Chore

- Update CHANGELOG.md ([ba7b2c46](https://github.com/LouisMazel/maz-ui/commit/ba7b2c46))
- **docs:** Url to github ([15f1e1ff](https://github.com/LouisMazel/maz-ui/commit/15f1e1ff))
- Update dependencies ([#706](https://github.com/LouisMazel/maz-ui/pull/706))
- **release:** Bump version to v3.20.0 ([0ed699a7](https://github.com/LouisMazel/maz-ui/commit/0ed699a7))

### ✅ Tests

- **lib:** MazCheckbox - add test units ([52ce7aca](https://github.com/LouisMazel/maz-ui/commit/52ce7aca))
- **lib:** MazPhoneNumberInput - update snapshot ([c4866fdf](https://github.com/LouisMazel/maz-ui/commit/c4866fdf))
- **lib:** MazSelect - add unit test for multiple feature ([9082d3d1](https://github.com/LouisMazel/maz-ui/commit/9082d3d1))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v3.19.2...v3.19.3

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v3.19.2...v3.19.3)

### 💅 Refactors

- **lib:** Maz-phone-number-input - no using lazy-loading of child components ([9bc1a679](https://github.com/LouisMazel/maz-ui/commit/9bc1a679))

### 🏡 Chore

- Update CHANGELOG.md ([a3267902](https://github.com/LouisMazel/maz-ui/commit/a3267902))
- Upgrade deps ([30654572](https://github.com/LouisMazel/maz-ui/commit/30654572))
- Update dependencies ([525eb95c](https://github.com/LouisMazel/maz-ui/commit/525eb95c))
- **deps-dev:** Bump eslint-plugin-vue from 9.18.0 to 9.18.1 ([#700](https://github.com/LouisMazel/maz-ui/pull/700))
- **release:** Bump version to v3.19.3 ([51e258f4](https://github.com/LouisMazel/maz-ui/commit/51e258f4))

### ✅ Tests

- **lib:** MazPhoneNumberInput - update snapshot ([43415ee7](https://github.com/LouisMazel/maz-ui/commit/43415ee7))

### 🤖 CI

- Run test pipelines when pnpm-lock.yaml is updated ([2077b74b](https://github.com/LouisMazel/maz-ui/commit/2077b74b))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v3.19.1...v3.19.2

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v3.19.1...v3.19.2)

### 🩹 Fixes

- **lib:** Theme-handler - SSR compatibility - wait client side to access to localstorage ([fc83e827](https://github.com/LouisMazel/maz-ui/commit/fc83e827))
- **lib:** MazLazyImg - use correct attributes of v-lazy-img directive ([d0d24efc](https://github.com/LouisMazel/maz-ui/commit/d0d24efc))

### 💅 Refactors

- **lib:** Theme-handler - add method to set system theme ([d8de257d](https://github.com/LouisMazel/maz-ui/commit/d8de257d))
- **lib:** Theme-handler - improvements about current theme selected ([494feb26](https://github.com/LouisMazel/maz-ui/commit/494feb26))

### 🏡 Chore

- Update CHANGELOG.md ([c199e013](https://github.com/LouisMazel/maz-ui/commit/c199e013))
- **docs:** Upgrade vitepress to rc ([e80c5889](https://github.com/LouisMazel/maz-ui/commit/e80c5889))
- **docs:** Typo ([8abfaa3f](https://github.com/LouisMazel/maz-ui/commit/8abfaa3f))
- Update dependencies ([edf644a2](https://github.com/LouisMazel/maz-ui/commit/edf644a2))
- **lib:** Remove old unused components ([66ab3b36](https://github.com/LouisMazel/maz-ui/commit/66ab3b36))
- **release:** Bump version to v3.19.2 ([9354b570](https://github.com/LouisMazel/maz-ui/commit/9354b570))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v3.19.0...v3.19.1

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v3.19.0...v3.19.1)

### 🩹 Fixes

- **lib:** MazPicker - trouble with first-day-of-week according with the timezone ([007032e3](https://github.com/LouisMazel/maz-ui/commit/007032e3))

### 💅 Refactors

- **docs:** MazPicker - add basic example ([f77d8600](https://github.com/LouisMazel/maz-ui/commit/f77d8600))

### 🏡 Chore

- Update CHANGELOG.md ([379639fb](https://github.com/LouisMazel/maz-ui/commit/379639fb))
- Update dependencies ([#683](https://github.com/LouisMazel/maz-ui/pull/683))
- **release:** Bump version to v3.19.1 ([3ab5b3c5](https://github.com/LouisMazel/maz-ui/commit/3ab5b3c5))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v3.18.2...v3.19.0

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v3.18.2...v3.19.0)

### 🩹 Fixes

- **lib:** MazPhoneNumberInput - updating data and model when changing country ([85fc0fef](https://github.com/LouisMazel/maz-ui/commit/85fc0fef))

### 💅 Refactors

- **lib:** Maz-phone-number-input - formatting and fix bugs ([1d344651](https://github.com/LouisMazel/maz-ui/commit/1d344651))
- **lib:** MazPhoneNumberInput - add option to disabled formatting as you type ([acde6c4b](https://github.com/LouisMazel/maz-ui/commit/acde6c4b))
- **lib:** MazPhoneNumberInput - add option to choose locale of countries list ([54a51bbb](https://github.com/LouisMazel/maz-ui/commit/54a51bbb))
- **docs:** MazPhoneNumberInput - update documentation with changes ([8d3bf588](https://github.com/LouisMazel/maz-ui/commit/8d3bf588))
- **lib:** MazSelect - improve search feature and better ux ([4b4defaa](https://github.com/LouisMazel/maz-ui/commit/4b4defaa))
- **lib:** Toaster - improve spacing between elements ([25df7345](https://github.com/LouisMazel/maz-ui/commit/25df7345))

### 🏡 Chore

- Update CHANGELOG.md ([a5d98537](https://github.com/LouisMazel/maz-ui/commit/a5d98537))
- **cli:** According log to state ([0fcec8a3](https://github.com/LouisMazel/maz-ui/commit/0fcec8a3))
- **playground:** Init view ([2c5d1791](https://github.com/LouisMazel/maz-ui/commit/2c5d1791))
- **release:** Bump version to v3.19.0 ([ed5c3620](https://github.com/LouisMazel/maz-ui/commit/ed5c3620))

### ✅ Tests

- **lib:** MazPhoneNumberInput - add unit tests ([dadd5045](https://github.com/LouisMazel/maz-ui/commit/dadd5045))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v3.18.1...v3.18.2

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v3.18.1...v3.18.2)

### 🩹 Fixes

- **lib:** Toaster - add link and action to toaster options declaration type ([2e3475e7](https://github.com/LouisMazel/maz-ui/commit/2e3475e7))

### 💅 Refactors

- Changelog generator script ([3a983428](https://github.com/LouisMazel/maz-ui/commit/3a983428))

### 🏡 Chore

- Update CHANGELOG.md ([2bdbe836](https://github.com/LouisMazel/maz-ui/commit/2bdbe836))
- Update CHANGELOG.md ([ea06cbc3](https://github.com/LouisMazel/maz-ui/commit/ea06cbc3))
- Update dependencies ([69a4f546](https://github.com/LouisMazel/maz-ui/commit/69a4f546))
- **release:** Bump version to v3.18.2 ([b5bfb93a](https://github.com/LouisMazel/maz-ui/commit/b5bfb93a))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v3.18.0...v3.18.1

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v3.18.0...v3.18.1)

### 🚀 Enhancements

- Use changelogen instead of lerna-changelog ([#669](https://github.com/LouisMazel/maz-ui/pull/669))
- **lib:** Toaster - add option to add link or action ([6a58c72b](https://github.com/LouisMazel/maz-ui/commit/6a58c72b))

### 🏡 Chore

- **release:** Bump version to v3.18.1 ([da7c1e64](https://github.com/LouisMazel/maz-ui/commit/da7c1e64))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## [3.18.0](https://github.com/LouisMazel/maz-ui/compare/v3.17.1...v3.18.0) (2023-10-18)

### Features

- maz-gallery & maz-card - add support of thumbnail ([f5de1b4](https://github.com/LouisMazel/maz-ui/commit/f5de1b42da5c63848389be23c0acf97cde0fc93d))

### Performance Improvements

- **lib:** lazy-loading of components and icons + reduce bundle size ([5407483](https://github.com/LouisMazel/maz-ui/commit/5407483a388d844b052acf0b3dac3e02fe0f770e))

## [3.17.1-alpha.9](https://github.com/LouisMazel/maz-ui/compare/v3.17.1-alpha.8...v3.17.1-alpha.9) (2023-10-18)

**Note:** Version bump only for package root

## [3.17.1-alpha.8](https://github.com/LouisMazel/maz-ui/compare/v3.17.1-alpha.7...v3.17.1-alpha.8) (2023-10-18)

**Note:** Version bump only for package root

## [3.17.1-alpha.7](https://github.com/LouisMazel/maz-ui/compare/v3.17.1...v3.17.1-alpha.7) (2023-10-17)

### Performance Improvements

- **lib:** lazy-loading of components and icons + reduce bundle size ([89e000a](https://github.com/LouisMazel/maz-ui/commit/89e000aeaa54ea12be2932028bd71e1309ee66a7))

## [3.17.1-alpha.6](https://github.com/LouisMazel/maz-ui/compare/v3.17.1-alpha.5...v3.17.1-alpha.6) (2023-10-12)

### Performance Improvements

- **lib:** lazy-loading of components and icons + reduce bundle size with remove duplicated imports ([c357d9d](https://github.com/LouisMazel/maz-ui/commit/c357d9d9f0f770bea3d34f0690df4da19504a720))

## [3.17.1-alpha.5](https://github.com/LouisMazel/maz-ui/compare/v3.17.1-alpha.4...v3.17.1-alpha.5) (2023-09-29)

**Note:** Version bump only for package root

## [3.17.1-alpha.4](https://github.com/LouisMazel/maz-ui/compare/v3.17.1-alpha.3...v3.17.1-alpha.4) (2023-09-29)

**Note:** Version bump only for package root

## [3.17.1-alpha.3](https://github.com/LouisMazel/maz-ui/compare/v3.17.1-alpha.2...v3.17.1-alpha.3) (2023-09-29)

**Note:** Version bump only for package root

## [3.17.1-alpha.2](https://github.com/LouisMazel/maz-ui/compare/v3.17.1-alpha.1...v3.17.1-alpha.2) (2023-09-29)

**Note:** Version bump only for package root

## [3.17.1-alpha.1](https://github.com/LouisMazel/maz-ui/compare/v3.17.1-alpha.0...v3.17.1-alpha.1) (2023-09-29)

**Note:** Version bump only for package root

## [3.17.1-alpha.0](https://github.com/LouisMazel/maz-ui/compare/v3.17.0...v3.17.1-alpha.0) (2023-09-29)

### Features

- **lib:** add helper to transform locale to unicode flag ([5f89873](https://github.com/LouisMazel/maz-ui/commit/5f89873c71d97956f3a57cdf1b17260b996a3912))

## [3.17.0](https://github.com/LouisMazel/maz-ui/compare/v3.16.0...v3.17.0) (2023-09-28)

**Note:** Version bump only for package root

## [3.16.1-alpha.0](https://github.com/LouisMazel/maz-ui/compare/v3.16.0...v3.16.1-alpha.0) (2023-09-28)

### Features

- add @mazui/cli to generate theme ([5b64c1c](https://github.com/LouisMazel/maz-ui/commit/5b64c1c51f6e20a8cb3f5c9ca00af5158f3734eb))

## [3.16.0](https://github.com/LouisMazel/maz-ui/compare/v3.15.3...v3.16.0) (2023-09-27)

### Features

- **nuxt-module:** add option to set default path of maz icon path ([b83e565](https://github.com/LouisMazel/maz-ui/commit/b83e565361838ca476ca3b8432451e91cc74bcd1))

## [3.15.3](https://github.com/LouisMazel/maz-ui/compare/v3.15.1...v3.15.3) (2023-09-26)

### Bug Fixes

- **nuxt-module:** correct file path to components for production ([8ded09a](https://github.com/LouisMazel/maz-ui/commit/8ded09a3d8ba874bd647ee8777f47215be42df7a))

## [3.15.1](https://github.com/LouisMazel/maz-ui/compare/v3.15.0...v3.15.1) (2023-09-26)

**Note:** Version bump only for package root

## [3.15.0](https://github.com/LouisMazel/maz-ui/compare/v3.14.3-alpha.3...v3.15.0) (2023-09-26)

**Note:** Version bump only for package root

## [3.14.3-alpha.3](https://github.com/LouisMazel/maz-ui/compare/v3.14.3-alpha.2...v3.14.3-alpha.3) (2023-09-26)

**Note:** Version bump only for package root

## [3.14.3-alpha.2](https://github.com/LouisMazel/maz-ui/compare/v3.14.3-alpha.1...v3.14.3-alpha.2) (2023-09-26)

**Note:** Version bump only for package root

## [3.14.3-alpha.1](https://github.com/LouisMazel/maz-ui/compare/v3.14.3-alpha.0...v3.14.3-alpha.1) (2023-09-26)

**Note:** Version bump only for package root

## [3.14.3-alpha.0](https://github.com/LouisMazel/maz-ui/compare/v3.14.2...v3.14.3-alpha.0) (2023-09-26)

### Features

- add new workspace to dev nuxt-module ([7d8c776](https://github.com/LouisMazel/maz-ui/commit/7d8c776d658c0ca4faaa5b418a18d4e0bcb207d3))

## [3.14.2](https://github.com/LouisMazel/maz-ui/compare/v3.14.1...v3.14.2) (2023-09-22)

### Bug Fixes

- **lib:** nuxt module - correct path to module types for options ([b59bd9b](https://github.com/LouisMazel/maz-ui/commit/b59bd9bca3176211f75d37e2997f51c47699b972))

## [3.14.1](https://github.com/LouisMazel/maz-ui/compare/v3.14.0...v3.14.1) (2023-09-22)

### Bug Fixes

- **lib:** v-fullscreen-img - add lazy loading of vue-scrollto ([c1343d7](https://github.com/LouisMazel/maz-ui/commit/c1343d70da18453620010bdb4c7f5af8f7c2a4cb))

## [3.14.0](https://github.com/LouisMazel/maz-ui/compare/v3.13.0...v3.14.0) (2023-09-22)

### Bug Fixes

- **cli:** use correct path to import component in doc template ([dc29e4e](https://github.com/LouisMazel/maz-ui/commit/dc29e4e4dc32eace9f9d375fc0e70207016c476b))
- **docs:** lazy-img - remove useless code ([e194f38](https://github.com/LouisMazel/maz-ui/commit/e194f3878964b5a3921767851100c56c51cd2a5c))
- **docs:** zoom-img - typo ([b4f2091](https://github.com/LouisMazel/maz-ui/commit/b4f20918f68f331b2d0fe10874bb17958ea24054))

### Features

- add new MazFullscreenLoader component ([32fd370](https://github.com/LouisMazel/maz-ui/commit/32fd3709e1bbcea7cf0c3aa67dea0614b70559ca))
- add new v-fullscreen-img directive ([373483a](https://github.com/LouisMazel/maz-ui/commit/373483ad0841f6781e51fce06576bc356294643f))
- **lib:** nuxt module - add auto-import of multiple composables, directives and plugins ([d0020c6](https://github.com/LouisMazel/maz-ui/commit/d0020c65dd9f00ec70cc9487cb2e98b236df4e79))

## [3.13.0](https://github.com/LouisMazel/maz-ui/compare/v3.12.2...v3.13.0) (2023-09-20)

### Bug Fixes

- **lib:** package exports declarations - set default has the last one ([c82b1f6](https://github.com/LouisMazel/maz-ui/commit/c82b1f647b441db90b74e1cc7794c9e927a6efa9))

### Features

- **lib:** add default animation delay to aos plugin ([96041a1](https://github.com/LouisMazel/maz-ui/commit/96041a100c665833892cf221b4f96719d56658cd))

## [3.12.2](https://github.com/LouisMazel/maz-ui/compare/v3.12.1...v3.12.2) (2023-09-20)

### Bug Fixes

- **lib:** maz-tabs - remove id to tab bar buttons ([8bbf4a3](https://github.com/LouisMazel/maz-ui/commit/8bbf4a3f0c420df940cf822d309f0ed56db2086e))

## [3.12.1](https://github.com/LouisMazel/maz-ui/compare/v3.12.0...v3.12.1) (2023-09-20)

### Bug Fixes

- **lib:** maz-tabs - better deduction to current tab when use-anchor option is enable ([b82bf6f](https://github.com/LouisMazel/maz-ui/commit/b82bf6f0803dac2f25a3f689c09b567624a74951))

## [3.12.0](https://github.com/LouisMazel/maz-ui/compare/v3.11.4...v3.12.0) (2023-09-19)

### Bug Fixes

- **lib:** type declaration compatibility with moduleResolution 'node' ([e3bfc97](https://github.com/LouisMazel/maz-ui/commit/e3bfc97b2af1ece1efd5973331178650d3904f3a))

### Features

- **lib:** nuxt module - add auto-import of css files ([2c17f5f](https://github.com/LouisMazel/maz-ui/commit/2c17f5ff5f8771d40cec0babc730bcdfad39424e))

## [3.11.4](https://github.com/LouisMazel/maz-ui/compare/v3.11.3...v3.11.4) (2023-09-18)

**Note:** Version bump only for package root

## [3.11.3](https://github.com/LouisMazel/maz-ui/compare/v3.11.2...v3.11.3) (2023-09-18)

**Note:** Version bump only for package root

## [3.11.2](https://github.com/LouisMazel/maz-ui/compare/v3.11.1...v3.11.2) (2023-09-18)

### Bug Fixes

- component docs generating with cli ([af5088b](https://github.com/LouisMazel/maz-ui/commit/af5088ba0b4a0e8eb4f338001115d8fde1d58549))
- **lib:** type files exportation ([5291e47](https://github.com/LouisMazel/maz-ui/commit/5291e47f607c4ae6a5f263799b0ab8484ca2b447))
- **lib:** type files exportation ([063ffde](https://github.com/LouisMazel/maz-ui/commit/063ffdedbcef571d8d5ed60c425e9cd3a6369e16))
- **lib:** use postcss-nested to compile css ([d3b1e94](https://github.com/LouisMazel/maz-ui/commit/d3b1e949e2783c50face4de057d6da217edae304))

## [3.11.1](https://github.com/LouisMazel/maz-ui/compare/v3.11.0...v3.11.1) (2023-09-16)

### Bug Fixes

- **lib:** dark mode with tailwind ([2e4ee54](https://github.com/LouisMazel/maz-ui/commit/2e4ee545ed29f3f66efb6ccdaee2fba7262c0a6d))
- **lib:** declaration types file of MazChart ([82155a7](https://github.com/LouisMazel/maz-ui/commit/82155a7ffc655a8d859939b53233312550ef8d61))

## [3.11.0](https://github.com/LouisMazel/maz-ui/compare/v3.10.5...v3.11.0) (2023-09-14)

### Features

- **lib:** add tabs components ([e3b9a6b](https://github.com/LouisMazel/maz-ui/commit/e3b9a6b87703364063c8cdb4e89cf46061ff32c7))

## [3.10.5](https://github.com/LouisMazel/maz-ui/compare/v3.10.4...v3.10.5) (2023-09-14)

**Note:** Version bump only for package root

## [3.10.4](https://github.com/LouisMazel/maz-ui/compare/v3.10.3...v3.10.4) (2023-09-03)

### Bug Fixes

- **lib:** nuxt module install ([8b74b6d](https://github.com/LouisMazel/maz-ui/commit/8b74b6d14501cb7015d2a16f79e0e14583f12b6a))

## [3.10.3](https://github.com/LouisMazel/maz-ui/compare/v3.10.2...v3.10.3) (2023-09-02)

### Bug Fixes

- **lib:** nuxt module - add necessary file for component auto import ([0dccce5](https://github.com/LouisMazel/maz-ui/commit/0dccce5b13694ae5759360efad9e02771585612a))

## [3.10.2](https://github.com/LouisMazel/maz-ui/compare/v3.10.1...v3.10.2) (2023-09-02)

**Note:** Version bump only for package root

## [3.10.1](https://github.com/LouisMazel/maz-ui/compare/v3.10.0...v3.10.1) (2023-09-02)

### Bug Fixes

- **lib:** building process ([2f1bbeb](https://github.com/LouisMazel/maz-ui/commit/2f1bbebb4e1552c44e762ee485dbd5c0675ce8c8))

## [3.10.0](https://github.com/LouisMazel/maz-ui/compare/v3.9.1...v3.10.0) (2023-09-01)

### Features

- **lib:** add nuxt module to install maz-ui ([#589](https://github.com/LouisMazel/maz-ui/issues/589)) ([930cf38](https://github.com/LouisMazel/maz-ui/commit/930cf3860c924f33372f98b5087f81bb65a5ed9a))

## [3.9.1](https://github.com/LouisMazel/maz-ui/compare/v3.9.0...v3.9.1) (2023-06-08)

**Note:** Version bump only for package root

## [3.9.0](https://github.com/LouisMazel/maz-ui/compare/v3.8.0...v3.9.0) (2023-04-24)

**Note:** Version bump only for package root

## [3.8.0](https://github.com/LouisMazel/maz-ui/compare/v3.7.1...v3.8.0) (2023-03-28)

### Bug Fixes

- **lib:** maz-dialog-promise - bind good methods ([a048f0d](https://github.com/LouisMazel/maz-ui/commit/a048f0d6e48145c1e74fcbbbb8b35b50d4752903))

### Features

- **lib:** MazDialogPromise - add more options: custom buttons and responses ([9c29a61](https://github.com/LouisMazel/maz-ui/commit/9c29a61e2230ec02d3d67a054051ffc0a4e3aef1))

## [3.7.1](https://github.com/LouisMazel/maz-ui/compare/v3.7.0...v3.7.1) (2023-03-07)

### Features

- **lib:** maz-dialog - add max-height & scrollable options ([64e16c8](https://github.com/LouisMazel/maz-ui/commit/64e16c86e8ff1c565538c6ef32c48364d930495c))

## [3.7.0](https://github.com/LouisMazel/maz-ui/compare/v3.6.12...v3.7.0) (2023-03-06)

### Bug Fixes

- **docs:** dead link for filters in home ([fe5f845](https://github.com/LouisMazel/maz-ui/commit/fe5f845cf68024a549d21bd613ab282c66af5dce))
- **lib:** maz-backdrop - make component SSR compatible ([2d34cb6](https://github.com/LouisMazel/maz-ui/commit/2d34cb68c2271d81904c34089a267c76642e2ed1))
- **lib:** maz-phone-number-input - phone number formatting on initialization ([383a0cb](https://github.com/LouisMazel/maz-ui/commit/383a0cbba626d0f56ecf08017470af3066d00310))
- **lib:** use secure ipwho as locale provider (https) ([0360545](https://github.com/LouisMazel/maz-ui/commit/0360545a785349957033942a005cbaddb280a77e))
- **testing:** correct paths to lib modules ([10a2036](https://github.com/LouisMazel/maz-ui/commit/10a2036bacc07a8748d6f4d7ad38ab5ff2567a97))
- typo ([ff9125b](https://github.com/LouisMazel/maz-ui/commit/ff9125b104277f56d36bcbccef2aa814599d4b0e))

### Features

- **cli:** add maz-cli ([f48f7c5](https://github.com/LouisMazel/maz-ui/commit/f48f7c5a6eff7f9ef27bae5179fdd3ef3e1731c5))
- **lib:** maz-dialog - add with max-width & wrapper-classes props options ([720619b](https://github.com/LouisMazel/maz-ui/commit/720619bac800cfd21c266eacc4b66fe657f95092))

### Reverts

- Revert "release/3.6.13 (#492)" ([de4e067](https://github.com/LouisMazel/maz-ui/commit/de4e067736c5d09478138f19de412b32dc60a715)), closes [#492](https://github.com/LouisMazel/maz-ui/issues/492)
- Revert "chore(release): bump version to v3.7.0" ([2def308](https://github.com/LouisMazel/maz-ui/commit/2def3083343431257a702d2a19ab8a2d215736e5))

## [3.6.12](https://github.com/LouisMazel/maz-ui/compare/v3.6.11...v3.6.12) (2023-01-26)

### Bug Fixes

- **lib:** MazDialogPromise - use prop data with good button slot ([b5b7c78](https://github.com/LouisMazel/maz-ui/commit/b5b7c784ea25644e24abe602097bba5947640f93))

## [3.6.11](https://github.com/LouisMazel/maz-ui/compare/v3.6.10...v3.6.11) (2023-01-19)

**Note:** Version bump only for package root

## [3.6.7](https://github.com/LouisMazel/maz-ui/compare/v3.6.6...v3.6.7) (2022-12-25)

### Features

- **docs:** use-theme-handler - add documentation for setDarkTheme & setLightTheme methods ([143b4f8](https://github.com/LouisMazel/maz-ui/commit/143b4f86bb2b6535b90953318a36b1c32582446e))
- **lib:** add setTheme method to theme handler composable ([7a8a381](https://github.com/LouisMazel/maz-ui/commit/7a8a381e8a19c4b99460f292fafa0810b628e8d8))

## [3.6.6](https://github.com/LouisMazel/maz-ui/compare/v3.6.5...v3.6.6) (2022-12-23)

**Note:** Version bump only for package root

## [3.6.5](https://github.com/LouisMazel/maz-ui/compare/v3.6.4...v3.6.5) (2022-12-21)

**Note:** Version bump only for package root

## [3.6.4](https://github.com/LouisMazel/maz-ui/compare/v3.6.3...v3.6.4) (2022-12-17)

### Bug Fixes

- **lib:** maz-drawer - sidebar on height full screen ([5d4faeb](https://github.com/LouisMazel/maz-ui/commit/5d4faeba20c3f0e48623a93195165cc2d7a4543a))

## [3.6.3](https://github.com/LouisMazel/maz-ui/compare/v3.6.2...v3.6.3) (2022-12-17)

### Bug Fixes

- **lib:** maz-drawer - sidebar on height full screen ([3606db7](https://github.com/LouisMazel/maz-ui/commit/3606db715197ca07b2cdf403b6b64530f8349629))

## [3.6.2](https://github.com/LouisMazel/maz-ui/compare/v3.6.1...v3.6.2) (2022-12-16)

### Bug Fixes

- **lib:** danger color & maz-select ([#466](https://github.com/LouisMazel/maz-ui/issues/466)) ([5bcbdca](https://github.com/LouisMazel/maz-ui/commit/5bcbdcae3430f71aedec58cd62481a001aca4846))

### Features

- **testing:** use alias instead of local package ([#464](https://github.com/LouisMazel/maz-ui/issues/464)) ([fcb4138](https://github.com/LouisMazel/maz-ui/commit/fcb41383b9015a93f743dd338d91733490e5ba7a))

### Reverts

- Revert "chore(release): bump version to %s" ([30b0409](https://github.com/LouisMazel/maz-ui/commit/30b040922bd71a4c6b4a0603a45dea43b2ec4a41))

## [3.6.1](https://github.com/LouisMazel/maz-ui/compare/v3.6.0...v3.6.1) (2022-12-13)

**Note:** Version bump only for package root

## [3.6.0](https://github.com/LouisMazel/maz-ui/compare/v3.5.0...v3.6.0) (2022-12-13)

### Features

- **lib:** use vite 4 to build lib ([#447](https://github.com/LouisMazel/maz-ui/issues/447)) ([4a277d8](https://github.com/LouisMazel/maz-ui/commit/4a277d8e378e30a0becf2c73ba698a9458ec4120))

## [3.5.0](https://github.com/LouisMazel/maz-ui/compare/v3.4.2...v3.5.0) (2022-12-12)

## [3.4.2](https://github.com/LouisMazel/maz-ui/compare/v3.4.1...v3.4.2) (2022-12-06)

### Bug Fixes

- **lib:** v-zoom-img - error while showing image ([4d61871](https://github.com/LouisMazel/maz-ui/commit/4d618717bb680e66126b0a97bdea455037698232))

### Features

- **docs:** add methods prop to ComponentPropDoc ([c9bc6ba](https://github.com/LouisMazel/maz-ui/commit/c9bc6ba33069d843ec4117e6350ded27afd2b8b7))

## [3.4.1](https://github.com/LouisMazel/maz-ui/compare/v3.4.0...v3.4.1) (2022-12-06)

### Bug Fixes

- **lib:** toaster - use max z-index to always show it ([dbb9e28](https://github.com/LouisMazel/maz-ui/commit/dbb9e286aa10076e62b7137068e9eb93fea4336b))

## [3.4.0](https://github.com/LouisMazel/maz-ui/compare/v3.3.2...v3.4.0) (2022-12-03)

### Features

- **lib:** maz-stepper colors & validated steps UI ([#431](https://github.com/LouisMazel/maz-ui/issues/431)) ([36c8db2](https://github.com/LouisMazel/maz-ui/commit/36c8db2b4f57008c505f7b17e286218fe40531fb))

## [3.3.2](https://github.com/LouisMazel/maz-ui/compare/v3.3.1...v3.3.2) (2022-12-02)

- **lib:** maz select required prop ([#429](https://github.com/LouisMazel/maz-ui/issues/429)) ([985c07d](https://github.com/LouisMazel/maz-ui/commit/985c07d0f3528c049876b367f26915d304c2b23d))

## [3.3.1](https://github.com/LouisMazel/maz-ui/compare/v3.3.0...v3.3.1) (2022-12-01)

### Bug Fixes

- **lib:** maz-phone-number-input - model-value reactivity ([255fbd2](https://github.com/LouisMazel/maz-ui/commit/255fbd2d3ab4cd01f789eb24290cfdc6db1d6c6e))

## [3.3.0](https://github.com/LouisMazel/maz-ui/compare/v2.3.13...v3.3.0) (2022-12-01)

### Bug Fixes

- **docs:** build error ([#353](https://github.com/LouisMazel/maz-ui/issues/353)) ([f3fc68d](https://github.com/LouisMazel/maz-ui/commit/f3fc68d7976c44990f19bb55bf2d285a959ee297))
- **docs:** components rendering ([#272](https://github.com/LouisMazel/maz-ui/issues/272)) ([af3d72e](https://github.com/LouisMazel/maz-ui/commit/af3d72effcbd2994d779eddb53234e7ca840644c))
- **docs:** deployment ([#283](https://github.com/LouisMazel/maz-ui/issues/283)) ([d389c51](https://github.com/LouisMazel/maz-ui/commit/d389c51bc856540256c3e3c3aa662b0d3e8ea5c8))
- **docs:** doc build error - use maz-ui from npm ([#383](https://github.com/LouisMazel/maz-ui/issues/383)) ([758a763](https://github.com/LouisMazel/maz-ui/commit/758a7633e4ce0f384051349f4ea9c37d571aafaf))
- **docs:** documentation components rendering on server side ([#276](https://github.com/LouisMazel/maz-ui/issues/276)) ([0ee8a5f](https://github.com/LouisMazel/maz-ui/commit/0ee8a5f9bb4c8c209de6be4ad29b631d532349db))
- **docs:** documentation components rendering on server side ([#277](https://github.com/LouisMazel/maz-ui/issues/277)) ([dd8aed7](https://github.com/LouisMazel/maz-ui/commit/dd8aed76ad63c91b494bfec8877948fd52185ce3))
- **docs:** documentation components rendering on server side ([#278](https://github.com/LouisMazel/maz-ui/issues/278)) ([f0b9faf](https://github.com/LouisMazel/maz-ui/commit/f0b9fafe62260796d36cbc4e081fcc4734e225a1))
- **docs:** downgrade vuepress to 43 ([#273](https://github.com/LouisMazel/maz-ui/issues/273)) ([ebbf739](https://github.com/LouisMazel/maz-ui/commit/ebbf739889acdfda97b458a25541c24af248f5fe))
- **docs:** helpers method use ([#284](https://github.com/LouisMazel/maz-ui/issues/284)) ([8a3d67c](https://github.com/LouisMazel/maz-ui/commit/8a3d67c94c881ce260eac3c23d767a9e12a60d0d))
- **docs:** meta title ([#285](https://github.com/LouisMazel/maz-ui/issues/285)) ([d7da878](https://github.com/LouisMazel/maz-ui/commit/d7da878d99060d358dc7f749f24be3fe7ce4a51c))
- **docs:** server components rendering ([#274](https://github.com/LouisMazel/maz-ui/issues/274)) ([59f9091](https://github.com/LouisMazel/maz-ui/commit/59f909161f39ec5cf9d7dfa17869263039d4d13b))
- **docs:** typo ([#297](https://github.com/LouisMazel/maz-ui/issues/297)) ([75fbc36](https://github.com/LouisMazel/maz-ui/commit/75fbc365f392e1e316ddf8c1b16c20c3fba5d209))
- **lib:** maz-phone-number-input - default-country-code reactivity & use ipwho.is to get countrycode ([10b0da4](https://github.com/LouisMazel/maz-ui/commit/10b0da419cf3295e72e77076ddc32a415b839c4b))
- **lib:** maz-select - scroll in to view behaviour ([#389](https://github.com/LouisMazel/maz-ui/issues/389)) ([ebac7c8](https://github.com/LouisMazel/maz-ui/commit/ebac7c8aade9ff87d95f8e4af2b0e31950c718de))

### Features

- **docs:** adding seo plugin ([#279](https://github.com/LouisMazel/maz-ui/issues/279)) ([b1c7edd](https://github.com/LouisMazel/maz-ui/commit/b1c7edd4cf3c5c182ac78cb50b3a56e1d7a673e4))
- **docs:** adding seo plugin ([#280](https://github.com/LouisMazel/maz-ui/issues/280)) ([363735e](https://github.com/LouisMazel/maz-ui/commit/363735e377f2261d2297e9f0712205ba3f7d279b))

### Reverts

- Revert "release: v3.1.2 (#415)" ([4895427](https://github.com/LouisMazel/maz-ui/commit/48954272d5f53fd381e764880880e85af88f2082)), closes [#415](https://github.com/LouisMazel/maz-ui/issues/415)

## [3.2.1](https://github.com/LouisMazel/maz-ui/compare/v3.2.0...v3.2.1) (2022-12-01)

**Note:** Version bump only for package root

## [3.2.0](https://github.com/LouisMazel/maz-ui/compare/v3.1.1...v3.2.0) (2022-12-01)

- **lib:** maz-select - scroll in to view behaviour ([#389](https://github.com/LouisMazel/maz-ui/issues/389)) ([ebac7c8](https://github.com/LouisMazel/maz-ui/commit/ebac7c8aade9ff87d95f8e4af2b0e31950c718de))

## [3.1.1](https://github.com/LouisMazel/maz-ui/compare/v3.1.0...v3.1.1) (2022-11-30)
