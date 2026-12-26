<script lang="ts" setup>
import type { HTMLAttributes } from 'vue'
import type { MazListSize } from './MazList.vue'
import { MazChevronRight } from '@maz-ui/icons/lazy/MazChevronRight'
import { computed, defineAsyncComponent, inject, useAttrs } from 'vue'
import { useInstanceUniqId } from '../composables/useInstanceUniqId.ts'
import { useExternalLinks } from '../utils/externalLinks.ts'
import { hasSlotContent } from '../utils/hasSlotContent.ts'
import { useReactiveSlots } from '../utils/reactiveSlots.ts'
import { resolveLinkComponent } from '../utils/resolveLinkComponent.ts'
import MazIcon from './MazIcon.vue'
import { mazListKey } from './MazList.vue'

export interface MazListItemProps {
  /**
   * Title of the row (use the `title` slot for rich content)
   */
  title?: string
  /**
   * Secondary line under the title (use the `subtitle` slot for rich content)
   */
  subtitle?: string
  /**
   * Render the row as a button and emit `click`
   * @default false
   */
  clickable?: boolean
  /**
   * Route of the row (router-link or nuxt-link): the row navigates
   */
  to?: string | Record<string, unknown>
  /**
   * URL of the row: the row is a link
   */
  href?: string
  /**
   * Target of the link (with `href`)
   */
  target?: string
  /**
   * The row can be expanded to show the default slot, with a disclosure chevron.
   * Bind `v-model:open` to control it
   * @default false
   */
  collapsible?: boolean
  /**
   * Whether the collapsible row is expanded
   * @default false
   */
  open?: boolean
  /**
   * Position of the disclosure chevron of a collapsible row: before the content, or at the very end of the row, after the actions
   * @values `'start' | 'end'`
   * @default 'start'
   */
  chevronPosition?: 'start' | 'end'
  /**
   * Highlight the row: selected item, or the item linked to what is hovered elsewhere. A button or a static row gets
   * `aria-current="true"`, an `href` link `aria-current="page"`; a `to` link gets the `aria-current` of its router
   * @default false
   */
  active?: boolean
  /**
   * Disable the row (clickable and collapsible rows only)
   * @default false
   */
  disabled?: boolean
  /**
   * Density of the row; inherited from the parent `MazList` when omitted
   * @values `'sm' | 'md' | 'lg' | 'xl'`
   */
  size?: MazListSize
  /**
   * Class of the expanded content of a collapsible row, or of the content zone of a non-collapsible row (padding, background...)
   */
  contentClass?: HTMLAttributes['class']
  /**
   * Render the expanded content at the first opening only, then keep it mounted
   * @default false
   */
  lazy?: boolean
  /**
   * Let the title and the subtitle wrap on several lines instead of truncating them (long descriptions, settings)
   * @default false
   */
  wrap?: boolean
}

defineOptions({
  inheritAttrs: false,
})

const {
  title,
  subtitle,
  clickable = false,
  to,
  href,
  target,
  collapsible = false,
  chevronPosition = 'start',
  active = false,
  disabled = false,
  size,
  contentClass = undefined,
  lazy = false,
  wrap = false,
} = defineProps<MazListItemProps>()

const emits = defineEmits<{
  /**
   * Emitted when a clickable or collapsible row is clicked
   * @property {MouseEvent} event the click event
   */
  click: [event: MouseEvent]
}>()

defineSlots<{
  /** Interactive leading content (a checkbox, a favorite button), outside of the clickable area, before the chevron and the `start` slot */
  'start-actions': () => unknown
  /** Leading content: an icon, an avatar, a badge. Part of the clickable area, not interactive */
  'start': () => unknown
  /** Replace the title */
  'title': () => unknown
  /** Replace the subtitle */
  'subtitle': () => unknown
  /** Trailing content inside the row (counts, badges, a value): part of the clickable area, not interactive */
  'end': () => unknown
  /** Interactive trailing content (buttons, switches, menus), outside of the clickable area */
  'actions': () => unknown
  /** Expanded content of a collapsible row; on a non-collapsible row, a content zone always visible under the row, outside of the clickable area (a form, a description, a preview) */
  'default': (props: { open: boolean }) => unknown
}>()

const MazExpandAnimation = defineAsyncComponent(() => import('./MazExpandAnimation.vue'))

const slots = useReactiveSlots()

const openModel = defineModel<boolean>('open', { default: false })

const list = inject(mazListKey, undefined)
const resolvedSize = computed<MazListSize>(() => size ?? list?.size.value ?? 'md')

const contentId = useInstanceUniqId({ componentName: 'MazListItem' })

const isLink = computed(() => !collapsible && (!!to || !!href))

/** A router link sets its own `aria-current`: an active `href` is the current page, another active row the current item */
const ariaCurrent = computed(() => {
  if (!active || to)
    return undefined

  return isLink.value ? 'page' : 'true'
})
const isInteractive = computed(() => clickable || collapsible || isLink.value)

