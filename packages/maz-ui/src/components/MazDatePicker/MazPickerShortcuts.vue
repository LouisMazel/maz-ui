<script lang="ts" setup>
import type { MazColor } from '../types.ts'
import type { MazDatePickerRangeValue, MazDatePickerShortcut, MazDatePickerValue } from './types.ts'
import { ref, watch } from 'vue'

import MazBtn from '../MazBtn.vue'

const props = defineProps<{
  color: MazColor
  modelValue: MazDatePickerValue
  shortcuts: MazDatePickerShortcut[]
  double: boolean
  shortcut: MazDatePickerShortcut['identifier'] | undefined
  disabled: boolean
}>()

const emits = defineEmits(['update:model-value'])

const selectedShortcut = ref<MazDatePickerShortcut['identifier'] | undefined>(props.shortcut)

function selectShortcut(value: MazDatePickerShortcut['value'], identifier: MazDatePickerShortcut['identifier']) {
  selectedShortcut.value = identifier
  emits('update:model-value', value)
}

watch(
  () => props.modelValue,
  (value) => {
    const values = value as MazDatePickerRangeValue
    if (!values?.end) {
      selectedShortcut.value = undefined
    }
  },
)

watch(
  () => props.shortcut,
  (shortcut) => {
    const newShortcut = props.shortcuts && props.shortcuts.find(({ identifier }) => shortcut === identifier)
    if (newShortcut) {
      const { value, identifier } = newShortcut
      selectShortcut(value, identifier)
    }
  },
  { immediate: true },
)
</script>

<template>
  <div class="maz-picker-shortcuts maz:flex maz:max-h-75 maz:scrollbar-none maz:flex-col maz:items-stretch maz:gap-1.5 maz:overflow-y-auto maz:border-e maz:border-divider maz:p-2 maz:[-ms-overflow-style:none]">
    <MazBtn
      v-for="{ identifier, label, value } in shortcuts"
      :key="identifier"
      type="button"
      size="sm"
      :disabled
      :color="identifier === selectedShortcut ? props.color : 'transparent'"
      class="maz:flex-none maz:truncate maz:rounded-full! maz:text-xs!" :class="[
        identifier === selectedShortcut ? '--is-selected' : 'maz:border! maz:border-divider!',
      ]"
      @click.stop="selectShortcut(value, identifier)"
    >
      {{ label }}
    </MazBtn>
  </div>
</template>

<style scoped>
.maz-picker-shortcuts::-webkit-scrollbar {
  display: none;
}
</style>
