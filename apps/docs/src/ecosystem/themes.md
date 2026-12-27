---
title: Theming
description: Modern and performant theme system for Maz-UI built on native CSS features (light-dark(), color-scheme, color-mix(in oklch)) for v5.
---

# {{ $frontmatter.title }}

Modern and performant theme system for Maz-UI built on native CSS features (`light-dark()`, `color-scheme`, `color-mix(in oklch)`) for v5.

<NpmBadge package="@maz-ui/themes"></NpmBadge>

## Features

- **Native `light-dark()` + `color-scheme`** - Modern CSS theming with zero JS overhead for the light/dark switch
- **Native widget theming** - `color-scheme` makes scrollbars, native `<select>`, date pickers and autofill follow the active mode automatically
- **Animated theme switch** - Optional full-page View Transitions via `setColorMode(..., { animate: true })`
- **Anti-FART** - `<meta name="color-scheme">` injected at boot to prevent any Flash of inAccurate coloR Theme (no setup needed)
- **Automatic color scales** - the `-50` to `-950` steps are derived via OKLCh relative color syntax, with an opt-in [`perceptual` mode](#color-scales) that keeps their order and hue with any base color
- **Performance Strategies** - Runtime injection or build-time generation according to your needs
- **Strict TypeScript** - Complete types for perfect DX
- **Zero FOUC** - Pass the preset object up front; the full CSS is injected synchronously on first paint
- **Flexible Presets** - Ready-to-use and customizable configurations

## Theme Editor

Create your own theme with the [Theme Editor](./../theme-editor.md): start from a preset, edit the colors, fonts, type scale, radius, shadows and motion on live components, then copy the code for Vue, Nuxt or a preset file. Only your changes are exported, on top of the preset.

## Quick Usage

### 1. Plugin Configuration with `MazUi` plugin

To avoid FOUC (Flash of Unstyled Content), **you should provide the theme preset**.

```typescript
// main.ts
import { MazUi } from 'maz-ui/plugins/maz-ui'
import { mazUi } from '@maz-ui/themes/presets/mazUi'
import { createApp } from 'vue'

const app = createApp(App)

app.use(MazUi, {
  theme: {
    preset: mazUi, // pristine | ocean | obsidian | nova | folio | macos | windows | linux
    strategy: 'runtime', // 'runtime' | 'buildtime'
    darkModeStrategy: 'class', // 'class' | 'media' (only if mode is `both`)
    mode: 'both', // 'light' | 'dark' | 'both' (supported color modes)
    colorMode: 'auto', // 'auto' | 'light' | 'dark' (initial color mode, only if mode is 'both')
    // Class added to <html> when dark mode is forced (default: 'dark')
    darkClass: 'dark',
    // Class added to <html> when light mode is forced (default: 'light')
    lightClass: 'light',
    persistPreset: true, // remember the active preset name across reloads
  }
})
```

::: tip Alternative: MazUiProvider
You can also initialize the theme via the [`MazUiProvider`](../guide/maz-ui-provider.md) component for lazy-loaded pages or subtree-scoped themes.
:::

### 2. Setup your CSS to support theme foundation and dark mode

```css
html {
  font-size: var(--maz-base-font-size);
  font-family: var(--maz-font-family);
  background-color: var(--maz-surface);
  color: var(--maz-foreground);
}
```

### 3. Using in your components

```vue
<script setup>
import { useTheme } from '@maz-ui/themes'

const { toggleDarkMode, isDark, updateTheme } = useTheme()
</script>

<template>
  <div class="bg-surface text-foreground">
    <button
      class="rounded-md bg-primary text-primary-foreground"
      @click="toggleDarkMode"
    >
      {{ isDark ? '☀️' : '🌙' }} Toggle theme
    </button>
  </div>
</template>
```

## Configuration

- `preset`: The theme preset to use
- `overrides` (optional): Override specific parts of the theme
- `strategy` (optional, default `'runtime'`): The rendering strategy to use — `'runtime' | 'buildtime'`
- `darkModeStrategy` (optional, default `'class'`): The dark mode strategy — `'class' | 'media'`, only if you use mode `both`
- `mode` (optional, default `'both'`): The supported color modes — `'light' | 'dark' | 'both'`
- `colorMode` (optional, default `'auto'`): The initial color mode — `'light' | 'dark' | 'auto'` (only if mode is `'both'`)
- `darkClass` (optional, default `'dark'`): Class added to `<html>` when `colorMode === 'dark'`
- `lightClass` (optional, default `'light'`): Class added to `<html>` when `colorMode === 'light'` — mirror of `darkClass`
- `persistPreset` (optional, default `true`): Persist the active preset name in the `maz-preset` cookie so it is restored on reload.

### Persistence of the user preferences

`@maz-ui/themes` stores the preferences of the user in two cookies (1-year TTL, `SameSite=Lax`), so the server can render them:

| Cookie | Value | Example |
| --- | --- | --- |
| `maz-color-mode` | `<choice>:<system>`, each part optional: the color mode chosen with `setColorMode()` and the last system preference seen by the browser | `dark`, `auto:light`, `:dark` |
| `maz-preset` | `<configured>:<active>`: the preset declared in `options.preset` and the one applied with `updateTheme()` | `folio:ocean` |

- The configured preset always wins over a foreign cookie: a switch is only restored when the `configured` part matches `options.preset`, so a cookie written by another app on the same host (or by a previous config) is ignored. A switch to a preset that no longer exists falls back to the configured one.
- The cookies are only written when their value changes.
- **Reactive**: in the browsers that support the [Cookie Store API](https://developer.mozilla.org/docs/Web/API/Cookie_Store_API), a change of a cookie (another tab, the server, the devtools) is applied without a reload, and a deleted cookie restores the config. The other browsers keep the values read at boot.

Set `persistPreset: false` to never read nor write the `maz-preset` cookie:

```typescript
app.use(MazUi, {
  theme: {
    preset: mazUi,
    persistPreset: false,
  },
})
```

Useful when the active preset is fully driven by the app and no end-user switching is exposed.

## Color modes and class toggling

`darkClass` and `lightClass` interact with `darkModeStrategy` to control how `<html>` is decorated.

### `darkModeStrategy: 'class'` (default)

- `setColorMode('dark')` adds `darkClass` (default `.dark`) to `<html>` → `color-scheme: only dark`.
- `setColorMode('light')` adds `lightClass` (default `.light`) to `<html>` → `color-scheme: only light`.
- `setColorMode('auto')` adds the class of the system preference, and follows its changes.

Forcing the class on the root ensures native widgets (scrollbars, native `<select>`, date pickers, autofill backgrounds, …) match the color mode of the page.

A host that toggles the classes itself (VitePress, a Tailwind toggle, a blocking script) stays in charge: at boot, a class already on `<html>` is kept and becomes the state of `useTheme()`, and a later change of the class updates the state. A host that only toggles `darkClass` gets `lightClass` added back in light mode.

### `darkModeStrategy: 'media'`

- No class is ever added to `<html>`.
- The browser always follows `prefers-color-scheme` via `color-scheme: light dark`.
- `setColorMode()` still updates the persisted cookie but does **not** force a visual override.

### A block that stays dark

A video player, a camera view or an image viewer often stays dark, even on a light page. Put the `dark` class on the block: every theme color and every component inside uses its dark version.

<ComponentDemo>
  <div class="dark maz:flex maz:items-center maz:justify-between maz:gap-4 maz:rounded-md maz:bg-surface maz:p-4 maz:text-foreground">
    <span>Always dark</span>
    <MazBtn color="surface" variant="outline">Settings</MazBtn>
  </div>

<template #code>

```html
<div class="dark flex items-center justify-between gap-4 rounded-md bg-surface p-4 text-foreground">
  <span>Always dark</span>
  <MazBtn color="surface" variant="outline">Settings</MazBtn>
</div>
```

  </template>
</ComponentDemo>

- Set the background and the text color on the block too (`bg-surface text-foreground`), otherwise it keeps the ones of the page.
- What opens from the block but is rendered elsewhere in the page (dialog, popover, select list) follows the mode of the page.
- It needs `darkModeStrategy: 'class'` and `mode: 'both'`, the default values. With your own `darkClass`, use its name.

## Server rendering (SSR and SSG)

`@maz-ui/nuxt` does it for you. With another server, render the theme of the user in the `<head>` so the first paint has it, then install the plugin as usual:

```typescript
import { getRequestThemeContext, getThemeHead, renderThemeHead } from '@maz-ui/themes'

export async function renderHead(request: Request) {
  const head = await getThemeHead(themeOptions, getRequestThemeContext({
    'cookie': request.headers.get('cookie') ?? undefined,
    'sec-ch-prefers-color-scheme': request.headers.get('sec-ch-prefers-color-scheme') ?? undefined,
  }))

  return {
    htmlClass: head.htmlClass,
    head: renderThemeHead(head),
  }
}
```

- `getThemeHead(options, context)` resolves the preset and the color mode of the user from the cookies and the `Sec-CH-Prefers-Color-Scheme` client hint. It returns the class of `<html>` (undefined when the server cannot know it), the CSS of the preset, the `color-scheme` meta and a blocking script that applies the choice of the user, else the `colorMode` of the config, before the first paint (in `auto`, the live system preference).
- `renderThemeHead(head)` renders these tags as HTML. `getThemeHeadTags(head)` returns them in the format of unhead (`useHead`).
- `resolveThemeContext(options)` returns the same context without the tags, in the browser or on the server.
- `options.preset` accepts the name of a built-in preset or a preset object. A name loads the preset on demand: pass the object to the client plugin to avoid a flash before it is loaded.
- In the browser, the plugin keeps the `<style>` rendered by the server when its CSS is the same: the page is not restyled at startup.

## Strict Content Security Policy

In the browser, the CSS of the theme goes in a stylesheet adopted by the document (`document.adoptedStyleSheets`): a strict CSP allows it, `style-src` needs no `'unsafe-inline'`.

With server rendering, the `<style>` of the theme and the blocking `<script>` of the color mode are inline tags of the `<head>`: give them the nonce of your CSP.

## Animated theme switch

For a full-page animated swap (rather than per-variable color tweens), pass `{ animate: true }` to `setColorMode` or `toggleDarkMode`:

```vue
<script setup>
import { useTheme } from '@maz-ui/themes'

const { toggleDarkMode, setColorMode } = useTheme()

async function onToggle() {
  await toggleDarkMode({ animate: true })
}

async function forceDark() {
  await setColorMode('dark', { animate: true })
}
</script>
```

- Wraps the switch in `document.startViewTransition()` so the browser captures a snapshot of the page before/after and crossfades between them.
- The View Transition glue is **lazy-imported** — when `animate` is not used, it stays out of the boot bundle.
- **Graceful degradation:** in browsers that don't support the API, the change is applied immediately with no animation (no error thrown).

## Interactive Demo

<ComponentDemo title="Real-time theme control">
  <div class="demo-theme-controls">
    <div class="maz:space-y-4">
      <div class="maz:grid maz:grid-cols-1 maz:md:grid-cols-2 maz:gap-4">
        <MazBtn color="primary">Primary Button</MazBtn>
        <MazBtn color="secondary">Secondary Button</MazBtn>
        <MazBtn color="success">Success Button</MazBtn>
        <MazBtn color="warning">Warning Button</MazBtn>
      </div>
      <div class="theme-controls maz:space-y-4">
        <div class="maz:flex maz:flex-col maz:gap-4">
          <label class="maz:text-sm maz:font-medium">Color Mode: {{ colorMode }}</label>
          <div class="maz:flex maz:gap-2">
            <MazBtn
              size="sm"
              :color="colorMode === 'light' ? 'primary' : 'contrast'"
              @click="setColorMode('light')"
            >
              ☀️ Light
            </MazBtn>
            <MazBtn
              size="sm"
              :color="colorMode === 'dark' ? 'primary' : 'contrast'"
              @click="setColorMode('dark')"
            >
              🌙 Dark
            </MazBtn>
            <MazBtn
              size="sm"
              :color="colorMode === 'auto' ? 'primary' : 'contrast'"
              @click="setColorMode('auto')"
            >
              🔄 Auto
            </MazBtn>
          </div>
        </div>
        <div class="maz:space-y-2">
          <label class="maz:text-sm maz:font-medium">Preset:</label>
          <div class="maz:flex maz:gap-2">
            <MazBtn
              size="sm"
              :color="presetName === 'maz-ui' ? 'primary' : 'contrast'"
              @click="updateTheme('maz-ui')"
            >
              Maz-UI
            </MazBtn>
            <MazBtn
              size="sm"
              :color="presetName === 'ocean' ? 'primary' : 'contrast'"
              @click="updateTheme('ocean')"
            >
              Ocean
            </MazBtn>
            <MazBtn
              size="sm"
              :color="presetName === 'pristine' ? 'primary' : 'contrast'"
              @click="updateTheme('pristine')"
            >
              Pristine
            </MazBtn>
            <MazBtn
              size="sm"
              :color="presetName === 'obsidian' ? 'primary' : 'contrast'"
              @click="updateTheme('obsidian')"
            >
              Obsidian
            </MazBtn>
          </div>
        </div>
      </div>
    </div>
  </div>

<template #code>

```vue
<script setup>
import { useTheme } from '@maz-ui/themes'

const { presetName, updateTheme, colorMode, setColorMode } = useTheme()
</script>

<template>
  <div class="demo-theme-controls">
    <div class="space-y-4">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <MazBtn color="primary">Primary Button</MazBtn>
        <MazBtn color="secondary">Secondary Button</MazBtn>
        <MazBtn color="success">Success Button</MazBtn>
        <MazBtn color="warning">Warning Button</MazBtn>
      </div>
      <div class="theme-controls space-y-4">
        <div class="flex items-center gap-4">
          <label class="text-sm font-medium">Mode:</label>
          <MazBtn
            size="sm"
            :color="colorMode === 'light' ? 'primary' : 'secondary'"
            @click="setColorMode('light')"
          >
            ☀️ Light
          </MazBtn>
          <MazBtn
            size="sm"
            :color="colorMode === 'dark' ? 'primary' : 'secondary'"
            @click="setColorMode('dark')"
          >
            🌙 Dark
          </MazBtn>
          <MazBtn
            size="sm"
            :color="colorMode === 'auto' ? 'primary' : 'secondary'"
            @click="setColorMode('auto')"
          >
            🔄 Auto
          </MazBtn>
        </div>
        <div class="space-y-2">
          <label class="text-sm font-medium">Preset:</label>
          <div class="flex gap-2">
            <MazBtn
              size="sm"
              :color="presetName === 'maz-ui' ? 'primary' : 'secondary'"
              @click="updateTheme('mazUi')"
            >
              Maz-UI
            </MazBtn>
            <MazBtn
              size="sm"
              :color="presetName === 'ocean' ? 'primary' : 'secondary'"
              @click="updateTheme('ocean')"
            >
              Ocean
            </MazBtn>
            <MazBtn
              size="sm"
              :color="presetName === 'pristine' ? 'primary' : 'secondary'"
              @click="updateTheme('pristine')"
            >
              Pristine
            </MazBtn>
            <MazBtn
              size="sm"
              :color="presetName === 'obsidian' ? 'primary' : 'secondary'"
              @click="updateTheme('obsidian')"
            >
              Obsidian
            </MazBtn>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
```

  </template>
</ComponentDemo>

## Available Presets

### Maz-UI (Default)

The default theme inspired by Maz-UI identity with vibrant and modern colors.

```typescript
import { mazUi } from '@maz-ui/themes/presets'
```

### Pristine

A minimalist and elegant theme inspired by Apple design with pure black and white aesthetics.

```typescript
import { pristine } from '@maz-ui/themes/presets'
```

### Ocean

A vibrant ocean-inspired theme with deep blues, aquatic greens, and coral accents. Features rounded borders and Poppins font for a fresh, modern look.

```typescript
import { ocean } from '@maz-ui/themes/presets'
```

### Obsidian

A dark and elegant theme with a focus on readability and minimalism.

```typescript
import { obsidian } from '@maz-ui/themes/presets'
```

### Nova

A modern startup / AI / creative preset — electric violet primary, hot coral secondary, cyan accent. Tight 0.5rem `md` radius, Geist + Inter font stack, snappy ease-out spring. Built for product / AI surfaces (think Linear, Vercel, OpenAI energy) where the UI itself should feel alive.

```typescript
import { nova } from '@maz-ui/themes/presets'
```

### Folio

An electric and modern preset made for long reading, and the one of this documentation: an electric blue primary, an electric magenta secondary and a cyan accent that blend into a plasma gradient, on faintly violet surfaces (almost white in light mode, violet-black in dark mode). Fraunces (serif) for the headings, Inter for the text, Geist Mono for the code, soft 0.625rem `md` radius. In dark mode the color roles turn into bright tones carrying dark text, so they stay readable as text on the surface too. Every text pair reaches WCAG AA.

```typescript
import { folio } from '@maz-ui/themes/presets'
```

::: tip Fonts
Like the other presets, Folio only declares font stacks: load Fraunces, Inter and Geist Mono yourself (self-hosted or from a font service), the stacks fall back to system fonts otherwise.
:::

### macOS, Windows and Linux

Three presets imitate the look of a native desktop app, for Tauri, Electron or a web app that wants to feel at home on the user's system. They differ from the other presets on more than colors: system font stacks, the native body size, native radii and motion, the translucent [glass material](#glass-material) and the arrow cursor on controls ([`interactive-cursor`](#interactive-cursor)).

| Preset | Look | Specifics |
| --- | --- | --- |
| `macos` | macOS 26: SF Pro at `13px`, neutral grays measured on the system, translucent sidebars and toolbars | The labels and separators follow the system through [`systemColors`](#system-colors) (Safari and WebKit views). Browsers never expose the user accent: override `primary` if your app reads it natively. `secondary`, `accent` and `info` are the system purple, pink and teal |
| `windows` | Windows 11, Fluent 2: Segoe UI Variable at `14px`, Mica window, 4px controls and 8px cards | Acrylic `glass`. The user accent is not exposed to the web: override `primary` if your app reads it natively. `secondary`, `accent` and `info` are the Fluent purple, magenta and teal |
| `linux` | GNOME, libadwaita 1.8: Adwaita Sans at `11pt` (`14.67px`), white cards, 9px controls and 12px cards | Opaque `glass` (GNOME draws no blurred material). Override `primary` if your app reads the desktop accent. `secondary`, `accent` and `info` are the Adwaita purple, pink and teal |

```typescript
import { linux, macos, windows } from '@maz-ui/themes/presets'
```

Each of them also sets the [`typography`](#typography) of the preset on the scale of its system: the `text-display`, `text-title-1`...`text-caption` utilities follow the text styles of macOS, the Fluent type ramp and the libadwaita style classes, so headings and body text look native without any class change.

| Utility | `macos` | `windows` | `linux` (at `14.67px`) |
| --- | --- | --- | --- |
| `text-display` | 26px | 68px, semibold | 44px, light |
| `text-title-1` | 22px | 28px, semibold | 26.5px, extra bold |
| `text-title-2` | 17px | 20px, semibold | 20px, extra bold |
| `text-title-3` | 15px | 18px, semibold | 20px, bold |
| `text-title-4` | 13px, bold | 14px, semibold | 17.3px, bold |
| `text-body` | 13px | 14px | 14.67px |
| `text-body-sm`, `text-caption` | 12px, 11px | 12px | 12px |

Pick the preset from the platform of the user. In a browser, `navigator.userAgentData?.platform` is the modern source (Chromium), `navigator.platform` the fallback. In Tauri or Electron, prefer the OS reported by the shell (`@tauri-apps/plugin-os`, `process.platform`): it is reliable and available before the first render.

```typescript
import type { ThemePreset } from '@maz-ui/themes'
import { linux, macos, mazUi, windows } from '@maz-ui/themes/presets'

function getNativePreset(): ThemePreset {
  const platform = (navigator.userAgentData?.platform ?? navigator.platform).toLowerCase()

  if (platform.includes('mac'))
    return macos
  if (platform.includes('win'))
    return windows
  if (platform.includes('linux') || platform.includes('x11'))
    return linux
  return mazUi
}

app.use(MazUi, { theme: { preset: getNativePreset() } })
```

With Tauri, switch on the value returned by the `platform()` function of the OS plugin (`'macos'`, `'windows'`, `'linux'`) instead of reading the user agent.

::: tip Fonts
These presets only declare system font stacks (`-apple-system`, `Segoe UI Variable`, `Adwaita Sans`...): nothing to load, the platform provides them. On another system, the stacks fall back to `system-ui`.
:::

### Presets in the build

A preset object (`import { ocean } from '@maz-ui/themes/presets'`, `definePreset`) is part of your code. A preset name (`preset: 'ocean'`, `updateTheme('ocean')`, `definePreset({ base: 'ocean' })`, the `maz-preset` cookie) is loaded on demand: each named preset is a chunk of your build, downloaded only when the app loads it.

Every named preset is in the build, even if your app uses one. A chunk that is never loaded costs nothing to your users, except with a service worker that precaches every JS file (PWA). To keep only the presets your app loads by name, set `presets` in the `MazUi()` plugin of [@maz-ui/vite-plugin](./vite-plugin.md#theme-presets):

```ts
// vite.config.ts
import { MazUi } from '@maz-ui/vite-plugin'
import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [
    vue(),
    MazUi({ presets: ['maz-ui', 'ocean'] }),
  ],
})
```

`presets: []` keeps none, for an app that only uses preset objects. With Nuxt, set [`theme.presets`](./nuxt.md#theme-system) instead.

Loading another preset by name then fails:

- `updateTheme('nova')` and `definePreset({ base: 'nova' })` reject with this error:

  ```txt
  [@maz-ui/themes] Preset "nova" is not in the presets of the app: add it to the "presets" option of MazUi (@maz-ui/vite-plugin), or to "theme.presets" with @maz-ui/nuxt
  ```

- A `maz-preset` cookie that names a preset out of the list (saved before you removed it) falls back to the configured preset, with the same message as a console warning. The cookie is rewritten on the next save.

## Rendering Strategies

### ⚡ Runtime (Recommended)

CSS is generated and injected synchronously on first paint. Pass the preset object directly (`preset: mazUi`) so the full stylesheet is rendered before the first frame — no FOUC.

```typescript
import { mazUi } from '@maz-ui/themes/presets'

app.use(MazUi, {
  theme: {
    preset: mazUi,
    strategy: 'runtime'
  }
})
```

### 🏗️ Buildtime

CSS generated at build-time and included in the bundle.
You have to build your CSS files before running your app.

See [Build-time](#build-time-strategy-complete-guide) for more details.

```typescript
import { mazUi } from '@maz-ui/themes/presets'

app.use(MazUi, {
  theme: {
    preset: mazUi,
    strategy: 'buildtime'
  }
})
```

## Creating Custom Themes

### Basic Theme

<br />

<ComponentDemo title="Create your own theme">
  <MazBtn @click="applyCustomTheme" color="info">
    Apply Custom Theme
  </MazBtn>
  <MazBtn @click="resetTheme" color="secondary" class="maz:ms-2">
    Reset
  </MazBtn>

  <div class="maz:mt-4 maz:p-4 maz:bg-primary/10 maz:rounded-md">
    <p v-if="presetName === 'custom-purple'" class="maz:text-primary maz:font-medium">
      Custom theme applied with purple colors!
    </p>
    <p v-else class="maz:text-primary maz:font-medium">
      Default theme
    </p>
  </div>

<template #code>

```typescript
import { definePreset, MazUiTheme, type ThemePresetOverrides, ocean } from '@maz-ui/themes'

const customTheme = await definePreset({
  base: 'ocean',
  overrides: {
    name: 'custom-purple',
    foundation: {
      'font-family': 'Inter, sans-serif'
    },
    scales: {
      rounded: { md: '1rem' }
    },
    colors: {
      light: {
        primary: 'oklch(0.62 0.24 305)',
        secondary: 'oklch(0.94 0.04 320)',
        accent: 'oklch(0.7 0.22 290)'
      },
      dark: {
        primary: 'oklch(0.72 0.22 305)',
        secondary: 'oklch(0.28 0.06 320)',
        accent: 'oklch(0.78 0.2 290)'
      }
    }
  },
})
/**
 * or with preset object
 * The function is synchronous when using a preset object
 */
const customTheme = definePreset({
  base: ocean,
  overrides,
})

// Usage

// with plugin
app.use(MazUiTheme, {
  preset: customTheme,
})

// or with composable
const { updateTheme } = useTheme()
updateTheme(customTheme)
```

  </template>
</ComponentDemo>

### Advanced Theme with Overrides

```typescript
import { definePreset } from '@maz-ui/themes'

const brandTheme = await definePreset({
  base: 'maz-ui',
  overrides: {
    name: 'brand',
    foundation: {
      'border-width': '2px',
      'font-family': 'Inter, sans-serif'
    },
    scales: {
      rounded: { md: '0.75rem' }
    },
    colors: {
      light: {
        primary: 'oklch(0.6 0.18 254)',
        secondary: 'oklch(0.55 0.2 305)',
        surface: 'oklch(0.99 0.005 254)',
        accent: 'oklch(0.7 0.22 305)'
      },
      dark: {
        primary: 'oklch(0.7 0.18 254)',
        secondary: 'oklch(0.72 0.17 305)',
        surface: 'oklch(0.18 0.02 254)',
        accent: 'oklch(0.78 0.2 305)'
      }
    }
  }
})
```

### Color tokens

Each token has a precise role. Pick the values with that role in mind, not from another design system.

| Token | Role |
| --- | --- |
| `primary` | Main brand color: main actions, links, focus rings, selected states. |
| `secondary` | **Second strong brand color** (violet in `maz-ui`, pink in `folio`). Not a muted surface. Used for `MazBtn color="secondary"`, badges, accents of identity. |
| `accent` | Highlights and tertiary emphasis, a color that stands out from `primary` and `secondary`. |
| `info`, `success`, `warning`, `destructive` | Semantic states: information, success, warning, error and dangerous actions. |
| `contrast` | Neutral high-contrast color (near black in light mode, near white in dark mode). |
| `surface` | Page background. |
| `foreground` | Body text on `surface`. |
| `container` | Background of cards, dialogs, popovers and drawers (preset `components.container`). |
| `input` | Background of inputs, selects and textareas (preset `components.input`). |
| `muted` | Secondary text, placeholders, disabled content. |
| `divider` | Borders and separators. |
| `overlay` | Backdrop behind dialogs and drawers. |
| `shadow` | Tint of the shadows. |
| `neutral`, `neutral-foreground` | Soft grey of the neutral components and its text (`color="neutral"`). Optional in a custom preset. See [Neutral color](#neutral-color). |

Every brand and state color (`primary`, `secondary`, `accent`, `info`, `success`, `warning`, `destructive`, `contrast`, `neutral`) has a `-foreground` color: the text or icon color to put on top of it (`bg-primary text-primary-foreground`). The token and its `-foreground` are chosen as a pair, in light and dark modes.

For a discreet background, never make `secondary` pale. Use:

- `surface`, `container` or `muted` (for example `bg-muted/10`)
- the light steps of a color (`bg-primary-50`, `bg-secondary-100`)
- `MazBtn` with `variant="soft"` or `variant="outline"` (`<MazBtn color="secondary" variant="soft">`)

```html
<div class="rounded-lg bg-container p-4 text-foreground">
  <span class="rounded-full bg-secondary-100 px-2 text-secondary-700">New</span>
</div>
```

#### Contrast

Check the contrast of every color you set, in light **and** dark modes (WCAG 2):

- Text (a token and its `-foreground`, `foreground` on `surface`, `muted` on `surface`): at least 4.5:1 (AA).
- UI elements and large text: at least 3:1.
- A brand color used as text or border (`text-primary`, `MazBtn variant="outline"`, focus ring) must reach 3:1 against `surface` and `container`. This is why `primary` and `secondary` cannot be pale: lower their lightness in light mode, raise it in dark mode.

The `review_code` tool of the [MCP server](/guide/ai-agents) warns when the `primary` or `secondary` of a `definePreset` is under 3:1 against its surface.

#### Common mistakes

- **A pale `secondary`** (close to `surface`), copied from the shadcn/ui convention where `secondary` is a muted surface: `MazBtn color="secondary" variant="outline"` becomes invisible. Keep it a strong brand color.
- **Hard-coded colors** (`#3b82f6`, `rgb(...)`, `bg-[#fff]`): they ignore the preset and the dark mode. Use theme colors.
- **`dark:` overrides of theme colors** (`bg-surface dark:bg-gray-900`): theme colors already resolve per mode with `light-dark()`. `bg-surface` is enough.
- **The default Tailwind palette** (`bg-blue-500`, `text-gray-600`, `bg-white`): use `bg-primary`, `text-muted`, `bg-surface`.

### Customizing scales

Each `ThemeScales` entry maps to a Tailwind utility — override the keys you care about and the rest stays untouched:

```typescript
const denseTheme = definePreset({
  base: 'maz-ui',
  overrides: {
    name: 'dense',
    foundation: {
      // Tighter spacing — every p-N / gap-N / m-N rescales
      space: '0.2rem',
    },
    scales: {
      // Sharper corners on the whole radius scale
      rounded: {
        'xs': '0.0625rem',
        'sm': '0.125rem',
        'md': '0.375rem',
        'lg': '0.5rem',
        'xl': '0.75rem',
        '2xl': '1rem',
        '3xl': '1.5rem',
      },
      // Custom elevated-surface shadow
      shadow: {
        elevation: '0 8px 24px rgba(0, 0, 0, 0.15)',
      },
    },
  },
})
```

Foundation gets new optional keys for fonts and disabled-state behaviour:

```typescript
const codeTheme = definePreset({
  base: 'maz-ui',
  overrides: {
    foundation: {
      'font-mono-stack': '"JetBrains Mono", ui-monospace, SFMono-Regular, monospace',
      'font-display-stack': '"Cal Sans", Manrope, sans-serif',
      'disabled-opacity': '0.4',
      'disabled-cursor': 'wait',
    },
  },
})
```

### Color scales

The steps `-50` to `-950` of the brand colors (`primary`, `secondary`, `accent`, `info`, `success`, `warning`, `destructive`) are derived from the base color, which is the `500` step. `scales.color` picks the derivation:

- `relative` (default): a fixed lightness offset per step. With a very dark or very light base, the scale collapses: half of a navy scale is black, half of a gold scale is white.
- `perceptual`: each step travels a share of the way between the base and a light or a dark bound, with a chroma capped near white and black. The steps keep their order and their hue whatever the base, and the classes do not change (`bg-accent-300`, `text-primary-700`...).

```typescript
const brandTheme = definePreset({
  base: 'maz-ui',
  overrides: {
    colors: {
      light: { secondary: '#0E1450', accent: '#FFC93C' },
    },
    scales: {
      color: 'perceptual',
    },
  },
})
```

<ColorScaleComparison />

- The scales stay dynamic: they follow `updateTheme()` and the light and dark values of the base. A step is relative to the base of each mode: `accent-300` gives two colors in light and dark when the two bases differ.
- `surface`, `foreground`, `contrast` and `divider` keep the relative scale: the components use it as "one notch darker or lighter" (`bg-surface-600`).
- The steps are redefined for the maz-ui components (`--maz-color-<role>-<step>`) and for the Tailwind classes of your project (`--color-<role>-<step>`). They take precedence over a step you redefine in your own `@theme`.
- The browsers clip an out-of-gamut color channel by channel, which can shift its hue: the chroma cap keeps this shift under the visible threshold for almost every color, the most saturated blues and yellows excepted.

### Effective colors

The preset only gives the base colors: the steps, `bg-container`, `bg-input` and the `-foreground` pairs are computed by the browser (`oklch(from var(--maz-accent) ...)`), so the devtools never show the final color. Three ways to see the effective theme, every color and step in both modes, with its contrast ratios:

- **The [Theme Editor](./../theme-editor.md)**: the "Contrast" tab of the preview shows every token and step of the preset you edit, in light and dark, with its contrast against the surface and its `-foreground`.
- **The MCP server**: `get_theme_tokens` prints the effective colors of the presets of your project (`definePreset`) and lists what to check: text pairs under AA, a pale `primary` or `secondary`, steps that look the same, steps that change a lot between light and dark. `get_theme_tokens({ colors: ["accent"] })` details the oklch and contrasts of each step, `steps: ["300"]` keeps the output short, `preset: "ocean"` shows a bundled preset.
- **The command line**: `npx @maz-ui/mcp colors` (presets of the project), `npx @maz-ui/mcp colors ocean --colors accent --steps 100,300,500`.

In code, `resolvePreset()` returns the same values. It runs the CSS of the stylesheet (the formulas of `scales.color`, `var()`, `light-dark()` and the relative color syntax), so it matches what the browser renders:

```typescript
import { mazUi } from '@maz-ui/themes/presets/mazUi'
import { getContrastRatio, resolvePreset } from '@maz-ui/themes/utils/resolve-preset'

const { light, dark } = resolvePreset(mazUi)

light.scales.accent?.['300'] // { hex: '#44ac8a', oklch: 'oklch(0.6745 0.1092 168.15)' }
dark.colors.input // { hex: '#2f303c', oklch: '...' }

getContrastRatio(light.colors.primary!.hex, light.colors.surface!.hex) // 4.6
```

| Export | Returns |
| --- | --- |
| `resolvePreset(preset)` | `{ name, colorScale, light, dark }`: each mode has `colors` (every token, `container` and `input`) and `scales` (`50` to `950` of each color with a scale), as `{ hex, oklch }` |
| `evaluateColor(css, { mode, resolve })` | The oklch channels of a CSS color: plain colors, `var()` with fallback, `light-dark()`, `oklch(from ...)` |
| `getContrastRatio(a, b)` | WCAG 2 contrast ratio of two colors, from 1 to 21 |
| `getColorDistance(a, b)` | OKLab distance of two colors: under `0.02` they look the same |
| `getRelativeColorScale(base)`, `getPerceptualColorScale(base)` | The CSS of the steps, from `@maz-ui/themes/utils/css-generator` |

The hex values are sRGB: a wide-gamut color is clipped, as on a sRGB screen. A value that cannot be computed (an unknown variable) is missing from the result.

### Per-component overrides

`components` is a small, validated set of per-component knobs. Every entry is per-mode where appropriate so light and dark can drift independently:

```typescript
const surfaceTheme = definePreset({
  base: 'maz-ui',
  overrides: {
    name: 'cool-surfaces',
    components: {
      btn: {
        // Bias every button text heavier
        'font-weight': '600',
      },
      container: {
        // Cards / dialogs / popovers / drawers — light = page surface, dark = a tier above
        bg: { light: 'var(--maz-surface)', dark: 'var(--maz-surface-300)' },
      },
      input: {
        // All form-control surfaces
        bg: { light: 'var(--maz-surface-100)', dark: 'var(--maz-surface-400)' },
      },
    },
  },
})
```

Components consume these via `bg-container` / `bg-input` Tailwind utilities, so a single override propagates everywhere - no per-component class hunt.

### Dialog sizing

`components.dialog` controls the width of [`MazDialog`](./../components/maz-dialog.md) on tablet and up. The two keys are emitted as `--maz-dialog-max-width` / `--maz-dialog-min-width` and consumed by the component through `var(--maz-dialog-max-width, 38rem)` / `var(--maz-dialog-min-width, 32rem)`:

```typescript
const wideDialogTheme = definePreset({
  base: 'maz-ui',
  overrides: {
    name: 'wide-dialogs',
    components: {
      dialog: {
        'max-width': '48rem',
        'min-width': '36rem',
      },
    },
  },
})
```

Both values are in `rem`, so they scale with the preset's `base-font-size`. Bundled presets anchored on `14px` use `38rem` / `32rem`; `ocean` (`16px`) ships scaled rem values (`33.25rem` / `28rem`) to keep the same rendered pixel width. The `max-width` / `min-width` props on `MazDialog` still override the preset per instance.

### Typography

`typography` sets the levels of the type scale, the `text-display`, `text-title-1`... `text-caption` utilities of `maz-ui/tailwindcss/utilities.css` (see [Type scale](./../guide/typography.md#type-scale)). Each level takes `font`, `size`, `weight`, `leading`, `tracking` and `style` (and `color` for `caption`); a key you leave out keeps the default of maz-ui.

```typescript
const brandTheme = definePreset({
  base: 'maz-ui',
  overrides: {
    typography: {
      'display': { size: 'clamp(2.5rem, 2rem + 3vw, 4rem)', weight: '800' },
      'title-1': { size: '2.25rem', tracking: '-0.03em' },
      'caption': { color: 'var(--maz-foreground)' },
    },
  },
})
```

Levels: `display`, `title-1`, `title-2`, `title-3`, `title-4`, `body-lg`, `body`, `body-sm`, `label`, `caption`, `overline`, `code`. Each key becomes a CSS variable, `--maz-typography-<level>-<key>` (`--maz-typography-title-1-size`).

Each preset of maz-ui sets the whole scale, tuned to its identity: `maz-ui` keeps the defaults, `pristine` and `nova` tighten the titles, `obsidian` makes them heavier, `ocean` and `folio` lighten them and give the body text more air. With `base`, your overrides apply on top of the scale of the base preset, level by level. The Type panel of the [theme editor](./../theme-editor.md) edits and exports these values.

The components of maz-ui use the same levels (dialog and card titles, hints of the fields, tabs, list items...): the `typography` block restyles them along with your own text. See [Type scale](./../guide/typography.md#type-scale).

### Color formats

Every color of a preset (`colors.light`, `colors.dark`, `components.*.bg`, `systemColors`) is any CSS color, written as-is in the stylesheet:

| Format | Examples |
| --- | --- |
| Hex | `#0069d9`, `#0069d9cc` |
| Functions | `rgb(0 105 217)`, `hsl(210 100% 43%)`, `hwb(210 0% 15%)`, `oklch(0.55 0.2 254)`, `oklab(...)`, `lab(...)`, `lch(...)`, `color(display-p3 0 0.4 0.85)` |
| Mixing | `color-mix(in oklch, var(--maz-primary) 20%, transparent)`, `light-dark(#fff, #000)` |
| Variables | `var(--maz-primary)`, `var(--brand, #0069d9)` |
| Named keywords | `transparent`, `currentColor`, `rebeccapurple` |
| System keywords | `AccentColor`, `Canvas`, `CanvasText`, `-apple-system-control-accent` |

A value that is none of these (a typo, `"blue 500"`) throws `Invalid color format` when the CSS is generated. The legacy form `"210 100% 43%"` (three channels) is still accepted and wrapped in `hsl()`.

A system keyword is only understood by some browsers: a browser that does not know it ignores the whole declaration. Use the [`systemColors`](#system-colors) key, which guards the keyword with `@supports` and keeps your color as the fallback, rather than writing a system keyword in `colors`.

### System colors

`systemColors` binds a color role to a system color of the platform: the label and separator colors, the canvas... Each keyword is emitted under `@supports (color: <keyword>)` after the colors, so it replaces the color of its role only where the browser supports it. Everywhere else, the color of `colors` stays: it is the fallback, keep it a good color.

```typescript
const myMacPreset = definePreset({
  base: 'macos',
  overrides: {
    name: 'my-mac-app',
    systemColors: {
      foreground: '-apple-system-label',
      divider: '-apple-system-separator',
    },
  },
})
```

The generated CSS:

```css
@supports (color: -apple-system-label) {
  :root {
    --maz-foreground: -apple-system-label;
  }
}
```

- The keys are the color roles of [`colors`](#colors) (`primary`, `foreground`, `divider`...). Values are system keywords: `AccentColor`, `AccentColorText`, `Canvas`, `CanvasText`, `LinkText`... or the WebKit keywords of macOS.
- A system color follows the color scheme by itself: one keyword serves the light and the dark mode.
- The `macos` preset uses it for the labels and the separators. The `-apple-system-*` keywords only exist in Safari and the WebKit views (Tauri on macOS): every other browser keeps the fallback colors.
- Browsers never expose the accent color of the user: `AccentColor` and `-apple-system-control-accent` return a fixed blue (fingerprinting protection), also in Tauri. Read the accent natively and override `primary` instead.
- A system color can be translucent (`-apple-system-label` is black or white at 85%): colors mixed from it keep some transparency.

### Glass material

`components.glass` is the translucent material of the floating surfaces: sidebars, toolbars, popovers and menus over a blurred background (`MazSidebar variant="floating"` uses it).

```typescript
const frostedTheme = definePreset({
  base: 'maz-ui',
  overrides: {
    name: 'frosted',
    components: {
      glass: {
        bg: { light: 'rgb(246 246 248 / 0.72)', dark: 'rgb(48 48 52 / 0.62)' },
        border: { light: 'rgb(0 0 0 / 0.08)', dark: 'rgb(255 255 255 / 0.1)' },
        blur: '24px',
        saturate: '1.4',
      },
    },
  },
})
```

| Key | CSS variable | Default |
| --- | --- | --- |
| `bg.light` / `.dark` | `--maz-glass-bg` | The container background at 72% opacity |
| `border.light` / `.dark` | `--maz-glass-border` | The divider color |
| `blur` | `--maz-glass-blur` | `24px`. `0px` turns the blur off |
| `saturate` | `--maz-glass-saturate` | `1.4` |

Tailwind side:

```html
<!-- The utility: translucent background, blurred backdrop and hairline edge -->
<nav class="glass rounded-xl p-2">...</nav>

<!-- The two colors, to build your own surface -->
<div class="bg-glass border border-glass backdrop-blur-md">...</div>
```

When the user reduces transparency, the material falls back to an opaque surface (the container background). Two ways trigger it:

- the system setting, through the `prefers-reduced-transparency` media query;
- the `reduce-transparency` class on an ancestor (`<html>` for example): the "opaque" setting of your own app.

The `transparency-reduce:` variant applies your classes in both cases:

```html
<aside class="bg-glass backdrop-blur-xl transparency-reduce:bg-container transparency-reduce:backdrop-blur-none">
  ...
</aside>
```

```typescript
// An in-app "Reduce transparency" switch
document.documentElement.classList.toggle('reduce-transparency', isOpaque)
```

The `windows` preset ships an Acrylic-like glass, `macos` a vibrancy-like one, and `linux` an opaque one (`blur: '0px'`).

### Interactive cursor

`foundation['interactive-cursor']` is the cursor of the interactive controls: buttons, checkboxes, radios, switches, selects, sidebar items... It defaults to `pointer`. Native controls keep the arrow, so the `macos`, `windows` and `linux` presets set `default`. Links keep the pointer. The `cursor-interactive` utility applies it to your own controls.

```typescript
const calmTheme = definePreset({
  base: 'maz-ui',
  overrides: {
    name: 'calm',
    foundation: { 'interactive-cursor': 'default' },
  },
})
```

```html
<div role="button" tabindex="0" class="cursor-interactive">Custom control</div>
```

### Density

By default, a `md` control is 42px tall (3rem at the 14px base). The `compact` density makes every control about 14% shorter (36px for `md`), with tighter paddings and menu rows. Nothing changes until you enable it.

|                   | `default` | `compact` |
| ----------------- | --------- | --------- |
| `mini`            | 21px      | 18px      |
| `xs`              | 28px      | 24px      |
| `sm`              | 35px      | 30px      |
| `md`              | 42px      | 36px      |
| `lg`              | 49px      | 42px      |
| `xl`              | 56px      | 48px      |

Heights are given at the 14px base of the `maz-ui` preset. It applies to `MazBtn`, the fields (`MazInput`, `MazSelect`, `MazInputPhoneNumber`, `MazInputPrice`, `MazInputNumber`, `MazInputSecret`, `MazInputAutocomplete`, `MazDatePicker`, `MazTextarea`, `MazInputTags`, `MazInputCode`), `MazSegmented`, `MazTabsBar`, `MazBtnGroup`, `MazPagination`, `MazDropdown`, `MazListItem` and the options of `MazSelect`. The `size` prop still works: compact scales each size.

Enable it with the `density` option of `MazUi`, or `mazUi.density` with Nuxt (the server renders the class: no layout shift):

```ts
app.use(MazUi, {
  theme: { preset: mazUi },
  density: 'compact',
})
```

The option adds the class `m-density-compact` to `<html>`. The class works on any block, to make only a part of a page compact (`m-density-default` resets a block inside it):

```vue
<template>
  <form class="m-density-compact">
    <MazInput label="Name" />
    <MazBtn>Save</MazBtn>
  </form>
</template>
```

<ComponentDemo title="Default and compact">
  <div class="maz:flex maz:flex-wrap maz:items-start maz:gap-8">
    <div class="m-density-default maz:flex maz:flex-col maz:gap-3">
      <MazBtn>Default</MazBtn>
      <MazInput label="Name" />
    </div>
    <div class="m-density-compact maz:flex maz:flex-col maz:gap-3">
      <MazBtn>Compact</MazBtn>
      <MazInput label="Name" />
    </div>
  </div>

<template #code>

```vue
<template>
  <div class="m-density-default flex flex-col gap-3">
    <MazBtn>Default</MazBtn>
    <MazInput label="Name" />
  </div>
  <div class="m-density-compact flex flex-col gap-3">
    <MazBtn>Compact</MazBtn>
    <MazInput label="Name" />
  </div>
</template>
```

  </template>
</ComponentDemo>

The heights, paddings and menu spacing are CSS variables, to use in your own controls (`min-height: var(--maz-control-height-md)`):

| Variable | Default | Compact |
| -------- | ------- | ------- |
| `--maz-control-height-{mini,xs,sm,md,lg,xl}` | `1.5rem`, `2rem`, `2.5rem`, `3rem`, `3.5rem`, `4rem` | 6/7 of the default (`lg` is `3rem`) |
| `--maz-control-padding-x-{mini,xs,sm,md,lg,xl}` | `0.25rem` to `2rem` | about 25% tighter |
| `--maz-menu-padding`, `--maz-menu-gap`, `--maz-menu-item-padding-y` | `0.5rem`, `0.25rem`, `0.5rem` | `0.25rem`, `0.125rem`, `0.3125rem` |
| `--maz-density-ratio` | `1` | `0.8571` (multiplier of the other paddings) |

::: info Compact becomes the default in v6
`density: 'default'` will keep the current heights.
:::

### Focus ring

By default each component draws its own focus ring: 2px, offset 2px, in its color. `components.focusRing` sets one ring for all of them, distinct from `primary`: a color per mode, a width and an offset. It applies to `MazBtn` and `MazSwitch`.

```typescript
const ringTheme = definePreset({
  base: 'maz-ui',
  overrides: {
    name: 'ring',
    components: {
      focusRing: {
        color: { light: '#000000', dark: '#ffffff' },
        width: '2px',
        offset: '2px',
      },
    },
  },
})
```

The variables are `--maz-focus-ring-color`, `--maz-focus-ring-width` and `--maz-focus-ring-offset`: use them in your own controls (`outline: var(--maz-focus-ring-width, 2px) solid var(--maz-focus-ring-color, var(--maz-primary))`). The `windows` preset uses the Fluent ring, black in light mode and white in dark mode.

### Focus border of the fields

A boxed field has no ring on focus: its border takes the color of the field and the width `foundation['focus-border-width']` (`2px` by default, WCAG 2.4.13), with a smooth transition (instant with reduced motion). The width above `border-width` is an inner shadow, so nothing moves. A field without border (`bordered="false"`) and the other controls (checkbox, switch, slider, buttons...) keep the focus ring.

```ts
foundation: {
  'border-width': '1px',
  'focus-border-width': '3px',
}
```

For your own fields, put `field-focus` on the box (see [Utilities](../guide/tailwind.md#focus-and-press)).

### Shadow per color mode

A black shadow is barely visible on a dark background. Each entry of `scales.shadow` is a string, or `{ light, dark }` for a shadow per mode: a stronger shadow, or a light hairline, in dark mode. The bundled presets already do it: their shadows are deeper in dark mode, and the large ones get a hairline light edge.

```typescript
const shadowTheme = definePreset({
  base: 'maz-ui',
  overrides: {
    name: 'shadow',
    scales: {
      shadow: {
        elevation: {
          light: '0 8px 24px rgb(0 0 0 / 0.15)',
          dark: '0 8px 24px rgb(0 0 0 / 0.5), 0 0 0 1px rgb(255 255 255 / 0.08)',
        },
      },
    },
  },
})
```

The light value goes in `:root`, the dark one under the dark class (`darkModeStrategy: 'class'`) or in a `prefers-color-scheme: dark` query (`'media'`). A plain string is emitted once and costs nothing more. The `macos`, `windows` and `linux` presets use it for `elevation`.

### Neutral color

`neutral` is the soft grey of the neutral components, with `neutral-foreground` as its text: the push button of the native platforms, a secondary action, a badge or a chip that should not draw the eye. `surface` and `container` do not fit: the grey of a push button is neither the page nor the card.

Every component with a `color` prop accepts it. As a large fill (button, badge, alert, avatar, selected segment), it takes the `neutral` background with a `divider` border. As a small accent (checkbox, radio, switch, progress, spinner, tab indicator, link), a light grey would disappear: the component uses `neutral-foreground` instead, like the graphite accent of macOS.

Every built-in preset sets both colors, in light and dark mode: the measured grey of the push buttons on `macos`, `windows` and `linux`, a grey a bit darker than the page (light) or lighter than the cards (dark) on the others. A custom preset without them gets a grey mixed from `surface` and `foreground`.

```vue
<MazBtn color="neutral">Cancel</MazBtn>
<MazBadge color="neutral">Draft</MazBadge>
```

```typescript
const buttonTheme = definePreset({
  base: 'maz-ui',
  overrides: {
    name: 'buttons',
    colors: {
      light: { neutral: '#ebebeb' },
      dark: { neutral: '#3a3a3a' },
    },
  },
})
```

## useTheme Composable API

```typescript
const {
  // Reactive state
  preset, // ComputedRef<ThemePreset>
  presetName, // ComputedRef<string>
  colorMode, // Ref<'light' | 'dark' | 'auto'> — also accepts assignment (computed setter)
  isDark, // ComputedRef<boolean>
  strategy, // ComputedRef<'runtime' | 'buildtime'>
  mode, // ComputedRef<'light' | 'dark' | 'both'>
  darkModeStrategy, // ComputedRef<'class' | 'media'>

  // Actions
  updateTheme, // (preset: ThemePreset | ThemePresetName | ThemePresetOverrides) => Promise<void>
  setColorMode, // (mode: 'light' | 'dark' | 'auto', options?: { animate?: boolean }) => Promise<void>
  toggleDarkMode, // (options?: { animate?: boolean }) => Promise<void>
} = useTheme()

// Set the color mode imperatively
await setColorMode('dark')

// Or assign to `colorMode` — it's a computed with a setter
colorMode.value = 'dark'

// Animated full-page switch via View Transitions
await toggleDarkMode({ animate: true })
```

`setColorMode` and `toggleDarkMode` are **async** (`Promise<void>`). The promise resolves once the change — and the optional View Transition — has been applied. Callers can ignore the return value when no transition is needed.

### Advanced Usage Examples

```vue
<script setup>
import { useTheme } from '@maz-ui/themes'
import { computed } from 'vue'

const { presetName, isDark, updateTheme, setColorMode } = useTheme()

// Computed for interface
const themeIcon = computed(() => isDark.value ? '☀️' : '🌙')

// Function to apply a temporary custom theme
function previewColor(color: string) {
  updateTheme({
    colors: {
      light: { primary: color },
      dark: { primary: color }
    }
  })
}

// Auto mode with system detection
function enableAutoMode() {
  setColorMode('auto')
}
</script>
```

## Build-time Strategy: Complete Guide

The build-time strategy allows you to generate your theme CSS files at compile time, offering the best performance in production.

### Step-by-step configuration

#### 1. Generate CSS

::: code-group

```typescript [Vue]
import { mkdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import {
  // Build all css in one file
  buildThemeCSS,
  // Build multiple themes with one file each
  generateThemeBundle,
  // Build separate css files
  buildSeparateThemeFiles,
  definePreset,
  mazUi,
} from '@maz-ui/themes'

import App from './App.vue'

const _dirname = dirname(fileURLToPath(import.meta.url))

// Custom theme
const customPreset = definePreset({
  base: mazUi,
  overrides: {
    name: 'custom',
    colors: {
      light: { primary: 'oklch(0.6 0.18 254)' },
      dark: { primary: 'oklch(0.7 0.18 254)' },
    },
  },
})

/**
 * Generate complete CSS
 */
const fullCSS = buildThemeCSS({
  preset: customPreset,
  mode: 'both',
})

writeFileSync(join(_dirname, 'public/custom.css'), fullCSS)

/**
 * Or generate per-mode CSS files
 */
const { full, lightOnly, darkOnly } = buildSeparateThemeFiles(customPreset, {
  darkSelector: 'class',
})

writeFileSync(join(_dirname, 'public/custom-full.css'), full)

/**
 * Or generate bundle for multiple themes in one file each
 */
const themeBundle = generateThemeBundle([customPreset, mazUi], {
  mode: 'both',
})

Object.entries(themeBundle).forEach(([name, css]) => {
  writeFileSync(join(_dirname, `public/${name}.css`), css)
})

const app = createApp(App)

app.use(MazUiTheme, {
  preset: customPreset,
  strategy: 'buildtime', // Important!
  darkModeStrategy: 'class',
})

app.mount('#app')
```

```typescript [Vitepress]
import {
  buildThemeCSS,
  generateThemeBundle,
  buildSeparateThemeFiles,
  createThemeStylesheet,
  definePreset,
  mazUi,
  CSS_ID,
} from '@maz-ui/themes'

// Custom theme
const customPreset = definePreset({
  base: mazUi,
  overrides: {
    name: 'custom',
    colors: {
      light: { primary: 'oklch(0.6 0.18 254)' },
      dark: { primary: 'oklch(0.7 0.18 254)' },
    },
  },
})

// Generate complete CSS
const fullCSS = buildThemeCSS({
  preset: customPreset,
  mode: 'both',
})

// Or generate per-mode CSS files
const { full, lightOnly, darkOnly } = buildSeparateThemeFiles(customPreset, {
  darkSelector: 'class',
})

// Or generate bundle for multiple themes
const themeBundle = generateThemeBundle([customPreset, mazUi], {
  mode: 'both',
})

export default defineConfig<DefaultTheme.Config>({
  head: [
    ['style', { id: CSS_ID, type: 'text/css' }, full],
  ] satisfies HeadConfig[],
})
```

```typescript [Nuxt]
/*
 * You dont need to do anything,
 * The module will handle it for you.
 *
 * Just provide a preset to the module
 */

const customPreset = definePreset({
  base: mazUi,
  overrides: {
    name: 'custom',
    colors: {
      light: { primary: 'oklch(0.6 0.18 254)' },
      dark: { primary: 'oklch(0.7 0.18 254)' },
    },
  },
})

export default defineConfig({
  modules: ['@maz-ui/nuxt'],
  mazUi: {
    theme: {
      preset: customPreset,
      mode: 'both',
      colorMode: 'auto',
    },
  },
})
```

:::

#### 2. Include in your HTML (Only for Vue users)

```html
<link rel="stylesheet" href="/themes/custom-full.css">
```

### Utility functions

#### `buildThemeCSS(options)`

Generates complete CSS for a theme.

```typescript
const css = buildThemeCSS({
  preset: customPreset,
  mode: 'both', // 'light' | 'dark' | 'both'
  darkSelector: 'class', // 'class' | 'media'
})
```

#### `generateThemeBundle(presets, options)`

Generates a bundle containing multiple themes.

```typescript
const bundle = generateThemeBundle([theme1, theme2], {
  mode: 'both',
  darkSelector: 'class',
})
// Result: { 'theme1': 'css...', 'theme2': 'css...' }
```

#### `buildSeparateThemeFiles(preset, options)`

Generates separate files for different use cases.

```typescript
const files = buildSeparateThemeFiles(preset)
// Result: { full, lightOnly, darkOnly }
```

#### `createThemeStylesheet(css, options)`

Creates a `<style>
@reference "../../.vitepress/theme/main.css";
` tag with the provided CSS.

```typescript
const styleTag = createThemeStylesheet(css, {
  id: 'my-theme',
  media: 'screen', // optional
})
```

### Build-time strategy advantages

- **Optimal performance** - No client-side CSS generation
- **Efficient caching** - CSS files cached by CDN
- **Reduced bundle** - Generation utilities excluded from client
- **Full compatibility** - Works even with JavaScript disabled

### Recommended use cases

- Production applications with static themes
- Sites with critical performance requirements
- Projects with multiple predefined themes
- Applications requiring fine control over CSS loading

## Token Reference

Every preset emits the same set of CSS variables on `:root`. With `mode: 'both'`, each base color is a single `light-dark(L, D)` declaration that the browser resolves to the active scheme. Use these names directly in your own CSS — `var(--maz-primary)`, `calc(var(--maz-space) * 4)`, etc.

### Foundation

Single-value design tokens. Set via `foundation.<key>` on the preset.

| Preset key | CSS variable | Default | Notes |
| --- | --- | --- | --- |
| `base-font-size` | `--maz-base-font-size` | `14px` | Anchors `rem` for the whole app. Apply on `html { font-size: var(--maz-base-font-size) }`. |
| `border-width` | `--maz-border-width` | `1px` | Default border for components and the global `*::before/::after` reset. |
| `focus-border-width` | `--maz-focus-border-width` | `2px` | Border width of a boxed field (`MazInput`, `MazSelect`, `MazTextarea`, `MazInputCode`, `MazMarkdownEditor`, `MazDropzone`...) with the focus. Only the color and this width change on focus: the part above `border-width` is drawn inside the box, the layout does not move. See [Focus border of the fields](#focus-border-of-the-fields). |
| `space` | `--maz-space` | `0.25rem` | Base step for every Tailwind spacing utility (`p-1`, `gap-2`, …). |
| `font-family` | `--maz-font-family` | preset-specific | Sans / body font stack. Bridged to Tailwind `--font-sans`. |
| `font-mono-stack` | `--maz-font-mono-stack` | `ui-monospace, …` | Monospace stack — `MazInputCode`, `<code>`, `<kbd>`. Bridged to `--font-mono`. |
| `font-display-stack` | `--maz-font-display-stack` | same as `font-family` | Display / heading stack. Bridged to `--font-display`. |
| `motion-instant` | `--maz-motion-instant` | `80ms` | Press, hover, toggle. Bridged to `--duration-instant`. |
| `motion-fast` | `--maz-motion-fast` | `100ms` | Tooltip, menu, switch. Bridged to `--duration-fast`. |
| `motion-normal` | `--maz-motion-normal` | `200ms` | Popover, dialog, drawer. Default transition duration (`--default-transition-duration`). |
| `motion-slow` | `--maz-motion-slow` | `300ms` | Moves of a layout, bottom sheet, toast. Bridged to `--duration-slow`. |
| `motion-slower` | `--maz-motion-slower` | `450ms` | Large transitions and reveals. Bridged to `--duration-slower`. |
| `motion-scale` | `--maz-motion-scale` | `1` | Multiplies every duration: `0.5` is twice faster. Near `0` under reduced motion (see [Reduced motion](#reduced-motion)). |
| `easing-out` | `--maz-easing-out` | `cubic-bezier(0.4, 0, 0.2, 1)` | Entrances. Default easing (`--ease-out`, also `--default-transition-timing-function`). |
| `easing-in` | `--maz-easing-in` | `cubic-bezier(0.4, 0, 1, 1)` | Exits. Bridged to `--ease-in`. |
| `easing-in-out` | `--maz-easing-in-out` | `cubic-bezier(0.65, 0, 0.35, 1)` | Moves on the screen. Bridged to `--ease-in-out`. |
| `easing-spring` | `--maz-easing-spring` | `linear(...)` spring, no bounce | Sliding indicators, sheets. Bridged to `--ease-spring`. |
| `easing-bounce` | `--maz-easing-bounce` | `linear(...)` spring, small bounce | Check marks, press feedback, badges. Bridged to `--ease-bounce`. |
| `disabled-opacity` | `--maz-disabled-opacity` | `0.5` | Applied to disabled buttons / inputs. |
| `disabled-cursor` | `--maz-disabled-cursor` | `not-allowed` | Cursor for disabled interactive elements. |
| `interactive-cursor` | `--maz-interactive-cursor` | `pointer` | Cursor of the interactive controls, `default` on the platform presets. Utility `cursor-interactive` (see [Interactive cursor](#interactive-cursor)). |

Each preset has its own rhythm: `windows` is short and never bounces, `pristine` and `ocean` are softer. Build your own springs with `springEasing`:

```ts
import { definePreset } from '@maz-ui/themes'
import { mazUi } from '@maz-ui/themes/presets'
import { springEasing } from '@maz-ui/themes/utils'

export const myPreset = definePreset({
  base: mazUi,
  overrides: {
    foundation: {
      'easing-bounce': springEasing({ stiffness: 300, damping: 18 }),
    },
  },
})
```

`springEasing` simulates a spring and returns a CSS `linear()` easing. A lower `damping` bounces more, a higher `stiffness` is faster.

#### Reduced motion

When the user asks for reduced motion (`prefers-reduced-motion: reduce`), the components of maz-ui stop their animations and `motion-scale` is near `0`. The animations of your app are not touched. Force it either way, or apply it to the whole page, with the `motion` option of the [MazUi plugin](./../guide/vue.md#motion) or of the [Nuxt module](./nuxt.md#motion).

> **Why `font-mono-stack` / `font-display-stack` / `motion-*`?** Under Tailwind v4 `prefix(maz)`, the bridge LHS gets prefixed (`--font-mono` → `--maz-font-mono`), so a same-named source token would self-cycle. The `-stack` and `motion-` suffixes break the collision.

### Colors

Defined per mode under `colors.light` / `colors.dark`. Each base color also gets an automatic 50–950 scale.

| Preset key | CSS variable (base) | Auto scale | Notes |
| --- | --- | --- | --- |
| `surface` | `--maz-surface` | `--maz-surface-50..900` | Page / container background. |
| `foreground` | `--maz-foreground` | `--maz-foreground-50..900` | Default text color. |
| `primary` | `--maz-primary` | `--maz-primary-50..900` | Main brand color. |
| `primary-foreground` | `--maz-primary-foreground` | — | Text on `bg-primary`. |
| `secondary` | `--maz-secondary` | `--maz-secondary-50..900` | Second strong brand color, not a muted surface. |
| `secondary-foreground` | `--maz-secondary-foreground` | — | |
| `accent` | `--maz-accent` | `--maz-accent-50..900` | Highlights. |
| `accent-foreground` | `--maz-accent-foreground` | — | |
| `info` | `--maz-info` | `--maz-info-50..900` | Status — informational. |
| `info-foreground` | `--maz-info-foreground` | — | |
| `success` | `--maz-success` | `--maz-success-50..900` | Status — success. |
| `success-foreground` | `--maz-success-foreground` | — | |
| `warning` | `--maz-warning` | `--maz-warning-50..900` | Status — warning. |
| `warning-foreground` | `--maz-warning-foreground` | — | |
| `destructive` | `--maz-destructive` | `--maz-destructive-50..900` | Status — error / danger. |
| `destructive-foreground` | `--maz-destructive-foreground` | — | |
| `contrast` | `--maz-contrast` | `--maz-contrast-50..900` | High-contrast accent (light = near-black, dark = near-white). |
| `contrast-foreground` | `--maz-contrast-foreground` | — | |
| `divider` | `--maz-divider` | `--maz-divider-50..900` | Default border / separator color. |
| `muted` | `--maz-muted` | `--maz-muted-50..900` | Muted / secondary text. |
| `overlay` | `--maz-overlay` | `--maz-overlay-50..900` | Backdrop / dialog scrim. |
| `shadow` | `--maz-shadow` | `--maz-shadow-50..900` | Tint used by Tailwind `shadow-*` utilities (via `--color-elevation`). |
| `neutral` | `--maz-neutral` | `--maz-neutral-50..950` | Soft grey of the neutral components (`color="neutral"`). |
| `neutral-foreground` | `--maz-neutral-foreground` | — | Text on `neutral`. |

### Scales

Multi-step scales under `scales.<key>`.

| Preset key | CSS variables | Tailwind utility |
| --- | --- | --- |
| `rounded.xs..3xl` | `--maz-rounded-xs..3xl` | `rounded-{key}` (bridged to `--radius-{key}`) |
| `shadow.{sm, md, lg, xl, elevation}` | `--maz-shadow-style-{key}` | `shadow-{key}` (bridged to `--shadow-{key}`). A string, or `{ light, dark }` for a [shadow per mode](#shadow-per-color-mode). |
| `color` (`'relative'` \| `'perceptual'`) | `--maz-color-<role>-50..950`, `--color-<role>-50..950` | `bg-primary-300`... (see [Color scales](#color-scales)) |

> Same naming-collision avoidance as foundation: `rounded.*` (instead of `radius.*`) and `shadow-style-*` (instead of plain `shadow-*`) keep the bridge cycle-free under `prefix(maz)`.

### Components

Per-component knobs under `components.<key>`. All optional — omit to fall back to the surface tokens.

| Preset key | CSS variable | Notes |
| --- | --- | --- |
| `btn.font-weight` | `--maz-btn-font-weight` | Font-weight of `MazBtn` and of the segments of `MazSegmented`. Defaults to `'500'`. |
| `container.bg.light` / `.dark` | `--maz-container-bg` (per mode) | Background of `Card`, `Container`, `Dialog`, `Popover`, `Drawer`, … Defaults to `var(--maz-surface)`. Bridged to `--color-container`. |
| `input.bg.light` / `.dark` | `--maz-input-bg` (per mode) | Background of `Input`, `Textarea`, `Select`, `Checkbox`, … Defaults to `var(--maz-surface)` light, `var(--maz-surface-400)` dark. Bridged to `--color-input`. |
| `glass.bg.light` / `.dark` | `--maz-glass-bg` (per mode) | Translucent material of floating surfaces. Defaults to the container background at 72% opacity. Bridged to `--color-glass` (`bg-glass`). See [Glass material](#glass-material). |
| `glass.border.light` / `.dark` | `--maz-glass-border` (per mode) | Hairline edge of the material. Defaults to the divider color. Bridged to `--color-glass-border` (`border-glass`). |
| `glass.blur` | `--maz-glass-blur` | Backdrop blur. Defaults to `24px`. |
| `glass.saturate` | `--maz-glass-saturate` | Backdrop saturation. Defaults to `1.4`. |
| `focusRing.color.light` / `.dark` | `--maz-focus-ring-color` (per mode) | Color of the focus ring of `MazBtn` and `MazSwitch`. Without it, the ring takes the color of the control. See [Focus ring](#focus-ring). |
| `focusRing.width` | `--maz-focus-ring-width` | Thickness of the focus ring. Defaults to `2px`. |
| `focusRing.offset` | `--maz-focus-ring-offset` | Gap between the control and its ring. Defaults to `2px`. |
| `dialog.max-width` | `--maz-dialog-max-width` | Max-width of `MazDialog` on tablet and up. Defaults to `38rem` (`33.25rem` on `ocean`). Overridable via the `max-width` prop. |
| `dialog.min-width` | `--maz-dialog-min-width` | Min-width of `MazDialog` on tablet and up. Defaults to `32rem` (`28rem` on `ocean`). Overridable via the `min-width` prop. |

### Typography

Levels of the type scale under `typography.<level>`. All optional: a missing key keeps the default of the `text-<level>` utility.

| Preset key | CSS variable | Notes |
| --- | --- | --- |
| `<level>.font` | `--maz-typography-<level>-font` | Font stack. Titles default to the display font, the others to the sans font, `code` to the mono font. |
| `<level>.size` | `--maz-typography-<level>-size` | Font size, `rem` or fluid (`clamp()`). |
| `<level>.weight` | `--maz-typography-<level>-weight` | Font weight. |
| `<level>.leading` | `--maz-typography-<level>-leading` | Line height. |
| `<level>.tracking` | `--maz-typography-<level>-tracking` | Letter spacing. |
| `<level>.style` | `--maz-typography-<level>-style` | Font style (`italic`). Left out, the text keeps the style of its element. |
| `caption.color` | `--maz-typography-caption-color` | Defaults to `var(--maz-muted)`. |

### Sample output

Each base color is emitted as a `light-dark()` value; scales `--maz-X-50` through `--maz-X-950` are derived via OKLCh relative color syntax so they automatically follow base color overrides at runtime, preserving chroma at every step.

```css
:root {
  color-scheme: light dark;

  /* Base colors — one declaration each, resolved by the browser */
  --maz-primary: light-dark(oklch(0.65 0.19 254), oklch(0.72 0.18 254));
  --maz-primary-foreground: light-dark(oklch(1 0 0), oklch(0.16 0.01 254));
  --maz-surface: light-dark(oklch(1 0 0), oklch(0.18 0.01 254));
  --maz-foreground: light-dark(oklch(0.26 0.01 254), oklch(0.96 0.005 254));

  /* Auto-generated 50–950 scale — derived via relative color syntax */
  --maz-primary-500: var(--maz-primary);
  --maz-primary-600: oklch(from var(--maz-primary) clamp(0, calc(l - 0.07), 1) c h);
  /* ... */

  /* Foundation */
  --maz-base-font-size: 14px;
  --maz-border-width: 1px;
  --maz-space: 0.25rem;
  --maz-font-family: Manrope, sans-serif, …;
  --maz-motion-normal: 200ms;

  /* Scales */
  --maz-rounded-md: 0.7rem;
  --maz-shadow-style-md: 0 4px 6px -1px rgb(0 0 0 / 0.1), …;
}

/* With darkModeStrategy: 'class' — explicit user choice overrides the system */
.dark  { color-scheme: only dark; }
.light { color-scheme: only light; }
```

For deeper detail on the generated CSS contract, see the [`@maz-ui/themes` README](https://github.com/LouisMazel/maz-ui/tree/master/packages/themes#generated-css-variables).


## Usage with Nuxt

For Nuxt users, check the [dedicated Nuxt documentation](/ecosystem/nuxt) which covers installation and framework-specific configuration.

## Migration from Legacy System

If you're using the legacy theme system with CLI:

::: code-group

```typescript [Before (CLI)]
// maz-ui.config.ts
export default defineConfig({
  theme: {
    colors: {
      primary: 'hsl(210, 100%, 56%)',
      secondary: 'hsl(164, 76%, 46%)'
    }
  }
})
```

```typescript [After (@maz-ui/themes)]
// main.ts
import { definePreset, mazUi } from '@maz-ui/themes'
import { MazUiTheme } from '@maz-ui/themes/plugin'

const myTheme = definePreset({
  base: mazUi,
  overrides: {
    colors: {
      light: {
        primary: 'oklch(0.65 0.19 254)',
        secondary: 'oklch(0.72 0.16 168)'
      }
    }
  }
})

app.use(MazUiTheme, { preset: myTheme })
```

:::

The new system offers much more flexibility and performance!

<script setup>
import ColorScaleComparison from '../../components/ColorScaleComparison.vue'
import { useTheme } from '@maz-ui/themes/composables/useTheme'
import { definePreset } from '@maz-ui/themes'
import { ref } from 'vue'

const {
  isDark,
  colorMode,
  preset,
  setColorMode,
  updateTheme,
  presetName
} = useTheme()

const originalPresetName = ref(null)

const customPreset = await definePreset({
  base: 'pristine',
  overrides: {
    name: 'custom-purple',
    colors: {
      light: {
        'primary': 'oklch(0.62 0.24 305)',
        'secondary': 'oklch(0.94 0.04 320)',
        'accent': 'oklch(0.7 0.22 290)'
      },
      dark: {
        'primary': 'oklch(0.72 0.22 305)',
        'secondary': 'oklch(0.28 0.06 320)',
        'accent': 'oklch(0.78 0.2 290)'
      }
    }
  }
})

function applyCustomTheme() {
  if (!originalPresetName.value) {
    originalPresetName.value = presetName.value
  }

  updateTheme(customPreset)
}

function resetTheme() {
  if (originalPresetName.value) {
    updateTheme(originalPresetName.value)
    originalPresetName.value = null
  }
}
</script>

<style scoped>
@reference "../../.vitepress/theme/main.css";
.demo-theme-controls {
  @apply maz:w-full;
}

.theme-controls {
  @apply maz:border-t maz:border-divider maz:pt-4;
}
</style>