const tag = computed(() => {
  if (isLink.value) {
    return to
      ? resolveLinkComponent()
      : 'a'
  }
  return isInteractive.value ? 'button' : 'div'
})

const linkAttrs = computed(() => {
  if (!isLink.value)
    return {}
  return to
    ? { to }
    : {
        href,
        target,
        rel: target === '_blank'
          ? 'noopener noreferrer'
          : undefined,
      }
})

const attrs = useAttrs()

// Functions, not computed: the attributes are not reactive
/** The accessible name of an interactive row goes on its button or its link */
function getNameAttrs() {
  return isInteractive.value
    ? { 'aria-label': attrs['aria-label'] as string | undefined, 'aria-labelledby': attrs['aria-labelledby'] as string | undefined }
    : {}
}

function getRootAttrs() {
  return isInteractive.value
    ? { ...attrs, 'aria-label': undefined, 'aria-labelledby': undefined }
    : attrs
}

const { onLinkClick } = useExternalLinks()

function onClick(event: MouseEvent) {
  if (!disabled && isLink.value && !to)
    onLinkClick(event, href, target)

  if (disabled) {
    event.preventDefault()
    return
  }
  if (collapsible)
    openModel.value = !openModel.value
  emits('click', event)
}

const SIZE_CLASS = {
  sm: 'maz:min-h-9 maz:gap-2.5 maz:px-3 maz:py-1.5',
  md: 'maz:min-h-11 maz:gap-3 maz:px-3 maz:py-2',
  lg: 'maz:min-h-14 maz:gap-3 maz:px-4 maz:py-2.5',
  xl: 'maz:min-h-16 maz:gap-4 maz:px-5 maz:py-3',
} as const satisfies Record<MazListSize, string>

/** The space between the edge of the row and the controls outside of its clickable area: the padding of the row */
const EDGE_MARGIN = {
  sm: { start: 'maz:ms-3', end: 'maz:me-3' },
  md: { start: 'maz:ms-3', end: 'maz:me-3' },
  lg: { start: 'maz:ms-4', end: 'maz:me-4' },
  xl: { start: 'maz:ms-5', end: 'maz:me-5' },
} as const satisfies Record<MazListSize, { start: string, end: string }>

/** The classes keep the sizes of the default density, the style scales them with the active density */
const SIZE_UNITS = {
  sm: { height: 9, paddingBlock: 1.5 },
  md: { height: 11, paddingBlock: 2 },
  lg: { height: 14, paddingBlock: 2.5 },
  xl: { height: 16, paddingBlock: 3 },
} as const satisfies Record<MazListSize, { height: number, paddingBlock: number }>

const sizeStyle = computed(() => {
  const { height, paddingBlock } = SIZE_UNITS[resolvedSize.value]

  return {
    minHeight: `calc(var(--maz-space, 0.25rem) * ${height} * var(--maz-density-ratio, 1))`,
    paddingBlock: `calc(var(--maz-space, 0.25rem) * ${paddingBlock} * var(--maz-density-ratio, 1))`,
  }
})

/** Half of the padding of the text: the controls never touch the edges of the row */
const actionsStyle = computed(() => ({
  paddingBlock: `calc(var(--maz-space, 0.25rem) * ${SIZE_UNITS[resolvedSize.value].paddingBlock / 2} * var(--maz-density-ratio, 1))`,
}))

const hasText = computed(() => !!title || !!subtitle || hasSlotContent(slots.title) || hasSlotContent(slots.subtitle))
</script>

