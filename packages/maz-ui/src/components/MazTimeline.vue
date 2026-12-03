<script lang="ts" setup>
import type { CSSProperties, HTMLAttributes } from 'vue'

import type { MazIconLike } from '../composables/index.ts'
import type { MazColor, MazColorOrFree, MazSize } from './types.ts'
import { computed, defineAsyncComponent, onBeforeUnmount, onMounted, ref, shallowRef, useId, watch } from 'vue'
import { useMazIconProps } from '../composables/index.ts'
import { useGlobalConfig } from '../composables/useGlobalConfig.ts'
import { resolveColor, resolveColorForeground, shiftColorLightness } from '../utils/freeColor.ts'
import { useReactiveSlots } from '../utils/reactiveSlots.ts'
import { ROUNDED_SIZE_CLASS } from './constants.ts'

export type MazTimelineColor = Exclude<MazColor, 'transparent'>
export type MazTimelineDirection = 'horizontal' | 'vertical' | 'auto'
export type MazTimelineRoundedSize = 'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl' | 'full'
export type MazTimelineStepState = 'completed' | 'active' | 'error' | 'warning' | 'pending'

export interface MazTimelineItem {
  /**
   * Title displayed below (horizontal) or beside (vertical) the step indicator
   */
  title?: string
  /**
   * Subtitle displayed below the title
   */
  subtitle?: string
  /**
   * Icon for the step indicator - can be a component or icon name string
   * Accepts a bare value or a full `MazIconProps` object.
   */
  icon?: MazIconLike
  /**
   * State of the step
   * @type {MazTimelineStepState}
   * @values `'completed' | 'active' | 'error' | 'warning' | 'pending'`
   * @default 'pending'
   */
  state?: MazTimelineStepState
  /**
   * Color of the step beyond its state (a type of event): a theme color or a free CSS color
   * (`#e11d48`, `oklch(...)`, `var(--brand)`). It replaces the color of the state; a `pending` step stays muted
   * @values `'primary' | 'secondary' | 'accent' | 'info' | 'success' | 'warning' | 'destructive' | 'contrast' | 'neutral'`
   */
  color?: MazColorOrFree<MazTimelineColor>
  /**
   * Whether the step is disabled (not clickable, visually muted)
   * @default false
   */
  disabled?: boolean
}

export interface MazTimelineProps {
  /**
   * Index of the active step (v-model)
   */
  modelValue?: number
  /**
   * Array of timeline steps to display
   * @required
   */
  steps: MazTimelineItem[]
  /**
   * Layout direction of the timeline
   * - `'horizontal'`: always horizontal
   * - `'vertical'`: always vertical
   * - `'auto'`: horizontal above breakpoint, vertical below
   * @type {MazTimelineDirection}
   * @values `'horizontal' | 'vertical' | 'auto'`
   * @default 'auto'
   */
  direction?: MazTimelineDirection
  /**
   * CSS media breakpoint for auto direction (below this value → vertical)
   * @default '768px'
   */
  breakpoint?: string
  /**
   * Color theme for active and completed steps
   * @type {MazTimelineColor}
   * @values `'primary' | 'secondary' | 'accent' | 'info' | 'success' | 'warning' | 'destructive' | 'contrast' | 'neutral'`
   * @default 'primary'
   */
  color?: MazTimelineColor
  /**
   * Size of the step indicators and typography
   * @type {MazSize}
   * @values `'mini' | 'xs' | 'sm' | 'md' | 'lg' | 'xl'`
   * @default 'md'
   */
  size?: MazSize
  /**
   * Show step numbers inside the indicators
   * @default true
   */
  showStepNumbers?: boolean
  /**
   * Automatically show a checkmark icon for completed steps
   * @default true
   */
  autoValidateSteps?: boolean
  /**
   * Enable click interaction on steps
   * @default false
   */
  clickable?: boolean
  /**
   * Enable animations (pulse on active, state transitions, the rail fills on scroll, the steps rise when they are first seen)
   * @default true
   */
  animated?: boolean
  /**
   * Border radius of step indicators
   * @type {MazTimelineRoundedSize}
   * @values `'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl' | 'full'`
   * @default 'md'
   */
  roundedSize?: MazTimelineRoundedSize
  /**
   * Maximum number of lines of the subtitle of each step, the rest is cut with an ellipsis (the `subtitle` slot included)
   */
  subtitleLines?: number
}

