---
title: MazSelect - with "multiple" options
description: MazSelect is a standalone component that replaces the standard html input select with a beautiful design system. There are many options like multiple values, search text field, custom templates options, colors, sizes, disabled, loading, error, warning, valid states, error messages, and icons.
---

# {{ $frontmatter.title }}

{{ $frontmatter.description }}

<!--@include: ./../../.vitepress/mixins/getting-started.md-->

<!--@include: ./../../.vitepress/mixins/translated-component.md-->

## Basic usage

<ComponentDemo expanded>
  <MazSelect
    label="Select color"
    v-model="selectedValue"
    :options="['primary', 'secondary', 'info', 'success', 'destructive', 'warning', 'white', 'black', 'red', 'green', 'blue', 'yellow', 'purple', 'orange', 'pink', 'brown', 'gray']"
  />

  <br />
  <br />

selectedValue: {{ selectedValue }}

<template #code>

```vue
<script setup lang="ts">
import MazSelect from 'maz-ui/components/MazSelect'
import { ref } from 'vue'

const selectedValue = ref()
</script>

<template>
  <MazSelect
    v-model="selectedValue"
    label="Select color"
    :color="color"
    :options="['primary', 'secondary', 'info', 'success', 'destructive', 'warning']"
  />

  selectedValue: {{ selectedValue }}
</template>
```

  </template>
</ComponentDemo>

## Multiple

<ComponentDemo>
  <MazSelect
    v-model="selectedValues"
    :options="colors"
    label="Choose options"
    multiple
  />

  <br />
  <br />

selectedValues: {{ selectedValues }}

<template #code>

```html
<MazSelect v-model="selectedValues" :options="colors" label="Choose options" multiple />
```

</template>

</ComponentDemo>

## Clearable

Add `clearable` to show a button that empties the selection. The value becomes `undefined`, or `[]` with `multiple`.

<ComponentDemo>
  <MazSelect v-model="clearableValue" :options="colors" label="Color (optional)" clearable />

<template #code>

```html
<MazSelect v-model="value" :options="colors" label="Color (optional)" clearable />
```

</template>

</ComponentDemo>

## Search

Use `search` property to add a search input in the options list.

The search is a fuzzy search (the [fuzzySearch](./../ecosystem/utils/fuzzy-search.md) helper of `@maz-ui/utils`, loaded only with `search`): it finds the prefixes, the words in any order, the initials ("nwz" finds "New Zealand"), the typos ("Franse" finds "France"), whatever the accents and the case. It searches the label, the input value and the value of the options. While the list is open, a letter typed from the trigger or from an option goes into the search input. The best matches come first; with optgroups, the matched options keep the order of the list under their group.

::: tip
You can use your own template to replace the empty icon when no results are found

::: details View code

```html
<MazSelect>
  <template #no-results>
    <div class="p-4 text-center">No result</div>
  </template>
</MazSelect>
```

:::

::: info
`search-threshold` is the tolerance to typos: the minimal similarity (from 0 to 1) of a whole option with the query, for the options that do not contain it. `1` disables the typo tolerance, `0` matches any option (default `0.75`)

```html
<MazSelect :search-threshold="0.75" :options="[...]" />
```

:::

<ComponentDemo>
  <MazSelect label="Select color" v-model="selectedValue" :options="colors" search />

<template #code>

```html
<MazSelect v-model="selectedValue" label="Select color" :options="colors" search />
```

  </template>
</ComponentDemo>

### Custom search function

You can provide your own search function to customize the search behavior

<ComponentDemo>
  <MazSelect
    placeholder="Select color"
    v-model="selectedValue"
    :options="colors"
    search
    :search-function="customSearchFunction"
  />

<template #code>

```vue
<script lang="ts" setup>
import MazSelect from 'maz-ui/components/MazSelect'

const selectedValue = ref()

function customSearchFunction(query: string, options: typeof colors) {
  return options.filter(
    option => option.label.toLowerCase().includes(query.toLowerCase())
  )
}
</script>

<template>
  <MazSelect
    v-model="selectedValue"
    placeholder="Select color"
    :options="colors"
    search
    :search-function="customSearchFunction"
  />
</template>
```

</template>
</ComponentDemo>

## Opt Group

Group your options like a native optgroup

<ComponentDemo>
  <MazSelect
    v-model="optGroupValue"
    label="Select options"
    :options="optGroup"
    multiple
  />

<template #code>

```vue
<script setup lang="ts">
import { ref } from 'vue'
const selectedValue = ref()
const optGroup = [
  { label: 'Basic colors', options: ['primary', 'secondary', 'destructive'] },
  { label: 'Custom colors', options: [{ label: 'third', value: 'third' }] },
]
</script>

<template>
  <MazSelect
    v-model="optGroupValue"
    label="Select option"
    :options="optGroup"
    multiple
  />
</template>
```

  </template>
