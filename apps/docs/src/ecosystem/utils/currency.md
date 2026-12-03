---
title: formatCurrency
description: The module formatCurrency is a function that formats numbers to currency with the native api [Intl.NumberFormat](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Intl/NumberFormat) from browsers and Node.js
---

# {{ $frontmatter.title }}

{{ $frontmatter.description }}

::: tip
This module uses the native api [Intl.NumberFormat](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Intl/NumberFormat) from browsers
:::

Enter only numbers

<div class="vp-raw">
<MazInput v-model="numberValue" type="number" label="Amount" />
</div>

<div
  style="padding: 16px; margin-top: 16px; background-color: var(--maz-surface-300);"
  class="flex flex-center rounded gap-05"
>
  formatted value: <strong>{{ priceFormatted }}</strong>
</div>

```vue
<script lang="ts" setup>
import { formatCurrency } from '@maz-ui/utils'
import { computed, ref } from 'vue'

const numberValue = ref(69)

const priceFormatted = computed(() =>
  formatCurrency(numberValue.value, 'fr-FR', { currency: 'EUR' }),
)
</script>

<template>
  <MazInput v-model="numberValue" type="number" label="Amount" />

  <div
    style="padding: 16px; margin-top: 16px; background-color: var(--maz-surface-300);"
  >
    {{ priceFormatted }}
  </div>
</template>
```

<script lang="ts" setup>
  import { formatCurrency } from '@maz-ui/utils'
  import { ref, computed } from 'vue'

  const numberValue = ref(69)

  const priceFormatted = computed(() =>
    formatCurrency(numberValue.value, 'fr-FR', { currency: 'EUR' }),
  )
</script>

## Options

> All options from [Intl.NumberFormat](https://developer.mozilla.org/fr/docs/Web/JavaScript/Reference/Global_Objects/Intl/NumberFormat) are availables

```ts
export interface FilterCurrencyOptions extends Intl.NumberFormatOptions {
  round?: boolean
}
```

The default is 2 fraction digits. When you set `maximumFractionDigits` without `minimumFractionDigits`, the minimum is lowered to that maximum: `formatCurrency(1000, 'fr', { currency: 'EUR', maximumFractionDigits: 0 })` gives `1 000 €`.
