---
title: MazTree
description: MazTree is a tree view following the WAI-ARIA tree pattern - folders that open at their real height, icons by type, status marks, single or multiple selection, keyboard and lazy loading.
---

# {{ $frontmatter.title }}

{{ $frontmatter.description }}

<!--@include: ./../../.vitepress/mixins/getting-started.md-->

## Basic usage

Pass `items`. An item with `children` is a folder. Use `v-model` for the selected id and `v-model:expanded` for the open folders.

<ComponentDemo>
  <MazTree v-model="selected" v-model:expanded="expanded" :items="items" label="Project files" class="maz:w-72" />

<template #code>

```vue
<script lang="ts" setup>
import type { MazTreeItem } from 'maz-ui/components/MazTree'
import MazTree from 'maz-ui/components/MazTree'
import { ref } from 'vue'

const selected = ref<string>()
const expanded = ref(['src'])

const items: MazTreeItem[] = [
  {
    id: 'src',
    label: 'src',
    children: [
      { id: 'main', label: 'main.ts', status: 'modified' },
      { id: 'app', label: 'App.vue' },
      { id: 'new', label: 'Tree.vue', status: 'added' },
    ],
  },
  { id: 'readme', label: 'README.md' },
]
</script>

<template>
  <MazTree v-model="selected" v-model:expanded="expanded" :items="items" label="Project files" class="w-72" />
</template>
```

  </template>
</ComponentDemo>

<script setup lang="ts">
  import { ref } from 'vue'
  import { MazPencil } from '@maz-ui/icons/static/MazPencil'
  import { MazTrash } from '@maz-ui/icons/static/MazTrash'
  import { MazUser } from '@maz-ui/icons/static/MazUser'
  import { MazUserGroup } from '@maz-ui/icons/static/MazUserGroup'

  const selected = ref<string>()
  const expanded = ref(['src'])
  const checked = ref(['app'])
  const leaves = ref(['app'])
  const search = ref('')
  const statusSearch = ref('')
  const lastAction = ref('')

  const team = [
    { id: 'design', label: 'Design', children: [{ id: 'ada', label: 'Ada Lovelace' }, { id: 'alan', label: 'Alan Turing' }] },
    { id: 'dev', label: 'Development', children: [{ id: 'grace', label: 'Grace Hopper' }] },
  ]

  const items = [
    {
      id: 'src',
      label: 'src',
      children: [
        { id: 'main', label: 'main.ts', status: 'modified' },
        { id: 'app', label: 'App.vue' },
        { id: 'new', label: 'Tree.vue', status: 'added' },
        { id: 'old', label: 'Legacy.vue', status: 'deleted' },
        { id: 'off', label: 'locked.ts', disabled: true },
      ],
    },
    { id: 'readme', label: 'README.md' },
  ]

  async function load() {
    await new Promise(resolve => setTimeout(resolve, 800))

    return [{ id: 'l1', label: 'first.txt' }, { id: 'l2', label: 'second.txt' }]
  }
</script>

## Multiple selection

With `multiple`, each item has a checkbox and `v-model` is an array of ids. A folder is checked when all its items are, and mixed when only some are. Checking a folder checks its enabled items. The checkbox shows the check: only the single selection colors the row.

<ComponentDemo>
  <MazTree v-model="checked" :items="items" multiple label="Files to export" class="maz:w-72" />

<template #code>

```vue
<template>
  <MazTree v-model="checked" :items="items" multiple label="Files to export" />
</template>
```

  </template>
</ComponentDemo>

### Leaves only

Most of the time only the leaves count (files to export, people to invite). With `leaves-only`, `v-model` holds the checked leaves, never the folders, and a list of leaves is enough to check their folders. An empty folder, or a lazy folder not loaded yet, counts as a leaf.

<ComponentDemo>
  <MazTree v-model="leaves" v-model:expanded="expanded" :items="items" multiple leaves-only label="Files to export" class="maz:w-72" />
  <p class="maz:mt-2 maz:text-sm maz:text-muted">v-model: {{ leaves }}</p>

<template #code>

```vue
<script lang="ts" setup>
const leaves = ref(['app'])
</script>

<template>
  <MazTree v-model="leaves" :items="items" multiple leaves-only label="Files to export" />
</template>
```

  </template>
</ComponentDemo>

## Filter

`filter` shows only the items that match, with their folders. A text matches the labels, case and accents ignored, and the matched letters are underlined. A function receives each item and returns `true` to keep it: use it to search in something else than the label (a path, an alias, a status).

During the search, the folders that hold a match are open; opening or closing one does not change `v-model:expanded`, so clearing the filter gives back the folders opened before. A new search opens the folders again: another text, or a function whose results change (also when the data changes). A folder that matches keeps all its items. The checked items hidden by the filter stay checked: checking a folder only checks the items shown. A lazy folder is searched once loaded: before, only its own label can match.

<ComponentDemo>
  <div class="maz:flex maz:w-72 maz:flex-col maz:gap-2">
    <MazInput v-model="search" label="Search a file" />
    <MazTree v-model="checked" :items="items" :filter="search" multiple label="Files" />
  </div>

<template #code>

```vue
<script lang="ts" setup>
const search = ref('')
</script>

<template>
  <MazInput v-model="search" label="Search a file" />
  <MazTree v-model="checked" :items="items" :filter="search" multiple label="Files" />
</template>
```

  </template>
