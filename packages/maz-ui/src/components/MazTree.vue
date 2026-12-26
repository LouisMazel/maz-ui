<script lang="ts" setup generic="_T">
import type { FuzzySearchSegment } from '@maz-ui/utils/helpers/fuzzySearch'
import type { MazIconValue } from './MazIcon.vue'
import type { MazTreeItem, MazTreeStatus } from './MazTree/types.ts'
import type { MazColor, MazColorOrFree, MazSize } from './types.ts'
import { useTranslations } from '@maz-ui/translations/composables/useTranslations'
import { highlightMatches } from '@maz-ui/utils/helpers/fuzzySearch'
import { computed, nextTick, onBeforeUnmount, provide, ref, useTemplateRef, watch } from 'vue'
import MazTreeNode from './MazTree/MazTreeNode.vue'
import { MAZ_TREE_KEY } from './MazTree/types.ts'

export type { MazTreeCheckState, MazTreeItem, MazTreeStatus } from './MazTree/types.ts'

export interface MazTreeProps {
  /**
   * The items of the tree. An item with `children` is a folder
   * @type {MazTreeItem[]}
   */
  items: MazTreeItem[]
  /**
   * Check several items with checkboxes. A folder is checked when all its items are, and mixed when only some are.
   * `v-model` is then an array of ids
   * @default false
   */
  multiple?: boolean
  /**
   * Loads the children of an item with `lazy: true` the first time it opens. The folder shows a spinner and opens at its real height
   * @type {(item: MazTreeItem) => Promise<MazTreeItem[]>}
   */
  load?: (item: MazTreeItem) => Promise<MazTreeItem[]>
  /**
   * Accessible name of the tree
   */
  label?: string
  /**
   * Size of the texts and of the rows
   * @values `'mini' | 'xs' | 'sm' | 'md' | 'lg' | 'xl'`
   * @default 'md'
   */
  size?: MazSize
  /**
   * Color of the selection: a theme color or a free CSS color
   * @default 'primary'
   */
  color?: MazColorOrFree<Exclude<MazColor, 'transparent'>>
  /**
   * With `multiple`, `v-model` only holds the checked leaves (the items without children), never the folders.
   * It also accepts a list of leaves: the folders are checked from them
   * @default false
   */
  leavesOnly?: boolean
  /**
   * Shows only the items that match, with their folders, opened during the search. A text matches the labels
   * (case and accents ignored, the matched letters are underlined); a function receives each item. Clear it to get back
   * the folders opened before the search. The checked items hidden by the filter stay checked
   * @type {string | ((item: MazTreeItem) => boolean)}
   */
  filter?: string | ((item: MazTreeItem) => boolean)
  /**
   * Icon of the items without children (a document by default), `false` for none. The `icon` of an item wins
   * @type {MazIconValue | false}
   */
  leafIcon?: MazIconValue | false
  /**
   * Icon of the folders (an open or closed folder by default), `false` for none. The `icon` of an item wins
   * @type {MazIconValue | false}
   */
  folderIcon?: MazIconValue | false
}

const {
  items,
  multiple = false,
  load = undefined,
  label = undefined,
  size = 'md',
  color = 'primary',
  leavesOnly = false,
  filter = undefined,
  leafIcon = undefined,
  folderIcon = undefined,
} = defineProps<MazTreeProps>()

const emit = defineEmits<{
  /**
   * Emitted when the loading of the children of a folder fails
   * @property {MazTreeItem} item The folder
   * @property {unknown} error The error of `load`
   */
  'load-error': [item: MazTreeItem, error: unknown]
}>()

defineSlots<{
  /**
   * Replaces the label of an item
   */
  item?: (props: { item: MazTreeItem, expanded: boolean, selected: boolean, level: number }) => unknown
  /**
   * Buttons or marks at the end of a row (rename, delete, a badge). A click on them does not select nor open the row.
   * Only the buttons of the active row are in the tab order: Tab goes from the row to its actions, the arrows and Escape go
   * back to the tree
   */
  actions?: (props: { item: MazTreeItem, active: boolean, level: number }) => unknown
}>()

const { t } = useTranslations()

const TYPEAHEAD_DELAY = 500

