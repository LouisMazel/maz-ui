<script lang="ts">
import type { ComputedRef, InjectionKey } from 'vue'

export type MazListSize = 'sm' | 'md' | 'lg' | 'xl'

export interface MazListContext {
  size: ComputedRef<MazListSize>
}

export const mazListKey: InjectionKey<MazListContext> = Symbol('MazList')

export interface MazListProps {
  /**
   * Title displayed above the block (use the `title` slot for rich content)
   */
  title?: string
  /**
   * Text displayed under the title and its actions, on the full width (use the `description` slot for rich content)
   */
  description?: string
  /**
   * Text displayed under the block: a hint, a summary (use the `footer` slot for rich content)
   */
  footer?: string
  /**
   * Draw a hairline separator between the items
   * @default true
   */
  divider?: boolean
  /**
   * Draw the rounded block (background, hairline edge). Set it to `false` to
   * render the items inline, in a container that already has a background
   * @default true
   */
  bordered?: boolean
  /**
   * Density of the items: height and padding of their row
   * @values `'sm' | 'md' | 'lg' | 'xl'`
   * @default 'md'
   */
  size?: MazListSize
  /**
   * Size of the rounded of the block
   * @values `'none' | 'sm' | 'md' | 'lg' | 'xl'`
   * @default 'lg'
   */
  roundedSize?: 'none' | 'sm' | 'md' | 'lg' | 'xl'
  /**
   * Scroll the items inside the block, the header and the footer staying in
   * place. The list needs a bounded height: a `max-h-*` class, or a flex
   * parent where it can shrink (`min-h-0`)
   * @default false
   */
  scrollable?: boolean
  /**
   * Accessible name of the list when it has no title
   */
  ariaLabel?: string
}
</script>

<script lang="ts" setup>
import { computed, provide, useTemplateRef } from 'vue'
import { useInstanceUniqId } from '../composables/useInstanceUniqId.ts'
import { hasSlotContent } from '../utils/hasSlotContent.ts'
import { useReactiveSlots } from '../utils/reactiveSlots.ts'
import { useScrollOverflow } from '../utils/useScrollOverflow.ts'
import { ROUNDED_SIZE_CLASS } from './constants.ts'

const {
  title,
  description,
  footer,
  divider = true,
  bordered = true,
  size = 'md',
  roundedSize = 'lg',
  scrollable = false,
  ariaLabel,
} = defineProps<MazListProps>()

defineSlots<{
  /** The items of the list (`MazListItem`, `MazListSeparator` to group them under a title) */
  'default': () => unknown
  /** Replace the title above the block */
  'title': () => unknown
  /**
   * Deprecated, use the `title` slot instead
   * @deprecated Use the `title` slot instead
   */
  'header': () => unknown
  /** Content at the end of the title row: a link, a count, an action */
  'header-end': () => unknown
  /** Replace the description under the title row */
  'description': () => unknown
  /** Replace the text under the block */
  'footer': () => unknown
}>()

const slots = useReactiveSlots()

const items = useTemplateRef<HTMLElement>('items')
const { overflowY } = useScrollOverflow(() => scrollable ? items.value : undefined)

const titleId = useInstanceUniqId({ componentName: 'MazList' })
const descriptionId = computed(() => `${titleId.value}-description`)

const hasItems = computed(() => hasSlotContent(slots.default))
const hasTitle = computed(() => !!title || hasSlotContent(slots.title) || hasSlotContent(slots.header))
const hasHeader = computed(() => hasTitle.value || hasSlotContent(slots['header-end']))
const hasDescription = computed(() => !!description || hasSlotContent(slots.description))
const hasFooter = computed(() => !!footer || hasSlotContent(slots.footer))

provide(mazListKey, {
  size: computed(() => size),
})

const ROUNDED_CLASS = { ...ROUNDED_SIZE_CLASS, sm: 'maz:rounded-sm' }
</script>

<template>
  <div class="m-list m-reset-css maz:flex maz:flex-col maz:gap-1.5" :class="{ 'maz:min-h-0': scrollable }">
    <div
      v-if="hasHeader"
      class="m-list__header maz:flex maz:items-baseline maz:gap-3 maz:px-1 maz:pt-1"
    >
      <div v-if="hasTitle" :id="titleId" class="m-list__title maz:min-w-0 maz:flex-1 maz:truncate maz:text-title-4 maz:text-foreground">
        <!-- @slot title - Replace the title above the block -->
        <slot name="title">
          <!-- @slot header - Deprecated, use the `title` slot instead -->
          <slot name="header">
            {{ title }}
          </slot>
        </slot>
      </div>
      <div v-if="hasSlotContent($slots['header-end'])" class="m-list__header-end maz:ms-auto maz:flex maz:flex-none maz:items-center maz:gap-2 maz:text-caption">
        <!-- @slot header-end - Content at the end of the title row: a link, a count, an action -->
        <slot name="header-end" />
      </div>
    </div>

    <div v-if="hasDescription" :id="descriptionId" class="m-list__description maz:px-1 maz:text-caption maz:text-muted">
      <!-- @slot description - Replace the description under the title row -->
      <slot name="description">
        {{ description }}
      </slot>
    </div>

    <div
      v-if="hasItems"
      ref="items"
      class="m-list__items maz:flex maz:flex-col"
      :class="[
        bordered && ['--bordered maz:bg-container', ROUNDED_CLASS[roundedSize]],
        scrollable
          ? 'maz:min-h-0 maz:scrollbar-themed maz:overflow-x-hidden maz:overflow-y-auto'
          : bordered && 'maz:overflow-hidden',
        { '--divider': divider, 'maz:overscroll-y-contain': scrollable && overflowY },
      ]"
      role="list"
      :aria-labelledby="hasTitle ? titleId : undefined"
      :aria-label="hasTitle ? undefined : ariaLabel"
      :aria-describedby="hasDescription ? descriptionId : undefined"
    >
      <!-- @slot default - The items of the list (`MazListItem`) -->
      <slot />
    </div>

    <div v-if="hasFooter" class="m-list__footer maz:px-1 maz:text-caption">
      <!-- @slot footer - Replace the text under the block -->
      <slot name="footer">
        {{ footer }}
      </slot>
    </div>
  </div>
</template>

<style scoped>
.m-list__items {
  /* One device pixel on high density screens, like the native separators. */
  --m-list-hairline: 1px;

  @media (resolution >= 2dppx) {
    --m-list-hairline: 0.5px;
  }

  &.--bordered {
    box-shadow: inset 0 0 0 var(--m-list-hairline) var(--maz-divider);
  }

  &.--divider > :deep(.m-list-item + .m-list-item),
  & > :deep(.m-list-separator:not(:first-child)) {
    border-block-start: var(--m-list-hairline) solid var(--maz-divider);
  }
}
</style>