const {
  modelValue = undefined,
  direction = 'auto',
  breakpoint = '768px',
  color = 'primary',
  showStepNumbers = true,
  autoValidateSteps = true,
  clickable = false,
  animated = true,
  subtitleLines = undefined,
  steps,
} = defineProps<MazTimelineProps>()

/**
 * @event update:modelValue - Emitted when the active step changes
 * @event click-step - Emitted when a step is clicked (only if `clickable` is true)
 */
const emit = defineEmits<{
  /**
   * Emitted when the active step changes
   * @param value - The new active step index
   */
  'update:model-value': [value: number]
  /**
   * Emitted when a clickable step is clicked
   * @param payload - The step data and its index
   */
  'click-step': [payload: { step: MazTimelineItem, index: number }]
}>()

const { size, roundedSize } = useGlobalConfig<{ size: MazSize, roundedSize: MazTimelineRoundedSize }>('MazTimeline', { size: 'md', roundedSize: 'md' })

const MazIcon = defineAsyncComponent(() => import('./MazIcon.vue'))

const slots = useReactiveSlots()
const instanceId = useId()

// --- Responsive direction ---
const isVertical = ref(false)
let mediaQuery: MediaQueryList | undefined

function getStepIconProps(icon?: MazIconLike) {
  return useMazIconProps(() => icon).iconProps.value
}

function cleanupMediaQuery() {
  if (mediaQuery) {
    mediaQuery.removeEventListener('change', onMediaChange)
    mediaQuery = undefined
  }
}

function setupMediaQuery() {
  cleanupMediaQuery()

  if (direction === 'auto') {
    mediaQuery = globalThis.matchMedia(`(min-width: ${breakpoint})`)
    mediaQuery.addEventListener('change', onMediaChange)
    isVertical.value = !mediaQuery.matches
  }
  else {
    isVertical.value = direction === 'vertical'
  }
}

function onMediaChange(event: MediaQueryListEvent) {
  isVertical.value = !event.matches
}

const timelineElement = ref<HTMLElement>()
const unseenSteps = shallowRef(new Set<number>())
let revealObserver: IntersectionObserver | undefined

function revealStep(index: number) {
  if (!unseenSteps.value.has(index))
    return

  const next = new Set(unseenSteps.value)
  next.delete(index)
  unseenSteps.value = next
}

function setupReveal() {
  const items = timelineElement.value?.querySelectorAll<HTMLElement>('.m-timeline-item')

  if (!animated || !items || typeof IntersectionObserver === 'undefined')
    return

  const below = new Map<Element, number>()

  items.forEach((item, index) => {
    if (item.getBoundingClientRect().top > globalThis.innerHeight)
      below.set(item, index)
  })

  if (below.size === 0)
    return

  unseenSteps.value = new Set(below.values())

  revealObserver = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting)
        continue

      revealStep(below.get(entry.target) ?? -1)
      revealObserver?.unobserve(entry.target)
    }
  }, { rootMargin: '0px 0px -10% 0px' })

  for (const item of below.keys())
    revealObserver.observe(item)
}

onMounted(() => {
  setupMediaQuery()
  setupReveal()
})

onBeforeUnmount(() => {
  cleanupMediaQuery()
  revealObserver?.disconnect()
})

watch(
  () => [direction, breakpoint],
  () => setupMediaQuery(),
)

// --- Computed helpers ---
function getStepState(step: MazTimelineItem, index: number): MazTimelineStepState {
  if (step.state) {
    return step.state
  }
  if (modelValue === undefined) {
    return 'pending'
  }
  if (index < modelValue) {
    return 'completed'
  }
  if (index === modelValue) {
    return 'active'
  }
  return 'pending'
}

function isStepActive(step: MazTimelineItem, index: number): boolean {
  return getStepState(step, index) === 'active'
}

function isStepCompleted(step: MazTimelineItem, index: number): boolean {
  return getStepState(step, index) === 'completed'
}

function isConnectorCompleted(index: number): boolean {
  return isStepCompleted(steps[index]!, index)
}