</ComponentDemo>

## Disabled

<ComponentDemo>
  <MazSelect
    label="Select color"
    v-model="selectedValue"
    :options="colors"
    disabled
  />

  <template #code>

```html
<MazSelect
  label="Select color"
  v-model="selectedValue"
  :options="colors"
  disabled
/>
```

  </template>
</ComponentDemo>

## Size

<ComponentDemo>
  <div class="maz:flex maz:flex-col maz:gap-2">
    <MazSelect
      v-for="size in sizes"
      :key="size"
      label="Select color"
      v-model="selectedValue"
      :options="colors"
      :size="size"
    />
  </div>

  <template #code>

```vue
<template>
  <MazSelect
    v-for="size in sizes"
    :key="size"
    label="Select color"
    v-model="selectedValue"
    :options="colors"
    :size="size"
  />
</template>

<script lang="ts" setup>
  import { ref } from 'vue'
  import { MazSelect, type MazSize } from 'maz-ui/components'

  const selectedValue = ref()

  const sizes: MazSize[] = ['mini', 'xs', 'sm', 'md', 'lg', 'xl']
</script>
```

  </template>
</ComponentDemo>

## Custom template options

Customize the options list with your own template

<ComponentDemo>
  <MazSelect
    label="Select color"
  v-model="selectedUser"
  :options="customTemplateOptions"
  v-slot="{ option, isSelected }"
  search
>
  <div class="flex items-center" style="width: 100%; gap: 1rem">
    <MazAvatar size="0.8rem" :src="option.picture" />
    <strong>
      {{ option.label }}
    </strong>
  </div>
</MazSelect>

<template #code>

```vue{6}
<template>
  <MazSelect
  label="Select color"
  v-model="selectedUser"
  :options="customTemplateOptions"
  v-slot="{ option, isSelected }"
  search
>
  <div class="flex items-center" style="width: 100%; gap: 1rem">
    <MazAvatar size="0.8rem" :src="option.picture" />
    <strong>
      {{ option.label }}
    </strong>
    </div>
  </MazSelect>
</template>

<script lang="ts" setup>
  import { ref } from 'vue'
  import { MazSelect, MazAvatar } from 'maz-ui/components'

  const selectedUser = ref()

  const customTemplateOptions = [
    { picture: 'https://api.dicebear.com/7.x/big-smile/svg?backgroundColor=1d90ff&seed=JamesSmile', label: 'James Smile', value: 1 },
    { picture: 'https://api.dicebear.com/7.x/big-smile/svg?backgroundColor=1d90ff&seed=BradSmile', label: 'Brad Smile', value: 2 },
    { picture: 'https://api.dicebear.com/7.x/big-smile/svg?backgroundColor=1d90ff&seed=CedricSmile', label: 'Cedric Smile', value: 3 },
    { picture: 'https://api.dicebear.com/7.x/big-smile/svg?backgroundColor=1d90ff&seed=HarrySmile', label: 'Harry Smile', value: 4 },
  ]
</script>
```

  </template>
</ComponentDemo>

## Custom options model

By default, the options should be an array of `{ value: any, label: string }`

If you want custom keys of these options, you can use:

- `option-value-key` to override the key of the value in your option
- `option-label-key` to override the key of the label to show in the option list
- `option-input-value-key` to override the key of the value to show in the input

### Example

<br />

<ComponentDemo>
  <MazSelect
    v-model="selectedValueCustom"
    :options="customOptions"
    :color="selectedValueCustom"
    option-value-key="valueOption"
    option-label-key="labelOption"
    option-input-value-key="inputLabel"
    search
  />

<template #code>

```vue
<script lang="ts" setup>
import { ref } from 'vue'
const selectedValueCustom = ref('destructive')

const customOptions = [
  { valueOption: 'primary', labelOption: 'primary label', inputLabel: 'primary input', },
  { valueOption: 'secondary', labelOption: 'secondary label', inputLabel: 'secondary input', },
  { valueOption: 'info', labelOption: 'info label', inputLabel: 'info input', },
  { valueOption: 'success', labelOption: 'success label', inputLabel: 'success input', },
  { valueOption: 'warning', labelOption: 'warning label', inputLabel: 'warning input', },
  { valueOption: 'destructive', labelOption: 'destructive label', inputLabel: 'destructive input', },
  { valueOption: 'white', labelOption: 'white label', inputLabel: 'white input', },
  { valueOption: 'black', labelOption: 'black label', inputLabel: 'black input', },
]
</script>

<template>
  <MazSelect
    v-model="selectedValueCustom"
    label="Select a color"
    :options="options"
    :color="selectedValueCustom"
    option-value-key="valueOption"
    option-label-key="labelOption"
    option-input-value-key="inputLabel"
    search
  />
</template>
```

  </template>
