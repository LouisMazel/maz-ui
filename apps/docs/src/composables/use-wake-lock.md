---
title: useWakeLock
description: Keep the screen on while the page is visible - for a recipe, a timer, a presentation or a TV screen. The lock is taken again when the user comes back to the page.
---

# {{ $frontmatter.title }}

{{ $frontmatter.description }}

## Usage

Call it in a component: the screen stays on until the component is unmounted.

```ts
import { useWakeLock } from 'maz-ui/composables/useWakeLock'

useWakeLock()
```

## Turn it on and off

`enabled` is a boolean, a ref or a getter. The lock follows it.

<ComponentDemo expanded>
  <div class="maz:flex maz:flex-col maz:items-start maz:gap-3 maz:text-sm">
    <MazSwitch v-if="isSupported" v-model="enabled">Keep the screen on</MazSwitch>
    <div>isActive: <MazBadge :color="isActive ? 'success' : 'warning'" size="sm">{{ isActive }}</MazBadge></div>
    <p v-if="error" class="maz:text-muted">The browser refused, the battery saver may be on.</p>
  </div>

  <template #code>

```vue
<script lang="ts" setup>
import MazSwitch from 'maz-ui/components/MazSwitch'
import { useWakeLock } from 'maz-ui/composables/useWakeLock'
import { ref } from 'vue'

const enabled = ref(false)
const { isActive, isSupported, error } = useWakeLock({ enabled })
</script>

<template>
  <MazSwitch v-if="isSupported" v-model="enabled">
    Keep the screen on
  </MazSwitch>

  <p>isActive: {{ isActive }}</p>
  <p v-if="error">
    The browser refused, the battery saver may be on.
  </p>
</template>
```

  </template>
</ComponentDemo>

With a getter, for a video player that keeps the screen on only while it plays:

```ts
import { useWakeLock } from 'maz-ui/composables/useWakeLock'
import { ref } from 'vue'

const status = ref<'playing' | 'paused'>('paused')

useWakeLock({ enabled: () => status.value === 'playing' })
```

## Behavior

- The browser drops the lock when the page is hidden (another tab, a locked phone). It is taken again when the page is visible.
- The lock is released when the component is unmounted (or the `effectScope` stopped), and while it is deactivated in a `<KeepAlive>`.
- The browser can refuse the lock or drop it, often to save the battery. Nothing is thrown: `isActive` is `false`, and `error` has the reason of a refusal. The next try is when the page is visible again, or when `enabled` goes back to `true`.
- Several components can use it at once: the screen stays on until the last one releases it.
- The [Screen Wake Lock API](https://developer.mozilla.org/en-US/docs/Web/API/Screen_Wake_Lock_API) needs a secure context (https or localhost). Without it, `isSupported` is `false` and nothing happens. It is also `false` on the server and until the component is mounted, so hydration does not mismatch.

## Types

```ts
interface UseWakeLockOptions {
  /**
   * Keep the screen on: a boolean, a ref or a getter
   * @default true
   */
  enabled?: MaybeRefOrGetter<boolean>
  /**
   * The window object to use
   * @default window
   */
  internalWindow?: Window
}

function useWakeLock(options?: UseWakeLockOptions): {
  isActive: Readonly<Ref<boolean>>
  error: Readonly<Ref<unknown>>
  isSupported: Readonly<Ref<boolean>>
}
```

<script lang="ts" setup>
import { useWakeLock } from 'maz-ui/composables/useWakeLock'
import { ref } from 'vue'

const enabled = ref(false)
const { isActive, isSupported, error } = useWakeLock({ enabled })
</script>
