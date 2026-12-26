---
title: MazInput
description: MazInput is a standalone component that replaces the standard html input text with a beautiful design system. Many options like colors, sizes, disabled, loading, error, warning, valid states, error messages and icons are included.
---

# {{ $frontmatter.title }}

{{ $frontmatter.description }}

<!--@include: ./../../.vitepress/mixins/getting-started.md-->

::: tip Compact density
The `density: 'compact'` option makes every size about 14% shorter. See [Density](./../ecosystem/themes.md#density).
:::

## Basic usage

<ComponentDemo>
  <MazInput v-model="inputValue" label="Label" name="firstname" />

<template #code>

```vue
<script setup>
import MazInput from 'maz-ui/components/MazInput'
import { ref } from 'vue'

const inputValue = ref()
</script>

<template>
  <MazInput
    v-model="inputValue"
    label="Label"
    autocomplete="off"
  />
</template>
```

  </template>
</ComponentDemo>

## Top label

<ComponentDemo>
  <MazInput v-model="inputValue" top-label="Top label" placeholder="Placeholder" autocomplete="off" />

<template #code>

```html
<MazInput v-model="inputValue" top-label="Top label" placeholder="Placeholder" />
```

  </template>
</ComponentDemo>

## Assistive text

<ComponentDemo>
  <MazInput v-model="inputValue" top-label="Top label" assistive-text="Assistive text" placeholder="Placeholder" />
  <br />
  <br />
  <MazInput v-model="inputValue" error top-label="Top label" assistive-text="Assistive text" placeholder="Placeholder" />

<template #code>

```html
<MazInput v-model="inputValue" top-label="Top label" assistive-text="Assistive text" placeholder="Placeholder" />
```

  </template>
</ComponentDemo>

## Clearable

Add `clearable` to show a button that empties the field once it has a value. It emits `clear`.

<ComponentDemo>
  <MazInput v-model="clearableValue" label="Search" clearable autocomplete="off" />

<template #code>

```html
<MazInput v-model="value" label="Search" clearable @clear="onClear" />
```

  </template>
</ComponentDemo>

## Password

<ComponentDemo>
  <form>
    <MazInput v-model="passwordValue" label="Label" type="password" name="password" autocomplete="nope" />
  </form>

<template #code>

```html
<MazInput v-model="passwordValue" label="Label" type="password" />
```

  </template>
</ComponentDemo>

## Placeholder

<ComponentDemo>
  <MazInput v-model="inputValue" placeholder="placeholder" autocomplete="off" />

<template #code>

```html
<MazInput v-model="inputValue" placeholder="placeholder" />
```

  </template>
</ComponentDemo>

## Required

<ComponentDemo>
  <MazInput v-model="inputValue" label="label required" required autocomplete="off" />

<template #code>

```html
<MazInput v-model="inputValue" label="label required" required />
```

  </template>
</ComponentDemo>

## Disabled

<ComponentDemo>
  <MazInput v-model="inputValue" label="label disabled" disabled autocomplete="off" />

<template #code>

```html
<MazInput v-model="inputValue" label="label disabled" disabled />
```

  </template>
</ComponentDemo>

## Hint

> Will replace the label, useful to display short message

<ComponentDemo>
  <MazInput v-model="defaultInputValue" label="label hint" hint="An error occured" error autocomplete="off" />

<template #code>

```html
<MazInput v-model="defaultInputValue" label="label hint" hint="An error occured" error />
```

  </template>
</ComponentDemo>

## Icons

<div class="vp-raw">
<MazInput
  v-model="inputValue"
  label="label icons"
  start-icon="/banknotes.svg"
  end-icon="/user.svg"
  autocomplete="off"
/>
</div>

### Use icon name

With [`MazUi()`](./../ecosystem/vite-plugin.md#icons-by-name) of `@maz-ui/vite-plugin` (included in `@maz-ui/nuxt`), every icon of [@maz-ui/icons](./../ecosystem/icons/index.md) is available by name, without import:

```html
<MazInput v-model="inputValue" label="label icons" start-icon="banknotes" end-icon="user" />
```

### Use icon path

::: details View code

A path renders the SVG file of your `public/` folder with [MazIcon](./maz-icon.md), which fetches it.

```html
<MazInput v-model="inputValue" label="label icons" start-icon="/banknotes.svg" end-icon="/user.svg" />
```

:::

### Use your own SVG icons

::: details View code

```html
<MazInput v-model="inputValue" label="label icons">
  <template #start-icon>
    <svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M2.25 18.75C7.71719 18.75 13.0136 19.4812 18.0468 20.8512C18.7738 21.0491 19.5 20.5086 19.5 19.7551V18.75M3.75 4.5V5.25C3.75 5.66421 3.41421 6 3 6H2.25M2.25 6V5.625C2.25 5.00368 2.75368 4.5 3.375 4.5H20.25M2.25 6V15M20.25 4.5V5.25C20.25 5.66421 20.5858 6 21 6H21.75M20.25 4.5H20.625C21.2463 4.5 21.75 5.00368 21.75 5.625V15.375C21.75 15.9963 21.2463 16.5 20.625 16.5H20.25M21.75 15H21C20.5858 15 20.25 15.3358 20.25 15.75V16.5M20.25 16.5H3.75M3.75 16.5H3.375C2.75368 16.5 2.25 15.9963 2.25 15.375V15M3.75 16.5V15.75C3.75 15.3358 3.41421 15 3 15H2.25M15 10.5C15 12.1569 13.6569 13.5 12 13.5C10.3431 13.5 9 12.1569 9 10.5C9 8.84315 10.3431 7.5 12 7.5C13.6569 7.5 15 8.84315 15 10.5ZM18 10.5H18.0075V10.5075H18V10.5ZM6 10.5H6.0075V10.5075H6V10.5Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>
  </template>
  <template #end-icon>
    <svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M15.75 6C15.75 8.07107 14.071 9.75 12 9.75C9.9289 9.75 8.24996 8.07107 8.24996 6C8.24996 3.92893 9.9289 2.25 12 2.25C14.071 2.25 15.75 3.92893 15.75 6Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M4.5011 20.1182C4.5714 16.0369 7.90184 12.75 12 12.75C16.0982 12.75 19.4287 16.0371 19.4988 20.1185C17.216 21.166 14.6764 21.75 12.0003 21.75C9.32396 21.75 6.78406 21.1659 4.5011 20.1182Z"
        stroke="currentColor"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>
  </template>
</MazInput>
```

:::

### Use [@maz-ui/vite-svg-loader](./../ecosystem/vite-svg-loader.md)

::: details View code

```vue
<script lang="ts" setup>
import MazBanknotes from '@maz-ui/icons/svg/banknotes.svg?component'
import MazUser from '@maz-ui/icons/svg/user.svg?component'
import MazInput from 'maz-ui/components/MazInput'
import { ref } from 'vue'

const inputValue = ref('value')
</script>

<template>
  <MazInput
    v-model="inputValue"
    label="label icons"
    :start-icon="MazBanknotes"
    :end-icon="MazUser"
  />
</template>
```

:::

### Pass a full `MazIconProps` object

`startIcon` and `endIcon` also accept a full `MazIconProps` object — pass the same shape `<MazIcon>` accepts to override the size, set a `<title>` for screen readers, attach `svgAttributes`, etc.

::: details View code

```vue
<script lang="ts" setup>
import MazInput from 'maz-ui/components/MazInput'
import { MazBanknotes } from '@maz-ui/icons/raw/MazBanknotes'
import { ref } from 'vue'

const inputValue = ref('value')
</script>

<template>
  <MazInput
    v-model="inputValue"
    label="amount"
    :start-icon="{
      icon: MazBanknotes,
      size: 'lg',
      title: 'Amount in USD',
    }"
  />
</template>
```

:::

## Auto focus

> Will focus automatically the component

<ComponentDemo>
  <MazInput
    v-model="inputValue"
    label="label auto-focus"
    autocomplete="off"
  />

<template #code>

```html
<MazInput v-model="inputValue" label="label auto-focus" auto-focus />
```

  </template>
</ComponentDemo>

## Debounce

> The value emit by the input will be delayed, usefull for searching
>
> The attribute `debounce` is in milliseconds
>
> If the debounce is true, the default debounce delay is 500ms

<ComponentDemo>
  <MazInput v-model="inputValue" label="label debounce" :debounce="1000" autocomplete="off" />

  <p class="maz:mt-2">
    modelValue: {{ inputValue ?? 'null' }}
  </p>

<template #code>

```html
<MazInput v-model="inputValue" label="label debounce" :debounce="1000" />
```

  </template>
</ComponentDemo>

## Sizes

> Use the attribute `size` with a value in {{ sizes.join(', ') }}

A `mini` field has room for one line only: its `label` (or `hint`) is shown while the field is empty, then the value takes its place. With a `placeholder` too, the placeholder is shown on focus. A date or time field (`date`, `month`, `week`, `time`, `datetime-local`) never shows its `label` in `mini`: the browser always shows a format in it. To always show the label, use `top-label`.

The field grows around a slot content that does not fit inside its border: a `mini` button makes a `mini` field slightly higher.

<ComponentDemo>
  <div class="maz:flex maz:flex-col maz:gap-2 maz:items-start">
    <MazInput v-model="miniValue" size="mini" label="First name" placeholder="Ada" clearable autocomplete="off" />
    <MazInput v-model="miniValue" size="mini" top-label="First name" placeholder="Ada" autocomplete="off" />
  </div>

<template #code>

```html
<MazInput v-model="value" size="mini" label="First name" placeholder="Ada" clearable />
<MazInput v-model="value" size="mini" top-label="First name" placeholder="Ada" />
```

  </template>
</ComponentDemo>

<ComponentDemo>
  <div class="maz:flex maz:flex-col maz:gap-2 maz:items-start">
    <MazInput
      v-for="size in sizes"
      :key="size"
      v-model="inputValue"
      :label="['mini', 'xs'].includes(size) ? undefined : size"
      :placeholder="['mini', 'xs'].includes(size) ? size : undefined"
      :size="size"
      autocomplete="off"
    />
  </div>

<template #code>

```vue
<script setup lang="ts">
const sizes = ['mini', 'xs', 'sm', 'md', 'lg', 'xl']
</script>

<template>
  <MazInput
    v-for="size in sizes"
    :key="size"
    v-model="inputValue"
    :label="size"
    :size="size"
  />
</template>
```

  </template>
</ComponentDemo>

::: info Zoom on iOS
iOS zooms the page when a focused field has a font size below `16px` (most sizes with a `14px` `base-font-size`). This applies to every form field: `MazInput` and the components built on it, `MazTextarea`, `MazInputCode`... To prevent it without changing the design of the fields, enable the `general.preventIosInputZoom` option of [@maz-ui/nuxt](../ecosystem/nuxt.md), or call [preventIosInputZoom](../ecosystem/utils/prevent-ios-input-zoom.md) from `@maz-ui/utils` in a Vue app.
:::

## Colors

::: tip
Click on each input to show colors
:::

<ComponentDemo>
  <div class="maz:flex maz:flex-col maz:gap-2 maz:items-start">
    <MazInput
      v-for="name in colors"
      :key="name"
      v-model="inputValue"
      :label="name"
      :color="name"
      autocomplete="off"
    />
  </div>

<template #code>

```vue
<script setup>
const colors = ['primary', 'secondary', 'info', 'success', 'warning', 'destructive', 'accent', 'contrast', 'neutral']
</script>

<template>
  <MazInput
    v-for="name in colors"
    :key="name"
    v-model="inputValue"
    :label="name"
    :color="name"
  />
</template>
```

  </template>
</ComponentDemo>

## Rounded Size

Use the attribute `rounded-size` with a value in `'none' | 'sm' | 'md' | 'lg' | 'xl' | 'full'`

<ComponentDemo>
  <div class="maz:flex maz:flex-col maz:gap-2 maz:items-start">
    <MazInput rounded-size="none" placeholder="Rounded input" autocomplete="off" />
    <MazInput rounded-size="sm" placeholder="Rounded input" autocomplete="off" />
    <MazInput rounded-size="md" placeholder="Rounded input" autocomplete="off" />
    <MazInput rounded-size="lg" placeholder="Rounded input" autocomplete="off" />
    <MazInput rounded-size="xl" placeholder="Rounded input" autocomplete="off" />
    <MazInput rounded-size="full" placeholder="Rounded input" autocomplete="off" />
  </div>

<template #code>

```html
<MazInput rounded-size="none" placeholder="Rounded input" />
<MazInput rounded-size="sm" placeholder="Rounded input" />
<MazInput rounded-size="md" placeholder="Rounded input" />
<MazInput rounded-size="lg" placeholder="Rounded input" />
<MazInput rounded-size="xl" placeholder="Rounded input" />
<MazInput rounded-size="full" placeholder="Rounded input" />
```

  </template>
</ComponentDemo>

## State

With `error`, `warning` or `success`, the border and the assistive text take the color of the state. The field is also marked `aria-invalid` on error and linked to its assistive text with `aria-describedby`.

<ComponentDemo title="destructive">
  <MazInput v-model="inputValue" label="Label" error autocomplete="off" />

<template #code>

```html
<MazInput v-model="inputValue" label="Label" error />
```

  </template>
</ComponentDemo>

<br />
<br />

<ComponentDemo title="Warning">
  <MazInput v-model="inputValue" label="Label" warning autocomplete="off" />

<template #code>

```html
<MazInput v-model="inputValue" label="Label" warning />
```

  </template>
</ComponentDemo>

<br />
<br />

<ComponentDemo title="Success">
  <MazInput v-model="inputValue" label="Label" success autocomplete="off" />

<template #code>

```html
<MazInput v-model="inputValue" label="Label" success />
```

  </template>
</ComponentDemo>

<script setup lang="ts">
  import { ref, computed } from 'vue'
  const inputValue = ref()
  const clearableValue = ref('Maz UI')
  const motionValue = ref('')
  const motionValid = computed(() => motionValue.value.length >= 3)
  const passwordValue = ref()
  const defaultInputValue = ref('any value')

  const miniValue = ref('')
  const sizes = ['mini', 'xs', 'sm', 'md', 'lg', 'xl']

  const colors = [
    'primary',
    'secondary',
    'info',
    'success',
    'warning',
    'destructive',
    'accent',
    'contrast',
    'neutral',
  ]
</script>

## Label above the field

To show the `label` above every field of your app instead of floating inside it, set it once in the [global defaults](../guide/global-defaults.md):

```ts
app.use(MazUi, {
  defaults: { global: { topLabel: true } },
})
```

A `top-label` set on an instance still wins.

## Motion

- The floating label moves with the motion tokens.
- On `success`, a check is drawn at the end of the field.
- The clear button grows in when the field gets a value.
- When the assistive text changes (for example to an error message), the old text fades out and the new one rolls in.

Set `:animated="false"` to turn the check and these transitions off. Reduced motion is respected.

<ComponentDemo>
  <MazInput
    v-model="motionValue"
    label="Type 3 characters"
    :success="motionValid"
    :error="!!motionValue && !motionValid"
    :assistive-text="motionValid ? 'Looks good' : 'At least 3 characters'"
    autocomplete="off"
  />

<template #code>

```html
<MazInput
  v-model="value"
  label="Type 3 characters"
  :success="isValid"
  :error="!!value && !isValid"
  :assistive-text="isValid ? 'Looks good' : 'At least 3 characters'"
/>
```

  </template>
</ComponentDemo>

## Accessibility

The name read by screen readers is the first one set: `aria-labelledby`, `aria-label`, `label`, `top-label`, then `placeholder`. When the title of the field is already displayed next to it, set `aria-label` or `aria-labelledby`:

<ComponentDemo>
  <div class="maz:flex maz:items-center maz:justify-between maz:gap-4">
    <span id="input-project-name">Project name</span>
    <MazInput v-model="inputValue" aria-labelledby="input-project-name" autocomplete="off" />
  </div>

<template #code>

```html
<span id="project-name">Project name</span>
<MazInput v-model="inputValue" aria-labelledby="project-name" />

<MazInput v-model="search" aria-label="Search a project" />
```

  </template>
</ComponentDemo>

<!--@include: ./../../.vitepress/generated-docs/maz-input.doc.md-->