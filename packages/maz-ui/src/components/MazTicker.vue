<script lang="ts" setup>
import type { CSSProperties } from 'vue'
import type { MazSizeUnit } from './types.ts'
import { computed, nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
import { useReducedMotion } from '../composables/useReducedMotion.ts'
import { useResizeObserver } from '../composables/useResizeObserver.ts'
import { hasSlotContent } from '../utils/hasSlotContent.ts'
import { readMotionDuration } from '../utils/motionTokens.ts'

export type MazTickerOrientation = 'horizontal' | 'vertical'

export interface MazTickerProps {
  /**
   * Scrolling direction
   * @type {MazTickerOrientation}
   * @values `'horizontal' | 'vertical'`
   * @default 'horizontal'
   */
  orientation?: MazTickerOrientation
  /**
   * Reverse the scrolling direction
   * @default false
   */
  reverse?: boolean
  /**
   * Duration of one full animation cycle in seconds
   * @default 20
   */
  duration?: number
  /**
   * Gap between repeated content blocks (CSS value)
   * @default '1rem'
   */
  gap?: `${number}rem` | `${number}px` | `${number}%` | `${number}em` | `${number}vw` | `${number}vh`
  /**
   * Minimum number of times the content is duplicated for seamless looping. Copies are added when they do not fill the ticker
   * @default 4
   */
  repeat?: number
  /**
   * Pause animation on mouse hover: the ticker slows down smoothly until it stops, then speeds up again on leave
   * @default false
   */
  pauseOnHover?: boolean
  /**
   * Pause animation when a child element receives focus (it also slows down smoothly)
   * @default false
   */
  pauseOnFocus?: boolean
  /**
   * Programmatic pause control - takes precedence over pauseOnHover and pauseOnFocus
   * @default false
   */
  paused?: boolean
  /**
   * Fade the content in and out on the edges. The edges become transparent, so it works on any background
   * @default true
   */
  overlay?: boolean
  /**
   * Size of the faded zones (CSS value)
   * @default '33%'
   */
  overlaySize?: MazSizeUnit
  /**
   * CSS animation timing function
   * @default 'linear'
   */
  animationTimingFunction?: string
}

const {
  orientation = 'horizontal',
  reverse = false,
  duration = 20,
  gap = '1rem',
  repeat = 4,
  pauseOnHover = false,
  pauseOnFocus = false,
  paused = false,
  overlay = true,
  overlaySize = '33%',
  animationTimingFunction = 'linear',
} = defineProps<MazTickerProps>()

const wrapperElement = ref<HTMLElement>()
const isEased = ref(false)
const { shouldReduceMotion } = useReducedMotion()

let rate = 1
let rafId: number | undefined

function getScrollAnimations() {
  return wrapperElement.value
    ?.getAnimations({ subtree: true })
    .filter(animation => (animation as CSSAnimation).animationName?.includes('m-ticker-scroll')) ?? []
}

const MAX_COPIES = 100
const contentElements = ref<HTMLElement[]>([])
const filledCopies = ref(0)
const copies = computed(() => Math.max(repeat, filledCopies.value))

function syncScrollAnimations() {
  const [reference, ...others] = getScrollAnimations()

  if (!reference)
    return

  for (const animation of others) {
    animation.playbackRate = reference.playbackRate

    if (typeof reference.startTime === 'number')
      animation.startTime = reference.startTime
    else
      animation.currentTime = reference.currentTime
  }
}

async function fillTicker() {
  const first = contentElements.value[0]
  const last = contentElements.value.at(-1)

  if (!wrapperElement.value || !first || !last)
    return

  const [side, dimension] = orientation === 'horizontal'
    ? ['offsetLeft', 'offsetWidth'] as const
    : ['offsetTop', 'offsetHeight'] as const
  const size = wrapperElement.value[dimension]
  const total = Math.abs(last[side] - first[side]) + last[dimension]
  const contentSize = total / copies.value
  const isSizedByContent = Math.abs(size - total) <= 1

  if (contentSize <= 0 || isSizedByContent)
    return

  const previousCopies = copies.value

  filledCopies.value = Math.min(MAX_COPIES, Math.ceil(size / contentSize) + 1)

  if (copies.value <= previousCopies)
    return

  await nextTick()

  if (typeof wrapperElement.value?.getAnimations === 'function')
    syncScrollAnimations()
}

useResizeObserver([wrapperElement, () => contentElements.value[0]], fillTicker)

function easeTo(target: 0 | 1) {
  if (!isEased.value)
    return

  cancelAnimationFrame(rafId!)

  const startRate = rate
  const startTime = performance.now()
  const duration = readMotionDuration('--maz-motion-slower', 450)

  const step = (now: number) => {
    const progress = duration > 0
      ? Math.min(1, (now - startTime) / duration)
      : 1

    rate = startRate + (target - startRate) * (1 - (1 - progress) ** 3)

    for (const animation of getScrollAnimations())
      animation.playbackRate = rate

    rafId = progress < 1
      ? requestAnimationFrame(step)
      : undefined
  }

  rafId = requestAnimationFrame(step)
}

function onPointerEnter(event: PointerEvent) {
  if (pauseOnHover && event.pointerType !== 'touch')
    easeTo(0)
}

function onPointerLeave(event: PointerEvent) {
  if (pauseOnHover && event.pointerType !== 'touch')
    easeTo(1)
}

function onFocusIn() {
  if (pauseOnFocus)
    easeTo(0)
}

function onFocusOut(event: FocusEvent) {
  if (pauseOnFocus && !wrapperElement.value?.contains(event.relatedTarget as Node | null))
    easeTo(1)
}

onMounted(() => {
  isEased.value = typeof wrapperElement.value?.getAnimations === 'function' && !shouldReduceMotion.value
})

onBeforeUnmount(() => cancelAnimationFrame(rafId!))

const cssVars = computed<CSSProperties>(() => ({
  '--m-ticker-duration': `${duration}s`,
  '--m-ticker-gap': gap,
  '--m-ticker-overlay-size': overlaySize,
  '--m-ticker-timing': animationTimingFunction,
}))
</script>

<template>
  <div
    class="m-ticker m-reset-css maz:flex maz:max-h-full maz:max-w-full"
    role="region"
    aria-roledescription="ticker"
    aria-label="Scrolling content"
    :style="cssVars"
    :class="[
      `--${orientation}`,
      orientation === 'horizontal' ? 'maz:flex-row' : 'maz:flex-col',
      {
        '--reverse': reverse,
        '--paused': paused,
        '--pause-on-hover': pauseOnHover,
        '--pause-on-focus': pauseOnFocus,
        '--eased': isEased,
      },
    ]"
  >
    <!-- @slot Static content before the scrolling area -->
    <slot name="before" />

    <div
      ref="wrapperElement"
      class="m-ticker-wrapper maz:relative maz:flex maz:grow maz:overflow-hidden"
      :class="{
        'maz:flex-col': orientation === 'vertical',
        '--fade-start': overlay && !hasSlotContent($slots['overlay-start']),
        '--fade-end': overlay && !hasSlotContent($slots['overlay-end']),
      }"
      @pointerenter="onPointerEnter"
      @pointerleave="onPointerLeave"
      @focusin="onFocusIn"
      @focusout="onFocusOut"
    >
      <div v-if="hasSlotContent($slots['overlay-start'])" class="m-ticker-overlay --start maz:pointer-events-none maz:absolute maz:z-10" :class="orientation === 'horizontal' ? 'maz:inset-y-0 maz:left-0' : 'maz:inset-x-0 maz:top-0'">
        <!-- @slot Custom overlay for the start edge (left in horizontal, top in vertical). Replaces the fade of this edge. -->
        <slot name="overlay-start" />
      </div>

      <div
        v-for="i in copies"
        :key="i"
        ref="contentElements"
        class="m-ticker-content maz:flex maz:shrink-0"
        :class="orientation === 'horizontal' ? 'maz:items-center' : 'maz:flex-col'"
        :aria-hidden="i > 1 ? 'true' : undefined"
      >
        <!-- @slot Content to scroll (repeated for seamless animation) -->
        <slot />
      </div>

      <div v-if="hasSlotContent($slots['overlay-end'])" class="m-ticker-overlay --end maz:pointer-events-none maz:absolute maz:z-10" :class="orientation === 'horizontal' ? 'maz:inset-y-0 maz:right-0' : 'maz:inset-x-0 maz:bottom-0'">
        <!-- @slot Custom overlay for the end edge (right in horizontal, bottom in vertical). Replaces the fade of this edge. -->
        <slot name="overlay-end" />
      </div>
    </div>

    <!-- @slot Static content after the scrolling area -->
    <slot name="after" />
  </div>
