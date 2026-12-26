<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'

export interface MazExpandAnimationProps {
  /**
   * Duration of the opening (the closing is faster), any CSS time
   * @default the `--maz-motion-slow` token of the theme
   */
  duration?: string
  /**
   * Timing function of the animation
   * @default the `--maz-easing-in-out` token of the theme
   */
  timingFunction?: string
  /**
   * Render the content at the first opening only, then keep it mounted (the closing animation still works)
   * @default false
   */
  lazy?: boolean
}

defineOptions({
  inheritAttrs: false,
})

const { duration = undefined, timingFunction = undefined, lazy = false } = defineProps<MazExpandAnimationProps>()

const isOpen = defineModel<boolean>()
const hasOverflowHidden = ref(!isOpen.value)

const hasBeenOpened = ref(!!isOpen.value)
const isContentRendered = computed(() => !lazy || hasBeenOpened.value || !!isOpen.value)

watch(isOpen, (value) => {
  if (value)
    hasBeenOpened.value = true
})

const expandAnimationRef = ref<HTMLDivElement>()

function onTransitionStart() {
  if (!isOpen.value) {
    hasOverflowHidden.value = true
  }
}

function onTransitionEnd() {
  if (isOpen.value) {
    hasOverflowHidden.value = false
  }
}

onMounted(() => {
  expandAnimationRef.value?.addEventListener('transitionstart', onTransitionStart, false)
  expandAnimationRef.value?.addEventListener('transitionend', onTransitionEnd, false)
})

onUnmounted(() => {
  expandAnimationRef.value?.removeEventListener('transitionstart', onTransitionStart, false)
  expandAnimationRef.value?.removeEventListener('transitionend', onTransitionEnd, false)
})
</script>

<template>
  <div
    ref="expandAnimationRef"
    class="m-expand-animation m-reset-css maz:grid maz:max-w-full maz:scrollbar-themed maz:overflow-x-auto"
    :class="isOpen ? 'm-expand-animation--expanded maz:grid-rows-[1fr]' : 'maz:grid-rows-[0fr]'"
    :aria-hidden="!isOpen"
    :inert="!isOpen || undefined"
    role="region"
    :style="{ '--expand-animation-duration': duration, '--expand-animation-timing-function': timingFunction }"
  >
    <div
      class="m-expand-animation__inner maz:max-w-full"
      v-bind="$attrs"
      :class="hasOverflowHidden ? '--overflow-hidden maz:overflow-hidden' : 'maz:overflow-x-auto'"
    >
      <!-- @slot Default Slot - Display content -->
      <slot v-if="isContentRendered" />
    </div>
  </div>
</template>

<style scoped>
.m-expand-animation {
  transition: grid-template-rows
    calc(var(--expand-animation-duration, calc(var(--maz-motion-slow) * var(--maz-motion-scale))) * 0.7)
    var(--expand-animation-timing-function, var(--maz-easing-in-out));
}

.m-expand-animation--expanded {
  transition-duration: var(--expand-animation-duration, calc(var(--maz-motion-slow) * var(--maz-motion-scale)));
}
</style>