</ComponentDemo>

<script setup lang="ts">
  import { ref } from 'vue'

  const optGroupValue = ref()
  const clearableValue = ref('info')
  const selectedValue = ref()
  const selectedValueCustom = ref('destructive')
  const selectedUser = ref()
  const selectedValues = ref()

  const sizes = ['mini', 'xs', 'sm', 'md', 'lg', 'xl']

  const colors = [
    { label: 'primary', value: 'primary' },
    { label: 'secondary', value: 'secondary' },
    { label: 'info', value: 'info' },
    { label: 'success', value: 'success' },
    { label: 'warning', value: 'warning' },
    { label: 'destructive', value: 'destructive' },
    { label: 'white', value: 'white' },
    { label: 'black', value: 'black' },
  ]

  const optGroup = [
    { label: 'Basic colors', options: ['primary', 'secondary', 'destructive'] },
    { label: 'Custom colors', options: [{ label: 'third', value: 'third' }] },
  ]

  const customTemplateOptions = [
    { picture: 'https://api.dicebear.com/7.x/big-smile/svg?backgroundColor=1d90ff&seed=JamesSmile', label: 'James Smile', value: 1 },
    { picture: 'https://api.dicebear.com/7.x/big-smile/svg?backgroundColor=1d90ff&seed=BradSmile', label: 'Brad Smile', value: 2 },
    { picture: 'https://api.dicebear.com/7.x/big-smile/svg?backgroundColor=1d90ff&seed=CedricSmile', label: 'Cedric Smile', value: 3 },
    { picture: 'https://api.dicebear.com/7.x/big-smile/svg?backgroundColor=1d90ff&seed=HarrySmile', label: 'Harry Smile', value: 4 },
  ]

  const customOptions = [
    { valueOption: 'primary', labelOption: 'primary label', inputLabel: 'primary input', },
    { valueOption: 'secondary', labelOption: 'secondary label', inputLabel: 'secondary input', },
    { valueOption: 'info', labelOption: 'info label', inputLabel: 'info input', },
    { valueOption: 'success', labelOption: 'success label', inputLabel: 'success input', },
    { valueOption: 'warning', labelOption: 'warning label', inputLabel: 'warning input', },
    { valueOption: 'destructive', labelOption: 'destructive label', inputLabel: 'destructive input', },
    { valueOption: 'white', labelOption: 'white label', inputLabel: 'white input', },
    { valueOption: 'black', labelOption: 'black label', inputLabel: 'black input', },
  ]

  const alwaysShowMembersBets = ref()

  function customSearchFunction(query: string, options: typeof colors) {
    return options.filter((option) => option.label.toLowerCase().includes(query.toLowerCase()))
  }
</script>

### Types

```ts
type ModelValueSimple = string | number | null | undefined | boolean
```

## Label above the field

Set `topLabel: true` in the [global defaults](../guide/global-defaults.md) to show the `label` above the field instead of floating inside it. A `top-label` set on an instance still wins.

## Motion

The list grows from the field and its options rise in quickly. A highlight slides between the options under the pointer and jumps instantly with the arrow keys. With `search`, the matched letters are underlined (accents and case aside). With reduced motion, everything is instant. The selected option is in bold with a check icon (the checkbox with `multiple`), so it does not rely on color.

## Accessibility

`MazSelect` follows the [WAI-ARIA combobox pattern](https://www.w3.org/WAI/ARIA/apg/patterns/combobox/) with a listbox popup:

- The input is a `combobox` (`aria-haspopup="listbox"`, `aria-expanded`, `aria-controls`).
- Without a visible label, set `aria-label` (or `aria-labelledby`): it names the input, and the `aria-label` also names the list.
- The list is a `listbox` (`aria-multiselectable` in multiple mode) labelled by the `aria-label`, `label`, `top-label` or `placeholder`, each option is an `option` with `aria-selected`.
- **Keyboard**: <kbd>↓</kbd> / <kbd>↑</kbd> / <kbd>Space</kbd> or a letter open the list, the arrows move between options, <kbd>Home</kbd> / <kbd>End</kbd> go to the first / last option, <kbd>Enter</kbd> selects, <kbd>Esc</kbd> closes.
- The labels read by screen readers (toggle button, empty results) come from `@maz-ui/translations` (`aria` namespace).

<!--@include: ./../../.vitepress/mixins/maz-input-props.md-->
<!--@include: ./../../.vitepress/generated-docs/maz-select.doc.md-->
