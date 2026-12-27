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

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v5.9.0-beta.12 (2026-12-21)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.9.0-beta.11...v5.9.0-beta.12)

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

No relevant changes since last release

## v5.9.0-beta.9 (2026-12-15)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.9.0-beta.8...v5.9.0-beta.9)

### 🚀 Features

- **maz-ui:** Feedbacks of Throw and exit of the sliding panels ([#1797](https://github.com/LouisMazel/maz-ui/pull/1797))

### 📦 Build

- **deps:** Update 22 dependencies (patch and minor) ([#1794](https://github.com/LouisMazel/maz-ui/pull/1794))

  - @tanstack/vue-virtual ^3.13.58 -> ^3.13.60
  - chart.js ^4.6.2 -> ^4.6.3
  - eslint-plugin-better-tailwindcss ^4.11.0 -> ^4.12.0
  - marked ^18.4.0 -> ^18.4.1
  - shiki ^4.6.0 -> ^4.6.1
  - vue-component-meta 3.4.0 -> 3.4.1
  - vue-router ^5.6.1 -> ^5.7.1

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

### 🔥 Performance

- **maz-ui:** Lighter and faster maz-ui (purge, theme, lazy loading, short class names) ([#1781](https://github.com/LouisMazel/maz-ui/pull/1781))

### 🩹 Fixes

- **maz-ui:** The page no longer jumps when a dialog, drawer or lightbox locks its scroll ([6b3162b3e](https://github.com/LouisMazel/maz-ui/commit/6b3162b3e))

  The space of the scrollbar is kept with `scrollbar-gutter: stable`, so the fixed elements (headers, nav bars) no longer move. Browsers without `scrollbar-gutter` keep the padding and `--scrollbar-width`. MazBackdrop no longer sets the `--has-scrollbar` class on `html`, nor `--scrollbar-width` when the gutter is used.

- **maz-ui:** Feedbacks of a real app (slots, MazAlert, prompt, MazList xl...) and stylelint 18 ([#1779](https://github.com/LouisMazel/maz-ui/pull/1779))
- **deps:** Fix GHSA-hrxw-jjj6-2g2j in dompurify ([#1782](https://github.com/LouisMazel/maz-ui/pull/1782))

  - dompurify ^3.4.18 -> ^3.5.0

- **maz-ui:** Opt-in cascade layer of the components and their styles in Tailwind classes ([#1780](https://github.com/LouisMazel/maz-ui/pull/1780))

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v5.9.0-beta.5 (2026-12-01)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.9.0-beta.4...v5.9.0-beta.5)

### 🚀 Features

- **maz-ui:** Add the `start-actions` slot to MazListItem ([9a3d2c24b](https://github.com/LouisMazel/maz-ui/commit/9a3d2c24b))

  Put a checkbox or a favorite button at the start of a clickable, collapsible or link row: the slot is outside of the clickable element, so a click on it does not trigger the row. See [Selectable rows](https://maz-ui.com/components/maz-list#selectable-rows).

### 🩹 Fixes

- **maz-ui:** A MazDialogConfirm opened just after the answer to another one with the same identifier is no longer removed ([ee64c03cc](https://github.com/LouisMazel/maz-ui/commit/ee64c03cc))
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

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v5.9.0-beta.4 (2026-11-29)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.9.0-beta.3...v5.9.0-beta.4)

No relevant changes since last release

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

- **maz-ui:** FooterDivider on MazDialog draws a line above the footer ([bb03ebf8d](https://github.com/LouisMazel/maz-ui/commit/bb03ebf8d))

### 🩹 Fixes

- **maz-ui:** Restore the padding of MazCodeHighlight and keep room for the copy button on a single line ([d6f992742](https://github.com/LouisMazel/maz-ui/commit/d6f992742))
- **maz-ui:** MazSidebarTrigger fits the icon rail of a collapsed sidebar and lines up with the icons of the floating variant ([7352d653a](https://github.com/LouisMazel/maz-ui/commit/7352d653a))
- **maz-ui:** MazTabsBar types the item of its #item slot from the items ([695ff5324](https://github.com/LouisMazel/maz-ui/commit/695ff5324))
- **maz-ui:** MazSelect accepts a model value that mixes strings and numbers ([d1050fff7](https://github.com/LouisMazel/maz-ui/commit/d1050fff7))
- **maz-ui:** MazDialogConfirm translates its default button texts and useDialog merges the button props of a call with the ones of the plugin ([b235c8c6d](https://github.com/LouisMazel/maz-ui/commit/b235c8c6d))

  The confirm and cancel texts come from @maz-ui/translations, the reject button is neutral instead of destructive, acceptProps and rejectProps no longer require a type, and their text is used when no acceptText or rejectText is given.

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v5.9.0-beta.1 (2026-11-28)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.9.0-beta.0...v5.9.0-beta.1)

### 🚀 Features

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

- **maz-ui:** Add the neutral color to every component ([e0803c09c](https://github.com/LouisMazel/maz-ui/commit/e0803c09c))

  `neutral` joins `MazColor`: every component with a `color` prop accepts it, and Tailwind gets `bg-neutral`, `text-neutral-foreground` and the `neutral-50` to `neutral-950` steps.

  As a fill (button, badge, alert, avatar, popover, selected segment, stepper, date picker header) it is the soft grey of the theme with a divider border. As an accent (checkbox, radio, switch, slider, progress, spinner, tab indicator, link, input focus) it is the dark grey of `neutral-foreground`, like the graphite accent of macOS. `toast.neutral()` shows a neutral toast.

- **maz-ui:** Add the motion option and stop only the animations of the library under reduced motion ([e14c85a50](https://github.com/LouisMazel/maz-ui/commit/e14c85a50))

  Under `prefers-reduced-motion: reduce`, maz-ui stopped every animation and transition of the page, the ones of your app included. It now only stops the ones of its components.

  Force the motion with the new `motion` option of `MazUi`: `'reduced'`, `'full'` or `'auto'` (the default). `{ scope: 'page' }` also stops the animations of the whole page. In your code, `shouldReduceMotion` of `useReducedMotion` follows the same option.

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

- **maz-ui:** Add the variant prop to the buttons and the badges, bordered to the fields and side to MazDrawer ([010c7aec4](https://github.com/LouisMazel/maz-ui/commit/010c7aec4))

  - `variant`: `solid` (default), `soft`, `outline` or `ghost` on `MazBtn`, `MazBadge`, `MazBtnGroup` and `MazBtnDropdown`, `outline` on `MazAlert` and `MazBtnClipboard`, also in the global defaults
  - `bordered` on `MazInput`, `MazTextarea` and `MazInputAutocomplete`, like the other components
  - `side` on `MazDrawer` (`start`, `end`, `top`, `bottom`), like `MazSidebar`

  `outlined`, `pastel`, `border` and the `variant` of `MazDrawer` still work the same way: they are deprecated, your editor shows their replacement.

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

- **maz-ui:** Put the label above every field with the global topLabel, and add label to MazInputNumber ([eccd5a1e8](https://github.com/LouisMazel/maz-ui/commit/eccd5a1e8))
- **maz-ui:** One smooth focus border on every field, and MazDropzone usable with the keyboard ([f41e9c2b2](https://github.com/LouisMazel/maz-ui/commit/f41e9c2b2))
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

- **maz-ui:** Add MazCommandPalette, MazContextMenu, MazTooltip and MazThemeToggle ([b457fecdd](https://github.com/LouisMazel/maz-ui/commit/b457fecdd))
- **maz-ui:** Add MazRating, MazTimePicker, MazInlineEdit and MazKbd ([aa774daf2](https://github.com/LouisMazel/maz-ui/commit/aa774daf2))
- **maz-ui:** Add MazEmptyState, MazSparkline, MazStatCard, MazTree, MazRelativeTime and MazMiddleTruncate ([0f51e8a1d](https://github.com/LouisMazel/maz-ui/commit/0f51e8a1d))
- **maz-ui:** Add MazBeforeAfter, MazSplitter, MazScrollArea, MazProgressiveBlur and MazAvatarGroup ([7901b1c93](https://github.com/LouisMazel/maz-ui/commit/7901b1c93))
- **maz-ui:** Add the vPress, vRipple, vMagnetic, vTilt and vDraw directives, animated icons and text effects ([2024efb7d](https://github.com/LouisMazel/maz-ui/commit/2024efb7d))
- **maz-ui:** Add MazTour, MazBreadcrumb and MazNavigationMenu ([29441f5a3](https://github.com/LouisMazel/maz-ui/commit/29441f5a3))
- **maz-ui:** Pick the time of MazDatePicker with the wheels of MazTimePicker, and disabledHours on MazTimePicker ([418180a6c](https://github.com/LouisMazel/maz-ui/commit/418180a6c))

### 🩹 Fixes

- **maz-ui:** Fix edge cases of the scroll composables and MazBtnScroll ([8c8f6a034](https://github.com/LouisMazel/maz-ui/commit/8c8f6a034))

  - `useInfiniteScroll` stops loading pages after `stop()` or when its scope is disposed
  - `useScrollLock` keeps the existing inline-end padding of the element
  - `MazBtnScroll` no longer reads the DOM during SSR

- **maz-ui:** Fix the equal tiles of MazRadioButtons and the measure of MazReadMore ([3cd4682fe](https://github.com/LouisMazel/maz-ui/commit/3cd4682fe))

  - With `equal-size`, a long label of `MazRadioButtons` is truncated instead of widening its tile.
  - `MazReadMore` measures its content again when it changes (async content, images).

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

- **maz-ui:** Type in the search field of MazSelect while its list is open ([365f8ee94](https://github.com/LouisMazel/maz-ui/commit/365f8ee94))

  With `search`, the letters typed while an option or the trigger has the focus now go into the search field, as before.

- **maz-ui:** Keep the same number of pages in MazPagination so its width never changes ([b2d647c06](https://github.com/LouisMazel/maz-ui/commit/b2d647c06))
- **maz-ui:** Share the global defaults between several copies of maz-ui, the server render then matches the client ([08df88469](https://github.com/LouisMazel/maz-ui/commit/08df88469))

### 💅 Refactors

- **maz-ui:** Share the radius classes of the roundedSize props ([1af5f64be](https://github.com/LouisMazel/maz-ui/commit/1af5f64be))

### 🧪 Tests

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

- **maz-ui:** Add useIntersectionObserver, useScroll, useInfiniteScroll, useScrollLock and vIntersect ([260465526](https://github.com/LouisMazel/maz-ui/commit/260465526))

  useIntersectionObserver and the v-intersect directive tell when elements enter the viewport. useScroll gives the position, the direction and the edges of the page or of an element. useInfiniteScroll loads the next page when the end of a list gets close. useScrollLock locks the scroll of the page, keeps the width of the scrollbar and handles nested locks.

- **maz-ui:** Add MazBtnClipboard and MazBtnScroll ([b69335a3d](https://github.com/LouisMazel/maz-ui/commit/b69335a3d))

  MazBtnClipboard copies an ID, a command or a token in one click, with a copied state, four variants, the colors, sizes and radius of the theme. MazBtnScroll is a floating button that scrolls the page or an element back to the top, or down to the bottom with to="bottom", with a ring of the scroll progress.

- **maz-ui:** MazCodeHighlight shows its scroll-to-bottom button as soon as the last line is out of view ([3fe487e53](https://github.com/LouisMazel/maz-ui/commit/3fe487e53))

  The button is a MazBtnScroll, also shown for a long block displayed from its top and after a reload. The copy button and the scroll button share the same look in light and dark mode.

- **maz-ui:** Add the useResizeObserver composable ([fdd5a5128](https://github.com/LouisMazel/maz-ui/commit/fdd5a5128))
- **maz-ui:** The toast, dialog and wait composables work without their plugin ([22da2eaed](https://github.com/LouisMazel/maz-ui/commit/22da2eaed))

  `useWait` works anywhere, even outside of a Vue app. `useToast` and `useDialog` work in the setup of a component, and in a store or a router guard with the MazUi plugin, which now takes their global options (`toast`, `dialog`) and enables the animations on scroll (`aos`, disabled by default).

  `ToastPlugin`, `DialogPlugin`, `WaitPlugin` and the `$mazToast`, `$mazDialog` and `$mazWait` properties are deprecated and removed in v6: they still work, with a warning in development.

### 🩹 Fixes

- **maz-ui:** The development warnings no longer throw without bundler ([81ff1b950](https://github.com/LouisMazel/maz-ui/commit/81ff1b950))

### 💅 Refactors

- **maz-ui:** Observe the viewport and the scroll with the new composables in the components ([535c9c7b4](https://github.com/LouisMazel/maz-ui/commit/535c9c7b4))

  MazCircularProgressBar with once now animates when it enters the viewport after being mounted out of it.

- **maz-ui:** MazSegmented follows its size with useResizeObserver ([75d0cce84](https://github.com/LouisMazel/maz-ui/commit/75d0cce84))

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v5.8.1 (2026-11-21)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.8.0...v5.8.1)

### 🩹 Fixes

- **maz-ui:** Stop useIdleTimeout, useTimer and useMutationObserver on unmount ([e36e7f846](https://github.com/LouisMazel/maz-ui/commit/e36e7f846))

  They now clean up when the component is unmounted (or the `effectScope` stopped): the idle listeners are removed, the timer no longer calls its callback, and the observer is disconnected even when the observed element outlives the component. The `onBeforeUnmount` calls are no longer needed.

- **maz-ui:** Restore the maz-ui/components/types subpath ([08ddc8e22](https://github.com/LouisMazel/maz-ui/commit/08ddc8e22))

  The types of maz-ui/components/types (MazSize, MazColor, MazSizeUnit...) resolve again since 5.8.0.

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

- **maz-ui:** Render the names with MazIconPrimitive ([86981b420](https://github.com/LouisMazel/maz-ui/commit/86981b420))

  `MazIcon` and `MazSvg` render the names with `MazIconPrimitive` of `@maz-ui/icons` and accept `~name` to load an icon on demand. `maz-ui` comes with the `maz-ui-icons` command.

### 🩹 Fixes

- **ecosystem:** Emit extensioned relative imports in published declarations ([30c9bb6f1](https://github.com/LouisMazel/maz-ui/commit/30c9bb6f1))
- **ecosystem:** Resolve the published types in node16 and nodenext ([88f7cd83c](https://github.com/LouisMazel/maz-ui/commit/88f7cd83c))

  The declarations of `maz-ui`, `@maz-ui/utils`, `@maz-ui/themes` and `@maz-ui/translations` are now `.d.mts` files whose relative imports carry their extension: with `moduleResolution` `node16` or `nodenext`, the re-exports resolve to their real types instead of missing exports or `any`.

- **maz-ui:** Resolve the dayjs types of the date picker in node16 and nodenext ([4f9d45195](https://github.com/LouisMazel/maz-ui/commit/4f9d45195))

  The date picker imports `dayjs/esm` by the full path of its files, so its types resolve with `moduleResolution` `node16` or `nodenext`.

### 💅 Refactors

- **ecosystem:** Move the declaration extension helper into @maz-ui/vite-config ([4ddc0212b](https://github.com/LouisMazel/maz-ui/commit/4ddc0212b))

### 🧪 Tests

- **maz-ui:** Update the coverage thresholds ([f6601151f](https://github.com/LouisMazel/maz-ui/commit/f6601151f))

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

### 🚀 Features

- **maz-ui:** Add the `gutter` prop to MazPageSection, `full-bleed` goes edge to edge ([e0f25a18c](https://github.com/LouisMazel/maz-ui/commit/e0f25a18c))

  `:gutter="false"` removes the side padding and keeps the content on the page column. `full-bleed` now puts the content edge to edge at every width: no side padding nor maximum width.

- **maz-ui:** Render the names with MazIconPrimitive ([86981b420](https://github.com/LouisMazel/maz-ui/commit/86981b420))

  `MazIcon` and `MazSvg` render the names with `MazIconPrimitive` of `@maz-ui/icons` and accept `~name` to load an icon on demand. `maz-ui` comes with the `maz-ui-icons` command.

### 🩹 Fixes

- **ecosystem:** Emit extensioned relative imports in published declarations ([30c9bb6f1](https://github.com/LouisMazel/maz-ui/commit/30c9bb6f1))
- **ecosystem:** Resolve the published types in node16 and nodenext ([88f7cd83c](https://github.com/LouisMazel/maz-ui/commit/88f7cd83c))

  The declarations of `maz-ui`, `@maz-ui/utils`, `@maz-ui/themes` and `@maz-ui/translations` are now `.d.mts` files whose relative imports carry their extension: with `moduleResolution` `node16` or `nodenext`, the re-exports resolve to their real types instead of missing exports or `any`.

- **maz-ui:** Resolve the dayjs types of the date picker in node16 and nodenext ([4f9d45195](https://github.com/LouisMazel/maz-ui/commit/4f9d45195))

  The date picker imports `dayjs/esm` by the full path of its files, so its types resolve with `moduleResolution` `node16` or `nodenext`.

### 💅 Refactors

- **ecosystem:** Move the declaration extension helper into @maz-ui/vite-config ([4ddc0212b](https://github.com/LouisMazel/maz-ui/commit/4ddc0212b))

### 🧪 Tests

- **maz-ui:** Update the coverage thresholds ([f6601151f](https://github.com/LouisMazel/maz-ui/commit/f6601151f))

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))
- Abderrahmane Messaadi <abderrahmane8@yandex.com>

## v5.7.0 (2026-11-18)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.6.0...v5.7.0)

### 🚀 Features

- **maz-ui:** Add the useRelativeTime composable ([21eabc6d5](https://github.com/LouisMazel/maz-ui/commit/21eabc6d5))

  Reactive localized relative time refreshed with a single timer scheduled at the next change, paused while the page is hidden and never started on the server.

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

- **maz-ui:** Add size, max height, wrap and log follow mode to MazCodeHighlight ([284768c60](https://github.com/LouisMazel/maz-ui/commit/284768c60))

  - `size` (`mini`, `xs`, `sm`, `md`, `lg`) sets the size of the code and its padding
  - `max-height` caps the height of the block, `wrap` breaks long lines, `hide-language` hides the language badge
  - `follow` keeps the block scrolled to the last line of a code that grows (logs, build output) and highlights only the appended lines; the exposed `scrollToBottom()` follows again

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

- **maz-ui:** MazDrawer - add border ([5dcf84c06](https://github.com/LouisMazel/maz-ui/commit/5dcf84c06))
- **maz-ui:** Icons by name in every icon prop, and add MazSvg ([c13e0b086](https://github.com/LouisMazel/maz-ui/commit/c13e0b086))

  - `<MazIcon icon="x-mark" />`, `<MazBtn start-icon="moon">`: the icons of @maz-ui/icons and the SVG of the project by name, registered by `MazUi()` of @maz-ui/vite-plugin or @maz-ui/nuxt, with the autocompletion of the names (`MazIconNames`, `MazIconString`). The components, raw SVG strings, URLs and data URIs keep working.
  - MazSvg: renders an SVG (name, component, URL, raw string) at its own size and with its own colors, for illustrations, logos and flags
  - MazIcon is vertically aligned with the text
  - The components with an icon prop are generic: type their template refs with `GenericInstanceType` of @maz-ui/utils

- **maz-ui:** Icons by name in MazAlert and in the steps of MazStepper ([74f7fecdd](https://github.com/LouisMazel/maz-ui/commit/74f7fecdd))

  `<MazAlert icon="bell">` and `steps: [{ icon: 'check' }]` take the formats of MazIcon: a name of @maz-ui/icons or of the project, a component, a URL or a raw SVG.

- **maz-ui:** Icon of the toasts in the formats of MazIcon ([9a795d241](https://github.com/LouisMazel/maz-ui/commit/9a795d241))

  The `icon` option of the toasts takes a name (`toast.success('Saved', { icon: 'cloud-arrow-up' })`), a component, a URL or a raw SVG, and replaces the icon of the type. An icon component passed in this option was ignored.

- **maz-ui:** MazAvatar - loaded emitted by the native image, intersecting deprecated ([cb1fa66cf](https://github.com/LouisMazel/maz-ui/commit/cb1fa66cf))

  With `loading="lazy"` or `"eager"`, the native image emits `loaded`, like the default `intersecting` mode.

  `loading="intersecting"` is deprecated: set `loading="lazy"`, the native lazy loading. In v6, `lazy` becomes the default and `intersecting` is removed, with the `loading` and `intersecting` events and the `hideLoader` prop. In dev, a warning is logged when `loading="intersecting"` is set.

- **maz-ui:** Add MazPageSection, a full-width page band with the padded-container gutter ([804060919](https://github.com/LouisMazel/maz-ui/commit/804060919))

  MazPageSection renders the padded-container utility (padded-container-no-p with full-bleed), with the as, full-bleed, max-width and container props, each one with a default for the whole app through the defaults option of MazUi. Its styles are in maz-ui/style.css: it works with or without Tailwind CSS, without importing the utilities.

  The padded-container utilities no longer need the variables of maz-ui/style.css: they read their defaults as fallbacks and switch the side padding on the viewport themselves, so maz-ui/utilities.css works alone, and a --maz-container-padding-<mobile|tablet|desktop> set on a parent now applies to the sections inside.

- **maz-ui:** Publish exports.json, the names of the components and composables ([4e2c158fd](https://github.com/LouisMazel/maz-ui/commit/4e2c158fd))

  maz-ui/exports.json lists the components and the composables exported by maz-ui, written by the build from the exports of maz-ui/components and maz-ui/composables. MazModulesResolver reads it, with @maz-ui/utils/exports.json, instead of keeping its own lists: a new composable or helper is resolved without a change of the resolver.

### 🔥 Performance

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

- **maz-ui:** MazLink - add text align inherit ([70f489cb8](https://github.com/LouisMazel/maz-ui/commit/70f489cb8))
- **maz-ui:** MazIcon - keep a URL already under mazIconPath ([767586cee](https://github.com/LouisMazel/maz-ui/commit/767586cee))

  With `mazIconPath: '/icons'`, `icon="/icons/star.svg"` is fetched from `/icons/star.svg`, not `/icons/icons/star.svg`. Same with an absolute base: `https://cdn.app.com/icons` and `/icons/star.svg` give `https://cdn.app.com/icons/star.svg`.

- Publish the exports without the monorepo:dev condition ([61fd61c82](https://github.com/LouisMazel/maz-ui/commit/61fd61c82))

  The published package.json no longer has the monorepo:dev condition of the monorepo, which pointed to sources that are not published.

- **maz-ui:** UseToast - return the accent method of the toast plugin ([7bf0ddb45](https://github.com/LouisMazel/maz-ui/commit/7bf0ddb45))
- **maz-ui:** MazIcon - render the SVG files that start with an XML prolog ([3b84b2dfa](https://github.com/LouisMazel/maz-ui/commit/3b84b2dfa))

  An SVG file starting with an XML prolog, a doctype or comments (as exported by design tools) rendered the fallback icon, from a URL, a raw string or a data URI. A data URI with an unencoded `%` or a percent-encoded base64 payload is decoded too, without request.

- **maz-ui:** Load the images of MazAvatar and MazSelectCountry lazily with loading="lazy" ([364cfbfe2](https://github.com/LouisMazel/maz-ui/commit/364cfbfe2))

  The `loading` attribute is now set before `src`, so the browser no longer fetches the images as soon as they are rendered.

### 📦 Build

- **deps:** Update 3 dependencies (major) ([13e9990eb](https://github.com/LouisMazel/maz-ui/commit/13e9990eb))

  - @nuxt/devtools ^3.4.4 -> ^4.1.0
  - @nuxt/devtools-kit ^3.4.4 -> ^4.1.0
  - jsdom ^30.1.3 -> ^31.0.0

  Code adapted to the new versions by an AI agent (Claude Code), then checked by the project's checks.

- **maz-ui:** Resolve the colors of MazSwitch without light-dark() ([2ab6c0351](https://github.com/LouisMazel/maz-ui/commit/2ab6c0351))

### 🧪 Tests

- **maz-ui:** Update coverage treesholds ([6c74d439e](https://github.com/LouisMazel/maz-ui/commit/6c74d439e))

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v5.7.0-beta.8 (2026-11-18)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.7.0-beta.7...v5.7.0-beta.8)

### 🔥 Performance

- **maz-ui:** MazCodeHighlight highlights with the JavaScript regex engine of shiki, without WebAssembly ([aeb45f5f6](https://github.com/LouisMazel/maz-ui/commit/aeb45f5f6))

  The `shiki` entry loaded the Oniguruma engine, a WebAssembly file of about 600 KB once the page is interactive. The highlighter is now built with `shiki/core` and `createJavaScriptRegexEngine`: about 150 KB less (gzip) per page that highlights code. The languages and themes are still loaded when a block uses them. The engine needs the `v` flag of regular expressions (Chrome 112, Safari 17, Firefox 116).

### 🩹 Fixes

- **maz-ui:** Load the images of MazAvatar and MazSelectCountry lazily with loading="lazy" ([364cfbfe2](https://github.com/LouisMazel/maz-ui/commit/364cfbfe2))

  The `loading` attribute is now set before `src`, so the browser no longer fetches the images as soon as they are rendered.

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

- **maz-ui:** MazDrawer - add border ([5dcf84c06](https://github.com/LouisMazel/maz-ui/commit/5dcf84c06))
- **maz-ui:** Icons by name in every icon prop, and add MazSvg ([c13e0b086](https://github.com/LouisMazel/maz-ui/commit/c13e0b086))

  - `<MazIcon icon="x-mark" />`, `<MazBtn start-icon="moon">`: the icons of @maz-ui/icons and the SVG of the project by name, registered by `MazUi()` of @maz-ui/vite-plugin or @maz-ui/nuxt, with the autocompletion of the names (`MazIconNames`, `MazIconString`). The components, raw SVG strings, URLs and data URIs keep working.
  - MazSvg: renders an SVG (name, component, URL, raw string) at its own size and with its own colors, for illustrations, logos and flags
  - MazIcon is vertically aligned with the text
  - The components with an icon prop are generic: type their template refs with `GenericInstanceType` of @maz-ui/utils

- **maz-ui:** Icons by name in MazAlert and in the steps of MazStepper ([74f7fecdd](https://github.com/LouisMazel/maz-ui/commit/74f7fecdd))

  `<MazAlert icon="bell">` and `steps: [{ icon: 'check' }]` take the formats of MazIcon: a name of @maz-ui/icons or of the project, a component, a URL or a raw SVG.

- **maz-ui:** Icon of the toasts in the formats of MazIcon ([9a795d241](https://github.com/LouisMazel/maz-ui/commit/9a795d241))

  The `icon` option of the toasts takes a name (`toast.success('Saved', { icon: 'cloud-arrow-up' })`), a component, a URL or a raw SVG, and replaces the icon of the type. An icon component passed in this option was ignored.

- **maz-ui:** MazAvatar - loaded emitted by the native image, intersecting deprecated ([cb1fa66cf](https://github.com/LouisMazel/maz-ui/commit/cb1fa66cf))

  With `loading="lazy"` or `"eager"`, the native image emits `loaded`, like the default `intersecting` mode.

  `loading="intersecting"` is deprecated: set `loading="lazy"`, the native lazy loading. In v6, `lazy` becomes the default and `intersecting` is removed, with the `loading` and `intersecting` events and the `hideLoader` prop. In dev, a warning is logged when `loading="intersecting"` is set.

- **maz-ui:** Add MazPageSection, a full-width page band with the padded-container gutter ([804060919](https://github.com/LouisMazel/maz-ui/commit/804060919))

  MazPageSection renders the padded-container utility (padded-container-no-p with full-bleed), with the as, full-bleed, max-width and container props, each one with a default for the whole app through the defaults option of MazUi. Its styles are in maz-ui/style.css: it works with or without Tailwind CSS, without importing the utilities.

  The padded-container utilities no longer need the variables of maz-ui/style.css: they read their defaults as fallbacks and switch the side padding on the viewport themselves, so maz-ui/utilities.css works alone, and a --maz-container-padding-<mobile|tablet|desktop> set on a parent now applies to the sections inside.

- **maz-ui:** Publish exports.json, the names of the components and composables ([4e2c158fd](https://github.com/LouisMazel/maz-ui/commit/4e2c158fd))

  maz-ui/exports.json lists the components and the composables exported by maz-ui, written by the build from the exports of maz-ui/components and maz-ui/composables. MazModulesResolver reads it, with @maz-ui/utils/exports.json, instead of keeping its own lists: a new composable or helper is resolved without a change of the resolver.

### 🩹 Fixes

- **maz-ui:** MazLink - add text align inherit ([70f489cb8](https://github.com/LouisMazel/maz-ui/commit/70f489cb8))
- **maz-ui:** MazIcon - keep a URL already under mazIconPath ([767586cee](https://github.com/LouisMazel/maz-ui/commit/767586cee))

  With `mazIconPath: '/icons'`, `icon="/icons/star.svg"` is fetched from `/icons/star.svg`, not `/icons/icons/star.svg`. Same with an absolute base: `https://cdn.app.com/icons` and `/icons/star.svg` give `https://cdn.app.com/icons/star.svg`.

- Publish the exports without the monorepo:dev condition ([61fd61c82](https://github.com/LouisMazel/maz-ui/commit/61fd61c82))

  The published package.json no longer has the monorepo:dev condition of the monorepo, which pointed to sources that are not published.

- **maz-ui:** UseToast - return the accent method of the toast plugin ([7bf0ddb45](https://github.com/LouisMazel/maz-ui/commit/7bf0ddb45))
- **maz-ui:** MazIcon - render the SVG files that start with an XML prolog ([3b84b2dfa](https://github.com/LouisMazel/maz-ui/commit/3b84b2dfa))

  An SVG file starting with an XML prolog, a doctype or comments (as exported by design tools) rendered the fallback icon, from a URL, a raw string or a data URI. A data URI with an unencoded `%` or a percent-encoded base64 payload is decoded too, without request.

### 🧪 Tests

- **maz-ui:** Update coverage treesholds ([6c74d439e](https://github.com/LouisMazel/maz-ui/commit/6c74d439e))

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

No relevant changes since last release

## v5.7.0-beta.1 (2026-11-11)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.7.0-beta.0...v5.7.0-beta.1)

### 🚀 Features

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

- **maz-ui:** Add the useRelativeTime composable ([21eabc6d5](https://github.com/LouisMazel/maz-ui/commit/21eabc6d5))

  Reactive localized relative time refreshed with a single timer scheduled at the next change, paused while the page is hidden and never started on the server.

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v5.6.0 (2026-11-08)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.5.0...v5.6.0)

### 🚀 Features

- **maz-ui:** Ship the agent docs in agent-docs ([2687042b5](https://github.com/LouisMazel/maz-ui/commit/2687042b5))

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v5.5.0 (2026-11-07)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.4.0...v5.5.0)

### 🩹 Fixes

- **maz-ui:** Tint shadow-xs with the shadow color of the preset ([5a8bb955e](https://github.com/LouisMazel/maz-ui/commit/5a8bb955e))
- **maz-ui:** Apply the new messages of MazUiProvider after the mount ([5ed3c94fd](https://github.com/LouisMazel/maz-ui/commit/5ed3c94fd))
- **maz-ui:** Render the panel of MazPopover in the browser only and fix the nested popovers ([638fc7a86](https://github.com/LouisMazel/maz-ui/commit/638fc7a86))

  The panel of `MazPopover` (and so of `MazSelect`, `MazSelectCountry`, `MazDropdown`, `MazDatePicker` and `v-tooltip`) is no longer rendered on the server, which caused hydration mismatches in Nuxt, even when closed. A popover open by default opens right after the hydration.

  With nested popovers (a select inside a dropdown), a click in the inner one keeps the outer one open and Escape closes the last opened one first. The `open` and `close` events are emitted once, the focus trap handles every field and skips the disabled ones, a hover tooltip also shows on keyboard focus, and a disabled popover never shows its panel.

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v5.4.0 (2026-11-07)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.3.0...v5.4.0)

### 🩹 Fixes

- **maz-ui:** Declarations no longer import @vue/reactivity ([fd6e42c61](https://github.com/LouisMazel/maz-ui/commit/fd6e42c61))
- **lib:** Render the animated components on the server without layout shift ([60d22ac69](https://github.com/LouisMazel/maz-ui/commit/60d22ac69))

  MazAnimatedText, MazAnimatedElement and MazAnimatedCounter render the same markup on the server and on the client, and animate with CSS only: the content keeps its layout on hydration, and the animation starts on the first paint when the element is already in the viewport. With prefers-reduced-motion, the content is shown without animation.

- **lib:** Render the code of MazCodeHighlight on the server ([3f42592ca](https://github.com/LouisMazel/maz-ui/commit/3f42592ca))

  The code is in the server markup as plain text until shiki highlights it, so the block keeps its size on hydration and the code is readable without JavaScript.

- **lib:** Expose MazIcon to screen readers when it has a title ([ff2b9466d](https://github.com/LouisMazel/maz-ui/commit/ff2b9466d))

  An icon with a `title` is no longer hidden with `aria-hidden`: it gets the `img` role and the title as its accessible name.

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v5.3.1-beta.0 (2026-11-06)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.3.0...v5.3.1-beta.0)

### 🩹 Fixes

- **maz-ui:** Declarations no longer import @vue/reactivity ([fd6e42c61](https://github.com/LouisMazel/maz-ui/commit/fd6e42c61))

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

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

## v5.1.1 (2026-10-28)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.1.0...v5.1.1)

### 🩹 Fixes

- **maz-ui:** Buttons inside the components no longer take the padding and background of their parent ([c3305a6f9](https://github.com/LouisMazel/maz-ui/commit/c3305a6f9))

  The reset of the components gave their buttons the padding and the background of their parent (`inherit`): a `MazLink` rendered as a button inside a padded card grew by the padding of the card. Buttons now start with no padding and a transparent background, like the Tailwind preflight.

- **maz-ui:** MazLink - keep the aria-label when it renders a button ([6e9fb017b](https://github.com/LouisMazel/maz-ui/commit/6e9fb017b))

  Without `to` nor `href`, `MazLink` renders a `<button>`: its `aria-label` prop was dropped, it is now set on the button.

- **maz-ui:** MazSlider - keep the decimals of the step when dragging ([f76aa221d](https://github.com/LouisMazel/maz-ui/commit/f76aa221d))

  With a decimal `step` (`:step="0.1"`), a drag rounded the value to an integer before snapping it to the step. The drag and the keyboard now snap to the step, without float noise (`1.3`, not `1.3000000000000003`).

- **maz-ui:** MazDialogConfirm - apply hideAcceptButton and hideRejectButton of the shared data ([548ffa7c4](https://github.com/LouisMazel/maz-ui/commit/548ffa7c4))

  `hideAcceptButton` and `hideRejectButton` set in `useMazDialogConfirm().data` were ignored when the props were not set on the component. The props now override the shared data only when they are set, and their documentation gives the real default (`false`).

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v5.1.0 (2026-10-27)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.0.0...v5.1.0)

### 🚀 Features

- **maz-ui:** Ship the documentation of the installed version for AI agents ([26daaa7e1](https://github.com/LouisMazel/maz-ui/commit/26daaa7e1))

  Each release now contains `node_modules/maz-ui/docs`: the documentation of this version written for AI coding agents (guides, every component with its full API, composables, directives, helpers, Tailwind theme tokens, icon names), indexed in `README.md`, with the maz-ui rules in `rules.md`.

  Agents read the docs of your version instead of their training data. Run `npx @maz-ui/mcp init` to point them to it.

### 🩹 Fixes

- **maz-ui:** MazDrawer - keep the header visible on mobile when the content is taller than the screen ([a0a7a3bd7](https://github.com/LouisMazel/maz-ui/commit/a0a7a3bd7))

  On mobile the side drawer is aligned to the bottom of the backdrop and had only a min-height (100vh), so a long content pushed the header and its close button above the top of the screen (and 100vh is taller than the visible area on iOS Safari). The panel is now bounded to the viewport and its body scrolls.

- **maz-ui:** Expose the theme-spacing.css and theme-components.css Tailwind entries ([975d2632f](https://github.com/LouisMazel/maz-ui/commit/975d2632f))

  Import them individually like the other theme modules: `@import 'maz-ui/tailwindcss/theme-spacing.css'` and `@import 'maz-ui/tailwindcss/theme-components.css'`.

### 📖 Documentation

- **maz-ui:** Fix the documentation links of MazDropzone and MazInputPrice props ([6cf6d5196](https://github.com/LouisMazel/maz-ui/commit/6cf6d5196))
- **maz-ui:** Fix the description of the padding prop of MazBtn ([9d87dde4d](https://github.com/LouisMazel/maz-ui/commit/9d87dde4d))

### 🧪 Tests

- **maz-ui:** MazDrawer - expect the canonical size-full class ([6bd77d44a](https://github.com/LouisMazel/maz-ui/commit/6bd77d44a))

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v5.1.0-beta.1 (2026-10-27)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.1.0-beta.0...v5.1.0-beta.1)

### 📖 Documentation

- **maz-ui:** Fix the description of the padding prop of MazBtn ([9d87dde4d](https://github.com/LouisMazel/maz-ui/commit/9d87dde4d))

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v5.1.0-beta.0 (2026-10-27)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.0.1-beta.0...v5.1.0-beta.0)

### 🚀 Features

- **maz-ui:** Ship the documentation of the installed version for AI agents ([26daaa7e1](https://github.com/LouisMazel/maz-ui/commit/26daaa7e1))

  Each release now contains `node_modules/maz-ui/docs`: the documentation of this version written for AI coding agents (guides, every component with its full API, composables, directives, helpers, Tailwind theme tokens, icon names), indexed in `README.md`, with the maz-ui rules in `rules.md`.

  Agents read the docs of your version instead of their training data. Run `npx @maz-ui/mcp init` to point them to it.

### 🩹 Fixes

- **maz-ui:** Expose the theme-spacing.css and theme-components.css Tailwind entries ([975d2632f](https://github.com/LouisMazel/maz-ui/commit/975d2632f))

  Import them individually like the other theme modules: `@import 'maz-ui/tailwindcss/theme-spacing.css'` and `@import 'maz-ui/tailwindcss/theme-components.css'`.

### 📖 Documentation

- **maz-ui:** Fix the documentation links of MazDropzone and MazInputPrice props ([6cf6d5196](https://github.com/LouisMazel/maz-ui/commit/6cf6d5196))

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

- **maz-ui:** Export global config types from plugins ([8f997dc8](https://github.com/LouisMazel/maz-ui/commit/8f997dc8))

  The types `GlobalizableProps`, `MazComponentName` and `MazUiDefaultsOptions` are now exported from the package entry, so you can type the `MazUi` global config and component defaults directly.

- **maz-ui:** Add topLabel prop to MazSelect ([72d817a9](https://github.com/LouisMazel/maz-ui/commit/72d817a9))

  `MazSelect` now accepts a `topLabel` prop to display a fixed label above the field, like the other input components.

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

- **maz-ui:** MazStepper - expose the current step and the open state of each step ([9399e316](https://github.com/LouisMazel/maz-ui/commit/9399e316))

  Each step header has aria-current="step" when current, aria-expanded and aria-controls on its
  content, labelled by the header. The ids are unique per instance (they collided between steppers)
  and the content is no longer labelled by a missing header.

- **maz-ui:** MazChart - expose a named chart as an image ([93421454](https://github.com/LouisMazel/maz-ui/commit/93421454))

  Once an aria-label or aria-labelledby is set, the canvas gets role="img" (a canvas has no
  accessible content).

### 🩹 Fixes

- **maz-ui:** MazBtn - fix loading layout ([b7c715a0](https://github.com/LouisMazel/maz-ui/commit/b7c715a0))
- **maz-ui:** MazDatePicker - use dayjs ESM instead of CJS ([9557f0ea](https://github.com/LouisMazel/maz-ui/commit/9557f0ea))
- **maz-ui:** MazDatePicker tests - align dayjs imports with ESM ([26bc6b08](https://github.com/LouisMazel/maz-ui/commit/26bc6b08))
- **maz-ui:** MazTable - scrollable behaviour ([bfb42aeb](https://github.com/LouisMazel/maz-ui/commit/bfb42aeb))
- **maz-ui:** Inputs - auto-fill with SSR ([9d079503](https://github.com/LouisMazel/maz-ui/commit/9d079503))
- **maz-ui:** UseFormValidator - revalidate eager fields on input after blur ([2145239c](https://github.com/LouisMazel/maz-ui/commit/2145239c))

  In `eager` mode, editing a field after it had been blurred now revalidates it on every change, so the field state and the form `isValid` stay in sync. The `scrollToError` returned by `useFormValidator` now also accepts an optional selector and respects the configured `scrollToError` option.

- **maz-ui:** MazAvatar & MazLazyImg - image-height-full apply height 100 to img element ([a7ec6106](https://github.com/LouisMazel/maz-ui/commit/a7ec6106))
- **maz-ui:** MazLazyImg - do not stretch the error image when image-height-full is set ([789baa24](https://github.com/LouisMazel/maz-ui/commit/789baa24))

  When `image-height-full` is set, the error placeholder image is no longer forced to full height.

- **maz-ui:** MazPopover - dismiss reliably on outside click and touch ([ef9ec979](https://github.com/LouisMazel/maz-ui/commit/ef9ec979))

  The popover now closes correctly on an outside click or tap, including on touch and mobile devices.

- **maz-ui:** MazDropdown - enable dismiss behaviors by default ([404a5d0b](https://github.com/LouisMazel/maz-ui/commit/404a5d0b))

  The dropdown now closes on outside click and on `Escape`, and traps focus while open, without needing to set `close-on-click-outside`, `close-on-escape` or `trap-focus` explicitly.

- **maz-ui:** MazBtn - can disable overflow-hidden and fix fab applied classes ([5c79a103](https://github.com/LouisMazel/maz-ui/commit/5c79a103))
- **maz-ui:** MazAvatar & MazLazyImg - image-height-full on safari browser ([538763d0](https://github.com/LouisMazel/maz-ui/commit/538763d0))
- **maz-ui:** VLazyImg - share observers, prevent leak and add disabled option ([b1d491e8](https://github.com/LouisMazel/maz-ui/commit/b1d491e8))

  The lazy image loader now shares a single pooled `IntersectionObserver` across every image and releases them on unmount, so pages rendering many `MazAvatar` or `MazLazyImg` no longer leak observers.
  New `disabled` option to load an image immediately, bypassing lazy loading:
  `v-lazy-img="{ src: '/photo.jpg', disabled: true }"`

- **maz-ui:** MazPullToRefresh - ssr mismatch ([2c32c129](https://github.com/LouisMazel/maz-ui/commit/2c32c129))
- **maz-ui:** MazBtn - fab button size ([b686b8ab](https://github.com/LouisMazel/maz-ui/commit/b686b8ab))
- **maz-ui:** MazSidebar - outline style on nav btn ([78aca34c](https://github.com/LouisMazel/maz-ui/commit/78aca34c))
- **maz-ui:** MazSidebar - outline style on nav btn ([8bcc84f4](https://github.com/LouisMazel/maz-ui/commit/8bcc84f4))
- **maz-ui:** Improve component accessibility ([5eda369c](https://github.com/LouisMazel/maz-ui/commit/5eda369c))

  Adds ARIA roles, translated labels and keyboard semantics across interactive components (accordion, checkbox, dropdown, popover, radio, slider, switch, input number, input code, toast) to meet WAI-ARIA standards.

- **@maz-ui/themes:** Make the configured preset authoritative over a stale cookie ([dd8b4767](https://github.com/LouisMazel/maz-ui/commit/dd8b4767))

  The `maz-preset` cookie is now scoped as a `base:active` pair tied to the preset declared in config. A runtime switch is only restored when it belongs to that preset, so a stale cookie - or one written by another app on the same host - can no longer override the preset your app declares. Legacy plain-name cookies are ignored and healed.

- **@maz-ui/nuxt:** Align nuxt compatibility range and pin devtools to v3 ([be87d973](https://github.com/LouisMazel/maz-ui/commit/be87d973))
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

- **maz-ui:** Centralize size text class in a shared constants module ([49f70cf1](https://github.com/LouisMazel/maz-ui/commit/49f70cf1))
- **maz-ui:** Add type-only root entry and drop the bundled CLI ([9957bab6](https://github.com/LouisMazel/maz-ui/commit/9957bab6))

  The `maz-ui` root import now exposes only cross-cutting types and the plugin options. Import components and composables from their dedicated subpaths (`maz-ui/components`, `maz-ui/composables`, ...). The `maz` CLI binary is no longer bundled; use `@maz-ui/cli` instead. `marked` and `dompurify` are now runtime dependencies (required by MazMarkdownEditor).

- **maz-ui:** Source VitePreNestedCss from @maz-ui/vite-config ([54bdaf32](https://github.com/LouisMazel/maz-ui/commit/54bdaf32))
- **maz-ui:** Use standard CSS nesting instead of postcss-nested concatenation ([42528062](https://github.com/LouisMazel/maz-ui/commit/42528062))
- **maz-ui:** Drop unused marker classes from MazContainer ([e61fb4f1](https://github.com/LouisMazel/maz-ui/commit/e61fb4f1))
- **maz-ui:** Drop unused marker classes from MazContainer ([bd5b44a8](https://github.com/LouisMazel/maz-ui/commit/bd5b44a8))
- **maz-ui:** MazBadge - align text center ([337edc3b](https://github.com/LouisMazel/maz-ui/commit/337edc3b))

### 📦 Build

- Upgrade dependencies ([8ad3dd67](https://github.com/LouisMazel/maz-ui/commit/8ad3dd67))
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

### 🧪 Tests

- **maz-ui:** Adjust coverage thresholds ([81b05d30](https://github.com/LouisMazel/maz-ui/commit/81b05d30))
- **maz-ui:** Update coverage treesholds ([70aa9559](https://github.com/LouisMazel/maz-ui/commit/70aa9559))
- **maz-ui:** MazBadge - no wrap class ([5b9c33f0](https://github.com/LouisMazel/maz-ui/commit/5b9c33f0))
- **maz-ui:** Audit every component with axe, open states included ([a1a06244](https://github.com/LouisMazel/maz-ui/commit/a1a06244))

  Open popovers, selects, date pickers and dialogs are audited on the document body.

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
- Mazel ([@LouisMazel](https://github.com/LouisMazel))
- Mazel (Loïc Mazuel) ([@LouisMazel](https://github.com/LouisMazel))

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

### 💅 Refactors

- **maz-ui:** MazBadge - align text center ([337edc3b](https://github.com/LouisMazel/maz-ui/commit/337edc3b))

### 🧪 Tests

- **maz-ui:** MazBadge - no wrap class ([5b9c33f0](https://github.com/LouisMazel/maz-ui/commit/5b9c33f0))

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v5.0.0-beta.50 (2026-10-09)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.0.0-beta.49...v5.0.0-beta.50)

### 🚀 Features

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

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v5.0.0-beta.49 (2026-10-08)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.0.0-beta.48...v5.0.0-beta.49)

### 🩹 Fixes

- **maz-ui:** Render URL and data URI icons of MazIcon without hydration mismatch ([d5e38edf](https://github.com/LouisMazel/maz-ui/commit/d5e38edf))

  `data:` URIs are now inlined without any request, on the server too. A URL icon reserves its box while loading and keeps the SVG rendered by the server during hydration. The server never waits for the network: it fetches URL icons in the background for the next renders.

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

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

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v5.0.0-beta.47 (2026-10-06)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.0.0-beta.46...v5.0.0-beta.47)

### 🚀 Features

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

### 📦 Build

- **deps:** Upgrade dependencies ([a47a6aeb](https://github.com/LouisMazel/maz-ui/commit/a47a6aeb))

### 🧪 Tests

- **maz-ui:** Update coverage treesholds ([70aa9559](https://github.com/LouisMazel/maz-ui/commit/70aa9559))

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v5.0.0-beta.46 (2026-10-05)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.0.0-beta.45...v5.0.0-beta.46)

### 🚀 Features

- **maz-ui:** Add topLabel prop to MazSelect ([72d817a9](https://github.com/LouisMazel/maz-ui/commit/72d817a9))

  `MazSelect` now accepts a `topLabel` prop to display a fixed label above the field, like the other input components.

### 🩹 Fixes

- **maz-ui:** Improve component accessibility ([5eda369c](https://github.com/LouisMazel/maz-ui/commit/5eda369c))

  Adds ARIA roles, translated labels and keyboard semantics across interactive components (accordion, checkbox, dropdown, popover, radio, slider, switch, input number, input code, toast) to meet WAI-ARIA standards.

- **@maz-ui/themes:** Make the configured preset authoritative over a stale cookie ([dd8b4767](https://github.com/LouisMazel/maz-ui/commit/dd8b4767))

  The `maz-preset` cookie is now scoped as a `base:active` pair tied to the preset declared in config. A runtime switch is only restored when it belongs to that preset, so a stale cookie - or one written by another app on the same host - can no longer override the preset your app declares. Legacy plain-name cookies are ignored and healed.

- **@maz-ui/nuxt:** Align nuxt compatibility range and pin devtools to v3 ([be87d973](https://github.com/LouisMazel/maz-ui/commit/be87d973))

### 💅 Refactors

- **maz-ui:** Centralize size text class in a shared constants module ([49f70cf1](https://github.com/LouisMazel/maz-ui/commit/49f70cf1))
- **maz-ui:** Add type-only root entry and drop the bundled CLI ([9957bab6](https://github.com/LouisMazel/maz-ui/commit/9957bab6))

  The `maz-ui` root import now exposes only cross-cutting types and the plugin options. Import components and composables from their dedicated subpaths (`maz-ui/components`, `maz-ui/composables`, ...). The `maz` CLI binary is no longer bundled; use `@maz-ui/cli` instead. `marked` and `dompurify` are now runtime dependencies (required by MazMarkdownEditor).

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v5.0.0-beta.44 (2026-09-29)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.0.0-beta.43...v5.0.0-beta.44)

### 🚀 Features

- **maz-ui:** Export global config types from plugins ([8f997dc8](https://github.com/LouisMazel/maz-ui/commit/8f997dc8))

  The types `GlobalizableProps`, `MazComponentName` and `MazUiDefaultsOptions` are now exported from the package entry, so you can type the `MazUi` global config and component defaults directly.

### 🩹 Fixes

- **maz-ui:** MazSidebar - outline style on nav btn ([78aca34c](https://github.com/LouisMazel/maz-ui/commit/78aca34c))
- **maz-ui:** MazSidebar - outline style on nav btn ([8bcc84f4](https://github.com/LouisMazel/maz-ui/commit/8bcc84f4))

### 📦 Build

- **maz-ui:** Remove legacy tailwind config and redundant package fields ([700cc8db](https://github.com/LouisMazel/maz-ui/commit/700cc8db))

  Drop the legacy `tailwind.config.ts` (Tailwind v4 uses CSS-based config), remove the unused `autoprefixer` dependency and the redundant `main`/`module`/`unpkg`/`types` package fields (resolution is handled by `exports`), and point the VS Code Tailwind config to `src/tailwindcss/tailwind.css`.

- **deps:** Upgrade dependencies ([#1639](https://github.com/LouisMazel/maz-ui/pull/1639))

### ❤️ Contributors

- Mazel <me@loicmazuel.com>
- LouisMazel <me@loicmazuel.com>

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

- **maz-ui:** MazBtn - fix loading layout ([79f0b8e9c](https://github.com/LouisMazel/maz-ui/commit/79f0b8e9c))
- **maz-ui:** MazDatePicker - use dayjs ESM instead of CJS ([62de448c4](https://github.com/LouisMazel/maz-ui/commit/62de448c4))
- **maz-ui:** MazDatePicker tests - align dayjs imports with ESM ([e1927a9a6](https://github.com/LouisMazel/maz-ui/commit/e1927a9a6))
- **maz-ui:** MazTable - scrollable behaviour ([5a7f3977b](https://github.com/LouisMazel/maz-ui/commit/5a7f3977b))
- **maz-ui:** Inputs - auto-fill with SSR ([9da60f52b](https://github.com/LouisMazel/maz-ui/commit/9da60f52b))
- **maz-ui:** MazBtn - fix loading layout ([b7c715a00](https://github.com/LouisMazel/maz-ui/commit/b7c715a00))
- **maz-ui:** MazDatePicker - use dayjs ESM instead of CJS ([9557f0eab](https://github.com/LouisMazel/maz-ui/commit/9557f0eab))
- **maz-ui:** MazDatePicker tests - align dayjs imports with ESM ([26bc6b083](https://github.com/LouisMazel/maz-ui/commit/26bc6b083))
- **maz-ui:** MazTable - scrollable behaviour ([bfb42aeba](https://github.com/LouisMazel/maz-ui/commit/bfb42aeba))
- **maz-ui:** Inputs - auto-fill with SSR ([9d0795031](https://github.com/LouisMazel/maz-ui/commit/9d0795031))

### 💅 Refactors

- **maz-ui:** MazSwitch - cursor color to be more visible when not active ([beb332941](https://github.com/LouisMazel/maz-ui/commit/beb332941))
- **maz-ui:** MazSwitch - cursor color to be more visible when not active ([bd8d4ea7d](https://github.com/LouisMazel/maz-ui/commit/bd8d4ea7d))

### 📦 Build

- Upgrade dependencies ([42df1a9f4](https://github.com/LouisMazel/maz-ui/commit/42df1a9f4))
- Upgrade dependencies ([#1583](https://github.com/LouisMazel/maz-ui/pull/1583))
  - build: upgrade dependencies
  - build: update pnpm-workspace.yaml
  - chore: add eslint-config dep to root package.json
  - build: upgrade major dependencies (#1584)

- Upgrade dependencies ([8ad3dd67f](https://github.com/LouisMazel/maz-ui/commit/8ad3dd67f))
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

- **maz-ui:** MazBtn - fix loading layout ([b7846572a](https://github.com/LouisMazel/maz-ui/commit/b7846572a))
- **maz-ui:** MazDatePicker - use dayjs ESM instead of CJS ([299d06662](https://github.com/LouisMazel/maz-ui/commit/299d06662))
- **maz-ui:** MazDatePicker tests - align dayjs imports with ESM ([e07a7bd15](https://github.com/LouisMazel/maz-ui/commit/e07a7bd15))
- **maz-ui:** MazTable - scrollable behaviour ([6a45701be](https://github.com/LouisMazel/maz-ui/commit/6a45701be))
- **maz-ui:** Inputs - auto-fill with SSR ([da00bc2da](https://github.com/LouisMazel/maz-ui/commit/da00bc2da))
- **maz-ui:** MazBtn - fix loading layout ([79f0b8e9c](https://github.com/LouisMazel/maz-ui/commit/79f0b8e9c))
- **maz-ui:** MazDatePicker - use dayjs ESM instead of CJS ([62de448c4](https://github.com/LouisMazel/maz-ui/commit/62de448c4))
- **maz-ui:** MazDatePicker tests - align dayjs imports with ESM ([e1927a9a6](https://github.com/LouisMazel/maz-ui/commit/e1927a9a6))
- **maz-ui:** MazTable - scrollable behaviour ([5a7f3977b](https://github.com/LouisMazel/maz-ui/commit/5a7f3977b))
- **maz-ui:** Inputs - auto-fill with SSR ([9da60f52b](https://github.com/LouisMazel/maz-ui/commit/9da60f52b))

### 💅 Refactors

- **maz-ui:** MazSwitch - cursor color to be more visible when not active ([66f0a16fd](https://github.com/LouisMazel/maz-ui/commit/66f0a16fd))
- **maz-ui:** MazSwitch - cursor color to be more visible when not active ([beb332941](https://github.com/LouisMazel/maz-ui/commit/beb332941))

### 📦 Build

- Upgrade dependencies ([69a1869b6](https://github.com/LouisMazel/maz-ui/commit/69a1869b6))
- Upgrade dependencies ([#1583](https://github.com/LouisMazel/maz-ui/pull/1583))
  - build: upgrade dependencies
  - build: update pnpm-workspace.yaml
  - chore: add eslint-config dep to root package.json
  - build: upgrade major dependencies (#1584)

- Upgrade dependencies ([42df1a9f4](https://github.com/LouisMazel/maz-ui/commit/42df1a9f4))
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

No relevant changes since last release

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

### ❤️ Contributors

- Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v5.0.0-beta.8 (2026-05-12)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.0.0-beta.7...v5.0.0-beta.8)

No relevant changes since last release

## v5.0.0-beta.7 (2026-05-12)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.0.0-beta.6...v5.0.0-beta.7)

### 🚀 Features

- **@maz-ui/themes:** Modernize CSS generator with light-dark, color-scheme, color-mix ([#1572](https://github.com/LouisMazel/maz-ui/pull/1572))

### ❤️ Contributors

- Mazel (Loïc Mazuel) ([@LouisMazel](https://github.com/LouisMazel))

## v5.0.0-beta.6 (2026-05-11)

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v5.0.0-beta.5...v5.0.0-beta.6)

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

### 🩹 Fixes

- **maz-ui:** Prevent spurious router link warning on MazBtn, MazCard and MazAvatar ([235da67c](https://github.com/LouisMazel/maz-ui/commit/235da67c))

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

### 🩹 Fixes

- **maz-ui:** Use provide/inject to resolve NuxtLink in resolveLinkComponent ([5a84767c](https://github.com/LouisMazel/maz-ui/commit/5a84767c))

  resolveLinkComponent now checks for a provided link component via inject('mazLinkComponent') before falling back to RouterLink from appContext.components. This fixes NuxtLink not being detected in Nuxt apps because it is auto-imported and not registered in the global component registry. The @maz-ui/nuxt module provides NuxtLink automatically via a new plugin.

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

### 🩹 Fixes

- **maz-ui:** Replace icons barrel imports by selective imports ([72b3299c](https://github.com/LouisMazel/maz-ui/commit/72b3299c))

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

No relevant changes since last release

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

- **maz-ui:** Optimize icon imports with static and lazy sub-paths ([b3aad665](https://github.com/LouisMazel/maz-ui/commit/b3aad665))

### 📦 Build

- Upgrade dependencies ([6332ddd8](https://github.com/LouisMazel/maz-ui/commit/6332ddd8))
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

- **maz-ui:** Optimize icon imports with static and lazy sub-paths ([db48dd5a](https://github.com/LouisMazel/maz-ui/commit/db48dd5a))

### 📦 Build

- Upgrade dependencies ([f10305a9](https://github.com/LouisMazel/maz-ui/commit/f10305a9))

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
- **maz-ui:** MazInputPhoneNumber - add support of top-label ([431a4fa8](https://github.com/LouisMazel/maz-ui/commit/431a4fa8))

### 💅 Refactors

- **maz-ui:** MazChecklist - increase padding-block of no results container ([75a3f02b](https://github.com/LouisMazel/maz-ui/commit/75a3f02b))
- **maz-ui:** Improve support of html direction (ltr, rtl) in comopnents ([43cb07b9](https://github.com/LouisMazel/maz-ui/commit/43cb07b9))

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.4.0...v4.5.0

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.4.0...v4.5.0)

### 🚀 Features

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
  - Customize point: <template #point="{ step }">...</template>
  - Use HTML in properties: { title: '<span class="text-primary">Title</span>' }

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

- **maz-ui:** MazAnimatedText - you can now choose the gradient colors ([d54fe39e](https://github.com/LouisMazel/maz-ui/commit/d54fe39e))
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
  - Customize point: <template #point="{ step }">...</template>
  - Use HTML in properties: { title: '<span class="text-primary">Title</span>' }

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

- **maz-ui:** MazAnimatedText - you can now choose the gradient colors ([9e46d9ffa](https://github.com/LouisMazel/maz-ui/commit/9e46d9ffa))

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
  - Use HTML in properties: { title: `<span class="text-primary">Title</span>` }w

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

No relevant changes since last release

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

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.3.1...v4.3.2-beta.2

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.3.1...v4.3.2-beta.2)

### 🩹 Fixes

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

### ❤️ Contributors

- LouisMazel <me@loicmazuel.com>

## v4.3.1...v4.3.2-beta.1

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.3.1...v4.3.2-beta.1)

No relevant changes since last release

## v4.3.1...v4.3.2-beta.0

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.3.1...v4.3.2-beta.0)

No relevant changes since last release

## v4.3.1

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.3.1-beta.0...v4.3.1)

No relevant changes since last release

## v4.3.1-beta.0

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.3.0...v4.3.1-beta.0)

No relevant changes since last release

## v4.2.1...v4.3.0

### 🩹 Fixes

- **maz-ui:** MazDatePicker - correct check if model is range value and not null - #1366 ([#1366](https://github.com/LouisMazel/maz-ui/issues/1366))
- **maz-ui:** MazDatePicker - correct check if model is range value and not null - #1366 ([#1366](https://github.com/LouisMazel/maz-ui/issues/1366))

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.3.0-beta.0...v4.3.0-rc.0

No relevant changes since last release

## v4.3.0-alpha.1...v4.3.0-beta.0

### 🩹 Fixes

- **maz-ui:** MazDatePicker - correct check if model is range value and not null - #1366 ([#1366](https://github.com/LouisMazel/maz-ui/issues/1366))

### ❤️ Contributors

- LouisMazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.3.0-alpha.0...v4.3.0-alpha.1

No relevant changes since last release

## v4.2.0...v4.2.1

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.2.0...v4.2.1)

### 💅 Refactors

- **maz-ui:** MazModulesResolver - add formatJson to auto imported modules ([2de93fe5](https://github.com/LouisMazel/maz-ui/commit/2de93fe5))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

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

### 💅 Refactors

- **maz-ui:** MazModulesResolver - add formatJson to auto imported modules ([b62ff36cf](https://github.com/LouisMazel/maz-ui/commit/b62ff36cf))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.1.8...v4.2.0

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.1.8...v4.2.0)

### 🩹 Fixes

- **@maz-ui/nuxt:** Type declarations of composables ([54fc2e1d](https://github.com/LouisMazel/maz-ui/commit/54fc2e1d))
- **maz-ui:** MazDropdown - popover should be closed on click outside ([efa438db](https://github.com/LouisMazel/maz-ui/commit/efa438db))
- **@maz-ui/nuxt:** Type declarations of composables ([b32b9608](https://github.com/LouisMazel/maz-ui/commit/b32b9608))
- **maz-ui:** MazDropdown - popover should be closed on click outside ([06053305](https://github.com/LouisMazel/maz-ui/commit/06053305))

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

### 📖 Documentation

- **maz-ui:** MazBtn - update doc ([f25b9849d](https://github.com/LouisMazel/maz-ui/commit/f25b9849d))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.1.7...v4.1.8

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.1.7...v4.1.8)

### 🩹 Fixes

- **@maz-ui/nuxt:** Type declarations of composables ([54fc2e1d3](https://github.com/LouisMazel/maz-ui/commit/54fc2e1d3))
- **maz-ui:** MazDropdown - popover should be closed on click outside ([efa438db9](https://github.com/LouisMazel/maz-ui/commit/efa438db9))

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

- **maz-ui:** Add parallel upload with worker pool and enhanced file type detection in MazDropzone ([fe9b489c](https://github.com/LouisMazel/maz-ui/commit/fe9b489c))
- **maz-ui:** Add parallel upload with worker pool and enhanced file type detection in MazDropzone ([5e28bb23](https://github.com/LouisMazel/maz-ui/commit/5e28bb23))

### 🔥 Performance

- Tree-shaking improvements of packages ([4dd42ba4](https://github.com/LouisMazel/maz-ui/commit/4dd42ba4))

### 🩹 Fixes

- **maz-ui:** MazCard - a linked card should not have zoom feature on the gallery ([863fb1cf](https://github.com/LouisMazel/maz-ui/commit/863fb1cf))
- **maz-ui:** MazDropdown - correct prop heritage to popover component ([cd679d9d](https://github.com/LouisMazel/maz-ui/commit/cd679d9d))
- **maz-ui:** MazSelect - selected option should be focus on open & selected option focused has outline style ([5807d3bf](https://github.com/LouisMazel/maz-ui/commit/5807d3bf))
- **maz-ui:** MazSelect - multiple not working, correct declaration type of props ([0fe6791f](https://github.com/LouisMazel/maz-ui/commit/0fe6791f))
- **maz-ui:** MazDatePicker - custom shortcuts was not displayed ([f232da95](https://github.com/LouisMazel/maz-ui/commit/f232da95))
- Plugin declarations component custom properties - fix #1331 ([#1331](https://github.com/LouisMazel/maz-ui/issues/1331))
- **maz-ui:** MazInput - reduce complexity of css selectors - fix #1319 ([#1319](https://github.com/LouisMazel/maz-ui/issues/1319))
- **maz-ui:** MazSelect - search input padding and scroll to option behavior ([cdd1fdbb](https://github.com/LouisMazel/maz-ui/commit/cdd1fdbb))
- **maz-ui:** MazDatePicker - popover won't open when MazDatePicker is lazy loaded ([8e29f870](https://github.com/LouisMazel/maz-ui/commit/8e29f870))
- **maz-ui:** MazCard - a linked card should not have zoom feature on the gallery ([7379bed1](https://github.com/LouisMazel/maz-ui/commit/7379bed1))
- **maz-ui:** MazDropdown - correct prop heritage to popover component ([f1296857](https://github.com/LouisMazel/maz-ui/commit/f1296857))
- **maz-ui:** MazSelect - selected option should be focus on open & selected option focused has outline style ([0ef32339](https://github.com/LouisMazel/maz-ui/commit/0ef32339))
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
- **maz-ui:** UseMutationObserver - can be used outside from setup function ([32f0ee5b](https://github.com/LouisMazel/maz-ui/commit/32f0ee5b))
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
- **maz-ui:** UseMutationObserver - can be used outside from setup function ([a0a6ccd5](https://github.com/LouisMazel/maz-ui/commit/a0a6ccd5))
- **maz-ui:** MazAnimatedElement & MazAnimatedText - animation optimization with requestAnimationFrame ([e519aad9](https://github.com/LouisMazel/maz-ui/commit/e519aad9))
- **maz-ui:** Accessibilty - support of rtl direction ([8cc99bf5](https://github.com/LouisMazel/maz-ui/commit/8cc99bf5))
- **docs:** Accessibilty - support of rtl direction ([aa715eda](https://github.com/LouisMazel/maz-ui/commit/aa715eda))
- **maz-ui:** MazDatePicker - show hour in input only if time picker is enabled ([5a4701c8](https://github.com/LouisMazel/maz-ui/commit/5a4701c8))
- **maz-ui:** Minor improvements in MazBtn, MazIcon and composables ([b4fec020](https://github.com/LouisMazel/maz-ui/commit/b4fec020))
- **@maz-ui/icons:** Improve tree-shaking with individual icon files ([dc0bd1f8](https://github.com/LouisMazel/maz-ui/commit/dc0bd1f8))

### 💄 Styles

- **maz-ui:** MazBtn - adjust text color of background and contrast colors ([6db8243b](https://github.com/LouisMazel/maz-ui/commit/6db8243b))
- **maz-ui:** MazPopover - use text foreground for background color ([7f594790](https://github.com/LouisMazel/maz-ui/commit/7f594790))
- **maz-ui:** MazRadioButtons - use provided color for the button borders ([0e52a678](https://github.com/LouisMazel/maz-ui/commit/0e52a678))
- **maz-ui:** Toaster - toast has different style between dark and light ([bded3e77](https://github.com/LouisMazel/maz-ui/commit/bded3e77))
- **maz-ui:** MazBtn - adjust text color of background and contrast colors ([84b265c5](https://github.com/LouisMazel/maz-ui/commit/84b265c5))
- **maz-ui:** MazPopover - use text foreground for background color ([a1f40d8e](https://github.com/LouisMazel/maz-ui/commit/a1f40d8e))
- **maz-ui:** MazRadioButtons - use provided color for the button borders ([0cf90bfc](https://github.com/LouisMazel/maz-ui/commit/0cf90bfc))
- **maz-ui:** Toaster - toast has different style between dark and light ([81afe160](https://github.com/LouisMazel/maz-ui/commit/81afe160))
- **maz-ui:** MazBackdrop - make the overlay background darker ([41b90845](https://github.com/LouisMazel/maz-ui/commit/41b90845))
- **maz-ui:** MazDropzone - use a link instead of a button to select file ([535d409e](https://github.com/LouisMazel/maz-ui/commit/535d409e))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.1.6...v4.1.7

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.1.6...v4.1.7)

### 🚀 Features

- **maz-ui:** Add parallel upload with worker pool and enhanced file type detection in MazDropzone ([5e28bb23](https://github.com/LouisMazel/maz-ui/commit/5e28bb23))

### 🔥 Performance

- Tree-shaking improvements of packages ([4dd42ba4](https://github.com/LouisMazel/maz-ui/commit/4dd42ba4))

### 🩹 Fixes

- **maz-ui:** MazCard - a linked card should not have zoom feature on the gallery ([7379bed1](https://github.com/LouisMazel/maz-ui/commit/7379bed1))
- **maz-ui:** MazDropdown - correct prop heritage to popover component ([f1296857](https://github.com/LouisMazel/maz-ui/commit/f1296857))
- **maz-ui:** MazSelect - selected option should be focus on open & selected option focused has outline style ([0ef32339](https://github.com/LouisMazel/maz-ui/commit/0ef32339))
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
- **maz-ui:** UseMutationObserver - can be used outside from setup function ([a0a6ccd5](https://github.com/LouisMazel/maz-ui/commit/a0a6ccd5))
- **maz-ui:** MazAnimatedElement & MazAnimatedText - animation optimization with requestAnimationFrame ([e519aad9](https://github.com/LouisMazel/maz-ui/commit/e519aad9))
- **maz-ui:** Accessibilty - support of rtl direction ([8cc99bf5](https://github.com/LouisMazel/maz-ui/commit/8cc99bf5))
- **docs:** Accessibilty - support of rtl direction ([aa715eda](https://github.com/LouisMazel/maz-ui/commit/aa715eda))
- **maz-ui:** MazDatePicker - show hour in input only if time picker is enabled ([5a4701c8](https://github.com/LouisMazel/maz-ui/commit/5a4701c8))
- **maz-ui:** Minor improvements in MazBtn, MazIcon and composables ([b4fec020](https://github.com/LouisMazel/maz-ui/commit/b4fec020))
- **@maz-ui/icons:** Improve tree-shaking with individual icon files ([dc0bd1f8](https://github.com/LouisMazel/maz-ui/commit/dc0bd1f8))

### 💄 Styles

- **maz-ui:** MazBtn - adjust text color of background and contrast colors ([84b265c5](https://github.com/LouisMazel/maz-ui/commit/84b265c5))
- **maz-ui:** MazPopover - use text foreground for background color ([a1f40d8e](https://github.com/LouisMazel/maz-ui/commit/a1f40d8e))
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

- **maz-ui:** Add parallel upload with worker pool and enhanced file type detection in MazDropzone ([fe9b489c](https://github.com/LouisMazel/maz-ui/commit/fe9b489c))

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

- **maz-ui:** UseMutationObserver - can be used outside from setup function ([32f0ee5b](https://github.com/LouisMazel/maz-ui/commit/32f0ee5b))

### 💄 Styles

- **maz-ui:** MazRadioButtons - use provided color for the button borders ([0e52a678](https://github.com/LouisMazel/maz-ui/commit/0e52a678))
- **maz-ui:** Toaster - toast has different style between dark and light ([bded3e77](https://github.com/LouisMazel/maz-ui/commit/bded3e77))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.1.7-beta.3...v4.1.7-beta.4

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.1.7-beta.3...v4.1.7-beta.4)

### 🩹 Fixes

- **maz-ui:** MazDatePicker - custom shortcuts was not displayed ([f232da95](https://github.com/LouisMazel/maz-ui/commit/f232da95))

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

### 💅 Refactors

- **maz-ui:** MazDatePicker - prefer-position and fallback-position are controllable with props ([30935856](https://github.com/LouisMazel/maz-ui/commit/30935856))
- **maz-ui:** MazLink - supports background, muted and contrast colors ([b44858f5](https://github.com/LouisMazel/maz-ui/commit/b44858f5))
- **maz-ui:** MazLink - supports colors 'none' to inherits color from parent ([e46367f0](https://github.com/LouisMazel/maz-ui/commit/e46367f0))
- **maz-ui:** MazLink - rename 'none' to 'inherit' ([a69f356a](https://github.com/LouisMazel/maz-ui/commit/a69f356a))
- **maz-ui:** MazPopover - remove width max-content ([b2abc9f6](https://github.com/LouisMazel/maz-ui/commit/b2abc9f6))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.1.6...v4.1.7-beta.0

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.1.6...v4.1.7-beta.0)

### 💄 Styles

- **maz-ui:** MazBtn - adjust text color of background and contrast colors ([6db8243b](https://github.com/LouisMazel/maz-ui/commit/6db8243b))
- **maz-ui:** MazPopover - use text foreground for background color ([7f594790](https://github.com/LouisMazel/maz-ui/commit/7f594790))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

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

### 📖 Documentation

- **maz-ui:** Updte readme with plugin installation ([305be8a89](https://github.com/LouisMazel/maz-ui/commit/305be8a89))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.1.1-beta.0...v4.1.1

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.1.1-beta.0...v4.1.1)

### 🩹 Fixes

- **maz-ui:** MazSelect - reactivity warning with useTemplateRef - fix #1305 ([#1305](https://github.com/LouisMazel/maz-ui/issues/1305))
- **maz-ui:** MazSelect - reactivity warning with useTemplateRef - fix #1305 ([#1305](https://github.com/LouisMazel/maz-ui/issues/1305))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.1.1-beta.0...v4.1.1-beta.1

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.1.1-beta.0...v4.1.1-beta.1)

**Note:** No relevant commits found

## v4.1.0...v4.1.1-beta.0

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.1.0...v4.1.1-beta.0)

### 🩹 Fixes

- **maz-ui:** MazSelect - reactivity warning with useTemplateRef - fix #1305 ([#1305](https://github.com/LouisMazel/maz-ui/issues/1305))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.0.1...v4.1.0

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.0.1...v4.1.0)

### 🚀 Features

- **maz-ui:** Add new composable - useMutationObserver ([01f6edc84](https://github.com/LouisMazel/maz-ui/commit/01f6edc84))

### 🩹 Fixes

- **maz-ui:** MazDatePicker - correct position ref selector for popover ([bc8e729c7](https://github.com/LouisMazel/maz-ui/commit/bc8e729c7))
- **maz-ui:** MazSelect - reactivity warning with optionList ref - fix #1305 ([#1305](https://github.com/LouisMazel/maz-ui/issues/1305))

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
- **maz-ui:** Adjust destructive color to be darker ([f9bef9710](https://github.com/LouisMazel/maz-ui/commit/f9bef9710))
- **maz-ui:** MazBtn, MazBadge - adjust colors of pastel variant ([23e5cfed2](https://github.com/LouisMazel/maz-ui/commit/23e5cfed2))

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

### 🚀 Features

- **maz-ui:** MazDropdown - Add transition option to choose customize the animation ([7c0ebe468](https://github.com/LouisMazel/maz-ui/commit/7c0ebe468))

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

**Note:** No relevant commits found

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

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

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

- **maz-ui:** UseInstanceUniqId - hydration issue with nuxt ([3ec0c846b](https://github.com/LouisMazel/maz-ui/commit/3ec0c846b))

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

### 🩹 Fixes

- **maz-ui:** Enhanced positioning in MazPopover component ([4b00355af](https://github.com/LouisMazel/maz-ui/commit/4b00355af))
- **maz-ui:** Add position reference to MazDatePicker for improved positioning of panel ([6d08f2efe](https://github.com/LouisMazel/maz-ui/commit/6d08f2efe))

### 💅 Refactors

- **maz-ui:** Update MazPopover component to support autoPlacement and improve positioning logic ([efd4450c7](https://github.com/LouisMazel/maz-ui/commit/efd4450c7))
- **maz-ui:** Update position handling in MazDatePicker, MazSelect, and MazSelectCountry components to support new positioning values and improve default behavior ([3008e4a93](https://github.com/LouisMazel/maz-ui/commit/3008e4a93))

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

### 🩹 Fixes

- **maz-ui:** Update MazDropdown component to disable closeOnClick and enhance trigger handling ([a6fa4d874](https://github.com/LouisMazel/maz-ui/commit/a6fa4d874))
- **maz-ui:** Update file data binding types in MazDropzone component ([069ecaf75](https://github.com/LouisMazel/maz-ui/commit/069ecaf75))

### 💅 Refactors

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
- **@maz-ui/themes:** New package - create and manage theme with maz-ui ([d81463fc0](https://github.com/LouisMazel/maz-ui/commit/d81463fc0))
- **@maz-ui/nuxt:** Implemente @maz-ui/themes - set and manage themes with nuxt ([0dc3d8656](https://github.com/LouisMazel/maz-ui/commit/0dc3d8656))
- **maz-ui:** Implement new theme manager provided by @maz-ui/themes ([f6978f418](https://github.com/LouisMazel/maz-ui/commit/f6978f418))
- **maz-ui:** MazPopover - new component to display content as overlay ([e84fc95fa](https://github.com/LouisMazel/maz-ui/commit/e84fc95fa))
- **@maz-ui/themes:** New package - create and manage theme with maz-ui ([41516f9af](https://github.com/LouisMazel/maz-ui/commit/41516f9af))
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
- **maz-ui:** Add vite/client types into tsconfig ([a0ff04adc](https://github.com/LouisMazel/maz-ui/commit/a0ff04adc))
- **maz-ui:** Rename MazDialogPromise component to MazDialogConfirm and add more button options ([e175d0d64](https://github.com/LouisMazel/maz-ui/commit/e175d0d64))
- **maz-ui:** MazInput - add loading state component with spinner support ([5be37b824](https://github.com/LouisMazel/maz-ui/commit/5be37b824))
- **maz-ui:** MazDialogConfirm - add option to hide default buttons ([faaec8d5f](https://github.com/LouisMazel/maz-ui/commit/faaec8d5f))
- **maz-ui:** Replace alpha color used as background color in components ([af41870a6](https://github.com/LouisMazel/maz-ui/commit/af41870a6))
- **maz-ui:** V4.0.0 ([e160a883b](https://github.com/LouisMazel/maz-ui/commit/e160a883b))
- **maz-ui:** MazDropzone - new version - completely rewritten without deps (BREAKING_CHANGES) ([#1189](https://github.com/LouisMazel/maz-ui/pull/1189))
- **maz-ui:** MazSlider - add step option ([af399673a](https://github.com/LouisMazel/maz-ui/commit/af399673a))
- **@maz-ui/icons:** Add new @maz-ui/icons package to export SVG icons and Vue JS components icons ([3d4701bdd](https://github.com/LouisMazel/maz-ui/commit/3d4701bdd))
- **maz-ui:** Plugin Toaster and useToast - improve UI and UX of toast (BREAKING_CHANGES) ([7ad14ee68](https://github.com/LouisMazel/maz-ui/commit/7ad14ee68))
- **@maz-ui/icons:** Add resolver to auto-import icons as Vue Components ([84366e00b](https://github.com/LouisMazel/maz-ui/commit/84366e00b))
- **@maz-ui/nuxt:** New standalone package for the nuxt module (no longer included in maz-ui bundle) ([9b1439661](https://github.com/LouisMazel/maz-ui/commit/9b1439661))
- **@maz-ui/themes:** New package - create and manage theme with maz-ui ([5c5a8f4f4](https://github.com/LouisMazel/maz-ui/commit/5c5a8f4f4))
- **@maz-ui/nuxt:** Implemente @maz-ui/themes - set and manage themes with nuxt ([7915d1e73](https://github.com/LouisMazel/maz-ui/commit/7915d1e73))
- **maz-ui:** Implement new theme manager provided by @maz-ui/themes ([58344db69](https://github.com/LouisMazel/maz-ui/commit/58344db69))
- **maz-ui:** MazPopover - new component to display content as overlay ([e36029d4b](https://github.com/LouisMazel/maz-ui/commit/e36029d4b))
- **@maz-ui/themes:** New package - create and manage theme with maz-ui ([a1cdaf475](https://github.com/LouisMazel/maz-ui/commit/a1cdaf475))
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
- **maz-ui:** Add vite/client types into tsconfig ([dae257b2d](https://github.com/LouisMazel/maz-ui/commit/dae257b2d))
- **maz-ui:** Rename MazDialogPromise component to MazDialogConfirm and add more button options ([15d054acc](https://github.com/LouisMazel/maz-ui/commit/15d054acc))
- **maz-ui:** MazInput - add loading state component with spinner support ([09efa2d90](https://github.com/LouisMazel/maz-ui/commit/09efa2d90))
- **maz-ui:** MazDialogConfirm - add option to hide default buttons ([2950bbe6a](https://github.com/LouisMazel/maz-ui/commit/2950bbe6a))
- **maz-ui:** Replace alpha color used as background color in components ([e04eab776](https://github.com/LouisMazel/maz-ui/commit/e04eab776))

### 🔥 Performance

- **maz-ui:** Toast uses passive event to improve perf ([fbc2d5f11](https://github.com/LouisMazel/maz-ui/commit/fbc2d5f11))
- **maz-ui:** VTooltip - use element reference and do not recreate tooltip on update ([f2f4f275a](https://github.com/LouisMazel/maz-ui/commit/f2f4f275a))
- **maz-ui:** Toast uses passive event to improve perf ([31fbb3b75](https://github.com/LouisMazel/maz-ui/commit/31fbb3b75))
- **maz-ui:** VTooltip - use element reference and do not recreate tooltip on update ([78911e4cf](https://github.com/LouisMazel/maz-ui/commit/78911e4cf))

### 🩹 Fixes

- Update component paths and improve documentation references ([c1fe6d72c](https://github.com/LouisMazel/maz-ui/commit/c1fe6d72c))
- **@maz-ui/icons:** Export svg files correctly ([5ede33435](https://github.com/LouisMazel/maz-ui/commit/5ede33435))
- **maz-ui:** Utilities export path ([6bb55de9c](https://github.com/LouisMazel/maz-ui/commit/6bb55de9c))
- Add --concurrency=1 to nx:affected:pre-commit to fix lint-staged backup issue ([c85f3d3d1](https://github.com/LouisMazel/maz-ui/commit/c85f3d3d1))
- **maz-ui:** UseFormField - improve types ([0c18dd1ad](https://github.com/LouisMazel/maz-ui/commit/0c18dd1ad))
- **maz-ui:** UseFormField & useFormValidator - improve types ([71b32a04f](https://github.com/LouisMazel/maz-ui/commit/71b32a04f))
- **@maz-ui/nuxt:** Inject initial color choosen ([b5b9d3d2f](https://github.com/LouisMazel/maz-ui/commit/b5b9d3d2f))
- Update component paths and improve documentation references ([b6a7101c8](https://github.com/LouisMazel/maz-ui/commit/b6a7101c8))
- **@maz-ui/icons:** Export svg files correctly ([eb654c44c](https://github.com/LouisMazel/maz-ui/commit/eb654c44c))
- **maz-ui:** Utilities export path ([93c84ce9f](https://github.com/LouisMazel/maz-ui/commit/93c84ce9f))
- Add --concurrency=1 to nx:affected:pre-commit to fix lint-staged backup issue ([bac680821](https://github.com/LouisMazel/maz-ui/commit/bac680821))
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
- **maz-ui:** MazLink can be a button ([e97412aa2](https://github.com/LouisMazel/maz-ui/commit/e97412aa2))
- **maz-ui:** Typescript support improvements for directives ([320436e4d](https://github.com/LouisMazel/maz-ui/commit/320436e4d))
- **@maz-ui/translations:** Improve locale messages lazy loading ([daae8c871](https://github.com/LouisMazel/maz-ui/commit/daae8c871))
- **maz-ui:** MazPicker - improve UI and UX ([5963014d3](https://github.com/LouisMazel/maz-ui/commit/5963014d3))
- **maz-ui:** MazInput - improve UI and UX (BREAKING_CHANGES) ([ed98285ad](https://github.com/LouisMazel/maz-ui/commit/ed98285ad))
- **maz-ui:** Apply default border color to components ([99d7956a9](https://github.com/LouisMazel/maz-ui/commit/99d7956a9))
- **@maz-ui/themes:** Compatibility with vue and nuxt improvements ([7201434c3](https://github.com/LouisMazel/maz-ui/commit/7201434c3))
- **maz-ui:** MazBtn, MazBadge - rename props outline to outlined ([c2361c9bf](https://github.com/LouisMazel/maz-ui/commit/c2361c9bf))
- **maz-ui:** Rename toaster plugin to toast ([e75c44553](https://github.com/LouisMazel/maz-ui/commit/e75c44553))
- **maz-ui:** MazLink can be a button ([9412e72e8](https://github.com/LouisMazel/maz-ui/commit/9412e72e8))
- **maz-ui:** Typescript support improvements for directives ([23ae58472](https://github.com/LouisMazel/maz-ui/commit/23ae58472))
- **@maz-ui/translations:** Improve locale messages lazy loading ([6c64cfec2](https://github.com/LouisMazel/maz-ui/commit/6c64cfec2))

### 📖 Documentation

- **docs:** @maz-ui/nuxt - new documentation ([47ebb0a99](https://github.com/LouisMazel/maz-ui/commit/47ebb0a99))
- **docs:** Add documentation about resolvers ([bef76e9ea](https://github.com/LouisMazel/maz-ui/commit/bef76e9ea))
- **docs:** @maz-ui/nuxt - new documentation ([4294d5f9a](https://github.com/LouisMazel/maz-ui/commit/4294d5f9a))
- **docs:** Add documentation about resolvers ([05e79969c](https://github.com/LouisMazel/maz-ui/commit/05e79969c))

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
- **@maz-ui/themes:** New package - create and manage theme with maz-ui ([d81463fc0](https://github.com/LouisMazel/maz-ui/commit/d81463fc0))
- **@maz-ui/nuxt:** Implemente @maz-ui/themes - set and manage themes with nuxt ([0dc3d8656](https://github.com/LouisMazel/maz-ui/commit/0dc3d8656))
- **maz-ui:** Implement new theme manager provided by @maz-ui/themes ([f6978f418](https://github.com/LouisMazel/maz-ui/commit/f6978f418))
- **maz-ui:** MazPopover - new component to display content as overlay ([e84fc95fa](https://github.com/LouisMazel/maz-ui/commit/e84fc95fa))
- **@maz-ui/themes:** New package - create and manage theme with maz-ui ([41516f9af](https://github.com/LouisMazel/maz-ui/commit/41516f9af))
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
- **maz-ui:** Add vite/client types into tsconfig ([a0ff04adc](https://github.com/LouisMazel/maz-ui/commit/a0ff04adc))
- **maz-ui:** Rename MazDialogPromise component to MazDialogConfirm and add more button options ([e175d0d64](https://github.com/LouisMazel/maz-ui/commit/e175d0d64))
- **maz-ui:** MazInput - add loading state component with spinner support ([5be37b824](https://github.com/LouisMazel/maz-ui/commit/5be37b824))
- **maz-ui:** MazDialogConfirm - add option to hide default buttons ([faaec8d5f](https://github.com/LouisMazel/maz-ui/commit/faaec8d5f))
- **maz-ui:** V4.0.0 ([e160a883b](https://github.com/LouisMazel/maz-ui/commit/e160a883b))
- **maz-ui:** MazDropzone - new version - completely rewritten without deps (BREAKING_CHANGES) ([#1189](https://github.com/LouisMazel/maz-ui/pull/1189))
- **maz-ui:** MazSlider - add step option ([af399673a](https://github.com/LouisMazel/maz-ui/commit/af399673a))
- **@maz-ui/icons:** Add new @maz-ui/icons package to export SVG icons and Vue JS components icons ([3d4701bdd](https://github.com/LouisMazel/maz-ui/commit/3d4701bdd))
- **maz-ui:** Plugin Toaster and useToast - improve UI and UX of toast (BREAKING_CHANGES) ([7ad14ee68](https://github.com/LouisMazel/maz-ui/commit/7ad14ee68))
- **@maz-ui/icons:** Add resolver to auto-import icons as Vue Components ([84366e00b](https://github.com/LouisMazel/maz-ui/commit/84366e00b))
- **@maz-ui/nuxt:** New standalone package for the nuxt module (no longer included in maz-ui bundle) ([9b1439661](https://github.com/LouisMazel/maz-ui/commit/9b1439661))
- **@maz-ui/themes:** New package - create and manage theme with maz-ui ([5c5a8f4f4](https://github.com/LouisMazel/maz-ui/commit/5c5a8f4f4))
- **@maz-ui/nuxt:** Implemente @maz-ui/themes - set and manage themes with nuxt ([7915d1e73](https://github.com/LouisMazel/maz-ui/commit/7915d1e73))
- **maz-ui:** Implement new theme manager provided by @maz-ui/themes ([58344db69](https://github.com/LouisMazel/maz-ui/commit/58344db69))
- **maz-ui:** MazPopover - new component to display content as overlay ([e36029d4b](https://github.com/LouisMazel/maz-ui/commit/e36029d4b))
- **@maz-ui/themes:** New package - create and manage theme with maz-ui ([a1cdaf475](https://github.com/LouisMazel/maz-ui/commit/a1cdaf475))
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
- **maz-ui:** Add vite/client types into tsconfig ([dae257b2d](https://github.com/LouisMazel/maz-ui/commit/dae257b2d))
- **maz-ui:** Rename MazDialogPromise component to MazDialogConfirm and add more button options ([15d054acc](https://github.com/LouisMazel/maz-ui/commit/15d054acc))
- **maz-ui:** MazInput - add loading state component with spinner support ([09efa2d90](https://github.com/LouisMazel/maz-ui/commit/09efa2d90))
- **maz-ui:** MazDialogConfirm - add option to hide default buttons ([2950bbe6a](https://github.com/LouisMazel/maz-ui/commit/2950bbe6a))
- **maz-ui:** Replace alpha color used as background color in components ([e04eab776](https://github.com/LouisMazel/maz-ui/commit/e04eab776))

### 🔥 Performance

- **maz-ui:** Toast uses passive event to improve perf ([fbc2d5f11](https://github.com/LouisMazel/maz-ui/commit/fbc2d5f11))
- **maz-ui:** VTooltip - use element reference and do not recreate tooltip on update ([f2f4f275a](https://github.com/LouisMazel/maz-ui/commit/f2f4f275a))
- **maz-ui:** Toast uses passive event to improve perf ([31fbb3b75](https://github.com/LouisMazel/maz-ui/commit/31fbb3b75))
- **maz-ui:** VTooltip - use element reference and do not recreate tooltip on update ([78911e4cf](https://github.com/LouisMazel/maz-ui/commit/78911e4cf))

### 🩹 Fixes

- Update component paths and improve documentation references ([c1fe6d72c](https://github.com/LouisMazel/maz-ui/commit/c1fe6d72c))
- **@maz-ui/icons:** Export svg files correctly ([5ede33435](https://github.com/LouisMazel/maz-ui/commit/5ede33435))
- **maz-ui:** Utilities export path ([6bb55de9c](https://github.com/LouisMazel/maz-ui/commit/6bb55de9c))
- Add --concurrency=1 to nx:affected:pre-commit to fix lint-staged backup issue ([c85f3d3d1](https://github.com/LouisMazel/maz-ui/commit/c85f3d3d1))
- **maz-ui:** UseFormField - improve types ([0c18dd1ad](https://github.com/LouisMazel/maz-ui/commit/0c18dd1ad))
- **maz-ui:** UseFormField & useFormValidator - improve types ([71b32a04f](https://github.com/LouisMazel/maz-ui/commit/71b32a04f))
- Update component paths and improve documentation references ([b6a7101c8](https://github.com/LouisMazel/maz-ui/commit/b6a7101c8))
- **@maz-ui/icons:** Export svg files correctly ([eb654c44c](https://github.com/LouisMazel/maz-ui/commit/eb654c44c))
- **maz-ui:** Utilities export path ([93c84ce9f](https://github.com/LouisMazel/maz-ui/commit/93c84ce9f))
- Add --concurrency=1 to nx:affected:pre-commit to fix lint-staged backup issue ([bac680821](https://github.com/LouisMazel/maz-ui/commit/bac680821))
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
- **maz-ui:** MazLink can be a button ([e97412aa2](https://github.com/LouisMazel/maz-ui/commit/e97412aa2))
- **maz-ui:** Typescript support improvements for directives ([320436e4d](https://github.com/LouisMazel/maz-ui/commit/320436e4d))
- **@maz-ui/translations:** Improve locale messages lazy loading ([daae8c871](https://github.com/LouisMazel/maz-ui/commit/daae8c871))
- **maz-ui:** MazPicker - improve UI and UX ([5963014d3](https://github.com/LouisMazel/maz-ui/commit/5963014d3))
- **maz-ui:** MazInput - improve UI and UX (BREAKING_CHANGES) ([ed98285ad](https://github.com/LouisMazel/maz-ui/commit/ed98285ad))
- **maz-ui:** Apply default border color to components ([99d7956a9](https://github.com/LouisMazel/maz-ui/commit/99d7956a9))
- **@maz-ui/themes:** Compatibility with vue and nuxt improvements ([7201434c3](https://github.com/LouisMazel/maz-ui/commit/7201434c3))
- **maz-ui:** MazBtn, MazBadge - rename props outline to outlined ([c2361c9bf](https://github.com/LouisMazel/maz-ui/commit/c2361c9bf))
- **maz-ui:** Rename toaster plugin to toast ([e75c44553](https://github.com/LouisMazel/maz-ui/commit/e75c44553))
- **maz-ui:** MazLink can be a button ([9412e72e8](https://github.com/LouisMazel/maz-ui/commit/9412e72e8))
- **maz-ui:** Typescript support improvements for directives ([23ae58472](https://github.com/LouisMazel/maz-ui/commit/23ae58472))
- **@maz-ui/translations:** Improve locale messages lazy loading ([6c64cfec2](https://github.com/LouisMazel/maz-ui/commit/6c64cfec2))

### 📖 Documentation

- **docs:** @maz-ui/nuxt - new documentation ([47ebb0a99](https://github.com/LouisMazel/maz-ui/commit/47ebb0a99))
- **docs:** Add documentation about resolvers ([bef76e9ea](https://github.com/LouisMazel/maz-ui/commit/bef76e9ea))
- **docs:** @maz-ui/nuxt - new documentation ([4294d5f9a](https://github.com/LouisMazel/maz-ui/commit/4294d5f9a))
- **docs:** Add documentation about resolvers ([05e79969c](https://github.com/LouisMazel/maz-ui/commit/05e79969c))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.0.0-beta.16...v4.0.0-beta.17

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.0.0-beta.16...v4.0.0-beta.17)

**Note:** No relevant commits found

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
- **@maz-ui/themes:** New package - create and manage theme with maz-ui ([7726ff8e7](https://github.com/LouisMazel/maz-ui/commit/7726ff8e7))
- **@maz-ui/nuxt:** Implemente @maz-ui/themes - set and manage themes with nuxt ([d369b1f62](https://github.com/LouisMazel/maz-ui/commit/d369b1f62))
- **maz-ui:** Implement new theme manager provided by @maz-ui/themes ([bc23c6a66](https://github.com/LouisMazel/maz-ui/commit/bc23c6a66))
- **maz-ui:** MazPopover - new component to display content as overlay ([22d61d056](https://github.com/LouisMazel/maz-ui/commit/22d61d056))
- **@maz-ui/themes:** New package - create and manage theme with maz-ui ([a6ce6e642](https://github.com/LouisMazel/maz-ui/commit/a6ce6e642))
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
- **maz-ui:** Add vite/client types into tsconfig ([f93eb4045](https://github.com/LouisMazel/maz-ui/commit/f93eb4045))
- **maz-ui:** Rename MazDialogPromise component to MazDialogConfirm and add more button options ([3e0f76de7](https://github.com/LouisMazel/maz-ui/commit/3e0f76de7))
- **maz-ui:** MazInput - add loading state component with spinner support ([ec4e0cfef](https://github.com/LouisMazel/maz-ui/commit/ec4e0cfef))
- **maz-ui:** MazDialogConfirm - add option to hide default buttons ([6606917cb](https://github.com/LouisMazel/maz-ui/commit/6606917cb))
- **maz-ui:** V4.0.0 ([c5309b260](https://github.com/LouisMazel/maz-ui/commit/c5309b260))
- **maz-ui:** MazDropzone - new version - completely rewritten without deps (BREAKING_CHANGES) ([#1189](https://github.com/LouisMazel/maz-ui/pull/1189))
- **maz-ui:** MazSlider - add step option ([eafb4cf56](https://github.com/LouisMazel/maz-ui/commit/eafb4cf56))
- **@maz-ui/icons:** Add new @maz-ui/icons package to export SVG icons and Vue JS components icons ([cb1a243dd](https://github.com/LouisMazel/maz-ui/commit/cb1a243dd))
- **maz-ui:** Plugin Toaster and useToast - improve UI and UX of toast (BREAKING_CHANGES) ([414e1c6b5](https://github.com/LouisMazel/maz-ui/commit/414e1c6b5))
- **@maz-ui/icons:** Add resolver to auto-import icons as Vue Components ([6254ffa7e](https://github.com/LouisMazel/maz-ui/commit/6254ffa7e))
- **@maz-ui/nuxt:** New standalone package for the nuxt module (no longer included in maz-ui bundle) ([2922aed6a](https://github.com/LouisMazel/maz-ui/commit/2922aed6a))
- **@maz-ui/themes:** New package - create and manage theme with maz-ui ([d81463fc0](https://github.com/LouisMazel/maz-ui/commit/d81463fc0))
- **@maz-ui/nuxt:** Implemente @maz-ui/themes - set and manage themes with nuxt ([0dc3d8656](https://github.com/LouisMazel/maz-ui/commit/0dc3d8656))
- **maz-ui:** Implement new theme manager provided by @maz-ui/themes ([f6978f418](https://github.com/LouisMazel/maz-ui/commit/f6978f418))
- **maz-ui:** MazPopover - new component to display content as overlay ([e84fc95fa](https://github.com/LouisMazel/maz-ui/commit/e84fc95fa))
- **@maz-ui/themes:** New package - create and manage theme with maz-ui ([41516f9af](https://github.com/LouisMazel/maz-ui/commit/41516f9af))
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
- **maz-ui:** Add vite/client types into tsconfig ([a0ff04adc](https://github.com/LouisMazel/maz-ui/commit/a0ff04adc))
- **maz-ui:** Rename MazDialogPromise component to MazDialogConfirm and add more button options ([e175d0d64](https://github.com/LouisMazel/maz-ui/commit/e175d0d64))
- **maz-ui:** MazInput - add loading state component with spinner support ([5be37b824](https://github.com/LouisMazel/maz-ui/commit/5be37b824))
- **maz-ui:** MazDialogConfirm - add option to hide default buttons ([faaec8d5f](https://github.com/LouisMazel/maz-ui/commit/faaec8d5f))

### 🔥 Performance

- **maz-ui:** Toast uses passive event to improve perf ([8bd22a1b6](https://github.com/LouisMazel/maz-ui/commit/8bd22a1b6))
- **maz-ui:** VTooltip - use element reference and do not recreate tooltip on update ([7f96b720f](https://github.com/LouisMazel/maz-ui/commit/7f96b720f))
- **maz-ui:** Toast uses passive event to improve perf ([fbc2d5f11](https://github.com/LouisMazel/maz-ui/commit/fbc2d5f11))
- **maz-ui:** VTooltip - use element reference and do not recreate tooltip on update ([f2f4f275a](https://github.com/LouisMazel/maz-ui/commit/f2f4f275a))

### 🩹 Fixes

- Update component paths and improve documentation references ([2a970a176](https://github.com/LouisMazel/maz-ui/commit/2a970a176))
- **@maz-ui/icons:** Export svg files correctly ([dd760f3d0](https://github.com/LouisMazel/maz-ui/commit/dd760f3d0))
- **maz-ui:** Utilities export path ([d31aee3ea](https://github.com/LouisMazel/maz-ui/commit/d31aee3ea))
- Add --concurrency=1 to nx:affected:pre-commit to fix lint-staged backup issue ([da73cb0c1](https://github.com/LouisMazel/maz-ui/commit/da73cb0c1))
- **maz-ui:** UseFormField - improve types ([ad3d9db43](https://github.com/LouisMazel/maz-ui/commit/ad3d9db43))
- **maz-ui:** UseFormField & useFormValidator - improve types ([c5e1e91ed](https://github.com/LouisMazel/maz-ui/commit/c5e1e91ed))
- Update component paths and improve documentation references ([c1fe6d72c](https://github.com/LouisMazel/maz-ui/commit/c1fe6d72c))
- **@maz-ui/icons:** Export svg files correctly ([5ede33435](https://github.com/LouisMazel/maz-ui/commit/5ede33435))
- **maz-ui:** Utilities export path ([6bb55de9c](https://github.com/LouisMazel/maz-ui/commit/6bb55de9c))
- Add --concurrency=1 to nx:affected:pre-commit to fix lint-staged backup issue ([c85f3d3d1](https://github.com/LouisMazel/maz-ui/commit/c85f3d3d1))
- **maz-ui:** UseFormField - improve types ([0c18dd1ad](https://github.com/LouisMazel/maz-ui/commit/0c18dd1ad))
- **maz-ui:** UseFormField & useFormValidator - improve types ([71b32a04f](https://github.com/LouisMazel/maz-ui/commit/71b32a04f))

### 💅 Refactors

- **maz-ui:** MazPicker - improve UI and UX ([26b827210](https://github.com/LouisMazel/maz-ui/commit/26b827210))
- **maz-ui:** MazInput - improve UI and UX (BREAKING_CHANGES) ([0c979efe7](https://github.com/LouisMazel/maz-ui/commit/0c979efe7))
- **maz-ui:** Apply default border color to components ([9254573d0](https://github.com/LouisMazel/maz-ui/commit/9254573d0))
- **@maz-ui/themes:** Compatibility with vue and nuxt improvements ([cd369d2f0](https://github.com/LouisMazel/maz-ui/commit/cd369d2f0))
- **maz-ui:** MazBtn, MazBadge - rename props outline to outlined ([5de3baf27](https://github.com/LouisMazel/maz-ui/commit/5de3baf27))
- **maz-ui:** Rename toaster plugin to toast ([48386006a](https://github.com/LouisMazel/maz-ui/commit/48386006a))
- **maz-ui:** MazLink can be a button ([507ca66ff](https://github.com/LouisMazel/maz-ui/commit/507ca66ff))
- **maz-ui:** Typescript support improvements for directives ([5d79004e0](https://github.com/LouisMazel/maz-ui/commit/5d79004e0))
- **@maz-ui/translations:** Improve locale messages lazy loading ([4a4e16d6c](https://github.com/LouisMazel/maz-ui/commit/4a4e16d6c))
- **maz-ui:** MazPicker - improve UI and UX ([03b5a6fe6](https://github.com/LouisMazel/maz-ui/commit/03b5a6fe6))
- **maz-ui:** MazInput - improve UI and UX (BREAKING_CHANGES) ([413c2688c](https://github.com/LouisMazel/maz-ui/commit/413c2688c))
- **maz-ui:** Apply default border color to components ([98566be9c](https://github.com/LouisMazel/maz-ui/commit/98566be9c))
- **@maz-ui/themes:** Compatibility with vue and nuxt improvements ([53ccfd3c9](https://github.com/LouisMazel/maz-ui/commit/53ccfd3c9))
- **maz-ui:** MazBtn, MazBadge - rename props outline to outlined ([f750b2616](https://github.com/LouisMazel/maz-ui/commit/f750b2616))
- **maz-ui:** Rename toaster plugin to toast ([a69040c61](https://github.com/LouisMazel/maz-ui/commit/a69040c61))
- **maz-ui:** MazLink can be a button ([e97412aa2](https://github.com/LouisMazel/maz-ui/commit/e97412aa2))
- **maz-ui:** Typescript support improvements for directives ([320436e4d](https://github.com/LouisMazel/maz-ui/commit/320436e4d))
- **@maz-ui/translations:** Improve locale messages lazy loading ([daae8c871](https://github.com/LouisMazel/maz-ui/commit/daae8c871))

### 📖 Documentation

- **docs:** @maz-ui/nuxt - new documentation ([275746bcc](https://github.com/LouisMazel/maz-ui/commit/275746bcc))
- **docs:** Add documentation about resolvers ([f3ed70232](https://github.com/LouisMazel/maz-ui/commit/f3ed70232))
- **docs:** @maz-ui/nuxt - new documentation ([47ebb0a99](https://github.com/LouisMazel/maz-ui/commit/47ebb0a99))
- **docs:** Add documentation about resolvers ([bef76e9ea](https://github.com/LouisMazel/maz-ui/commit/bef76e9ea))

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

### 🩹 Fixes

- **maz-ui:** UseFormField - improve types ([ad3d9db43](https://github.com/LouisMazel/maz-ui/commit/ad3d9db43))
- **maz-ui:** UseFormField & useFormValidator - improve types ([c5e1e91ed](https://github.com/LouisMazel/maz-ui/commit/c5e1e91ed))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.0.0-beta.11...v4.0.0-beta.12

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.0.0-beta.11...v4.0.0-beta.12)

**Note:** No relevant commits found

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
- **maz-ui:** Add vite/client types into tsconfig ([5e729c42b](https://github.com/LouisMazel/maz-ui/commit/5e729c42b))
- **maz-ui:** UseFormValidator, useFormField - Type improvements and performance optimizations ([26e1c7b10](https://github.com/LouisMazel/maz-ui/commit/26e1c7b10))
- **maz-ui:** MazBtn, MazCheckbox, MazInput, MazRadio, MazSwitch - improve UX when focused and disable style apply within fieldset disable ([98d415cc7](https://github.com/LouisMazel/maz-ui/commit/98d415cc7))
- **maz-ui:** UseDisplayNames - improve cache to avoid memory leaks ([68fdcbf60](https://github.com/LouisMazel/maz-ui/commit/68fdcbf60))
- **maz-ui:** MazPopover - improve popover position placement and animations ([fb9d89cfc](https://github.com/LouisMazel/maz-ui/commit/fb9d89cfc))
- **maz-ui:** Add vite/client types into tsconfig ([f93eb4045](https://github.com/LouisMazel/maz-ui/commit/f93eb4045))
- **maz-ui:** Rename MazDialogPromise component to MazDialogConfirm and add more button options ([3e0f76de7](https://github.com/LouisMazel/maz-ui/commit/3e0f76de7))
- **maz-ui:** MazInput - add loading state component with spinner support ([ec4e0cfef](https://github.com/LouisMazel/maz-ui/commit/ec4e0cfef))

### 🔥 Performance

- **maz-ui:** Toast uses passive event to improve perf ([c8420c152](https://github.com/LouisMazel/maz-ui/commit/c8420c152))
- **maz-ui:** VTooltip - use element reference and do not recreate tooltip on update ([602cbe2a8](https://github.com/LouisMazel/maz-ui/commit/602cbe2a8))
- **maz-ui:** Toast uses passive event to improve perf ([8bd22a1b6](https://github.com/LouisMazel/maz-ui/commit/8bd22a1b6))
- **maz-ui:** VTooltip - use element reference and do not recreate tooltip on update ([7f96b720f](https://github.com/LouisMazel/maz-ui/commit/7f96b720f))

### 💅 Refactors

- **@maz-ui/translations:** Improve locale messages lazy loading ([4a4e16d6c](https://github.com/LouisMazel/maz-ui/commit/4a4e16d6c))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## v4.0.0-beta.5...v4.0.0-beta.6

[compare changes](https://github.com/LouisMazel/maz-ui/compare/v4.0.0-beta.5...v4.0.0-beta.6)

### 🚀 Features

- **maz-ui:** UseFormValidator, useFormField - Type improvements and performance optimizations ([f0ef47ebe](https://github.com/LouisMazel/maz-ui/commit/f0ef47ebe))
- **maz-ui:** MazBtn, MazCheckbox, MazInput, MazRadio, MazSwitch - improve UX when focused and disable style apply within fieldset disable ([be6a80cc0](https://github.com/LouisMazel/maz-ui/commit/be6a80cc0))
- **maz-ui:** UseDisplayNames - improve cache to avoid memory leaks ([488f05d42](https://github.com/LouisMazel/maz-ui/commit/488f05d42))
- **maz-ui:** MazPopover - improve popover position placement and animations ([69853d82e](https://github.com/LouisMazel/maz-ui/commit/69853d82e))
- **maz-ui:** Add vite/client types into tsconfig ([5e729c42b](https://github.com/LouisMazel/maz-ui/commit/5e729c42b))

### 🔥 Performance

- **maz-ui:** Toast uses passive event to improve perf ([c8420c152](https://github.com/LouisMazel/maz-ui/commit/c8420c152))
- **maz-ui:** VTooltip - use element reference and do not recreate tooltip on update ([602cbe2a8](https://github.com/LouisMazel/maz-ui/commit/602cbe2a8))

### ❤️ Contributors

- Louis Mazel ([@LouisMazel](https://github.com/LouisMazel))

## [4.0.0-beta.5](https://github.com/LouisMazel/maz-ui/compare/v4.0.0-beta.4...v4.0.0-beta.5) (2025-07-10)

### Bug Fixes

- **maz-ui:** utilities export path ([d31aee3](https://github.com/LouisMazel/maz-ui/commit/d31aee3ea6d466de41ba1fbbcdb2cd39dbc6fcc2))

## [4.0.0-beta.4](https://github.com/LouisMazel/maz-ui/compare/v4.0.0-beta.3...v4.0.0-beta.4) (2025-07-10)

### Features

- **maz-ui:** MazDropdown, Mazpopover - new trigger mode 'adaptive' for desktop and mobile ([2ed51aa](https://github.com/LouisMazel/maz-ui/commit/2ed51aaa9b2853a0eab0b5ca77b5e0f786e1a74b))

## 4.0.0-beta.3 (2025-07-10)

- chore: remove catalog feature from pnpm workspace ([0176319](https://github.com/LouisMazel/maz-ui/commit/0176319))

## 4.0.0-beta.2 (2025-07-09)

**Note:** Version bump only for package maz-ui

## 4.0.0-beta.1 (2025-07-09)

- chore: implement changesets to manage versions and releases ([65fcca2](https://github.com/LouisMazel/maz-ui/commit/65fcca2))
- chore: release flow by lerna ([1e93a2b](https://github.com/LouisMazel/maz-ui/commit/1e93a2b))
- chore: upgrade dependencies ([a03114e](https://github.com/LouisMazel/maz-ui/commit/a03114e))
- chore: upgrade dependencies ([0fbda6d](https://github.com/LouisMazel/maz-ui/commit/0fbda6d))
- chore: upgrade dependencies in major versions ([2d10379](https://github.com/LouisMazel/maz-ui/commit/2d10379))
- chore: upgrade dependencies in minor versions ([120c580](https://github.com/LouisMazel/maz-ui/commit/120c580))
- chore: use lerna x nx to cache flows ([de1bd9b](https://github.com/LouisMazel/maz-ui/commit/de1bd9b))
- chore(cli): mardown generated documentation templates improvements ([dc9e156](https://github.com/LouisMazel/maz-ui/commit/dc9e156))
- chore(deps): upgrade dependencies ([80b5872](https://github.com/LouisMazel/maz-ui/commit/80b5872))
- chore(docs): add migration guide to v4 ([4583d85](https://github.com/LouisMazel/maz-ui/commit/4583d85))
- chore(maz-ui): build all lib ([e08cb0e](https://github.com/LouisMazel/maz-ui/commit/e08cb0e))
- chore(maz-ui): consume new package @maz-ui/icons ([725536c](https://github.com/LouisMazel/maz-ui/commit/725536c))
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
- feat(@maz-ui/icons): Add new @maz-ui/icons package to export SVG icons and Vue JS components icons ([9e3955d](https://github.com/LouisMazel/maz-ui/commit/9e3955d))
- feat(@maz-ui/icons): Add resolver to auto-import icons as Vue Components ([b76f65c](https://github.com/LouisMazel/maz-ui/commit/b76f65c))
- feat(@maz-ui/nuxt): implemente @maz-ui/themes - set and manage themes with nuxt ([d369b1f](https://github.com/LouisMazel/maz-ui/commit/d369b1f))
- feat(@maz-ui/nuxt): new standalone package for the nuxt module (no longer included in maz-ui bundle) ([d8e4dd4](https://github.com/LouisMazel/maz-ui/commit/d8e4dd4))
- feat(@maz-ui/themes): new package - create and manage theme with maz-ui ([a6ce6e6](https://github.com/LouisMazel/maz-ui/commit/a6ce6e6))
- feat(@maz-ui/themes): new package - create and manage theme with maz-ui ([7726ff8](https://github.com/LouisMazel/maz-ui/commit/7726ff8))
- feat(@maz-ui/themes): use cookie to store color mode ([780157c](https://github.com/LouisMazel/maz-ui/commit/780157c))
- feat(@maz-ui/translations): new packages to manage maz-ui's translations easily ([f8c2518](https://github.com/LouisMazel/maz-ui/commit/f8c2518))
- fix(@maz-ui/icons): export svg files correctly ([dd760f3](https://github.com/LouisMazel/maz-ui/commit/dd760f3))
- refactor(@maz-ui/themes): compatibility with vue and nuxt improvements ([cd369d2](https://github.com/LouisMazel/maz-ui/commit/cd369d2))
- feat(maz-ui): implement new theme manager provided by @maz-ui/themes ([bc23c6a](https://github.com/LouisMazel/maz-ui/commit/bc23c6a))
- feat(maz-ui): MazDropdown - use popover to display the dropdown menu ([c3b324e](https://github.com/LouisMazel/maz-ui/commit/c3b324e))
- feat(maz-ui): MazDropzone - new version - completely rewritten without deps (BREAKING_CHANGES) (#118 ([cfabd9b](https://github.com/LouisMazel/maz-ui/commit/cfabd9b)), closes [#1189](https://github.com/LouisMazel/maz-ui/issues/1189)
- feat(maz-ui): MazGallery - add prop option to choose background color ([b1a37ee](https://github.com/LouisMazel/maz-ui/commit/b1a37ee))
- feat(maz-ui): MazInputPhoneNumber - display formatted number as input value ([754d167](https://github.com/LouisMazel/maz-ui/commit/754d167))
- feat(maz-ui): MazInputPhoneNumber, MazSelect, MazDropdown and vTooltip display the content in a popo ([44406d0](https://github.com/LouisMazel/maz-ui/commit/44406d0))
- feat(maz-ui): MazPopover - new component to display content as overlay ([22d61d0](https://github.com/LouisMazel/maz-ui/commit/22d61d0))
- feat(maz-ui): MazSelect - use popover to display option list ([4bf8d74](https://github.com/LouisMazel/maz-ui/commit/4bf8d74))
- feat(maz-ui): MazSelectCountry - new form component to select country and languages ([97fedf7](https://github.com/LouisMazel/maz-ui/commit/97fedf7))
- feat(maz-ui): MazSlider - add step option ([9becb79](https://github.com/LouisMazel/maz-ui/commit/9becb79))
- feat(maz-ui): MazUi plugin can install plugins and directives ([68c43f6](https://github.com/LouisMazel/maz-ui/commit/68c43f6))
- feat(maz-ui): Plugin Toaster and useToast - improve UI and UX of toast (BREAKING_CHANGES) ([d7617bd](https://github.com/LouisMazel/maz-ui/commit/d7617bd))
- feat(maz-ui): v4.0.0 ([d59c08f](https://github.com/LouisMazel/maz-ui/commit/d59c08f))
- refactor(maz-ui): apply default border color to components ([9254573](https://github.com/LouisMazel/maz-ui/commit/9254573))
- refactor(maz-ui): MazBtn, MazBadge - rename props outline to outlined ([5de3baf](https://github.com/LouisMazel/maz-ui/commit/5de3baf))
- refactor(maz-ui): MazInput - improve UI and UX (BREAKING_CHANGES) ([0c979ef](https://github.com/LouisMazel/maz-ui/commit/0c979ef))
- refactor(maz-ui): MazLink can be a button ([507ca66](https://github.com/LouisMazel/maz-ui/commit/507ca66))
- refactor(maz-ui): MazPicker - improve UI and UX ([26b8272](https://github.com/LouisMazel/maz-ui/commit/26b8272))
- refactor(maz-ui): rename toaster plugin to toast ([4838600](https://github.com/LouisMazel/maz-ui/commit/4838600))
- docs(docs): @maz-ui/nuxt - new documentation ([275746b](https://github.com/LouisMazel/maz-ui/commit/275746b))
- docs(docs): add documentation about resolvers ([f3ed702](https://github.com/LouisMazel/maz-ui/commit/f3ed702))
- ci: Add workfloxs for publishing icons and Nuxt packages to npm ([27463bf](https://github.com/LouisMazel/maz-ui/commit/27463bf))
- fix: update component paths and improve documentation references ([2a970a1](https://github.com/LouisMazel/maz-ui/commit/2a970a1))
- fix(docs): Suspense and hydration issues ([8acb358](https://github.com/LouisMazel/maz-ui/commit/8acb358))

## 4.0.0-beta.0 (2025-07-09)

- feat(@maz-ui/icons): Add new @maz-ui/icons package to export SVG icons and Vue JS components icons ([9e3955d](https://github.com/LouisMazel/maz-ui/commit/9e3955d))
- feat(@maz-ui/icons): Add resolver to auto-import icons as Vue Components ([b76f65c](https://github.com/LouisMazel/maz-ui/commit/b76f65c))
- feat(@maz-ui/nuxt): implemente @maz-ui/themes - set and manage themes with nuxt ([d369b1f](https://github.com/LouisMazel/maz-ui/commit/d369b1f))
- feat(@maz-ui/nuxt): new standalone package for the nuxt module (no longer included in maz-ui bundle) ([d8e4dd4](https://github.com/LouisMazel/maz-ui/commit/d8e4dd4))
- feat(@maz-ui/themes): new package - create and manage theme with maz-ui ([a6ce6e6](https://github.com/LouisMazel/maz-ui/commit/a6ce6e6))
- feat(@maz-ui/themes): new package - create and manage theme with maz-ui ([7726ff8](https://github.com/LouisMazel/maz-ui/commit/7726ff8))
- feat(@maz-ui/themes): use cookie to store color mode ([780157c](https://github.com/LouisMazel/maz-ui/commit/780157c))
- feat(@maz-ui/translations): new packages to manage maz-ui's translations easily ([f8c2518](https://github.com/LouisMazel/maz-ui/commit/f8c2518))
- fix(@maz-ui/icons): export svg files correctly ([dd760f3](https://github.com/LouisMazel/maz-ui/commit/dd760f3))
- refactor(@maz-ui/themes): compatibility with vue and nuxt improvements ([cd369d2](https://github.com/LouisMazel/maz-ui/commit/cd369d2))
- feat(maz-ui): implement new theme manager provided by @maz-ui/themes ([bc23c6a](https://github.com/LouisMazel/maz-ui/commit/bc23c6a))
- feat(maz-ui): MazDropdown - use popover to display the dropdown menu ([c3b324e](https://github.com/LouisMazel/maz-ui/commit/c3b324e))
- feat(maz-ui): MazDropzone - new version - completely rewritten without deps (BREAKING_CHANGES) (#118 ([cfabd9b](https://github.com/LouisMazel/maz-ui/commit/cfabd9b)), closes [#1189](https://github.com/LouisMazel/maz-ui/issues/1189)
- feat(maz-ui): MazGallery - add prop option to choose background color ([b1a37ee](https://github.com/LouisMazel/maz-ui/commit/b1a37ee))
- feat(maz-ui): MazInputPhoneNumber - display formatted number as input value ([754d167](https://github.com/LouisMazel/maz-ui/commit/754d167))
- feat(maz-ui): MazInputPhoneNumber, MazSelect, MazDropdown and vTooltip display the content in a popo ([44406d0](https://github.com/LouisMazel/maz-ui/commit/44406d0))
- feat(maz-ui): MazPopover - new component to display content as overlay ([22d61d0](https://github.com/LouisMazel/maz-ui/commit/22d61d0))
- feat(maz-ui): MazSelect - use popover to display option list ([4bf8d74](https://github.com/LouisMazel/maz-ui/commit/4bf8d74))
- feat(maz-ui): MazSelectCountry - new form component to select country and languages ([97fedf7](https://github.com/LouisMazel/maz-ui/commit/97fedf7))
- feat(maz-ui): MazSlider - add step option ([9becb79](https://github.com/LouisMazel/maz-ui/commit/9becb79))
- feat(maz-ui): MazUi plugin can install plugins and directives ([68c43f6](https://github.com/LouisMazel/maz-ui/commit/68c43f6))
- feat(maz-ui): Plugin Toaster and useToast - improve UI and UX of toast (BREAKING_CHANGES) ([d7617bd](https://github.com/LouisMazel/maz-ui/commit/d7617bd))
- feat(maz-ui): v4.0.0 ([d59c08f](https://github.com/LouisMazel/maz-ui/commit/d59c08f))
- refactor(maz-ui): apply default border color to components ([9254573](https://github.com/LouisMazel/maz-ui/commit/9254573))
- refactor(maz-ui): MazBtn, MazBadge - rename props outline to outlined ([5de3baf](https://github.com/LouisMazel/maz-ui/commit/5de3baf))
- refactor(maz-ui): MazInput - improve UI and UX (BREAKING_CHANGES) ([0c979ef](https://github.com/LouisMazel/maz-ui/commit/0c979ef))
- refactor(maz-ui): MazLink can be a button ([507ca66](https://github.com/LouisMazel/maz-ui/commit/507ca66))
- refactor(maz-ui): MazPicker - improve UI and UX ([26b8272](https://github.com/LouisMazel/maz-ui/commit/26b8272))
- refactor(maz-ui): rename toaster plugin to toast ([4838600](https://github.com/LouisMazel/maz-ui/commit/4838600))
- chore: implement changesets to manage versions and releases ([65fcca2](https://github.com/LouisMazel/maz-ui/commit/65fcca2))
- chore: release flow by lerna ([1e93a2b](https://github.com/LouisMazel/maz-ui/commit/1e93a2b))
- chore: upgrade dependencies ([a03114e](https://github.com/LouisMazel/maz-ui/commit/a03114e))
- chore: upgrade dependencies ([0fbda6d](https://github.com/LouisMazel/maz-ui/commit/0fbda6d))
- chore: upgrade dependencies in major versions ([2d10379](https://github.com/LouisMazel/maz-ui/commit/2d10379))
- chore: upgrade dependencies in minor versions ([120c580](https://github.com/LouisMazel/maz-ui/commit/120c580))
- chore: use lerna x nx to cache flows ([de1bd9b](https://github.com/LouisMazel/maz-ui/commit/de1bd9b))
- chore(cli): mardown generated documentation templates improvements ([dc9e156](https://github.com/LouisMazel/maz-ui/commit/dc9e156))
- chore(deps): upgrade dependencies ([80b5872](https://github.com/LouisMazel/maz-ui/commit/80b5872))
- chore(docs): add migration guide to v4 ([4583d85](https://github.com/LouisMazel/maz-ui/commit/4583d85))
- chore(maz-ui): build all lib ([e08cb0e](https://github.com/LouisMazel/maz-ui/commit/e08cb0e))
- chore(maz-ui): consume new package @maz-ui/icons ([725536c](https://github.com/LouisMazel/maz-ui/commit/725536c))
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
- docs(docs): add documentation about resolvers ([f3ed702](https://github.com/LouisMazel/maz-ui/commit/f3ed702))
- ci: Add workfloxs for publishing icons and Nuxt packages to npm ([27463bf](https://github.com/LouisMazel/maz-ui/commit/27463bf))
- fix: update component paths and improve documentation references ([2a970a1](https://github.com/LouisMazel/maz-ui/commit/2a970a1))
- fix(docs): Suspense and hydration issues ([8acb358](https://github.com/LouisMazel/maz-ui/commit/8acb358))
