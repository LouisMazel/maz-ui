<script lang="ts" setup>
import type { MazTreeItem } from './types.ts'
import { MazDocumentText } from '@maz-ui/icons/lazy/MazDocumentText'
import { MazFolder } from '@maz-ui/icons/lazy/MazFolder'
import { MazFolderOpen } from '@maz-ui/icons/lazy/MazFolderOpen'
import { computed, inject, nextTick, onMounted, ref, useId, useTemplateRef, watch } from 'vue'
import { useMutationObserver } from '../../composables/useMutationObserver.ts'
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
  actions?: (props: { item: MazTreeItem, active: boolean, level: number }) => unknown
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

const children = computed(() => ctx.getVisibleChildren(item))
const segments = computed(() => ctx.getSegments(item))
const labelId = useId()
const statusId = useId()

const icon = computed(() => {
  if (item.icon)
    return item.icon

  if (isFolder.value)
    return ctx.folderIcon.value ?? (isExpanded.value ? MazFolderOpen : MazFolder)

  return ctx.leafIcon.value ?? MazDocumentText
})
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
/** Only the selection of the single mode gets a background: in `multiple`, the checkbox already shows it */
const hasBackground = computed(() => !ctx.multiple.value && isSelected.value)

const rowClass = computed(() => {
  if (item.disabled)
    return [hasBackground.value && 'maz:bg-[color-mix(in_srgb,var(--m-tree-accent)_14%,transparent)]', 'maz:cursor-not-allowed maz:opacity-50 maz:hover:bg-transparent']

  return [
    'maz:cursor-pointer',
    hasBackground.value
      ? 'maz:bg-[color-mix(in_srgb,var(--m-tree-accent)_14%,transparent)] maz:hover:bg-[color-mix(in_srgb,var(--m-tree-accent)_20%,transparent)]'
      : 'maz:hover:bg-foreground/6',
  ]
})

const checkboxClass = computed(() => checkState.value === 'checked' || checkState.value === 'mixed'
  ? 'maz:border-(--m-tree-accent) maz:bg-(--m-tree-accent)'
  : 'maz:border-foreground/40 maz:bg-[var(--maz-container-bg,var(--maz-surface))]')

const actionsRef = useTemplateRef<HTMLElement>('actionsRef')
const FOCUSABLE = 'a[href], button, input, select, textarea, [tabindex], [contenteditable="true"]'

/** Roving tabindex of the actions: only the ones of the active row are in the tab order */
function syncActionsTabindex() {
  for (const element of actionsRef.value?.querySelectorAll<HTMLElement>(FOCUSABLE) ?? []) {
    const saved = element.dataset.mTreeTabindex

    if (!isTabbable.value) {
      if (saved === undefined)
        element.dataset.mTreeTabindex = element.getAttribute('tabindex') ?? ''

      if (element.getAttribute('tabindex') !== '-1')
        element.setAttribute('tabindex', '-1')
    }
    else if (saved !== undefined) {
      delete element.dataset.mTreeTabindex

      if (saved === '')
        element.removeAttribute('tabindex')
      else
        element.setAttribute('tabindex', saved)
    }
  }
}

watch(isTabbable, syncActionsTabindex, { flush: 'post' })
onMounted(syncActionsTabindex)
useMutationObserver(actionsRef, syncActionsTabindex, { childList: true, subtree: true })

function onRowClick(event: MouseEvent) {
  if (item.disabled || (event.target as HTMLElement).closest('.m-tree__actions'))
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
    :aria-labelledby="item.status ? `${labelId} ${statusId}` : labelId"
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

      <span v-if="icon" class="m-tree__icon maz:inline-flex maz:flex-none maz:text-[1.125em] maz:text-muted" aria-hidden="true">
        <MazIcon :icon="icon" />
      </span>

      <span
        :id="labelId"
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
          <template v-if="segments">
            <template v-for="(segment, index) in segments" :key="index">
              <mark v-if="segment.match" class="m-tree__mark maz:bg-transparent maz:font-semibold maz:text-inherit maz:underline maz:decoration-2 maz:underline-offset-3">{{ segment.text }}</mark>
              <template v-else>{{ segment.text }}</template>
            </template>
          </template>
          <template v-else>{{ item.label }}</template>
        </slot>
      </span>

      <span
        v-if="$slots.actions"
        ref="actionsRef"
        class="m-tree__actions maz:ms-auto maz:flex maz:flex-none maz:items-center maz:gap-1"
        @focusin="ctx.markActive(item)"
      >
        <!--
          @slot actions - Buttons or marks at the end of a row
          @binding {MazTreeItem} item - The item
          @binding {boolean} active - The row is the active one (its actions are in the tab order)
          @binding {number} level - Depth of the item, starting at 1
        -->
        <slot name="actions" :item="item" :active="isTabbable" :level="level" />
      </span>

      <span
        v-if="item.status"
        class="m-tree__status maz:flex-none maz:text-[0.75em] maz:font-bold"
        :class="[`m-tree__status--${item.status}`, STATUS_CLASS[item.status], $slots.actions ? 'maz:ms-1.5' : 'maz:ms-auto']"
      >
        <span aria-hidden="true">{{ ctx.statusLabel(item.status).charAt(0).toUpperCase() }}</span>
        <span :id="statusId" class="maz:sr-only">{{ ctx.statusLabel(item.status) }}</span>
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
          <template v-if="$slots.item" #item="slotProps">
            <slot name="item" v-bind="slotProps" />
          </template>
          <template v-if="$slots.actions" #actions="slotProps">
            <slot name="actions" v-bind="slotProps" />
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