/**
 * The selected id (single mode), or the ids of the checked items (`multiple`)
 * @model
 */
const model = defineModel<string | string[] | undefined>()
/**
 * The ids of the open folders
 * @model expanded
 */
const expandedModel = defineModel<string[]>('expanded', { default: () => [] })

const rootRef = useTemplateRef<HTMLElement>('rootRef')
const loaded = ref<Record<string, MazTreeItem[]>>({})
const loading = ref(new Set<string>())
const activeId = ref<string>()

let buffer = ''
let bufferTimer: ReturnType<typeof setTimeout> | undefined

function getChildren(item: MazTreeItem): MazTreeItem[] {
  return loaded.value[item.id] ?? item.children ?? []
}

function isFolder(item: MazTreeItem) {
  return !!item.children || !!item.lazy || item.id in loaded.value
}

function fold(text: string) {
  let folded = ''
  const positions: number[] = []

  for (let position = 0; position < text.length; position++) {
    for (const char of text[position]!.normalize('NFD').replaceAll(/\p{M}/gu, '').toLowerCase()) {
      folded += char
      positions.push(position)
    }
  }

  return { folded, positions }
}

const query = computed(() => typeof filter === 'string' ? fold(filter.trim()).folded : '')

function getMatchIndexes(text: string): number[] | undefined {
  if (!query.value)
    return undefined

  const { folded, positions } = fold(text)
  const start = folded.indexOf(query.value)

  if (start === -1)
    return undefined

  const first = positions[start]!
  const last = positions[start + query.value.length - 1]!

  return Array.from({ length: last - first + 1 }, (_, offset) => first + offset)
}

function matches(item: MazTreeItem) {
  return typeof filter === 'function'
    ? filter(item)
    : !!getMatchIndexes(item.label)
}

/** The items kept by the filter, and the folders opened because they hold a match */
const filtered = computed(() => {
  if (typeof filter !== 'function' && !query.value)
    return undefined

  const kept = new Set<string>()
  const opened = new Set<string>()
  const matched = new Map<string, boolean>()

  function walk(list: MazTreeItem[], ancestorMatches: boolean): boolean {
    let found = false

    for (const item of list) {
      const self = matches(item)
      matched.set(item.id, self)
      const below = walk(getChildren(item), ancestorMatches || self)

      if (self || below || ancestorMatches)
        kept.add(item.id)

      if (below)
        opened.add(item.id)

      found ||= self || below
    }

    return found
  }

  walk(items, false)

  return { kept, opened, matched }
})

function isKept(item: MazTreeItem) {
  return !filtered.value || filtered.value.kept.has(item.id)
}

function getVisibleChildren(item: MazTreeItem) {
  return getChildren(item).filter(isKept)
}

const rootItems = computed(() => items.filter(isKept))

function getSegments(item: MazTreeItem): FuzzySearchSegment[] | undefined {
  const indexes = getMatchIndexes(item.label)

  return indexes ? highlightMatches(item.label, indexes) : undefined
}

/** Folders opened or closed by the user during a search: they are not written to `v-model:expanded` */
const searchExpanded = ref(new Map<string, boolean>())

/** An inline function filter changes at each render: only its results tell a new search. The items added since are ignored */
function hasOtherMatches(current: Map<string, boolean>, previous: Map<string, boolean>) {
  return [...current].some(([id, isMatch]) => previous.has(id) && previous.get(id) !== isMatch)
}

/** A new search opens its own folders */
watch([query, filtered], ([newQuery, current], [oldQuery, previous]) => {
  const isNewSearch = newQuery !== oldQuery
    || !current
    || !previous
    || (typeof filter === 'function' && hasOtherMatches(current.matched, previous.matched))

  if (isNewSearch)
    searchExpanded.value = new Map()
})

interface IndexEntry {
  item: MazTreeItem
  parentId?: string
}

const index = computed(() => {
  const map = new Map<string, IndexEntry>()

  function walk(list: MazTreeItem[], parentId?: string) {
    for (const item of list) {
      map.set(item.id, { item, parentId })
      walk(getChildren(item), item.id)
    }
  }

  walk(items)

  return map
})

