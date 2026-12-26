<script lang="ts" setup>
import type { MazColor } from '../types.ts'
import type { MazTimePickerWheelItem } from './MazTimePickerWheel.vue'
import type { ParsedTime } from './utils.ts'
import { useTranslations } from '@maz-ui/translations/composables/useTranslations'
import { computed, onMounted, ref } from 'vue'
import { useInstanceUniqId } from '../../composables/useInstanceUniqId.ts'
import MazTimePickerWheel from './MazTimePickerWheel.vue'
import { buildSlots, formatTime, getPeriodLabels, normalizeTime, pad, parseTime, toMinutes, toTime } from './utils.ts'

const {
  modelValue,
  variant,
  hour12,
  locale,
  step,
  slots,
  min = '00:00',
  max = '23:59',
  disabledTimes = [],
  disabledHours = [],
  color = 'primary',
  disabled = false,
  name,
  startNow = true,
} = defineProps<{
  modelValue?: string | null
  variant: 'wheel' | 'slots'
  hour12: boolean
  locale?: string
  step: number
  slots?: string[]
  min?: string
  max?: string
  disabledTimes?: string[]
  disabledHours?: number[]
  color?: MazColor
  disabled?: boolean
  name?: string
  /** Without a value, the wheels show the current time instead of the first one */
  startNow?: boolean
}>()

const emit = defineEmits<{
  'update:model-value': [value: string]
  'select': [value: string]
}>()

const { t } = useTranslations()
const instanceId = useInstanceUniqId({ componentName: 'MazTimePickerPanel' })

const current = computed(() => parseTime(modelValue))
const disabledSet = computed(() => new Set(disabledTimes.map(item => normalizeTime(item)).filter(Boolean)))

function isAllowed(hours: number, minutes: number) {
  const total = hours * 60 + minutes
  const lower = toMinutes(min)
  const upper = toMinutes(max)

  return !disabledSet.value.has(toTime(hours, minutes))
    && !disabledHours.includes(hours)
    && (Number.isNaN(lower) || total >= lower)
    && (Number.isNaN(upper) || total <= upper)
}

const minuteValues = computed(() => {
  const safeStep = Math.max(1, Math.floor(step) || 1)

  return Array.from({ length: Math.ceil(60 / safeStep) }, (_, index) => index * safeStep)
})

function nearestMinute(minutes: number) {
  return minuteValues.value.reduce((best, item) => (Math.abs(item - minutes) < Math.abs(best - minutes) ? item : best), 0)
}

// Read once mounted: the time of the server is not the one of the browser
const now = ref<number>()

onMounted(() => {
  const date = new Date()
  now.value = date.getHours() * 60 + date.getMinutes()
})

/** The allowed time closest to now, on which the wheels open without a value */
const start = computed(() => {
  if (current.value || !startNow || now.value === undefined)
    return undefined

  let best: ParsedTime | undefined
  let bestDistance = Infinity

  for (let hours = 0; hours < 24; hours++) {
    for (const minutes of minuteValues.value) {
      const distance = Math.abs(hours * 60 + minutes - now.value)
      if (distance < bestDistance && isAllowed(hours, minutes)) {
        best = { hours, minutes }
        bestDistance = distance
      }
    }
  }

  return best
})

/** What the wheels show: the value, else the time they open on */
const shown = computed(() => current.value ?? start.value)

const isPm = computed(() => (shown.value ? shown.value.hours >= 12 : false))
const periodLabels = computed(() => getPeriodLabels(locale))

function toHours24(hourKey: number, pm: boolean) {
  return hour12 ? (hourKey % 12) + (pm ? 12 : 0) : hourKey
}

const hourItems = computed<MazTimePickerWheelItem[]>(() => {
  const keys = hour12
    ? [12, ...Array.from({ length: 11 }, (_, index) => index + 1)]
    : Array.from({ length: 24 }, (_, index) => index)

  return keys.map(key => ({
    key,
    label: hour12 ? String(key) : pad(key),
    disabled: !minuteValues.value.some(minutes => isAllowed(toHours24(key, isPm.value), minutes)),
  }))
})

const minuteItems = computed<MazTimePickerWheelItem[]>(() => minuteValues.value.map(minutes => ({
  key: minutes,
  label: pad(minutes),
  disabled: shown.value ? !isAllowed(shown.value.hours, minutes) : false,
})))

const periodItems = computed<MazTimePickerWheelItem[]>(() => [
  { key: 'am', label: periodLabels.value[0] },
  { key: 'pm', label: periodLabels.value[1] },
])

const hourKey = computed(() => {
  if (!shown.value)
    return undefined

  return hour12 ? (shown.value.hours % 12 || 12) : shown.value.hours
})

const minuteKey = computed(() => (shown.value ? nearestMinute(shown.value.minutes) : undefined))
const periodKey = computed(() => (shown.value ? (isPm.value ? 'pm' : 'am') : undefined))

function wheelKeys(key: string | number | undefined) {
  return current.value ? { modelValue: key } : { startKey: key }
}

function update(hours: number, minutes: number) {
  emit('update:model-value', toTime(hours, minutes))
}

function onHour(key: string | number) {
  const hours = toHours24(Number(key), isPm.value)
  const minutes = minuteKey.value ?? 0

  update(hours, isAllowed(hours, minutes) ? minutes : (minuteValues.value.find(item => isAllowed(hours, item)) ?? minutes))
}

