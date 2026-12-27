<script lang="ts" setup>
import type { HTMLAttributes } from 'vue'
import { computed } from 'vue'

export interface MazProgressiveBlurProps {
  /** The class of the component */
  class?: HTMLAttributes['class']
  /**
   * Edge of the parent where the blur is the strongest. `start` and `end` follow the reading direction
   * @values `'top' | 'bottom' | 'start' | 'end'`
   * @default 'bottom'
   */
  position?: 'top' | 'bottom' | 'start' | 'end'
  /**
   * Size of the blurred band, from the edge toward the content (its height, or its width for `start` and `end`). Any CSS length
   * @default '6rem'
   */
  height?: string
  /**
   * Blur of the edge, in pixels
   * @default 12
   */
  strength?: number
}

const {
  class: className = undefined,
  position = 'bottom',
  height = '6rem',
  strength = 12,
} = defineProps<MazProgressiveBlurProps>()

const POSITION_CLASS: Record<NonNullable<MazProgressiveBlurProps['position']>, string> = {
  bottom: 'maz:inset-x-0 maz:inset-be-0 maz:h-(--m-progressive-blur-size) maz:[--m-progressive-blur-direction:to_bottom]',
  top: 'maz:inset-x-0 maz:inset-bs-0 maz:h-(--m-progressive-blur-size) maz:[--m-progressive-blur-direction:to_top]',
  end: 'maz:inset-y-0 maz:inset-e-0 maz:w-(--m-progressive-blur-size) maz:[--m-progressive-blur-direction:to_right] maz:[&:dir(rtl)]:[--m-progressive-blur-direction:to_left]',
  start: 'maz:inset-y-0 maz:inset-s-0 maz:w-(--m-progressive-blur-size) maz:[--m-progressive-blur-direction:to_left] maz:[&:dir(rtl)]:[--m-progressive-blur-direction:to_right]',
}

const LAYER_COUNT = 6

const layers = computed(() => {
  const weight = (LAYER_COUNT + 1) / 2

  return Array.from({ length: LAYER_COUNT }, (_, index) => ({
    blur: `${Math.round(((strength / LAYER_COUNT) * (index + 1) / weight) * 100) / 100}px`,
    from: `${(index / LAYER_COUNT) * 100}%`,
    to: `${((index + 1) / LAYER_COUNT) * 100}%`,
  }))
})
</script>

<template>
  <div
    class="m-progressive-blur m-reset-css maz:pointer-events-none maz:absolute maz:z-1"
    :class="[`m-progressive-blur--${position}`, POSITION_CLASS[position], className]"
    :style="{ '--m-progressive-blur-size': height }"
    aria-hidden="true"
  >
    <span
      v-for="(layer, index) in layers"
      :key="index"
      class="m-progressive-blur__layer maz:absolute maz:inset-0 maz:mask-[linear-gradient(var(--m-progressive-blur-direction),transparent_var(--m-progressive-blur-from),#000_var(--m-progressive-blur-to))] maz:backdrop-blur-(--m-progressive-blur-amount)"
      :style="{ '--m-progressive-blur-amount': layer.blur, '--m-progressive-blur-from': layer.from, '--m-progressive-blur-to': layer.to }"
    />
  </div>
</template>

<style scoped>
@supports not ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px))) {
  .m-progressive-blur__layer {
    display: none;
  }

  .m-progressive-blur {
    background-image: linear-gradient(
      var(--m-progressive-blur-direction),
      transparent,
      color-mix(in oklab, var(--maz-surface, white) 85%, transparent)
    );
  }
}
</style>
