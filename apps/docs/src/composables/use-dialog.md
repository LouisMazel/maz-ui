---
title: useDialog
description: Open a confirmation or information dialog from your script and await the answer of the user (confirm or cancel), with customizable buttons, without plugin to install, instead of window.confirm.
---

# {{ $frontmatter.title }}

{{ $frontmatter.description }}

::: tip
No plugin to install. Global options, custom buttons, rich content and all the options: [dialog documentation](./../plugins/dialog.md)
:::

## Usage

<ComponentDemo>
  <MazBtn
    @click="openDialog"
  >
    Open Dialog
  </MazBtn>

<template #code>

```vue
<script lang="ts" setup>
import { useDialog } from 'maz-ui/composables/useDialog'
import { useToast } from 'maz-ui/composables/useToast'

const dialog = useDialog()

const toast = useToast()

function openDialog() {
  dialog.open({
    title: 'Dialog title',
    message: 'Dialog message',
    onAccept: (response) => {
      toast.success(`Dialog accepted`, {
        position: 'bottom',
      })
    },
    onReject: (response) => {
      toast.error(`Dialog rejected`, {
        position: 'bottom',
      })
    },
  })
}
</script>

<template>
  <MazBtn @click="openDialog">
    Open Dialog
  </MazBtn>
</template>
```

  </template>

</ComponentDemo>

## Await the choice

`confirm` returns a `Promise<boolean>` resolved with `true` on accept and `false` on reject or close (button, escape, backdrop, replacement by a dialog with the same identifier). See [await the choice with confirm](./../plugins/dialog.md#await-the-choice-with-confirm), [rich content](./../plugins/dialog.md#rich-content) and [reactive buttons](./../plugins/dialog.md#reactive-buttons).

```ts
import { useDialog } from 'maz-ui/composables/useDialog'

const dialog = useDialog()

const confirmed = await dialog.confirm({
  title: 'Delete user',
  message: 'This action cannot be undone.',
})
```

## Ask for a value

`prompt` works like `confirm`, with a field: it returns a `Promise<string | undefined>` resolved with the typed value on accept, and `undefined` on reject or close. It takes the options of `confirm` plus `label`, `placeholder`, `defaultValue` and `validate`.

<ComponentDemo>
  <MazBtn @click="askName">
    Rename the project
  </MazBtn>

  <template #code>

```vue
<script lang="ts" setup>
import { useDialog } from 'maz-ui/composables/useDialog'
import { useToast } from 'maz-ui/composables/useToast'

const dialog = useDialog()
const toast = useToast()

async function askName() {
  const name = await dialog.prompt({
    title: 'Rename the project',
    label: 'Name',
    defaultValue: 'my-project',
    validate: value => /^[a-z0-9-]+$/.test(value) || 'Lowercase letters, digits and dashes only',
  })

  if (name === undefined)
    return toast.info('Rename cancelled', { position: 'bottom' })

  toast.success(`Renamed to ${name}`, { position: 'bottom' })
}
</script>

<template>
  <MazBtn @click="askName">
    Rename the project
  </MazBtn>
</template>
```

  </template>
</ComponentDemo>

```ts
const version = await dialog.prompt({
  title: 'Version range',
  label: 'Range',
  placeholder: '^5.0.0',
  defaultValue: '^5.0.0',
})

if (version !== undefined) {
  await install(version)
}
```

`validate` receives the value on accept (button or Enter) and can be async. Return `true` to accept, or an error message shown under the field. Any other value blocks without message.

```ts
const name = await dialog.prompt({
  title: 'Rename',
  label: 'Name',
  validate: async value => value.trim() !== '' && (await isNameFree(value) || 'This name is already taken'),
})
```

## Grow from the click

Pass the click event (or an element, a selector, a `{ x, y }` point) as `origin`: the dialog grows from there and goes back into it. Without `origin`, it grows from the element you last pressed.

```ts
async function remove(event: MouseEvent) {
  const confirmed = await dialog.confirm({
    title: 'Delete user',
    message: 'This action cannot be undone.',
    origin: event,
  })
}
```

`animated: false` gives a plain fade.

## Reinforced confirmation

Set `confirmation` to ask the user to type a text before the accept button is enabled.

```ts
const confirmed = await dialog.confirm({
  title: 'Delete the project',
  message: 'This action cannot be undone.',
  confirmation: 'my-project',
})
```

<script lang="ts" setup>
  import { useDialog } from 'maz-ui/composables/useDialog'
  import { useToast } from 'maz-ui/composables/useToast'

  const dialog = useDialog()
  const toast = useToast()

  async function askName() {
    const name = await dialog.prompt({
      title: 'Rename the project',
      label: 'Name',
      defaultValue: 'my-project',
      validate: value => /^[a-z0-9-]+$/.test(value) || 'Lowercase letters, digits and dashes only',
    })

    if (name === undefined)
      return toast.info('Rename cancelled', { position: 'bottom' })

    toast.success(`Renamed to ${name}`, { position: 'bottom' })
  }

  function openDialog() {
    dialog.open({
      title: 'Dialog title',
      message: 'Dialog message',
      onAccept: (response) => {
        toast.success(`Dialog accepted`, {
          position: 'bottom',
        })
      },
      onReject: (response) => {
        toast.error(`Dialog rejected`, {
          position: 'bottom',
        })
      },
    })
  }
</script>