function isConnectorActive(index: number): boolean {
  return isStepActive(steps[index]!, index)
}

const NEUTRAL_STYLE = {
  '--m-timeline-bg': 'var(--maz-neutral)',
  '--m-timeline-fg': 'var(--maz-neutral-foreground)',
  '--m-timeline-border': 'var(--maz-divider)',
  '--m-timeline-accent': 'var(--maz-neutral-foreground)',
  '--m-timeline-color': 'var(--maz-neutral-foreground)',
} as const satisfies CSSProperties

const colorStyles = computed<CSSProperties>(() => color === 'neutral'
  ? NEUTRAL_STYLE
  : {
      '--m-timeline-bg': `var(--maz-${color})`,
      '--m-timeline-fg': `var(--maz-${color}-foreground)`,
    })

const stateColorMap: Record<MazTimelineStepState, string> = {
  completed: 'success',
  active: '',
  error: 'destructive',
  warning: 'warning',
  pending: '',
}

function getStateStyle(state: MazTimelineStepState): CSSProperties | undefined {
  const mappedColor = stateColorMap[state]
  if (!mappedColor || state === 'active') {
    return undefined
  }
  return {
    '--m-timeline-state-bg': `var(--maz-${mappedColor})`,
    '--m-timeline-state-fg': `var(--maz-${mappedColor}-foreground)`,
  }
}

function getStepStyle(step: MazTimelineItem, state: MazTimelineStepState): CSSProperties | undefined {
  if (!step.color || state === 'pending') {
    return getStateStyle(state)
  }
  if (step.color === 'neutral') {
    return {
      ...NEUTRAL_STYLE,
      '--m-timeline-state-bg': 'var(--maz-neutral)',
      '--m-timeline-state-fg': 'var(--maz-neutral-foreground)',
      '--m-timeline-state-border': 'var(--maz-divider)',
    }
  }
  return {
    '--m-timeline-bg': resolveColor(step.color),
    '--m-timeline-fg': resolveColorForeground(step.color),
    '--m-timeline-accent': resolveColor(step.color),
    '--m-timeline-border': 'transparent',
    '--m-timeline-state-bg': resolveColor(step.color),
    '--m-timeline-state-fg': resolveColorForeground(step.color),
    '--m-timeline-color': shiftColorLightness(step.color, -0.1),
  }
}

const subtitleStyle = computed<CSSProperties | undefined>(() => subtitleLines
  ? {
      display: '-webkit-box',
      WebkitBoxOrient: 'vertical',
      WebkitLineClamp: subtitleLines,
      overflow: 'hidden',
    }
  : undefined)

function getStepAriaLabel(step: MazTimelineItem, index: number): string {
  const state = getStepState(step, index)
  const title = step.title
    ? `, ${step.title}`
    : ''
  return `Step ${index + 1}${title}: ${state}`
}

function getStepRole(step: MazTimelineItem): HTMLAttributes['role'] {
  return clickable && !step.disabled
    ? 'button'
    : undefined
}

function getStepTabindex(step: MazTimelineItem): number | undefined {
  return clickable && !step.disabled
    ? 0
    : undefined
}

function onStepClick(step: MazTimelineItem, index: number) {
  if (!clickable || step.disabled) {
    return
  }
  emit('update:model-value', index)
  emit('click-step', { step, index })
}

function onStepKeydown(event: KeyboardEvent, step: MazTimelineItem, index: number) {
  if (!clickable || step.disabled) {
    return
  }

  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault()
    onStepClick(step, index)
    return
  }

  const isHorizontal = !isVertical.value
  const nextKey = isHorizontal ? 'ArrowRight' : 'ArrowDown'
  const prevKey = isHorizontal ? 'ArrowLeft' : 'ArrowUp'

  let targetIndex: number | undefined

  if (event.key === nextKey) {
    targetIndex = findNextEnabledStep(index, 1)
  }
  else if (event.key === prevKey) {
    targetIndex = findNextEnabledStep(index, -1)
  }

  if (targetIndex !== undefined) {
    event.preventDefault()
    const stepElements = (event.currentTarget as HTMLElement)
      .closest('.m-timeline')
      ?.querySelectorAll<HTMLElement>('.m-timeline-step')
    stepElements?.[targetIndex]?.focus()
  }
}