function onMinute(key: string | number) {
  update(shown.value?.hours ?? 0, Number(key))
}

function onPeriod(key: string | number) {
  update(((shown.value?.hours ?? 0) % 12) + (key === 'pm' ? 12 : 0), minuteKey.value ?? 0)
}

function commit() {
  if (!shown.value)
    return

  if (!current.value)
    update(shown.value.hours, shown.value.minutes)

  emit('select', toTime(shown.value.hours, shown.value.minutes))
}

const slotList = computed(() => (slots
  ? slots.map(item => normalizeTime(item)).filter((item): item is string => !!item)
  : buildSlots(min, max, step)))

const slotOptions = computed(() => slotList.value.map(value => ({
  value,
  label: formatTime(value, locale, hour12),
  disabled: disabled || !isAllowed(Number(value.slice(0, 2)), Number(value.slice(3))),
})))

function slotClass(option: { value: string, disabled?: boolean }) {
  const selected = option.value === modelValue
  return [
    selected
      ? 'maz:border-(--m-time-color) maz:bg-(--m-time-color) maz:text-(--m-time-foreground)'
      : 'maz:border-[var(--maz-divider,color-mix(in_oklab,var(--maz-foreground)_18%,transparent))]',
    !selected && !option.disabled && 'maz:hover:border-(--m-time-color)',
    option.disabled ? 'maz:cursor-default maz:line-through maz:opacity-40' : 'maz:cursor-pointer',
  ]
}

function chooseSlot(value: string) {
  emit('update:model-value', value)
  emit('select', value)
}

const labels = computed(() => ({
  hours: t('timePicker.hours'),
  minutes: t('timePicker.minutes'),
  period: t('timePicker.period'),
  slots: t('timePicker.slots'),
}))
</script>

<template>
  <div class="m-time-picker-panel maz:p-2" :class="[`--${variant}`, `--${color}`, { 'maz:min-w-[min(17rem,80vw)]': variant === 'slots' }]" :style="{ '--m-time-color': `var(--maz-${color})`, '--m-time-foreground': `var(--maz-${color}-foreground)` }">
    <div v-if="variant === 'wheel'" class="m-time-picker-panel__wheels maz:relative maz:flex maz:flex-center maz:gap-1 maz:[direction:ltr]">
      <span class="m-time-picker-panel__band maz:pointer-events-none maz:absolute maz:inset-x-0 maz:top-1/2 maz:h-[calc(2.25rem*var(--maz-density-ratio,1))] maz:-translate-y-1/2 maz:rounded-[0.5rem] maz:bg-[color-mix(in_oklab,var(--m-time-color)_14%,transparent)]" aria-hidden="true" />
      <MazTimePickerWheel :items="hourItems" v-bind="wheelKeys(hourKey)" :label="labels.hours" :disabled @update:model-value="onHour" @commit="commit" />
      <span class="m-time-picker-panel__colon maz:relative maz:font-semibold" aria-hidden="true">:</span>
      <MazTimePickerWheel :items="minuteItems" v-bind="wheelKeys(minuteKey)" :label="labels.minutes" :disabled @update:model-value="onMinute" @commit="commit" />
      <MazTimePickerWheel
        v-if="hour12"
        :items="periodItems"
        v-bind="wheelKeys(periodKey)"
        :label="labels.period"
        :disabled
        @update:model-value="onPeriod"
        @commit="commit"
      />
    </div>

    <div v-else class="m-time-picker-panel__slots maz:grid maz:max-h-64 maz:grid-cols-[repeat(auto-fill,minmax(5.5rem,1fr))] maz:gap-1.5 maz:overflow-y-auto" role="radiogroup" :aria-label="labels.slots">
      <!-- eslint-disable-next-line vuejs-accessibility/label-has-for -->
      <label
        v-for="option in slotOptions"
        :key="option.value"
        class="m-time-picker-panel__slot maz:relative maz:flex maz:min-h-[calc(2.25rem*var(--maz-density-ratio,1))] maz:flex-center maz:rounded-[0.5rem] maz:border maz:border-solid maz:px-2 maz:tabular-nums maz:focus-within-ring"
        :class="[{ '--selected': option.value === modelValue, '--disabled': option.disabled }, slotClass(option)]"
      >
        <input
          type="radio"
          class="maz:sr-only"
          :name="name ?? `${instanceId}-slots`"
          :value="option.value"
          :checked="option.value === modelValue"
          :disabled="option.disabled"
          @change="chooseSlot(option.value)"
        >
        <span class="m-time-picker-panel__slot-text">{{ option.label }}</span>
      </label>
    </div>
  </div>
</template>

<style scoped>
.m-time-picker-panel__slot {
  transition:
    background-color calc(var(--maz-motion-fast, 150ms) * var(--maz-motion-scale, 1)) var(--maz-easing-out, ease-out),
    border-color calc(var(--maz-motion-fast, 150ms) * var(--maz-motion-scale, 1)) var(--maz-easing-out, ease-out),
    color calc(var(--maz-motion-fast, 150ms) * var(--maz-motion-scale, 1)) var(--maz-easing-out, ease-out);
}

@media (prefers-reduced-motion: reduce) {
  .m-time-picker-panel__slot {
    transition: none;
  }
}
</style>