<template>
  <div
    class="m-list-item m-reset-css maz:flex maz:flex-col"
    :class="{
      '--active': active,
      '--open': collapsible && openModel,
      '--disabled': disabled,
    }"
    role="listitem"
    v-bind="getRootAttrs()"
  >
    <div class="m-list-item__row maz:group/list-row maz:relative maz:flex maz:items-center" :class="{ 'maz:bg-foreground/3': active || (collapsible && openModel) }">
      <!-- Above the stretched area of the main element, which comes after it -->
      <div v-if="hasSlotContent($slots['start-actions'])" class="m-list-item__start-actions maz:relative maz:z-1 maz:flex maz:flex-none maz:items-center maz:gap-2" :class="EDGE_MARGIN[resolvedSize].start" :style="actionsStyle">
        <!-- @slot start-actions - Interactive leading content (a checkbox, a favorite button), outside of the clickable area, before the chevron and the `start` slot -->
        <slot name="start-actions" />
      </div>

      <!-- Its `before` stretches the clickable area, the hover and the focus ring over the whole row, actions and chevron included -->
      <component
        :is="tag"
        v-bind="{ ...linkAttrs, ...getNameAttrs() }"
        class="m-list-item__main maz:flex maz:min-w-0 maz:flex-1 maz:items-center maz:text-start maz:text-foreground"
        :class="[
          SIZE_CLASS[resolvedSize],
          isInteractive && 'maz:cursor-interactive maz:border-none maz:bg-transparent maz:no-underline maz:outline-hidden',
          isInteractive && 'maz:before:absolute maz:before:inset-0 maz:before:transition-colors maz:before:duration-fast',
          isInteractive && 'maz:focus-visible:before:bg-foreground/5 maz:focus-visible:before:outline-(length:--maz-focus-ring-width,2px) maz:focus-visible:before:-outline-offset-2 maz:focus-visible:before:outline-(--maz-focus-ring-color,var(--maz-primary))',
          isInteractive && !disabled && 'maz:group-hover/list-row:before:bg-foreground/3',
          disabled && 'maz:disabled-state',
          hasSlotContent($slots.actions) && 'maz:pe-2',
        ]"
        :style="sizeStyle"
        :type="tag === 'button' ? 'button' : undefined"
        :disabled="tag === 'button' && disabled ? true : undefined"
        :aria-disabled="isLink && disabled ? true : undefined"
        :aria-current="ariaCurrent"
        :aria-expanded="collapsible ? openModel : undefined"
        :aria-controls="collapsible ? contentId : undefined"
        @click="isInteractive && onClick($event)"
      >
        <MazIcon
          v-if="collapsible && chevronPosition === 'start'"
          :icon="MazChevronRight"
          class="m-list-item__chevron maz:relative maz:size-3.5 maz:flex-none maz:text-muted maz:transition-transform maz:duration-normal maz:ease-spring maz:motion-reduce:transition-none"
          :class="{ 'maz:rotate-90': openModel }"
          aria-hidden="true"
        />

        <span v-if="hasSlotContent($slots.start)" class="m-list-item__start maz:relative maz:flex maz:flex-none maz:items-center">
          <!-- @slot start - Leading content: an icon, an avatar, a badge. Part of the clickable area, not interactive -->
          <slot name="start" />
        </span>

        <span v-if="hasText" class="m-list-item__text maz:relative maz:flex maz:min-w-0 maz:flex-1 maz:flex-col">
          <span class="m-list-item__title maz:type-label" :class="!wrap && 'maz:truncate'">
            <!-- @slot title - Replace the title -->
            <slot name="title">{{ title }}</slot>
          </span>
          <span v-if="subtitle || hasSlotContent($slots.subtitle)" class="m-list-item__subtitle maz:text-caption" :class="!wrap && 'maz:truncate'">
            <!-- @slot subtitle - Replace the subtitle -->
            <slot name="subtitle">{{ subtitle }}</slot>
          </span>
        </span>

        <span v-if="hasSlotContent($slots.end)" class="m-list-item__end maz:relative maz:flex maz:flex-none maz:items-center maz:gap-1.5 maz:text-body-sm maz:text-muted" :class="{ 'maz:ms-auto': !hasText }">
          <!-- @slot end - Trailing content inside the row (counts, badges, a value): part of the clickable area, not interactive -->
          <slot name="end" />
        </span>
      </component>

      <div v-if="hasSlotContent($slots.actions)" class="m-list-item__actions maz:relative maz:me-3 maz:flex maz:flex-none maz:items-center maz:gap-2" :style="actionsStyle">
        <!-- @slot actions - Interactive trailing content (buttons, switches, menus), outside of the clickable area -->
        <slot name="actions" />
      </div>

      <!-- Last in the row, after the actions: a click on it reaches the stretched area of the main element -->
      <MazIcon
        v-if="collapsible && chevronPosition === 'end'"
        :icon="MazChevronRight"
        class="m-list-item__chevron maz:pointer-events-none maz:relative maz:size-3.5 maz:flex-none maz:text-muted maz:transition-transform maz:duration-normal maz:ease-spring maz:motion-reduce:transition-none"
        :class="[
          EDGE_MARGIN[resolvedSize].end,
          { 'maz:rotate-90': openModel, 'maz:disabled-opacity': disabled },
        ]"
        aria-hidden="true"
      />
    </div>

    <MazExpandAnimation v-if="collapsible" :id="contentId" v-model="openModel" duration="calc(var(--maz-motion-normal, 200ms) * var(--maz-motion-scale, 1))" :lazy>
      <div class="m-list-item__content maz:bg-foreground/3" :class="contentClass ?? 'maz:px-3 maz:pt-1 maz:pb-3'">
        <!-- @slot default - Expanded content of a collapsible row -->
        <slot :open="openModel" />
      </div>
    </MazExpandAnimation>

    <div v-else-if="hasSlotContent($slots.default)" class="m-list-item__content" :class="contentClass ?? 'maz:px-3 maz:pb-3'">
      <slot :open="false" />
    </div>
  </div>
</template>