function findNextEnabledStep(fromIndex: number, direction: 1 | -1): number | undefined {
  let index = fromIndex + direction
  while (index >= 0 && index < steps.length) {
    if (!steps[index]!.disabled) {
      return index
    }
    index += direction
  }
  return undefined
}

const hasCheckIcon = computed(() => autoValidateSteps)

const ROUNDED_CLASS = { ...ROUNDED_SIZE_CLASS, none: 'maz:rounded-none' }

const TITLE_SIZE_CLASS: Record<MazSize, string> = {
  mini: 'maz:text-[0.625rem]',
  xs: 'maz:text-xs',
  sm: 'maz:text-xs',
  md: 'maz:text-sm',
  lg: 'maz:text-base',
  xl: 'maz:text-lg',
}

const SUBTITLE_SIZE_CLASS: Record<MazSize, string> = {
  mini: 'maz:text-[0.5rem]',
  xs: 'maz:text-[0.625rem]',
  sm: 'maz:text-[0.65rem]',
  md: 'maz:text-xs',
  lg: 'maz:text-sm',
  xl: 'maz:text-base',
}
</script>

<template>
  <div
    ref="timelineElement"
    class="m-timeline m-reset-css maz:flex maz:items-stretch"
    role="list"
    :aria-label="$attrs['aria-label'] as string ?? 'Timeline'"
    :style="colorStyles"
    :class="[
      `--${size}`,
      `--rounded-${roundedSize}`,
      isVertical ? '--vertical maz:flex-col' : '--horizontal maz:flex-row maz:items-start',
      {
        '--clickable': clickable,
        '--animated': animated,
      },
    ]"
  >
    <div
      v-for="(step, index) in steps"
      :key="`${instanceId}-step-${index}`"
      class="m-timeline-item"
      :class="{
        '--last': index === steps.length - 1,
        '--unseen': unseenSteps.has(index),
      }"
    >
      <div
        class="m-timeline-step"
        :role="getStepRole(step) ?? 'listitem'"
        :aria-label="getStepAriaLabel(step, index)"
        :aria-current="isStepActive(step, index) ? 'step' : undefined"
        :aria-disabled="step.disabled || undefined"
        :tabindex="getStepTabindex(step)"
        :class="[
          `--${getStepState(step, index)}`,
          {
            '--disabled': step.disabled,
          },
        ]"
        :style="getStepStyle(step, getStepState(step, index))"
        v-on="clickable ? { click: () => onStepClick(step, index), keydown: (e: KeyboardEvent) => onStepKeydown(e, step, index) } : {}"
      >
        <div class="m-timeline-indicator maz:flex maz:shrink-0 maz:flex-center" :class="ROUNDED_CLASS[roundedSize]" aria-hidden="true">
          <!--
            @slot indicator - Custom content for the step indicator circle
            @binding {MazTimelineItem} step - The step data
            @binding {number} index - The step index
            @binding {MazTimelineStepState} state - The resolved step state
            @binding {boolean} isActive - Whether the step is active
            @binding {boolean} isCompleted - Whether the step is completed
          -->
          <slot
            name="indicator"
            :step="step"
            :index="index"
            :state="getStepState(step, index)"
            :is-active="isStepActive(step, index)"
            :is-completed="isStepCompleted(step, index)"
          >
            <template v-if="hasCheckIcon && isStepCompleted(step, index)">
              <svg
                class="m-timeline-check-icon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="3"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </template>
            <template v-else-if="step.icon">
              <MazIcon v-bind="getStepIconProps(step.icon)" class="m-timeline-step-icon" />
            </template>
            <span v-else-if="showStepNumbers" class="m-timeline-step-number">
              {{ index + 1 }}
            </span>
          </slot>
        </div>

        <div v-if="step.title || step.subtitle || slots.title || slots.subtitle || slots.content" class="m-timeline-content">
          <!--
            @slot content - Full custom content area replacing title and subtitle
            @binding {MazTimelineItem} step - The step data
            @binding {number} index - The step index
            @binding {MazTimelineStepState} state - The resolved step state
            @binding {boolean} isActive - Whether the step is active
            @binding {boolean} isCompleted - Whether the step is completed
          -->
          <slot
            name="content"
            :step="step"
            :index="index"
            :state="getStepState(step, index)"
            :is-active="isStepActive(step, index)"
            :is-completed="isStepCompleted(step, index)"
          >
            <p v-if="step.title || slots.title" class="m-timeline-title" :class="TITLE_SIZE_CLASS[size]">
              <!--
                @slot title - Custom title content
                @binding {MazTimelineItem} step - The step data
                @binding {number} index - The step index
                @binding {MazTimelineStepState} state - The resolved step state
              -->
              <slot name="title" :step="step" :index="index" :state="getStepState(step, index)">
                {{ step.title }}
              </slot>
            </p>
            <p v-if="step.subtitle || slots.subtitle" class="m-timeline-subtitle" :class="SUBTITLE_SIZE_CLASS[size]" :style="subtitleStyle">
              <!--
                @slot subtitle - Custom subtitle content
                @binding {MazTimelineItem} step - The step data
                @binding {number} index - The step index
                @binding {MazTimelineStepState} state - The resolved step state
              -->
              <slot name="subtitle" :step="step" :index="index" :state="getStepState(step, index)">
                {{ step.subtitle }}
              </slot>
            </p>
          </slot>
        </div>
      </div>

      <div
        v-if="index < steps.length - 1"
        class="m-timeline-connector"
        :class="{
          '--completed': isConnectorCompleted(index),
          '--active': isConnectorActive(index),
        }"
        aria-hidden="true"
      >
        <!--
          @slot connector - Custom connector between steps
          @binding {number} index - The index of the step before this connector
          @binding {boolean} isCompleted - Whether the preceding step is completed
          @binding {boolean} isActive - Whether the preceding step is active
        -->
        <slot
          name="connector"
          :index="index"
          :is-completed="isConnectorCompleted(index)"
          :is-active="isConnectorActive(index)"
        >
          <div class="m-timeline-connector-track">
            <div class="m-timeline-connector-fill" />
          </div>
        </slot>
      </div>
    </div>
  </div>
