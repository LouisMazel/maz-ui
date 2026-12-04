<script lang="ts" setup>
import type { MazTreeItem } from './types.ts'
import { MazDocumentText } from '@maz-ui/icons/lazy/MazDocumentText'
import { MazFolder } from '@maz-ui/icons/lazy/MazFolder'
import { MazFolderOpen } from '@maz-ui/icons/lazy/MazFolderOpen'
import { computed, inject, nextTick, ref, useTemplateRef, watch } from 'vue'
import { resolveColor, resolveColorForeground } from '../../utils/freeColor.ts'
import MazIcon from '../MazIcon.vue'
import MazSpinner from '../MazSpinner.vue'
import { MAZ_TREE_KEY } from './types.ts'

defineOptions({ name: 'MazTreeNode' })

const { item, level, setSize, position } = defineProps<{
  item: MazTreeItem
  level: number
  setSize: number
  position: number
}>()

defineSlots<{
  item?: (props: { item: MazTreeItem, expanded: boolean, selected: boolean, level: number }) => unknown
}>()

const ctx = inject(MAZ_TREE_KEY)!

const isFolder = computed(() => ctx.isFolder(item))
const isExpanded = computed(() => ctx.expanded.value.has(item.id))
const isLoading = computed(() => ctx.loading.value.has(item.id))
const isRendered = ref(isExpanded.value)
const isPanelOpen = ref(isExpanded.value)
const panelRef = useTemplateRef<HTMLElement>('panelRef')

watch(isExpanded, async (expanded) => {
  if (!expanded) {
    isPanelOpen.value = false
    return
  }

  isRendered.value = true
  await nextTick()
  panelRef.value?.getBoundingClientRect()
  isPanelOpen.value = true
})

const children = computed(() => ctx.getChildren(item))
const checkState = computed(() => ctx.multiple.value ? ctx.getCheckState(item) : undefined)
const isSelected = computed(() => ctx.selected.value.has(item.id))
const isTabbable = computed(() => ctx.tabbableId.value === item.id)
const accent = computed(() => resolveColor(ctx.color.value === 'neutral' ? 'neutral-foreground' : ctx.color.value))

const accentForeground = computed(() => resolveColorForeground(ctx.color.value === 'neutral' ? 'neutral' : ctx.color.value))

const ariaChecked = computed<boolean | 'mixed' | undefined>(() => {
  if (!checkState.value)
    return undefined

  return checkState.value === 'mixed'
    ? 'mixed'
    : checkState.value === 'checked'
})

const ROW_CLASS = 'maz:[--m-tree-row-height:2rem] maz:flex maz:items-center maz:gap-1.5 maz:min-h-(--m-tree-row-height) maz:py-0.5 maz:ps-[calc(var(--m-tree-level,0)*1.25em+0.375rem)] maz:pe-2 maz:select-none maz:rounded-[0.375rem]'

const STATUS_CLASS = {
  added: 'maz:text-[color-mix(in_srgb,var(--maz-success)_70%,var(--maz-foreground))]',
  modified: 'maz:text-[color-mix(in_srgb,var(--maz-warning)_60%,var(--maz-foreground))]',
  deleted: 'maz:text-[color-mix(in_srgb,var(--maz-destructive)_85%,var(--maz-foreground))]',
} as const

const ariaSelected = computed(() => ctx.multiple.value ? undefined : isSelected.value)
const isHighlighted = computed(() => ctx.multiple.value ? checkState.value === 'checked' : isSelected.value)

const rowClass = computed(() => {
  if (item.disabled)
    return [isHighlighted.value && 'maz:bg-[color-mix(in_srgb,var(--m-tree-accent)_14%,transparent)]', 'maz:cursor-not-allowed maz:opacity-50 maz:hover:bg-transparent']

  return [
    'maz:cursor-pointer',
    isHighlighted.value
      ? 'maz:bg-[color-mix(in_srgb,var(--m-tree-accent)_14%,transparent)] maz:hover:bg-[color-mix(in_srgb,var(--m-tree-accent)_20%,transparent)]'
      : 'maz:hover:bg-foreground/6',
  ]
})

const checkboxClass = computed(() => checkState.value === 'checked' || checkState.value === 'mixed'
  ? 'maz:border-(--m-tree-accent) maz:bg-(--m-tree-accent)'
  : 'maz:border-foreground/40 maz:bg-[var(--maz-container-bg,var(--maz-surface))]')

function onRowClick() {
  if (item.disabled)
    return

  ctx.setActive(item)
  ctx.activate(item)
}

function onToggle() {
  if (item.disabled)
    return

  ctx.setActive(item)
  ctx.toggleExpanded(item)
}

function onCheck() {
  if (item.disabled)
    return

  ctx.setActive(item)
  ctx.toggleChecked(item)
}
</script>