const expandedSet = computed(() => {
  const set = new Set(expandedModel.value)

  if (!filtered.value)
    return set

  for (const id of filtered.value.opened)
    set.add(id)

  for (const [id, open] of searchExpanded.value) {
    if (open)
      set.add(id)
    else
      set.delete(id)
  }

  return set
})

const visible = computed(() => {
  const result: MazTreeItem[] = []

  function walk(list: MazTreeItem[]) {
    for (const item of list) {
      result.push(item)

      if (isFolder(item) && expandedSet.value.has(item.id))
        walk(getVisibleChildren(item))
    }
  }

  walk(rootItems.value)

  return result
})

const enabledVisible = computed(() => visible.value.filter(item => !item.disabled))

const selectedSet = computed(() => {
  const value = model.value

  if (Array.isArray(value))
    return new Set(value)

  return new Set(value === undefined ? [] : [value])
})

const tabbableId = computed(() => {
  const current = activeId.value

  if (current && enabledVisible.value.some(item => item.id === current))
    return current

  return enabledVisible.value.find(item => selectedSet.value.has(item.id))?.id ?? enabledVisible.value[0]?.id
})

function getLeaves(item: MazTreeItem): MazTreeItem[] {
  const children = getChildren(item)

  if (!isFolder(item) || children.length === 0)
    return item.disabled ? [] : [item]

  return children.flatMap(child => getLeaves(child))
}

function getCheckState(item: MazTreeItem) {
  const leaves = getLeaves(item)

  if (leaves.length === 0)
    return 'unchecked'

  const count = leaves.filter(leaf => selectedSet.value.has(leaf.id)).length

  if (count === 0)
    return 'unchecked'

  return count === leaves.length
    ? 'checked'
    : 'mixed'
}

function setExpanded(item: MazTreeItem, open: boolean) {
  if (filtered.value) {
    searchExpanded.value = new Map(searchExpanded.value).set(item.id, open)
    return
  }

  expandedModel.value = open
    ? [...expandedModel.value, item.id]
    : expandedModel.value.filter(id => id !== item.id)
}

async function expand(item: MazTreeItem) {
  if (expandedSet.value.has(item.id))
    return

  if (item.lazy && load && !(item.id in loaded.value)) {
    if (loading.value.has(item.id))
      return

    loading.value = new Set(loading.value).add(item.id)

    try {
      loaded.value = { ...loaded.value, [item.id]: await load(item) }
    }
    catch (error) {
      emit('load-error', item, error)
      return
    }
    finally {
      const next = new Set(loading.value)
      next.delete(item.id)
      loading.value = next
    }
  }

  setExpanded(item, true)
}

function collapse(item: MazTreeItem) {
  setExpanded(item, false)
}

function toggleExpanded(item: MazTreeItem) {
  if (!isFolder(item))
    return

  if (expandedSet.value.has(item.id))
    collapse(item)
  else
    void expand(item)
}

function toggleChecked(item: MazTreeItem) {
  const next = new Set(selectedSet.value)
  const affected = [item, ...getAllDescendants(item)].filter(entry => !entry.disabled && isKept(entry))
  const affectedLeaves = getLeaves(item).filter(isKept)
  const checked = affectedLeaves.length === 0 || !affectedLeaves.every(leaf => next.has(leaf.id))

  for (const entry of affected) {
    if (checked)
      next.add(entry.id)
    else
      next.delete(entry.id)
  }

  for (const folder of affected.filter(entry => isBranch(entry.id)).toReversed()) {
    const children = getChildren(folder).filter(child => !child.disabled)

    if (children.length > 0 && children.every(child => next.has(child.id)))
      next.add(folder.id)
    else
      next.delete(folder.id)
  }

  let parentId = index.value.get(item.id)?.parentId

  while (parentId) {
    const parent = index.value.get(parentId)!.item
    const siblings = getChildren(parent).filter(child => !child.disabled)
    const allChecked = siblings.length > 0 && siblings.every(child => next.has(child.id))

    if (allChecked)
      next.add(parent.id)
    else
      next.delete(parent.id)

    parentId = index.value.get(parentId)!.parentId
  }

  model.value = leavesOnly
    ? [...next].filter(id => !isBranch(id))
    : [...next]
}