</template>

<style scoped>
@reference "../tailwindcss/tailwind.css";

.m-timeline {
  /* State color variants derived from --m-timeline-bg / --m-timeline-state-bg
   * via OKLCh lightness offsets (mirrors SCALE_OFFSETS: -700 and -400 steps). */
  --m-timeline-color: oklch(from var(--m-timeline-bg) clamp(0, calc(l - 0.1), 1) c h); /* ↔ scale -700 */
  --m-timeline-color-dark: oklch(from var(--m-timeline-bg) clamp(0, calc(l + 0.06), 1) c h); /* ↔ scale -400 */
  --m-timeline-state-color: oklch(from var(--m-timeline-state-bg) clamp(0, calc(l - 0.1), 1) c h); /* ↔ scale -700 */
  --m-timeline-state-color-dark: oklch(
    from var(--m-timeline-state-bg) clamp(0, calc(l + 0.06), 1) c h
  ); /* ↔ scale -400 */

  /* --- Horizontal layout --- */
  &.--horizontal {
    .m-timeline-item {
      @apply maz:flex maz:flex-1 maz:items-start;

      &.--last {
        @apply maz:flex-none;
      }
    }

    .m-timeline-step {
      @apply maz:flex maz:flex-col maz:items-center maz:gap-2 maz:min-w-14;
    }

    .m-timeline-content {
      @apply maz:text-center;
    }

    .m-timeline-connector {
      @apply maz:flex maz:flex-1 maz:items-center maz:pt-(--m-timeline-indicator-half);
    }

    .m-timeline-connector-track {
      @apply maz:h-(--maz-border-width) maz:w-full;
    }

    .m-timeline-connector-fill {
      @apply maz:h-full maz:w-full maz:origin-left maz:scale-x-0;
    }

    .m-timeline-connector.--completed .m-timeline-connector-fill {
      @apply maz:scale-x-100;
    }
  }

  /* --- Vertical layout --- */
  &.--vertical {
    --m-timeline-rail-from: 1 0;

    .m-timeline-item {
      @apply maz:flex maz:flex-col;
    }

    .m-timeline-step {
      @apply maz:flex maz:flex-row maz:items-center maz:gap-3;
    }

    .m-timeline-content {
      @apply maz:text-left;
    }

    .m-timeline-connector {
      @apply maz:flex maz:items-stretch maz:py-1 maz:pl-(--m-timeline-indicator-half);
    }

    .m-timeline-connector-track {
      @apply maz:relative maz:min-h-6 maz:w-(--maz-border-width) maz:translate-x-px;
    }

    .m-timeline-connector-fill {
      @apply maz:absolute maz:inset-0 maz:h-full maz:w-full maz:origin-top maz:scale-y-0;
    }

    .m-timeline-connector.--completed .m-timeline-connector-fill {
      @apply maz:scale-y-100;
    }
  }

  /* --- Step indicator (base) --- */
  .m-timeline-indicator {
    inline-size: var(--m-timeline-indicator-size);
    block-size: var(--m-timeline-indicator-size);

    @apply maz:bg-(--maz-muted)/30 maz:text-muted;
  }

  /* --- Step states --- */
  .m-timeline-step {
    &.--active .m-timeline-indicator {
      @apply maz:bg-(--m-timeline-bg) maz:text-(--m-timeline-fg);

      border: 1px solid var(--m-timeline-border, transparent);
    }

    &.--completed .m-timeline-indicator {
      @apply maz:bg-(--m-timeline-state-bg) maz:text-(--m-timeline-state-fg);

      border: 1px solid var(--m-timeline-state-border, transparent);
    }

    &.--error .m-timeline-indicator {
      @apply maz:bg-(--m-timeline-state-bg) maz:text-(--m-timeline-state-fg);

      border: 1px solid var(--m-timeline-state-border, transparent);
    }

    &.--warning .m-timeline-indicator {
      @apply maz:bg-(--m-timeline-state-bg) maz:text-(--m-timeline-state-fg);

      border: 1px solid var(--m-timeline-state-border, transparent);
    }

    &.--disabled {
      @apply maz:opacity-40 maz:pointer-events-none;
    }
  }

  /* --- Connector --- */
  .m-timeline-connector-track {
    @apply maz:bg-(--maz-muted)/20;
  }

  .m-timeline-connector-fill {
    background-color: var(--m-timeline-accent, var(--m-timeline-bg));
  }

  .m-timeline-connector.--completed .m-timeline-connector-fill {
    @apply maz:bg-success;
  }

  /* --- Content --- */
  .m-timeline-content {
    @apply maz:flex maz:flex-col maz:gap-0.5;
  }

  .m-timeline-title {
    @apply maz:m-0 maz:type-title-4 maz:text-foreground;
  }

  .m-timeline-subtitle {
    @apply maz:m-0 maz:type-body-sm maz:text-muted;
  }

  /* --- Step number --- */
  .m-timeline-step-number {
    @apply maz:font-bold maz:leading-none;

    font-size: var(--m-timeline-number-size);
  }

  /* --- Step icon --- */
  .m-timeline-step-icon {
    font-size: var(--m-timeline-icon-size);
    inline-size: 1em;
    block-size: 1em;
  }

  /* --- Check icon --- */
  .m-timeline-check-icon {
    inline-size: var(--m-timeline-icon-size);
    block-size: var(--m-timeline-icon-size);
  }

  /* --- Clickable --- */
  &.--clickable .m-timeline-step:not(.--disabled) {
    @apply maz:cursor-pointer;

    &:hover .m-timeline-indicator {
      @apply maz:ring-2 maz:ring-(--m-timeline-color)/30;
    }

    &:focus-visible .m-timeline-indicator {
      @apply maz:outline-hidden maz:ring-2 maz:ring-(--m-timeline-color) maz:ring-offset-2;
    }
  }

  /* --- Animations --- */
  &.--animated {
    .m-timeline-indicator {
      transition-property: background-color, color, border-color, box-shadow;
      transition-duration: calc(var(--maz-motion-normal) * var(--maz-motion-scale));
      transition-timing-function: var(--maz-easing-out);
    }

    .m-timeline-connector-fill {
      transition: scale calc(var(--maz-motion-slower) * var(--maz-motion-scale)) var(--maz-easing-in-out);
    }

    .m-timeline-item {
      transition:
        opacity calc(var(--maz-motion-slow) * var(--maz-motion-scale)) var(--maz-easing-out),
        transform calc(var(--maz-motion-slow) * var(--maz-motion-scale)) var(--maz-easing-out);

      &.--unseen {
        opacity: 0;
        transform: translateY(0.75rem);
      }
    }

    .m-timeline-step.--active .m-timeline-indicator {
      animation: m-timeline-pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
    }
  }

  /* --- Sizes --- */
  &.--mini {
    --m-timeline-indicator-size: 1.25rem;
    --m-timeline-indicator-half: calc(0.625rem - var(--maz-border-width));
    --m-timeline-icon-size: 0.625rem;
    --m-timeline-font-size: 0.625rem;
    --m-timeline-number-size: 0.5rem;
  }

  &.--xs {
    --m-timeline-indicator-size: 1.5rem;
    --m-timeline-indicator-half: calc(0.75rem - var(--maz-border-width));
    --m-timeline-icon-size: 0.75rem;
    --m-timeline-font-size: 0.75rem;
    --m-timeline-number-size: 0.625rem;
  }

  &.--sm {
    --m-timeline-indicator-size: 1.75rem;
    --m-timeline-indicator-half: calc(0.875rem - var(--maz-border-width));
    --m-timeline-icon-size: 0.875rem;
    --m-timeline-font-size: 0.75rem;
    --m-timeline-number-size: 0.625rem;
  }

  &.--md {
    --m-timeline-indicator-size: 2rem;
    --m-timeline-indicator-half: calc(1rem - var(--maz-border-width));
    --m-timeline-icon-size: 1rem;
    --m-timeline-font-size: 0.875rem;
    --m-timeline-number-size: 0.75rem;
  }

  &.--lg {
    --m-timeline-indicator-size: 2.5rem;
    --m-timeline-indicator-half: calc(1.25rem - var(--maz-border-width));
    --m-timeline-icon-size: 1.25rem;
    --m-timeline-font-size: 1rem;
    --m-timeline-number-size: 0.875rem;
  }

  &.--xl {
    --m-timeline-indicator-size: 3rem;
    --m-timeline-indicator-half: calc(1.5rem - var(--maz-border-width));
    --m-timeline-icon-size: 1.5rem;
    --m-timeline-font-size: 1.125rem;
    --m-timeline-number-size: 1rem;
  }
}

