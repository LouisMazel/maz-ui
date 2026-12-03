<script lang="ts">
import type { InjectionKey, Ref } from 'vue'

export interface MazSidebarMenuContext {
  /**
   * The menu button that is active: the pill slides under it
   */
  setActive: (element: HTMLElement | undefined) => void
  /**
   * A button that is no longer active: the pill hides when it was under it
   */
  unsetActive: (element: HTMLElement | undefined) => void
  /**
   * `true` once the pill is placed: the active button then leaves its background to the pill
   */
  hasPill: Readonly<Ref<boolean>>
}

export const mazSidebarMenuKey: InjectionKey<MazSidebarMenuContext> = Symbol('MazSidebarMenu')
</script>

<script lang="ts" setup>
import { computed, provide, ref, shallowRef } from 'vue'
import { useInjectStrict } from '../composables/useInjectStrict.ts'
import { useSlidingIndicator } from '../composables/useSlidingIndicator.ts'
import { mazSidebarKey } from './MazSidebar.vue'

const sidebar = useInjectStrict(mazSidebarKey, undefined, '[maz-ui](MazSidebarMenu) Must be used inside MazSidebar')

const menuRef = ref<HTMLElement>()
const activeElement = shallowRef<HTMLElement>()

const { style, isReady } = useSlidingIndicator({
  container: menuRef,
  active: activeElement,
  orientation: 'vertical',
  animated: sidebar.animated?.value ?? true,
})

provide(mazSidebarMenuKey, {
  setActive: (element) => {
    activeElement.value = element
  },
  unsetActive: (element) => {
    if (activeElement.value === element)
      activeElement.value = undefined
  },
  hasPill: computed(() => isReady.value && !!activeElement.value),
})

const PILL_CLASS = 'maz:before:pointer-events-none maz:before:absolute maz:before:start-0 maz:before:top-0 maz:before:h-[var(--m-pill-height,0)] maz:before:w-[var(--m-pill-width,0)] maz:before:rounded-md maz:before:opacity-[var(--m-pill-opacity,0)] maz:before:transition-[transform,block-size,opacity] maz:before:duration-[var(--m-pill-duration,0s)] maz:before:ease-[var(--m-pill-easing,ease-out)] maz:before:transform-[var(--m-pill-transform,none)] maz:before:content-[\'\']'

/** The pill is a pseudo-element: the list keeps only its items */
const pillStyle = computed(() => ({
  '--m-pill-opacity': style.value.opacity ?? 1,
  '--m-pill-transform': style.value.transform,
  '--m-pill-width': style.value.width,
  '--m-pill-height': style.value.height,
  '--m-pill-duration': style.value.transitionDuration,
  '--m-pill-easing': style.value.transitionTimingFunction,
}))
</script>

<template>
  <ul
    ref="menuRef"
    class="m-sidebar-menu m-reset-css maz:relative maz:m-0 maz:flex maz:list-none maz:flex-col maz:p-0"
    :class="[sidebar.variant.value === 'floating' ? '--floating maz:gap-px maz:before:bg-foreground/9' : 'maz:gap-1 maz:before:bg-primary/10', PILL_CLASS]"
    :style="pillStyle"
  >
    <slot />
  </ul>
</template>