/** A folder with children: an empty folder counts as a leaf, as in the check state */
function isBranch(id: string) {
  const entry = index.value.get(id)

  return !!entry && isFolder(entry.item) && getChildren(entry.item).length > 0
}

function getAllDescendants(item: MazTreeItem): MazTreeItem[] {
  return getChildren(item).flatMap(child => [child, ...getAllDescendants(child)])
}

function select(item: MazTreeItem) {
  if (multiple)
    toggleChecked(item)
  else
    model.value = item.id
}

function activate(item: MazTreeItem) {
  if (item.disabled)
    return

  if (isFolder(item))
    toggleExpanded(item)

  if (!multiple || !isFolder(item))
    select(item)
}

function findElement(id: string) {
  return [...(rootRef.value?.querySelectorAll<HTMLElement>('[role="treeitem"]') ?? [])].find(element => element.dataset.id === id)
}

async function focusItem(id: string | undefined) {
  if (!id)
    return

  activeId.value = id
  await nextTick()
  findElement(id)?.focus()
}

function markActive(item: MazTreeItem) {
  activeId.value = item.id
}

function setActive(item: MazTreeItem) {
  activeId.value = item.id

  const element = findElement(item.id)

  if (element && document.activeElement !== element)
    element.focus()
}

function isRtl() {
  return !!rootRef.value && globalThis.getComputedStyle(rootRef.value).direction === 'rtl'
}

function moveBy(current: MazTreeItem, step: 1 | -1) {
  const list = enabledVisible.value
  const position = list.findIndex(item => item.id === current.id)

  return list[position + step]
}

function expandSiblings(item: MazTreeItem) {
  const parentId = index.value.get(item.id)?.parentId
  const siblings = parentId ? getVisibleChildren(index.value.get(parentId)!.item) : rootItems.value

  for (const sibling of siblings) {
    if (isFolder(sibling) && !sibling.disabled)
      void expand(sibling)
  }
}

function findByText(current: MazTreeItem) {
  const list = enabledVisible.value
  const repeated = buffer.length > 1 && [...buffer].every(char => char === buffer[0])
  const search = repeated ? buffer[0]! : buffer
  const from = list.findIndex(item => item.id === current.id)
  const start = search.length === 1 ? from + 1 : from

  for (let offset = 0; offset < list.length; offset++) {
    const candidate = list[(start + offset) % list.length]!

    if (candidate.label.toLowerCase().startsWith(search))
      return candidate
  }

  return undefined
}

function typeahead(event: KeyboardEvent, current: MazTreeItem) {
  buffer += event.key.toLowerCase()
  clearTimeout(bufferTimer)
  bufferTimer = setTimeout(() => {
    buffer = ''
  }, TYPEAHEAD_DELAY)

  return findByText(current)
}

function moveInside(current: MazTreeItem, opening: boolean) {
  if (opening) {
    if (!isFolder(current))
      return undefined

    if (!expandedSet.value.has(current.id)) {
      void expand(current)
      return undefined
    }

    return getVisibleChildren(current).find(child => !child.disabled)
  }

  if (isFolder(current) && expandedSet.value.has(current.id)) {
    collapse(current)
    return undefined
  }

  const parentId = index.value.get(current.id)?.parentId

  return parentId
    ? index.value.get(parentId)!.item
    : undefined
}

function resolveKey(event: KeyboardEvent, current: MazTreeItem): { handled: boolean, target?: MazTreeItem } {
  const list = enabledVisible.value

  switch (event.key) {
    case 'ArrowDown': {
      return { handled: true, target: moveBy(current, 1) }
    }
    case 'ArrowUp': {
      return { handled: true, target: moveBy(current, -1) }
    }
    case 'ArrowRight':
    case 'ArrowLeft': {
      return { handled: true, target: moveInside(current, (event.key === 'ArrowRight') !== isRtl()) }
    }
    case 'Home': {
      return { handled: true, target: list[0] }
    }
    case 'End': {
      return { handled: true, target: list.at(-1) }
    }
    case 'Enter': {
      activate(current)
      return { handled: true }
    }
    case ' ': {
      select(current)
      return { handled: true }
    }
    case '*': {
      expandSiblings(current)
      return { handled: true }
    }
    default: {
      return event.key.length === 1
        ? { handled: true, target: typeahead(event, current) }
        : { handled: false }
    }
  }
}