<template>
  <li
    class="m-tree__item maz:list-none maz:outline-none"
    role="treeitem"
    :data-id="item.id"
    :tabindex="isTabbable ? 0 : -1"
    :aria-expanded="isFolder ? isExpanded : undefined"
    :aria-selected="ariaSelected"
    :aria-checked="ariaChecked"
    :aria-level="level"
    :aria-setsize="setSize"
    :aria-posinset="position"
    :aria-disabled="item.disabled ? 'true' : undefined"
    :aria-busy="isLoading ? 'true' : undefined"
    @focus.self="ctx.setActive(item)"
  >
    <!-- eslint-disable vuejs-accessibility/click-events-have-key-events, vuejs-accessibility/no-static-element-interactions -->
    <div
      class="m-tree__row"
      :class="[
        ROW_CLASS,
        rowClass,
        {
          'm-tree__row--selected': isHighlighted,
          'm-tree__row--disabled': item.disabled,
          'm-tree__row--deleted': item.status === 'deleted',
        },
      ]"
      :style="{ '--m-tree-level': level - 1, '--m-tree-accent': accent, '--m-tree-accent-foreground': accentForeground }"
      @click="onRowClick"
    >
      <span
        class="m-tree__chevron maz:inline-flex maz:size-[1.25em] maz:flex-none maz:flex-center maz:text-muted"
        :class="[
          isExpanded ? 'maz:rotate-90' : 'maz:rtl:rotate-180',
          { 'm-tree__chevron--open': isExpanded, 'm-tree__chevron--hidden': !isFolder, 'maz:invisible': !isFolder },
        ]"
        aria-hidden="true"
        @click.stop="onToggle"
      >
        <MazSpinner v-if="isLoading" size="1em" color="primary" />
        <svg v-else-if="isFolder" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="m7.5 4.5 5.5 5.5-5.5 5.5" />
        </svg>
      </span>

      <span
        v-if="ctx.multiple.value"
        class="m-tree__checkbox maz:inline-flex maz:size-[1.125em] maz:flex-none maz:flex-center maz:rounded-[0.25rem] maz:text-(--m-tree-accent-foreground,var(--maz-primary-foreground))"
        :class="[`m-tree__checkbox--${checkState}`, checkboxClass]"
        aria-hidden="true"
        @click.stop="onCheck"
      >
        <svg v-if="checkState === 'checked'" class="maz:size-full" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="m5 10.5 3.5 3.5L15 6.5" /></svg>
        <svg v-else-if="checkState === 'mixed'" class="maz:size-full" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M5.5 10h9" /></svg>
      </span>

      <span class="m-tree__icon maz:inline-flex maz:flex-none maz:text-[1.125em] maz:text-muted" aria-hidden="true">
        <MazIcon v-if="item.icon" :icon="item.icon" />
        <MazIcon v-else :icon="isFolder ? (isExpanded ? MazFolderOpen : MazFolder) : MazDocumentText" />
      </span>

      <span
        class="m-tree__label maz:min-w-0 maz:truncate"
        :class="item.status === 'deleted' && 'maz:text-muted maz:line-through'"
      >
        <!--
          @slot item - Replaces the label of an item
          @binding {MazTreeItem} item - The item
          @binding {boolean} expanded - The folder is open
          @binding {boolean} selected - The item is selected (or checked)
          @binding {number} level - Depth of the item, starting at 1
        -->
        <slot name="item" :item="item" :expanded="isExpanded" :selected="isHighlighted" :level="level">
          {{ item.label }}
        </slot>
      </span>

      <span
        v-if="item.status"
        class="m-tree__status maz:ms-auto maz:flex-none maz:text-[0.75em] maz:font-bold"
        :class="[`m-tree__status--${item.status}`, STATUS_CLASS[item.status]]"
      >
        <span aria-hidden="true">{{ ctx.statusLabel(item.status).charAt(0).toUpperCase() }}</span>
        <span class="maz:sr-only">{{ ctx.statusLabel(item.status) }}</span>
      </span>
    </div>
    <!-- eslint-enable vuejs-accessibility/click-events-have-key-events, vuejs-accessibility/no-static-element-interactions -->

    <div
      v-if="isFolder && isRendered"
      ref="panelRef"
      class="m-tree__panel maz:grid"
      :class="isPanelOpen ? 'm-tree__panel--open maz:visible maz:grid-rows-[1fr]' : 'maz:invisible maz:grid-rows-[0fr]'"
    >
      <ul class="m-tree__group maz:m-0 maz:min-h-0 maz:overflow-hidden maz:p-0" role="group">
        <MazTreeNode
          v-for="(child, index) in children"
          :key="child.id"
          :item="child"
          :level="level + 1"
          :set-size="children.length"
          :position="index + 1"
        >
          <template #item="slotProps">
            <slot name="item" v-bind="slotProps">
              {{ slotProps.item.label }}
            </slot>
          </template>
        </MazTreeNode>
      </ul>
    </div>
  </li>
</template>

<style scoped>
.m-tree__row {
  transition: background-color calc(var(--maz-motion-fast, 150ms) * var(--maz-motion-scale, 1))
    var(--maz-easing-out, ease-out);
}

.m-tree__item:focus-visible > .m-tree__row {
  outline: var(--maz-focus-ring-width, 2px) solid var(--maz-focus-ring-color, var(--maz-primary));
  outline-offset: -2px;
}

.m-tree__chevron {
  transition: rotate calc(var(--maz-motion-normal, 250ms) * var(--maz-motion-scale, 1)) var(--maz-easing-out, ease-out);
}

.m-tree__chevron svg {
  inline-size: 100%;
  block-size: 100%;
}

.m-tree__checkbox {
  border-width: 1.5px;
  border-style: solid;
  transition:
    background-color calc(var(--maz-motion-fast, 150ms) * var(--maz-motion-scale, 1)) var(--maz-easing-out, ease-out),
    border-color calc(var(--maz-motion-fast, 150ms) * var(--maz-motion-scale, 1)) var(--maz-easing-out, ease-out);
}

.m-tree__panel {
  transition:
    grid-template-rows calc(var(--maz-motion-normal, 250ms) * 0.7 * var(--maz-motion-scale, 1))
      var(--maz-easing-in-out, ease-in-out),
    visibility 0s linear calc(var(--maz-motion-normal, 250ms) * 0.7 * var(--maz-motion-scale, 1));
}

.m-tree__panel--open {
  transition:
    grid-template-rows calc(var(--maz-motion-normal, 250ms) * var(--maz-motion-scale, 1))
      var(--maz-easing-in-out, ease-in-out),
    visibility 0s linear 0s;
}
</style>
