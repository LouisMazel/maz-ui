<script lang="ts" setup>
import { MazXMark } from '@maz-ui/icons/lazy/MazXMark'
import { useTranslations } from '@maz-ui/translations/composables/useTranslations'
import { computed, inject } from 'vue'
import { FIELD_CLEAR_CONTEXT } from './fieldClear.ts'

const { visible, label } = defineProps<{
  visible: boolean
  label?: string
}>()

defineEmits<{ clear: [] }>()

const { t } = useTranslations()
const field = inject(FIELD_CLEAR_CONTEXT, undefined)
const size = computed(() => field?.size.value)
</script>

<template>
  <Transition name="m-input-end-action" :css="field?.animated.value ?? true">
    <button
      v-if="visible"
      type="button"
      class="m-input-clear maz:flex maz:cursor-pointer maz:rounded-full maz:border-none maz:bg-transparent maz:text-muted maz:focus-ring maz:hover:text-foreground"
      :class="[size === 'mini' ? 'maz:p-0' : 'maz:p-0.5', { 'maz:-outline-offset-2!': size === 'mini' || size === 'xs' }]"
      :aria-label="label || t('input.clear')"
      @click.stop="$emit('clear')"
    >
      <MazXMark class="maz:text-xl" />
    </button>
  </Transition>
</template>

<style scoped>
.m-input-end-action-enter-active {
  transition:
    opacity calc(var(--maz-motion-normal, 200ms) * var(--maz-motion-scale, 1)) var(--maz-easing-out, ease-out),
    transform calc(var(--maz-motion-normal, 200ms) * var(--maz-motion-scale, 1)) var(--maz-easing-spring, ease-out);
}

.m-input-end-action-leave-active {
  transition:
    opacity calc(var(--maz-motion-normal, 200ms) * 0.7 * var(--maz-motion-scale, 1)) var(--maz-easing-in, ease-in),
    transform calc(var(--maz-motion-normal, 200ms) * 0.7 * var(--maz-motion-scale, 1)) var(--maz-easing-in, ease-in);
}

.m-input-end-action-enter-from,
.m-input-end-action-leave-to {
  opacity: 0;
  transform: scale(0.6);
}
</style>