const ACTION_KEYS = new Set(['ArrowDown', 'ArrowUp', 'Home', 'End', 'Escape'])

function isEditable(element: HTMLElement) {
  return element.isContentEditable
    || element instanceof HTMLTextAreaElement
    || element instanceof HTMLSelectElement
    || (element instanceof HTMLInputElement && !['button', 'checkbox', 'radio', 'reset', 'submit'].includes(element.type))
}

/** From an action of a row, only the moves go to the tree: Enter, Space and the letters stay with the action */
const WIDGET_SELECTOR = '[aria-expanded="true"], [aria-haspopup]:not([aria-haspopup="false"]), [role="menu"], [role="listbox"], [role="combobox"], [role="slider"], [role="spinbutton"], [role="tablist"]'

function resolveActionKey(event: KeyboardEvent, current: MazTreeItem): { handled: boolean, target?: MazTreeItem } {
  const source = event.target as HTMLElement

  const inWidget = !!source.closest(WIDGET_SELECTOR)?.closest('.m-tree__actions')

  if (!ACTION_KEYS.has(event.key) || event.defaultPrevented || isEditable(source) || inWidget)
    return { handled: false }

  if (event.key === 'Escape')
    return { handled: true, target: current }

  return resolveKey(event, current)
}

function onKeydown(event: KeyboardEvent) {
  const source = event.target as HTMLElement
  const element = source.closest<HTMLElement>('[role="treeitem"]')
  const current = element?.dataset.id ? index.value.get(element.dataset.id)?.item : undefined

  if (!current || event.ctrlKey || event.metaKey || event.altKey)
    return

  const { handled, target } = source.closest('.m-tree__actions')
    ? resolveActionKey(event, current)
    : resolveKey(event, current)

  if (!handled)
    return

  event.preventDefault()

  if (target)
    void focusItem(target.id)
}

function statusLabel(status: MazTreeStatus) {
  return {
    added: t('tree.added'),
    modified: t('tree.modified'),
    deleted: t('tree.deleted'),
  }[status]
}

const FONT_SIZE_CLASS: Record<MazSize, string> = {
  mini: 'maz:text-[length:0.75rem]',
  xs: 'maz:text-[length:0.75rem]',
  sm: 'maz:text-[length:0.875rem]',
  md: 'maz:text-[length:1rem]',
  lg: 'maz:text-[length:1.125rem]',
  xl: 'maz:text-[length:1.25rem]',
}

onBeforeUnmount(() => clearTimeout(bufferTimer))

provide(MAZ_TREE_KEY, {
  expanded: expandedSet,
  selected: selectedSet,
  loading,
  tabbableId,
  multiple: computed(() => multiple),
  size: computed(() => size),
  color: computed(() => color),
  leafIcon: computed(() => leafIcon),
  folderIcon: computed(() => folderIcon),
  getChildren,
  getVisibleChildren,
  getSegments,
  isFolder,
  getCheckState,
  toggleExpanded,
  toggleChecked,
  activate,
  setActive,
  markActive,
  statusLabel,
})
</script>

<template>
  <!-- eslint-disable-next-line vuejs-accessibility/interactive-supports-focus -- the focusable elements are the tree items (roving tabindex) -->
  <ul
    ref="rootRef"
    class="m-tree m-reset-css maz:m-0 maz:p-0 maz:text-foreground"
    :class="[`m-tree--${size}`, FONT_SIZE_CLASS[size]]"
    role="tree"
    :aria-label="label"
    :aria-multiselectable="multiple ? 'true' : undefined"
    @keydown="onKeydown"
  >
    <MazTreeNode
      v-for="(item, position) in rootItems"
      :key="item.id"
      :item="item"
      :level="1"
      :set-size="rootItems.length"
      :position="position + 1"
    >
      <template v-if="$slots.item" #item="slotProps">
        <slot name="item" v-bind="slotProps" />
      </template>
      <template v-if="$slots.actions" #actions="slotProps">
        <slot name="actions" v-bind="slotProps" />
      </template>
    </MazTreeNode>
  </ul>
</template>
