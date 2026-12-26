---
title: Install maz-ui with Nuxt
description: The ultimate Nuxt module for Maz-UI - zero-config setup with auto-imports, theming, internationalization and powerful features out of the box
---

# {{ $frontmatter.title }}

**Maz-UI Nuxt Module** provides zero-configuration setup, intelligent auto-imports, powerful theming capabilities and internationalization.

::: tip Model Context Protocol (MCP)

In development, the module can connect the AI coding agents detected in the project (Claude Code, Cursor, Copilot...) to the maz-ui [MCP server](./mcp.md), which gives them the docs and rules of the installed maz-ui (opt-in with `agents: { mcp: true }`). See [AI Agents](#ai-agents).

Check out the documentation of [@maz-ui/mcp](./mcp.md)

:::

## Why Choose Maz-UI for Nuxt?

- **Zero Configuration** - Works out of the box with sensible defaults
- **Advanced Theming** - Built-in dark mode, custom themes, and CSS variables
- **Auto-Import Everything** - Components, composables, and directives automatically available
- **Performance Optimized** - Tree-shaking, lazy loading, SSR-friendly CSS injection, and [the CSS in the HTML](#css-in-the-html) for a faster first visit
- **Developer Experience** - TypeScript support, DevTools integration, and IntelliSense
- **Production Ready** - SSR/SSG support with client-side hydration

## Installation

<NpmBadge package="@maz-ui/nuxt" />

::: code-group

```bash [pnpm]
pnpm add @maz-ui/nuxt
```

```bash [npm]
npm install @maz-ui/nuxt
```

```bash [yarn]
yarn add @maz-ui/nuxt
```

```bash [nuxt]
pnpx nuxt@latest module add @maz-ui/nuxt
```

:::

Add the module to your `nuxt.config.ts`:

```ts
export default defineNuxtConfig({
  modules: ['@maz-ui/nuxt']
})
```

That's it! 🎉 All components and composables are now auto-imported and ready to use.

## Quick Start

### Instant Usage

No imports needed - everything is auto-imported:

```vue
<script setup>
// Composables are auto-imported
const { start, stop, pause, resume, remainingTime } = useTimer({
  timeout: 4000,
  callback: () => console.log('Timeout end')
})
const { toggleDarkMode, isDark } = useTheme()
</script>

<template>
  <div class="bg-surface p-8 text-foreground">
    <!-- Components are auto-imported, icons are used by name -->
    <MazBtn color="primary" start-icon="clock" @click="start">
      Start timer ({{ remainingTime }}ms)
    </MazBtn>

    <!-- Directives work globally -->
    <MazBtn @click="toggleDarkMode">
      Toggle dark mode ({{ isDark ? '🌙' : '☀️' }})
    </MazBtn>
  </div>
</template>
```

## Configuration

### Minimal Setup

For most use cases, no configuration is needed:

```ts
export default defineNuxtConfig({
  modules: ['@maz-ui/nuxt']
  // That's it! 🎉
})
```

### Advanced Configuration

Customize everything to your needs:

```ts
export default defineNuxtConfig({
  modules: ['@maz-ui/nuxt'],
  mazUi: {
    // General Settings
    general: {
      autoImportPrefix: 'Maz', // useMazToast instead of useToast
      defaultMazIconPath: '/icons', // Default path for <MazIcon />
      devtools: true, // Enable DevTools integration
      preventIosInputZoom: true, // No zoom on focused fields on iOS
    },

    // CSS & Styling
    css: {
      injectCss: true, // Auto-inject Maz-UI styles
      inline: true, // CSS of each page in its HTML: faster first visit of a public site
    },

    // Theming System
    theme: {
      preset: 'maz-ui', // 'maz-ui' | 'pristine' | 'ocean' | 'obsidian' | 'nova' | 'folio' | 'macos' | 'windows' | 'linux' | custom object
      strategy: 'runtime', // 'runtime' | 'buildtime'
      darkModeStrategy: 'class', // 'class' | 'media'
      darkClass: 'dark', // class on <html> when colorMode === 'dark' (default: 'dark')
      lightClass: 'light', // class on <html> when colorMode === 'light' (default: 'light')
      overrides: {
        colors: {
          light: { primary: 'oklch(0.65 0.19 254)' },
          dark: { primary: 'oklch(0.72 0.18 254)' }
        }
      },
      mode: 'both', // 'light' | 'dark' | 'both'
    },

    // Translations
    translations: {
      locale: 'fr',
      fallbackLocale: 'en',
      messages: {
        // override default messages or add new languages:
        // the path of a file that exports the messages (loaded when the locale is used)
        fr: '~/locales/maz-ui/fr.ts',
        // or the messages
        nl: { pagination: { navAriaLabel: 'Paginanavigatie' } },
      },
    },

    // Components
    components: {
      autoImport: true, // All components globally available
    },

    // Global component defaults (priority: instance prop > defaults[Component] > defaults.global > library default)
    defaults: {
      global: { roundedSize: 'lg' }, // cross-cutting (roundedSize, size)
      MazBtn: { roundedSize: 'full' }, // per-component, wins over global
      MazCard: { bordered: false, elevation: true },
    },

    // Country flags of MazSelectCountry and MazInputPhoneNumber: 'cdn' (default), 'local' (offline) or '/flags/{code}.svg'
    flags: 'local',

    // Icons by name (<MazIcon icon="x-mark" />), with the SVG of app/icons (default: true)
    icons: { prefix: 'app' },

    // Global options of useToast() and useDialog()
    toast: { position: 'top-right' },
    dialog: { acceptText: 'Yes' },

    // Composables (enabled by default)
    composables: {
      useFormValidator: true,
      useFreezeValue: true,
      useIdleTimeout: false,
      useInstanceUniqId: false,
      useMountComponent: false,
      useReadingTime: false,
      useStringMatching: false,
    },

    // Directives (not enabled by default)
    directives: {
      vTooltip: true,
      vLazyImg: true,
      vClickOutside: true,
      vFullscreenImg: true,
      vIntersect: true,
      vReveal: true,
      vZoomImg: true,
    },

    // AI coding agents (default: { rules: false, mcp: false }, true to enable everything)
    agents: { rules: true, mcp: true },
  }
})
```

## Complete Configuration Reference

### General Configuration

```ts
const general = {
  // Add prefix to all auto-imported composables
  autoImportPrefix: 'Maz', // only for composables, generates useMazToast, useMazTheme, etc.

  // Default icon path for <MazIcon icon="..." />
  defaultMazIconPath: '/icons',

  // Enable Nuxt DevTools integration
  devtools: true,

  // Stop iOS from zooming the page when a form field gets the focus (default: false)
  // Adds `maximum-scale=1` to the viewport on iOS only, see the preventIosInputZoom helper of @maz-ui/utils
  preventIosInputZoom: false,
}
```

### CSS Configuration

```ts
const css = {
  // Auto-inject Maz-UI base styles
  injectCss: true,

  // Inject `maz-ui/utilities.css`: the maz-ui utilities (text-title-1, rich-text, padded-container, flex-center...)
  // for projects WITHOUT Tailwind CSS. Keep it false with Tailwind and `maz-ui/tailwindcss/utilities.css`
  injectUtilities: false,

  // Remove from the CSS of maz-ui the rules of the components, plugins, directives and utilities the app does not use
  // (build only). false disables it, an object sets the options (content, entries, safelist, report)
  purge: true,

  // Put the styles of the components in the `components` cascade layer: your Tailwind classes win over them without `!`
  componentsLayer: false,

  // Put the CSS of each page in its HTML, for a faster first visit of a public site (build only), see below
  inline: false,
}
```

`css.purge` adds [`@maz-ui/vite-plugin`](./vite-plugin.md) at build time, with the entries of the enabled `directives` of the module. On a Nuxt app of 2 pages (MazBtn, MazCard, MazBadge, LazyMazAccordion, MazInput, MazCheckbox, useToast and vTooltip, `nuxi generate`), the CSS files go from 122.3 kB (21.0 kB gzip) to 78.6 kB (14.8 kB gzip), which is -36%. The gain depends on your app. To keep components the purge cannot find (names built at runtime, dependencies), pass the options of the plugin:

```ts
css: {
  purge: {
    entries: ['MazDialog'],
    safelist: [/^rich-text/],
  },
}
```

#### CSS in the HTML

By default, a page links one small CSS file per component it uses, and the browser waits for all of them before it shows anything. With `css.inline`, the page contains this CSS and shows up as soon as its HTML is there:

```ts
export default defineNuxtConfig({
  modules: ['@maz-ui/nuxt'],
  mazUi: {
    css: { inline: true },
  },
})
```

On the home page of a public site (12 CSS files, simulated slow mobile), the first render goes from 1328 ms to 572 ms.

- **Use it for** a public site (landing page, docs, blog), where the first visit counts. An app behind a login gains little.
- **The cost**: the HTML of every page is heavier (about 25 kB compressed on that site), and its CSS is downloaded again with each full page load. The navigation inside the app does not download it again.
- **What is inlined**: the CSS files the page already links, those of your app included. Never the whole library.
- **Where**: the pages prerendered (`nuxi generate`) or rendered by the server. It brings nothing to a page with `ssr: false`, and it does nothing in dev.
- **With a strict Content Security Policy**: allow inline styles, with a nonce or `'unsafe-inline'` in `style-src`. The theme of maz-ui and Nuxt already need it. The module inlines the CSS before the server plugins of your app, so the ones that add a nonce to the `<style>` tags cover it.

### Icons

```ts
const icons = {
  // Folder of the SVG of the project (default: `<srcDir>/icons`, `app/icons` with Nuxt 4)
  dir: 'app/icons',
  // Prefix of their names: `app/icons/hero.svg` is `app:hero`
  prefix: 'app',
  // Names built at runtime, that the module can not find in the code
  safelist: ['flag-fr', 'flag-de'],
  // Sets of @maz-ui/icons by name: 'icons', 'flags', 'flags-square', 'logos', or false for none (default: true, every set)
  defaultIcons: ['icons', 'logos'],
  // `icon` only accepts the known names, URLs and raw SVG: a typo is a type error (default: false)
  strict: false,
  // Dependencies whose code uses names, scanned like the code of the app (default: [])
  scan: { packages: ['@acme/ui-kit'] },
}
// icons: false disables the icons by name
```

Every icon of [@maz-ui/icons](./icons/index.md) (find them in the [icon set](./icons/icon-set.md)) and every SVG of `app/icons` is available by name, in every icon prop:

```vue
<template>
  <MazIcon icon="x-mark" />
  <MazBtn start-icon="moon">
    Dark mode
  </MazBtn>
  <MazSvg icon="app:hero" />
</template>
```

Only the icons of each page are bundled, and they are in the HTML of the server. The types of the names are generated in `.nuxt/types/maz-icons.d.ts`: nothing to commit. See [Icons by name](./vite-plugin.md#icons-by-name) for the names the module finds.

A dependency whose code uses names (the design system of your company) goes in `scan.packages`, else it renders the fallback icon. Nothing else to set up: the module scans it on the client and on the server.

```ts
export default defineNuxtConfig({
  modules: ['@maz-ui/nuxt'],
  mazUi: {
    icons: { scan: { packages: ['@acme/ui-kit'] } },
  },
})
```

See [A library whose names the app resolves](./icons/by-name.md#a-library-whose-names-the-app-resolves) for the details.

### Theme System

The most powerful theming system for Nuxt applications:

```ts
const theme = {
  // Use predefined presets or create custom ones
  preset: 'maz-ui', // 'mazUi' | 'dark' | 'ocean' | CustomThemeObject

  // Override specific parts of the theme
  overrides: {
    colors: {
      light: {
        primary: 'oklch(0.6 0.18 254)',
        secondary: 'oklch(0.96 0.01 254)',
        surface: 'oklch(1 0 0)',
        foreground: 'oklch(0.16 0.02 254)',
      },
      dark: {
        primary: 'oklch(0.72 0.18 254)',
        secondary: 'oklch(0.22 0.02 254)',
        surface: 'oklch(0.16 0.02 254)',
        foreground: 'oklch(0.96 0.005 254)',
      }
    },
    // Override other theme properties...
  },

  // Supported color modes to use
  mode: 'both', // 'light' | 'dark' | 'both'

  // Initial color mode to use (only if mode is 'both')
  colorMode: 'auto', // 'light' | 'dark' | 'auto'

  // CSS generation strategy
  strategy: 'runtime', // 'runtime' (recommended) | 'buildtime'

  // Dark mode handling
  darkModeStrategy: 'class', // 'class' | 'media'

  // Class added to <html> when colorMode === 'dark' (default: 'dark')
  darkClass: 'dark',

  // Class added to <html> when colorMode === 'light' (default: 'light')
  // Mirror of darkClass: used to force `color-scheme: only light`.
  lightClass: 'light',

  // Persist the active preset name in the `maz-preset` cookie so the
  // user's last-used theme is restored on reload. Default: true.
  persistPreset: true,

  // Named presets the app loads by name (updateTheme('ocean')...): only these
  // ones are in the build, with `preset` when it is a name. Default: every preset.
  presets: ['ocean'],
}
```

Each named preset is a chunk loaded on demand, never prefetched by the pages. `presets` removes the other ones from the build: `[]` keeps none, for an app that only uses preset objects, and loading another preset by name throws an error. See [Presets in the build](/ecosystem/themes#presets-in-the-build).

The server renders the theme of the user: the preset and the color mode come from the `maz-color-mode` and `maz-preset` cookies, and the system preference from the `Sec-CH-Prefers-Color-Scheme` client hint (or the cookie of the previous visit). A blocking script applies the choice of the user, else the `colorMode` option, before the first paint (in `auto`, the live system preference). See the [persistence of the user preferences](/ecosystem/themes#persistence-of-the-user-preferences).

### Language of the app

The `translations.locale` option is the language of the first render. When the language depends on the page or on the user (`@nuxtjs/i18n`), set it in `app.vue`, and **await it**:

```vue
<script setup lang="ts">
const { locale } = useI18n()
const { setLocale } = useTranslations()

await setLocale(locale.value)

watch(locale, newLocale => setLocale(newLocale))
</script>

<template>
  <NuxtPage />
</template>
```

A language other than English is loaded on demand. Without `await`, the server does not wait for it: the page is rendered in the previous language, its texts change in the browser, and the hydration can fail.

The codes of your locales must be the ones of maz-ui (`en`, `fr`, `zh-CN`...): map them if they differ (`fr-FR` to `fr`). See [Translations](./translations.md).

### Global Component Defaults

Set default prop values once for every component. Resolution priority, per prop: instance prop > `defaults[Component]` > `defaults.global` > library default. A global default never overrides a prop set on the instance.

```ts
const defaults = {
  // Cross-cutting tokens applied to every component that exposes them
  global: {
    roundedSize: 'lg', // 'none' | 'sm' | 'md' | 'lg' | 'xl' | 'full'
    size: 'sm', // 'mini' | 'xs' | 'sm' | 'md' | 'lg' | 'xl'
  },
  // Per-component defaults, strongly typed as Partial<ComponentNameProps>, win over `global`
  MazBtn: { roundedSize: 'full' },
  MazCard: { bordered: false, elevation: true },
  MazContainer: { bordered: false },
}
```

See the [Global component defaults guide](/guide/global-defaults) for the full list of globalizable props.

### Country Flags

Source of the flags of `MazSelectCountry` and `MazInputPhoneNumber`. A `flag-src` set on a component wins.

```ts
export default defineNuxtConfig({
  mazUi: {
    // 'cdn' (default): flagcdn.com
    // 'local': flags of @maz-ui/icons, one chunk per flag loaded when visible, no request to a third party
    // '/flags/{code}.svg': your own files ({CODE} for uppercase codes)
    flags: 'local',
  },
})
```

Nothing is added to your build unless `flags` is `'local'`. See [MazSelectCountry](/components/maz-select-country#flags-source) for the details (Content Security Policy, PWA precache).

### External links (Tauri, Electron)

Opens the links of the components outside of the WebView. The option is the path of a file whose default export is `(href: string, event: MouseEvent) => void`.

```ts
export default defineNuxtConfig({
  mazUi: {
    openExternal: '~/utils/open-external',
  },
})
```

Nothing is added to your build unless it is set. See [Desktop apps](/guide/desktop-apps).

## Theme Strategies Explained

### Runtime (Recommended)

The full theme CSS is generated and injected synchronously on first paint:

- **No FOUC** - The full stylesheet is rendered in the document head before the first paint
- **SSR-friendly** - On Nuxt SSR, the CSS is inlined via `useHead` during server rendering and re-used on the client
- **Dynamic** - `useTheme().updateTheme(...)` re-injects the new CSS on the fly

```ts
export default defineNuxtConfig({
  mazUi: {
    theme: {
      strategy: 'runtime' // Recommended for most use cases
    }
  }
})
```

### Buildtime

Build-time CSS generation strategy:

- **No runtime injection** - CSS is generated at build time and must be included manually
- **Consumer responsibility** - You must handle CSS inclusion in your build process and HTML
- **Optimal performance** - No client-side CSS generation overhead
- **Static themes only** - Best for applications without dynamic theme switching

```ts
export default defineNuxtConfig({
  mazUi: {
    theme: {
      strategy: 'buildtime' // For static sites with predefined themes
    }
  }
})
```

### Components

```ts
const components = {
  // Auto-import all 50+ Maz-UI components
  autoImport: true,
}
```

**Available Components:**
`MazBtn`, `MazInput`, `MazSelect`, `MazDialog`, `MazToast`, `MazIcon`, `MazCard`, `MazTable`, `MazChart`, `MazCarousel`, `MazGallery`, and 50+ more!

### 🎪 Composables

All composables are auto-imported and ready to use:

```ts
const composables = {
  // 🎭 Toast, dialog and loading states
  useToast: true, // UI notifications
  useDialog: true, // Display modales without any implementation in template
  useWait: true, // Loading states

  // 🎨 Theming
  useTheme: true, // Theme management and dark mode

  // 🌐 Translations
  useTranslations: true, // Translation management

  // 📱 Responsive & Detection
  useWindowSize: true, // Reactive window dimensions
  useWindow: true, // The window and its listeners
  useWindowFocus: true, // Window focus state
  useMediaQuery: true, // Reactive CSS media query
  useReducedMotion: true, // prefers-reduced-motion
  useEventListener: true, // Listener removed on unmount
  useShortcut: true, // Platform aware shortcut (Cmd or Ctrl)
  useBreakpoints: true, // Responsive breakpoints
  useUserVisibility: true, // Page visibility detection
  useIdleTimeout: true, // User idle detection
  useWakeLock: true, // Keep the screen on

  // 🛠️ Utilities
  useTimer: true, // Timer and countdown
  useClipboard: true, // Copy to the clipboard
  useFormValidator: true, // Form validation
  useStringMatching: true, // String utilities
  useReadingTime: true, // Reading time calculation
  useDisplayNames: true, // Display localized names
  useSwipe: true, // Swipe gestures
  usePullToRefresh: true, // Pull to refresh gesture

  // 📜 Scroll & Visibility
  useScroll: true, // Scroll position, direction and edges
  useInfiniteScroll: true, // Load the next page at the end of a list
  useScrollLock: true, // Lock the scroll of the page
  useIntersectionObserver: true, // Element enters or leaves the viewport
  useResizeObserver: true, // Size of an element

  // 🔧 Advanced
  useFreezeValue: true, // Freeze reactive values
  useInjectStrict: true, // Strict dependency injection
  useInstanceUniqId: true, // Unique IDs generation
  useMountComponent: true, // Dynamic component mounting
}
```

### Toast, dialog and wait

`useToast`, `useDialog` and `useWait` are auto-imported, without plugin to enable. Their global options:

```ts
export default defineNuxtConfig({
  mazUi: {
    // Options of every toast: https://maz-ui.com/plugins/toast
    toast: {
      position: 'bottom-right',
      timeout: 10_000,
    },
    // Options of every dialog: https://maz-ui.com/plugins/dialog
    dialog: {
      acceptText: 'Yes',
      rejectText: 'No',
    },
  },
})
```

### Motion

By default, the components follow the `prefers-reduced-motion` preference of the user: under reduced motion, they stop their animations. The animations of your app are not touched. The server renders the classes of the option in `<html>`: no animation plays before the hydration.

```ts
export default defineNuxtConfig({
  mazUi: {
    // 'auto' (default) follows the preference, 'reduced' and 'full' force it
    motion: 'reduced',
  },
})
```

`motion: { scope: 'page' }` also stops the animations of the whole page under reduced motion.

### Density

`density: 'compact'` makes the controls (buttons, fields, segmented, menus...) about 14% shorter: a `md` control goes from 42px to 36px. It is `'default'` unless you set it. The server renders the class `m-density-compact` in `<html>`: no layout shift at the hydration. See [Density](./themes.md#density).

```ts
export default defineNuxtConfig({
  mazUi: {
    density: 'compact',
  },
})
```

### Directives

Powerful Vue directives for enhanced functionality:

```ts
const directives = {
  // Image directives
  vLazyImg: { threshold: 0.1 }, // Lazy loading with intersection observer
  vZoomImg: true, // Click to zoom images
  vFullscreenImg: true, // Fullscreen image viewer

  // Interaction directives
  vTooltip: { position: 'top' }, // Flexible tooltips
  vClickOutside: true, // Detect outside clicks
  vIntersect: true, // Run a function when an element enters or leaves the viewport
  vReveal: true, // Reveal an element when it enters the screen
}
```

### AI Agents

Connect your AI coding agents (Claude Code, Cursor, GitHub Copilot, Codex, Windsurf...) to maz-ui, version-matched with the installed maz-ui, so they use its components, composables, icons, helpers and theme tokens instead of re-implementing them:

```ts
const agents = {
  // Register the maz-ui MCP server in .mcp.json, .cursor/mcp.json, .vscode/mcp.json (default: false)
  // Its instructions give the maz-ui rules to the agents
  mcp: true,
  // Also write the rules in .claude/rules/maz-ui.md and in AGENTS.md, for agents without MCP (default: false)
  rules: false,
  // 'claude' | 'agents-md' | 'cursor' | 'vscode' (default: the detected agents)
  targets: ['claude', 'agents-md'],
  // Folder where the files are written, relative to the Nuxt app (default: the root of the workspace)
  dir: '../..',
}
// agents: true enables mcp and rules, agents: false disables everything
```

In a monorepo, the files are written at the **root of the workspace** (`workspaceDir` of Nuxt), where your agents start, not in the Nuxt app: a single `.mcp.json` serves every app. Set `dir` to choose another folder.

The module runs in development only (never in CI nor in tests), only for the agents it detects in the project (`.claude/`, `CLAUDE.md`, `.mcp.json`, `.cursor/`, `.vscode/mcp.json`, `.github/copilot-instructions.md`, `AGENTS.md`, `.codex/`, `.windsurf/`...), and keeps the files up to date when you upgrade maz-ui:

- `.mcp.json`, `.cursor/mcp.json`, `.vscode/mcp.json`: a `maz-ui` server entry, added only when no maz-ui MCP server is already registered
- with `rules: true`, `.claude/rules/maz-ui.md`: a Claude Code rule (skipped when Claude reads `AGENTS.md`, i.e. without `CLAUDE.md`)
- with `rules: true`, `AGENTS.md`: a section delimited by `<!-- BEGIN:maz-ui -->` and `<!-- END:maz-ui -->`, read by Codex, Cursor, Copilot, Windsurf...

It never overwrites a file it does not own: your `CLAUDE.md`, your own rules and the other MCP servers are left untouched, and an existing `maz-ui` server entry (for example pinned to a version) is kept as is. Commit the generated files to share them with your team (check that `.claude/` is not in your `.gitignore`). See the [AI agents guide](../guide/ai-agents.md) for details.

## Advanced Theming

### Custom Theme Creation

```ts
import { definePreset } from '@maz-ui/themes'

export const customTheme = definePreset({
  base: 'maz-ui',
  overrides: {
    name: 'custom',
    foundation: {
      'base-font-size': '14px',
      'font-family': `Manrope, sans-serif, system-ui, -apple-system`,
      'space': '0.25rem',
      'border-width': '0.0625rem',
    },
    scales: {
      rounded: { md: '0.7rem' },
    },
    colors: {
      light: {
        primary: 'oklch(0.65 0.27 5)', // Custom pink
        secondary: 'oklch(0.96 0.01 5)',
        surface: 'oklch(1 0 0)',
        foreground: 'oklch(0.16 0.02 254)',
        muted: 'oklch(0.6 0.01 254)',
        accent: 'oklch(0.7 0.05 5)',
        destructive: 'oklch(0.6 0.22 27)',
        divider: 'oklch(0.92 0.005 254)',
      },
      dark: {
        primary: 'oklch(0.75 0.22 5)',
        secondary: 'oklch(0.24 0.02 5)',
        surface: 'oklch(0.16 0.02 254)',
        foreground: 'oklch(0.96 0.005 254)',
        muted: 'oklch(0.6 0.01 254)',
        accent: 'oklch(0.3 0.04 5)',
        destructive: 'oklch(0.55 0.2 27)',
        divider: 'oklch(0.3 0.01 254)',
      }
    },
  },
})

export default defineNuxtConfig({
  modules: ['@maz-ui/nuxt'],
  mazUi: {
    theme: {
      preset: customTheme,
      strategy: 'runtime',
    }
  }
})
```

::: tip Subtree Overrides with MazUiProvider
You can use [`MazUiProvider`](../guide/maz-ui-provider.md) within a Nuxt app to override theme or translations in a specific subtree, while the module handles global defaults.
:::

## Troubleshooting

### Two versions of maz-ui

If the module warns `The app installs maz-ui X and @maz-ui/nuxt uses maz-ui Y`, your app and the module load two copies of `maz-ui`: the options of the module (`mazUi.general`, `mazUi.toast`...) may not apply to the components. Install the same version of `maz-ui` and `@maz-ui/nuxt`, they are released together:

```bash
npm install maz-ui@latest @maz-ui/nuxt@latest
```

See [Keep the packages on the same version](../guide/getting-started.md#keep-the-packages-on-the-same-version).

### Theme System Issues

If you encounter the error `"useTheme must be used within MazUi plugin or MazUiTheme plugin installation"`, ensure that:

1. **Enable useTheme composable** in your configuration:

```ts
export default defineNuxtConfig({
  mazUi: {
    composables: {
      useTheme: true,
    }
  }
})
```

2. **Theme system is not disabled**:

```ts
export default defineNuxtConfig({
  mazUi: {
    theme: {
      // theme config, not false
      preset: 'maz-ui'
    }
  }
})
```