</template>

<style scoped>
.m-ticker {
  &.--horizontal {
    & .m-ticker-content {
      animation: m-ticker-scroll-x var(--m-ticker-duration) var(--m-ticker-timing) infinite;
      padding-inline-end: var(--m-ticker-gap);
      gap: var(--m-ticker-gap);
    }

    & .m-ticker-wrapper.--fade-start,
    & .m-ticker-wrapper.--fade-end {
      mask-image:
        linear-gradient(to right, transparent, #000 var(--m-ticker-fade-start, 0%)),
        linear-gradient(to left, transparent, #000 var(--m-ticker-fade-end, 0%));
      mask-composite: intersect;
    }

    & .m-ticker-overlay {
      inline-size: var(--m-ticker-overlay-size);
    }
  }

  &.--vertical {
    & .m-ticker-content {
      animation: m-ticker-scroll-y var(--m-ticker-duration) var(--m-ticker-timing) infinite;
      padding-block-end: var(--m-ticker-gap);
      gap: var(--m-ticker-gap);
    }

    & .m-ticker-wrapper.--fade-start,
    & .m-ticker-wrapper.--fade-end {
      mask-image:
        linear-gradient(to bottom, transparent, #000 var(--m-ticker-fade-start, 0%)),
        linear-gradient(to top, transparent, #000 var(--m-ticker-fade-end, 0%));
      mask-composite: intersect;
    }

    & .m-ticker-overlay {
      block-size: var(--m-ticker-overlay-size);
    }
  }

  & .m-ticker-wrapper.--fade-start {
    --m-ticker-fade-start: var(--m-ticker-overlay-size);
  }

  & .m-ticker-wrapper.--fade-end {
    --m-ticker-fade-end: var(--m-ticker-overlay-size);
  }

  &.--reverse .m-ticker-content {
    animation-direction: reverse;
  }

  &.--paused .m-ticker-content {
    animation-play-state: paused;
  }

  &.--pause-on-hover:not(.--eased) .m-ticker-wrapper:hover .m-ticker-content {
    animation-play-state: paused;
  }

  &.--pause-on-focus:not(.--eased) .m-ticker-wrapper:focus-within .m-ticker-content {
    animation-play-state: paused;
  }
}

@keyframes m-ticker-scroll-x {
  from {
    transform: translateX(0);
  }

  to {
    transform: translateX(-100%);
  }
}

@keyframes m-ticker-scroll-y {
  from {
    transform: translateY(0);
  }

  to {
    transform: translateY(-100%);
  }
}

@media (prefers-reduced-motion: reduce) {
  .m-ticker-content {
    animation-play-state: paused;
  }
}
</style>
