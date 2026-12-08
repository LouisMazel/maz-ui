---
title: MazIcon
description: A flexible icon component that accepts icon names, Vue components, raw SVG strings, URLs and data URIs.
---

# {{ $frontmatter.title }}

{{ $frontmatter.description }}

::: tip
Download the bundled [icons pack](#all-bundled-icons) or use [`@maz-ui/icons`](../ecosystem/icons/index.md) for the full set.
:::

## How it works

Pass an `icon` prop in any of the supported formats, the component detects what it received and renders accordingly:

| Input | Example | Use it for |
| --- | --- | --- |
| **Name** | `'star'`, `'app:logo'` | Every icon of `@maz-ui/icons` and the SVG of your project, with [`MazUi()`](../ecosystem/vite-plugin.md#icons-by-name) or [`@maz-ui/nuxt`](../ecosystem/nuxt.md#icons). Only the icons of each page are bundled. |
| **Vue component** | `import { MazStar } from '@maz-ui/icons/static/MazStar'` | Always-rendered icons that you also want available as a standalone component (`<MazStar />`). |
| **Raw SVG string** | `import { MazStar } from '@maz-ui/icons/raw/MazStar'` | Without the plugin: the lightest format, no Vue component overhead. |
| **URL or `data:` URI** | `'/icons/star.svg'`, `'data:image/svg+xml,…'` | SVGs hosted in your `public/` folder or external CDN, fetched and cached on demand. An SVG `data:` URI is decoded, without request. |

```vue
<script setup>
import MazIcon from 'maz-ui/components/MazIcon'
import { MazStar } from '@maz-ui/icons/raw/MazStar'
</script>

<template>
  <MazIcon icon="star" />
  <MazIcon :icon="MazStar" />
  <MazIcon icon="/icons/star.svg" />
  <MazIcon icon="<svg viewBox='0 0 24 24'><path d='M0 0h24v24H0z'/></svg>" />
</template>
```

## Examples

### By name (recommended)

With [`MazUi()`](../ecosystem/vite-plugin.md#icons-by-name) of `@maz-ui/vite-plugin` (included in `@maz-ui/nuxt`): no import, only the icons of each page are bundled, and they are in the HTML of the server.

<ComponentDemo>

  <div class="maz:flex maz:gap-2 maz:items-center">
    <MazIcon icon="star" />
    <MazIcon :icon="isFavorite ? 'heart' : 'star'" />
    <MazBtn size="sm" @click="isFavorite = !isFavorite">
      Toggle
    </MazBtn>
  </div>

  <template #code>

```vue
<script lang="ts" setup>
  const isFavorite = ref(false)
</script>

<template>
  <MazIcon icon="star" />
  <MazIcon :icon="isFavorite ? 'heart' : 'star'" />
</template>
```

  </template>
</ComponentDemo>

A name the plugin can not find in the code (built at runtime) goes in its [`safelist`](../ecosystem/vite-plugin.md#options).

### Raw SVG

<ComponentDemo>

  <MazIcon :icon="icons.MazStar" />

  <template #code>

```vue
<script lang="ts" setup>
  import { MazStar } from '@maz-ui/icons/raw/MazStar'
</script>

<template>
  <MazIcon :icon="MazStar" />
</template>
```

  </template>
</ComponentDemo>

### URL (fetched at runtime)

Place your SVG file in your `public/` folder, then point `icon` to its path. The component caches the fetched payload and shares it across instances. The file can start with an XML prolog, a doctype or comments, as exported by design tools.

<ComponentDemo>

  <MazIcon icon="/academic-cap.svg" />

  <template #code>

```vue
<MazIcon icon="/academic-cap.svg" />
```

  </template>
</ComponentDemo>

### Vue component

<ComponentDemo>

  <MazIcon :icon="icons.MazStar" />

  <template #code>

```vue
<script lang="ts" setup>
  import { MazStar } from '@maz-ui/icons/static/MazStar'
</script>

<template>
  <MazIcon :icon="MazStar" />
</template>
```

  </template>
</ComponentDemo>

## Fallback

When the URL fetch fails or the name is unknown, an `error` event is emitted and `MazIcon` switches to the `fallback` prop (same shape as `icon`). If neither resolves, the bundled `MazQuestionMarkCircle` is rendered.

```vue
<MazIcon icon="/missing.svg" :fallback="MazStar" @error="onIconError" />
```

## Sizing

Without `size`, the icon takes the font size of its text (`1em`): size it with a text class (`text-xl`) or the `size` prop. The size classes (`size-6`, `w-6`) have no effect.

```vue
<MazIcon icon="star" class="text-xl" />
<MazIcon icon="star" size="1.5rem" />
```

### Predefined sizes (`'xs' | 'sm' | 'md' | 'lg' | 'xl'`)

<ComponentDemo>
  <div class="maz:flex maz:gap-2 maz:flex-wrap maz:items-center">
    <MazIcon v-for="size in ['xs', 'sm', 'md', 'lg', 'xl']" :key="size" :size="size" :icon="icons.MazStar" />
  </div>

  <template #code>

```vue
<script lang="ts" setup>
  import { MazStar } from '@maz-ui/icons/raw/MazStar'
</script>

<template>
  <MazIcon v-for="size in ['xs', 'sm', 'md', 'lg', 'xl']" :key="size" :size="size" :icon="MazStar" />
</template>
```

  </template>
</ComponentDemo>

### Custom size (any CSS length)

Allowed units: `px`, `em`, `rem`, `%`, `vw`, `vh`, `cm`, `mm`, `in`, `pt`, `pc`, `ex`.

<ComponentDemo>
  <div class="maz:flex maz:gap-2 maz:flex-wrap maz:items-center">
    <MazIcon size="0.5em" :icon="icons.MazStar" />
    <MazIcon size="1em" :icon="icons.MazStar" />
    <MazIcon size="24px" :icon="icons.MazStar" />
    <MazIcon size="4rem" :icon="icons.MazStar" />
    <MazIcon size="8rem" :icon="icons.MazStar" />
  </div>

  <template #code>

```vue
<MazIcon size="0.5em" :icon="MazStar" />
<MazIcon size="1em" :icon="MazStar" />
<MazIcon size="24px" :icon="MazStar" />
<MazIcon size="4rem" :icon="MazStar" />
<MazIcon size="8rem" :icon="MazStar" />
```

  </template>
</ComponentDemo>

## Animated icons

With `animated`, a few icons mime their meaning on hover (or keyboard focus) of the icon or of its closest interactive parent (button, link, menu item...): the bell rings, the trash lifts, the cog turns, the paper airplane takes off, the arrows nudge, the heart beats.

<ComponentDemo>
  <div class="maz:flex maz:flex-wrap maz:items-center maz:gap-4">
    <button v-for="name in ['bell', 'trash', 'cog-6-tooth', 'paper-airplane', 'arrow-right', 'heart']" :key="name" type="button" class="maz:flex maz:items-center maz:gap-2 maz:rounded-lg maz:border maz:border-divider maz:px-4 maz:py-2" :aria-label="name">
      <MazIcon :icon="name" animated size="lg" />
    </button>
  </div>

<template #code>

```vue
<template>
  <button type="button" aria-label="Notifications">
    <MazIcon icon="bell" animated />
  </button>
  <MazBtn>
    <MazIcon icon="paper-airplane" animated />
    Send
  </MazBtn>
  <MazIcon :icon="MazStar" animated animation="beat" />
</template>
```

</template>
</ComponentDemo>

The animation is chosen from the name of the icon: `bell` and `bell-alert` (`ring`), `trash` (`lift`), `cog`, `cog-6-tooth` and `cog-8-tooth` (`spin`), `paper-airplane` (`takeoff`), `arrow-*` (`nudge`, toward the direction of the arrow) and `heart` (`beat`). Use `animation` (`'ring' | 'spin' | 'lift' | 'nudge' | 'beat' | 'takeoff'`) for any other icon, or an icon that has no name (a component, an URL, a raw SVG). The whole icon moves: the animation only uses `transform` and `opacity`.

The animation plays once, only on devices that can hover (and on keyboard focus), and is off with `prefers-reduced-motion: reduce` (or the `motion` option of `MazUi`). Icons stay decorative: the animation does not change what is announced.

## Accessibility

By default `MazIcon` is rendered as decorative (`aria-hidden="true"`, no `role`). Provide an `aria-label` (either on `<MazIcon>` or in `svgAttributes`) to expose it to assistive tech: `role="img"` is set automatically and `aria-hidden` is dropped.

```vue
<MazIcon :icon="MazStar" aria-label="Favorite" />
```

## RTL flipping

Set `flip-icon-for-rtl` on directional icons (chevrons, arrows). The icon is mirrored horizontally when the document direction is `rtl` and rendered unchanged otherwise.

```vue
<MazIcon :icon="MazChevronRight" flip-icon-for-rtl />
```

## Custom SVG attributes

Inject extra attributes onto the rendered `<svg>` (or onto the inlined raw SVG) via `svg-attributes`:

```vue
<MazIcon :icon="MazStar" :svg-attributes="{ 'data-testid': 'star', fill: 'currentColor' }" />
```

## SSR

Names, components, raw SVG strings and SVG `data:` URIs (e.g. a small `?url` import inlined by Vite) are always part of the server HTML, without any request.

The server never waits for the network to render a URL icon:

- once the server has the SVG in its cache, it inlines it;
- otherwise, it renders an empty placeholder reserving the icon box and fetches the SVG in the background for the next renders. The client loads the icon in the placeholder.

A relative URL (`/icons/star.svg`, from your `public/` directory) can only be fetched by the server with an absolute base URL, see below.

## Base URL for relative URLs

Prefix every relative URL icon by providing a base URL via Vue's `provide`. An absolute base also lets the server fetch them:

```ts
import { createApp } from 'vue'

const app = createApp(App)
app.provide('mazIconPath', 'https://cdn.your-app.com')
```

In Nuxt, set `mazUi.general.defaultMazIconPath` in `nuxt.config` and `@maz-ui/nuxt` wires the provide for you.

Every URL starting with `/` is relative to it: with `'/icons'`, `/star.svg` is `/icons/star.svg`, and `/icons/star.svg` stays `/icons/star.svg`. For a file outside of it, pass a full URL, or import the SVG (`logo.svg?raw`).

## Forwarding `MazIconProps` from a consumer

Most icon-aware components in maz-ui (`MazBtn`, `MazInput`, `MazLink`, `MazContainer`, `MazDropdown`) accept a flexible icon prop on their `startIcon`, `endIcon`, `icon` or `dropdownIcon` slots. You can pass either a bare value (the same shape as `MazIcon`'s `icon` prop) or a full `MazIconProps` object when you need fine-grained control:

```html
<!-- bare value: common case -->
<MazBtn start-icon="star" />
<MazBtn :start-icon="MazStar" />
<MazBtn start-icon="/icons/star.svg" />

<!-- full props object: override size, set a title, flip for RTL, etc. -->
<MazBtn
  :start-icon="{
    icon: MazStar,
    size: 'xl',
    title: 'Favorite',
    flipIconForRtl: true,
  }"
/>
```

The consuming component still derives sensible defaults (e.g. icon size from the button's `size` prop), and the values you set in the props object override those defaults.

## All bundled icons

This pack is the Heroicons set plus a few additions specific to maz-ui.

<div class="vp-raw">
<MazBtn download href="/icons/_icons.zip" end-icon="/arrow-down-tray.svg">
  Download pack
</MazBtn>
</div>

Source: [Heroicons](https://heroicons.com/), see also the [icon set page](./../ecosystem/icons/icon-set.md).

<div class="vp-raw flex items-start flex-wrap gap-05">
  <div v-for="({ component, name }, i) in iconsList" :key="i" class="flex flex-col flex-center maz:p-2 maz:rounded-md maz:border">
    <MazIcon :icon="component" size="lg" />
    <span style="font-size: 11px;">
      {{ name }}
    </span>
  </div>
</div>

<script setup lang="ts">
  import * as icons from '@maz-ui/icons'
  import { ref } from 'vue'

  const isFavorite = ref(false)

  const iconsList = Object.entries(icons).map(([key, value]) => ({
    name: key,
    component: value,
  }))
</script>

<!--@include: ./../../.vitepress/generated-docs/maz-icon.doc.md-->