/* --- The rail fills while its step scrolls into view (browsers without scroll-driven animations keep the transition above) --- */
@supports (animation-timeline: view()) {
  .m-timeline.--animated {
    &.--vertical .m-timeline-connector,
    &.--horizontal .m-timeline-item {
      view-timeline: --m-timeline-rail block;
    }

    .m-timeline-connector-track {
      transform-origin: left top;
      animation: m-timeline-rail-fill linear both;
      animation-timeline: --m-timeline-rail;
      animation-range: entry 0% cover 40%;
    }

    &.--vertical .m-timeline-connector-track {
      transform-origin: center top;
    }
  }

  [dir='rtl'] .m-timeline.--animated.--horizontal .m-timeline-connector-track {
    transform-origin: right top;
  }
}

@keyframes m-timeline-rail-fill {
  from {
    scale: var(--m-timeline-rail-from, 0 1);
  }

  to {
    scale: 1 1;
  }
}

[dir='rtl'] .m-timeline.--horizontal .m-timeline-connector-fill {
  transform-origin: right;
}

/* --- Pulse animation --- */
@keyframes m-timeline-pulse {
  0%,
  100% {
    box-shadow: 0 0 0 0 color-mix(in srgb, var(--m-timeline-accent, var(--m-timeline-bg)) 90%, transparent);
  }

  50% {
    box-shadow: 0 0 0 6px color-mix(in srgb, var(--m-timeline-accent, var(--m-timeline-bg)) 0%, transparent);
  }
}

/* --- Reduced motion --- */
@media (prefers-reduced-motion: reduce) {
  .m-timeline.--animated .m-timeline-indicator,
  .m-timeline.--animated .m-timeline-connector-track,
  .m-timeline.--animated .m-timeline-connector-fill {
    @apply maz:transition-none!;

    animation: none !important;
  }
}
</style>