</ComponentDemo>

With a function:

<ComponentDemo>
  <div class="maz:flex maz:w-72 maz:flex-col maz:gap-2">
    <MazInput v-model="statusSearch" label="Search a status" />
    <MazTree :items="items" :filter="statusSearch ? item => !!item.status?.includes(statusSearch.toLowerCase()) : undefined" label="Files by status" />
  </div>

<template #code>

```vue
<script lang="ts" setup>
const search = ref('')

function matchesStatus(item: MazTreeItem) {
  return !!item.status?.includes(search.value.toLowerCase())
}
</script>

<template>
  <MazInput v-model="search" label="Search a status" />
  <MazTree :items="items" :filter="search ? matchesStatus : undefined" label="Files by status" />
</template>
```

  </template>
</ComponentDemo>

## Row actions

The `actions` slot (`item`, `active`, `level`) puts buttons or marks at the end of a row. A click on an action does not select nor open the row. Only the actions of the active row are in the tab order: Tab goes from the row to its actions, Up, Down, Home, End and Escape go back to the tree, and Enter, Space and the letters stay with the action, as do the keys of a menu or a select opened from it. Give each button an `aria-label`: the name of the row is its label and status, without the actions.

<ComponentDemo>
  <div class="maz:w-72">
    <MazTree :items="items" :expanded="['src']" label="Project files">
      <template #actions="{ item }">
        <MazBtn size="mini" color="transparent" :icon="MazPencil" :aria-label="`Rename ${item.label}`" @click="lastAction = `Rename ${item.label}`" />
        <MazBtn size="mini" color="transparent" :icon="MazTrash" :aria-label="`Delete ${item.label}`" @click="lastAction = `Delete ${item.label}`" />
      </template>
    </MazTree>
    <p class="maz:mt-2 maz:text-sm maz:text-muted">{{ lastAction || 'No action yet' }}</p>
  </div>

<template #code>

```vue
<template>
  <MazTree :items="items" label="Project files">
    <template #actions="{ item }">
      <MazBtn size="mini" color="transparent" icon="pencil" :aria-label="`Rename ${item.label}`" @click="rename(item)" />
      <MazBtn size="mini" color="transparent" icon="trash" :aria-label="`Delete ${item.label}`" @click="remove(item)" />
    </template>
  </MazTree>
</template>
```

  </template>
</ComponentDemo>

To show the actions on hover only, hide them with your own classes and use `active` to keep the ones of the active row visible.

## Status marks

Add `status` (`added`, `modified`, `deleted`) to an item to show a colored letter at the end of its row. A deleted item is struck through. A screen reader reads the status in words.

## Icons and labels

Folders and files have their own icons (open and closed folder). Set `icon` on an item to change it. The tree also holds other things than files: `leaf-icon` and `folder-icon` change the default icons, `false` removes them. The `item` slot replaces the label (`item`, `expanded`, `selected`, `level`).

<ComponentDemo>
  <MazTree :items="team" :expanded="['design', 'dev']" :leaf-icon="MazUser" :folder-icon="MazUserGroup" label="Team" class="maz:w-72" />

<template #code>

```vue
<template>
  <MazTree :items="team" leaf-icon="user" folder-icon="user-group" label="Team" />
</template>
```

  </template>
</ComponentDemo>

## Lazy loading

Set `lazy: true` on a folder and give a `load` function. The first time the folder opens, a spinner replaces the chevron, then the folder opens at the height of its children. If `load` fails, the folder stays closed and `load-error` is emitted.

<ComponentDemo>
  <MazTree :items="[{ id: 'remote', label: 'Remote folder', lazy: true }]" :load="load" label="Remote" class="maz:w-72" />

<template #code>

```vue
<script lang="ts" setup>
async function load(item: MazTreeItem) {
  const response = await fetch(`/api/folders/${item.id}`)

  return response.json()
}
</script>

<template>
  <MazTree :items="[{ id: 'remote', label: 'Remote folder', lazy: true }]" :load="load" label="Remote" />
</template>
```

  </template>
</ComponentDemo>

## Keyboard

| Key | Action |
| --- | --- |
| Up, Down | Move to the previous or next visible item |
| Right | Open a closed folder, then go to its first item |
| Left | Close an open folder, then go to the parent |
| Home, End | First and last visible item |
| Enter | Open or close a folder, select the item |
| Space | Select the item (check it with `multiple`) |
| `*` | Open all the folders at the same level |
| Letters | Jump to the next item that starts with them |

The tree is one tab stop (roving tabindex). Disabled items are skipped.

## Accessibility and motion

- Roles: `tree`, `treeitem` and `group`, with `aria-expanded`, `aria-level`, `aria-setsize` and `aria-posinset`. Give the tree a `label`.
- Single selection uses `aria-selected`. Multiple selection uses `aria-checked` (`mixed` for a partly checked folder).
- Folders open with a height animation and `visibility`, so the closed items are out of the tab order and of the accessibility tree.
- In right-to-left pages, the indentation, the chevrons and the arrow keys are mirrored.
- Reduced motion removes the animations.

<!--@include: ./../../.vitepress/generated-docs/maz-tree.doc.md-->
