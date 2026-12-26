<script lang="ts" setup>
import type { HTMLAttributes } from 'vue'
import type { MazDatePickerPartialRangeValue, MazDatePickerShortcut, MazDatePickerValue } from './MazDatePicker/types.ts'
import type { DateTimeFormatOptions } from './MazDatePicker/utils.ts'
import type { MazInputProps } from './MazInput.vue'
import type { MazPopoverProps } from './MazPopover.vue'
import type { MazColor } from './types.ts'
import { MazCalendar } from '@maz-ui/icons/lazy/MazCalendar'
import { MazClock } from '@maz-ui/icons/lazy/MazClock'
import { MazChevronDown } from '@maz-ui/icons/raw/MazChevronDown'
import { useTranslations } from '@maz-ui/translations/composables/useTranslations'
import { formatDate } from '@maz-ui/utils/helpers/formatDate'
import dayjs from 'dayjs/esm/index.js'
import customParseFormat from 'dayjs/esm/plugin/customParseFormat/index.js'
import isBetween from 'dayjs/esm/plugin/isBetween/index.js'
import {
  computed,

  onBeforeMount,
  ref,
  useTemplateRef,
  watch,
} from 'vue'
import { useInstanceUniqId } from '../composables/useInstanceUniqId.ts'

import MazPickerContainer from './MazDatePicker/MazPickerContainer.vue'
import {
  checkValueWithMinMaxDates,
  getDefaultsShortcuts,
  getFormattedDate,
  getISODate,
  getRangeFormattedDate,
  getRangeISODate,
  isRangeValue,
  isValueDisabledDate,
  isValueDisabledWeekly,
} from './MazDatePicker/utils.ts'
import MazFieldClear from './MazField/MazFieldClear.vue'
import MazIcon from './MazIcon.vue'
import MazInput from './MazInput.vue'
import MazPopover from './MazPopover.vue'

defineOptions({
  inheritAttrs: false,
})

const {
  id,
  style: styleProp,
  class: classProp,
  inputProps,
  modelValue,
  format = 'YYYY-MM-DD',
  label,
  placeholder,
  inputDateFormat = { dateStyle: 'medium', timeStyle: 'short' },
  inputDateTransformer,
  locale: localeProp,
  hideHeader = false,
  disabled = false,
  clearable = false,
  firstDayOfWeek = 0,
  autoClose = false,
  customElementSelector,
  double = false,
  inline = false,
  color = 'primary',
  pickerPosition = 'auto',
  pickerPreferPosition = 'bottom-start',
  pickerFallbackPosition = 'top-start',
  time = false,
  onlyTime = false,
  minuteInterval = 5,
  shortcuts = true,
  shortcut,
  minDate,
  maxDate,
  minMaxAuto = true,
  disabledWeekly = [],
  disabledDates = [],
  disabledHours = [],
  block,
  range = false,
  transition = 'scale-fade',
} = defineProps<MazDatePickerProps>()

const emits = defineEmits<{
  /**
   * Emitted when the picker value changes
   * @property {MazDatePickerValue | undefined} value - The new selected value
   */
  'update:model-value': [value: MazDatePickerValue | undefined]

  /**
   * Emitted when the picker closes
   */
  'close': [void]
}>()

const { t, locale } = useTranslations()

export type { MazDatePickerPartialRangeValue, MazDatePickerRangeValue, MazDatePickerShortcut, MazDatePickerValue } from './MazDatePicker/types.ts'

dayjs.extend(customParseFormat)
dayjs.extend(isBetween)

export interface MazDatePickerProps {
  /**
   * The unique identifier of the component
   * @type {string}
   */
  id?: string

  /**
   * The inline style object for the component
   * @type {HTMLAttributes['style']}
   */
  style?: HTMLAttributes['style']

  /**
   * The CSS class(es) to apply to the component
   * @type {HTMLAttributes['class']}
   */
  class?: HTMLAttributes['class']

  /**
   * The props to apply to the input component
   * @default undefined
   * @type {MazInputProps}
   */
  inputProps?: MazInputProps

  /**
   * The value of the date picker component
   * If an object is provided, the picker will be a range picker
   * @type {MazDatePickerValue}
   * @default undefined
   */
  modelValue?: MazDatePickerValue

  /**
   * The format pattern for date display and parsing
   * @type {string}
   * @default 'YYYY-MM-DD'
   * @example 'YYYY-MM-DD', 'DD/MM/YYYY', 'YYYY-MM-DD HH:mm'
   */
  format?: string

  /**
   * Controls whether the picker window is open
   * @type {boolean}
   * @default false
   * @model
   */
  open?: boolean

  /**
   * The label text displayed above the input field
   * @type {string}
   */
  label?: string

  /**
   * The placeholder text shown when no value is selected
   * @type {string}
   */
  placeholder?: string

  /**
   * The Intl.DateTimeFormatOptions for styling the input date display
   * @type {Intl.DateTimeFormatOptions}
   * @default { dateStyle: 'medium', timeStyle: 'short' }
   */
  inputDateFormat?: Intl.DateTimeFormatOptions

  /**
   * Custom function to transform the formatted date display
   * @type {Function}
   * @param {object} payload - The transformation payload
   * @param {string} payload.formattedDate - The formatted date string
   * @param {MazDatePickerValue} payload.value - The current picker value
   * @param {string} payload.locale - The current locale
   * @returns {string} The transformed date string
   */
  inputDateTransformer?: (payload: { formattedDate?: string, value?: MazDatePickerValue, locale: string }) => string

  /**
   * The locale string for date formatting and localization
   * @example 'en-US', 'fr-FR', 'de-DE'
   */
  locale?: string

  /**
   * Controls whether the calendar header is hidden
   * @default false
   */
  hideHeader?: boolean

  /**
   * Controls whether the component is disabled
   * @default false
   */
  disabled?: boolean

  /**
   * Shows a button in the field that clears the value, once there is one (not with `inline`). The value becomes `undefined` (`{ start: undefined, end: undefined }` for a range)
   * @default false
   */
  clearable?: boolean

  /**
   * The first day of the week in the calendar
   * @values 0, 1, 2, 3, 4, 5, 6
   * @default 0
   * @example 0 (Sunday), 1 (Monday), 6 (Saturday)
   */
  firstDayOfWeek?: 0 | 1 | 2 | 3 | 4 | 5 | 6

  /**
   * Controls whether the picker closes automatically after date selection
   * @default false
   */
  autoClose?: boolean

  /**
   * CSS selector for a custom element that triggers the picker
   * @example '#my-button', '.trigger-class'
   */
  customElementSelector?: string

  /**
   * Controls whether the picker displays two months side by side
   * @default false
   */
  double?: boolean

  /**
   * Controls whether the picker is displayed inline without input field
   * @default false
   */
  inline?: boolean

  /**
   * The color theme of the component
   * @type {MazColor}
   * @values primary, secondary, success, destructive, warning, info, accent, contrast, neutral
   * @default 'primary'
   */
  color?: MazColor

  /**
   * The position where the picker popover should appear
   * @type {MazPopoverProps['position']}
   * @values top, bottom, left, right, top-end, bottom-end, left-end, right-end, top-start, bottom-start, left-start, right-start
   * @default 'auto'
   */
  pickerPosition?: MazPopoverProps['position']

  /**
   * The preferred position of the picker popover
   * @type {MazPopoverProps['preferPosition']}
   * @values top, bottom, left, right, top-end, bottom-end, left-end, right-end, top-start, bottom-start, left-start, right-start
   * @default 'bottom-start'
   */
  pickerPreferPosition?: MazPopoverProps['preferPosition']

  /**
   * The fallback position of the picker popover
   * @type {MazPopoverProps['fallbackPosition']}
   * @values top, bottom, left, right, top-end, bottom-end, left-end, right-end, top-start, bottom-start, left-start, right-start
   * @default 'top-start'
   */
  pickerFallbackPosition?: MazPopoverProps['fallbackPosition']

  /**
   * Controls whether the picker includes a time selector
   * @default false
   */
  time?: boolean

  /**
   * Controls whether the picker shows only time selection (no date)
   * @default false
   */
  onlyTime?: boolean

  /**
   * The interval in minutes for the time picker minute selection
   * @default 5
   * @values 1, 5, 10, 15, 30
   */
  minuteInterval?: number

  /**
   * Controls whether to automatically detect and use the browser's locale
   * @default true
   */
  useBrowserLocale?: boolean

  /**
   * Controls whether to fetch locale data dynamically
   * @default true
   */
  fetchLocal?: boolean

  /**
   * Array of predefined date range shortcuts or false to disable
   * @type {MazDatePickerShortcut[] | false}
   * @default [predefined shortcuts array]
   */
  shortcuts?: MazDatePickerShortcut[] | boolean

  /**
   * The identifier of the currently selected shortcut
   * @type {MazDatePickerShortcut['identifier']}
   */
  shortcut?: MazDatePickerShortcut['identifier']

  /**
   * The minimum selectable date in ISO format
   * @example '2023-01-01'
   */
  minDate?: string

  /**
   * The maximum selectable date in ISO format
   * @example '2024-12-31'
   */
  maxDate?: string

  /**
   * When minDate or maxDate are provided, if the current date is not between minDate and maxDate, the current date will be set to the minDate or maxDate
   * @default true
   */
  minMaxAuto?: boolean

  /**
   * Array of weekday numbers to disable (0 = Sunday, 6 = Saturday)
   * @default []
   * @example [0, 6] to disable weekends
   */
  disabledWeekly?: number[]

  /**
   * Array of specific dates to disable in ISO format
   * @default []
   * @example ['2023-12-25', '2024-01-01']
   */
  disabledDates?: string[]

  /**
   * Array of hour numbers to disable in the time picker (0-23)
   * @default []
   * @example [0, 1, 2, 22, 23] to disable night hours
   */
  disabledHours?: number[]

  /**
   * Controls whether the input displays in full width
   * @default false
   */
  block?: boolean

  /**
   * Controls whether the picker operates in range selection mode
   * @default false
   */
  range?: boolean

  /**
   * The transition name of the popover
   * @type {MazPopoverProps['transition']}
   * @default 'scale-fade'
   */
  transition?: MazPopoverProps['transition']
}

const instanceId = useInstanceUniqId({ componentName: 'MazDatePicker', providedId: id })

function isRangeModelValue(value: unknown): value is MazDatePickerPartialRangeValue {
  return typeof value === 'object' && value !== null
}

const currentValue = computed<MazDatePickerValue>({
  get: () => {
    const isRangeMode = isRangeModelValue(modelValue) || range

    if (isRangeMode) {
      return {
        start: isRangeModelValue(modelValue) && modelValue.start
          ? dayjs(modelValue.start, format).format()
          : undefined,
        end: isRangeModelValue(modelValue) && modelValue.end
          ? dayjs(modelValue.end, format).format()
          : undefined,
      }
    }

    return typeof modelValue === 'string' && modelValue
      ? dayjs(modelValue, format).format()
      : undefined
  },
  set: (value) => {
    if (disabled) {
      return
    }

    const emittedValue = range && !isRangeValue(value)
      ? {
          start: value,
          end: undefined,
        }
      : value

    emitValue(emittedValue)

    const isRangeMode = isRangeModelValue(value) || range

    if (autoClose && (!isRangeMode || (isRangeMode && isRangeModelValue(value) && value.end))) {
      closeCalendar()
    }
  },
})
const hasTime = computed(() => time || onlyTime)
const hasDouble = computed(() => double && !onlyTime)
const hasDate = computed(() => !onlyTime)
const isRangeMode = computed(() => isRangeModelValue(currentValue.value) || range)

const internalShortcuts = computed(() => {
  if (!isRangeMode.value || shortcuts === false) {
    return false
  }

  if (shortcuts && Array.isArray(shortcuts)) {
    return shortcuts
  }

  return getDefaultsShortcuts({
    lastSevenDays: t('datePicker.shortcuts.lastSevenDays'),
    lastThirtyDays: t('datePicker.shortcuts.lastThirtyDays'),
    thisWeek: t('datePicker.shortcuts.thisWeek'),
    lastWeek: t('datePicker.shortcuts.lastWeek'),
    thisMonth: t('datePicker.shortcuts.thisMonth'),
    thisYear: t('datePicker.shortcuts.thisYear'),
    lastYear: t('datePicker.shortcuts.lastYear'),
  })
})

const localeModel = defineModel<string>('locale', { default: '' })
localeModel.value = localeProp || locale.value

const containerUniqueId = computed(() => `MazDatePickerContainer-${instanceId.value}`)

const popoverRef = useTemplateRef('popover')

onBeforeMount(() => {
  if (isRangeMode.value && hasTime.value) {
    console.error(`[maz-ui](MazDatePicker) You can't use time picker with range picker`)
  }
  if (hasTime.value && !(format.includes('h') || format.includes('H'))) {
    console.error(
      `[maz-ui](MazDatePicker) When you use the time picker, you must provided a format with time - Ex: "YYYY-MM-DD HH:mm"`,
    )
  }
  if (format.includes('h') && !(format.includes('a') || format.includes('A'))) {
    console.error(
      '[maz-ui](MazDatePicker) if you use the 12 format "h" or "hh", you must add "a" or "A" at the end of the format - Ex: "YYYY-MM-DD hh:mm a"',
    )
  }
})

/**
 * Gets the base calendar date considering min/max constraints
 * @param {MazDatePickerValue} value - The picker value
 * @returns {string} The formatted date for the calendar
 */
function getCalendarDate(value: MazDatePickerValue): string {
  const baseDate = (isRangeModelValue(value)
    ? value.start
    : value) ?? dayjs().format()

  if (minDate && dayjs(baseDate).isBefore(minDate)) {
    return minDate
  }
  else if (maxDate && dayjs(baseDate).isAfter(maxDate)) {
    return minDate ?? maxDate
  }
  else {
    return baseDate
  }
}

const calendarDate = ref(getCalendarDate(currentValue.value))

const isHour12 = computed(
  () => format.includes('a') || format.includes('A') || format.includes('h'),
)

const formatterOptions = computed<DateTimeFormatOptions>(() => ({
  ...inputDateFormat,
  timeStyle: hasTime.value
    ? inputDateFormat.timeStyle ?? 'short'
    : undefined,
  hour12: hasTime.value
    ? inputDateFormat.hour12 ?? isHour12.value
    : undefined,
} satisfies DateTimeFormatOptions))

const inputValue = computed(() => {
  if (!currentValue.value)
    return

  let formattedDate: string | undefined

  if (onlyTime && typeof currentValue.value === 'string' && currentValue.value) {
    formattedDate = currentValue.value
      ? formatDate(dayjs(currentValue.value).format(), localeModel.value, {
          timeStyle: formatterOptions.value.timeStyle,
          hour12: formatterOptions.value.hour12,
        })
      : undefined
  }
  else if (isRangeMode.value && isRangeValue(currentValue.value)) {
    formattedDate = getRangeFormattedDate({
      value: currentValue.value,
      locale: localeModel.value,
      options: formatterOptions.value,
    })
  }
  else if (typeof currentValue.value === 'string' && currentValue.value) {
    formattedDate = getFormattedDate({
      value: dayjs(currentValue.value).format(),
      locale: localeModel.value,
      options: formatterOptions.value,
    })
  }

  return inputDateTransformer && formattedDate
    ? inputDateTransformer({ formattedDate, value: modelValue, locale: localeModel.value })
    : formattedDate
})

const input = useTemplateRef<{ $el: HTMLElement }>('input')
const container = useTemplateRef('container')
const canClear = computed(() => (clearable || !!inputProps?.clearable) && !disabled && !!inputValue.value)

function clear() {
  emitValue(undefined)
  container.value?.resetTime()
  input.value?.$el.querySelector('input')?.focus()
}

const hasPickerOpen = defineModel('open', { default: false })

function closeCalendar() {
  popoverRef.value?.close()
  emits('close')
}

// eslint-disable-next-line sonarjs/cognitive-complexity
function checkMinMaxValues(value: MazDatePickerValue) {
  if (!minDate && !maxDate) {
    return
  }

  if (!isRangeMode.value && ((typeof value === 'string' && value) || !value)) {
    const { newValue, newCurrentDate } = checkValueWithMinMaxDates({
      value,
      minDate,
      maxDate,
      format,
      minMaxAuto,
    })

    if (newValue) {
      emitValue(newValue)
    }
    if (newCurrentDate) {
      setCalendarDate(newCurrentDate)
    }
  }

  else if (isRangeMode.value && isRangeValue(value)) {
    let newStartValue = value.start
    let newEndValue = value.end

    if (value.start) {
      const { newValue, newCurrentDate } = checkValueWithMinMaxDates({
        value: value.start,
        minDate,
        maxDate,
        format,
        minMaxAuto,
      })

      if (newValue)
        newStartValue = newValue

      if (newCurrentDate) {
        setCalendarDate(newCurrentDate)
      }
    }
    if (value.end) {
      const { newValue } = checkValueWithMinMaxDates({
        value: value.end,
        minDate,
        maxDate,
        format,
        minMaxAuto,
      })

      if (newValue)
        newEndValue = newValue
    }

    emitValue({
      start: newStartValue,
      end: newEndValue,
    })
  }
}

function setCalendarDate(value: string) {
  if (value && !dayjs(calendarDate.value).isSame(value, 'month')) {
    calendarDate.value = value
  }
}

function emitValue(value: MazDatePickerValue) {
  if (isRangeMode.value && (isRangeModelValue(value) || value === undefined)) {
    const newValue = getRangeISODate(value, format) ?? { start: undefined, end: undefined }
    emits('update:model-value', newValue)

    if (newValue.start) {
      setCalendarDate(newValue.start)
    }
  }
  else if ((typeof value === 'string' && value) || value === undefined) {
    emits('update:model-value', getISODate(value, format))
  }
}
// model value watcher
watch(
  () => [currentValue.value, minDate, maxDate],
  (values, oldValues) => {
    const value = values[0] as MazDatePickerValue
    const oldValue = oldValues?.[0] as MazDatePickerValue

    if (isRangeModelValue(value) && (value.start || value.end)) {
      if (
        !oldValue
        || (isRangeModelValue(oldValue)
          && (oldValue.start !== value.start || oldValue.end !== value.end))
      ) {
        emitValue(value)
        checkMinMaxValues(value)
      }
    }
    else if ((typeof value === 'string' && value) && value !== oldValue) {
      emitValue(value)
      checkMinMaxValues(value)
    }
  },
  { immediate: true },
)

// Disable weekly watcher
watch(
  () => [currentValue.value, disabledWeekly, disabledDates],
  (values) => {
    const value = values[0] as MazDatePickerValue
    const disabledWeekly = values[1] as number[]
    const disabledDates = values[2] as string[]

    if (isRangeModelValue(value) && (value.start || value.end)) {
      if (
        (value.start && isValueDisabledWeekly({ value: value.start, disabledWeekly }))
        || (value.start && isValueDisabledDate({ value: value.start, disabledDates }))
        || (value.end && isValueDisabledWeekly({ value: value.end, disabledWeekly }))
        || (value.end && isValueDisabledDate({ value: value.end, disabledDates }))
      ) {
        currentValue.value = { start: undefined, end: undefined }
      }
      if (
        (value.end && isValueDisabledWeekly({ value: value.end, disabledWeekly }))
        || (value.end && isValueDisabledDate({ value: value.end, disabledDates }))
      ) {
        currentValue.value = { start: value.start, end: undefined }
      }
    }
    else if (
      typeof value === 'string' && value
      && (isValueDisabledWeekly({ value, disabledWeekly })
        || isValueDisabledDate({ value, disabledDates }))
    ) {
      currentValue.value = undefined
    }
  },
  { immediate: true },
)
</script>

<template>
  <MazPopover
    v-if="!inline"
    :id="`${instanceId}-popover`"
    ref="popover"
    v-model="hasPickerOpen"
    class="m-date-picker m-reset-css maz:relative maz:inline-block"
    :style="styleProp"
    :offset="0"
    :class="[
      `m-date-picker--${color}`,
      {
        '--is-open': hasPickerOpen,
        '--is-disabled': disabled,
      },
      classProp,
    ]"
    trigger="click"
    :transition
    :disabled
    :block
    :position="pickerPosition"
    :prefer-position="pickerPreferPosition"
    :fallback-position="pickerFallbackPosition"
    :position-reference="`#${instanceId}-popover .m-input-wrapper`"
  >
    <template #trigger="{ isOpen, close, open: openPicker, toggle: togglePicker }">
      <!--
        @slot Replace the default input with your own element
          @default MazInput

          @binding {boolean} is-open Current open state of the popover
          @binding {function} close Function to close the popover
          @binding {function} open Function to open the popover
          @binding {function} toggle Function to toggle the popover
      -->
      <slot name="trigger" :is-open="isOpen" :close="close" :open="openPicker" :toggle="togglePicker">
        <MazInput
          v-show="!customElementSelector && !inline"
          :id="instanceId"
          ref="input"
          :model-value="inputValue"
          readonly
          role="combobox"
          aria-haspopup="dialog"
          :aria-expanded="String(hasPickerOpen)"
          :aria-controls="hasPickerOpen ? `${instanceId}-popover-panel` : undefined"
          v-bind="{ ...inputProps, ...$attrs }"
          block
          autocomplete="off"
          class="m-date-picker__input maz:w-full"
          :class="{ 'maz:[&_input]:cursor-interactive!': !disabled }"
          :label
          :disabled
          :placeholder
          :color
        >
          <template #start-icon>
            <MazCalendar v-if="hasDate" class="maz:text-xl" aria-hidden="true" />
            <MazClock v-else-if="hasTime" class="maz:text-xl" aria-hidden="true" />
          </template>
          <template #end-icon>
            <MazFieldClear :visible="canClear" :label="inputProps?.clearLabel" @clear="clear" />
            <MazIcon :icon="MazChevronDown" class="m-date-picker__button__chevron maz:text-lg maz:text-foreground maz:transition-transform maz:duration-200" :class="{ 'maz:rotate-180': hasPickerOpen }" aria-hidden="true" />
          </template>
        </MazInput>
      </slot>
    </template>

    <MazPickerContainer
      :id="containerUniqueId"
      ref="container"
      v-model="currentValue"
      v-model:calendar-date="calendarDate"
      :color
      :locale="localeModel"
      :has-date
      :double="hasDouble"
      :has-time
      :formatter-options
      :hide-header
      :min-date
      :format
      :is-hour12="isHour12"
      :max-date
      :disabled-weekly
      :inline
      :first-day-of-week
      :shortcuts="internalShortcuts"
      :shortcut
      :disabled
      :disabled-hours
      :disabled-dates
      :minute-interval
      :range="isRangeMode"
      @close="closeCalendar"
    />
  </MazPopover>

  <MazPickerContainer
    v-else
    :id="containerUniqueId"
    v-model="currentValue"
    v-model:calendar-date="calendarDate"
    :color
    :locale="localeModel"
    :has-date
    :double="hasDouble"
    :has-time
    :formatter-options
    :hide-header
    :min-date
    :format
    :is-hour12="isHour12"
    :max-date
    :disabled-weekly
    :inline
    :first-day-of-week
    :shortcuts="internalShortcuts"
    :shortcut
    :disabled
    :disabled-hours
    :disabled-dates
    :minute-interval
    :range="isRangeMode"
    @close="closeCalendar"
  />
</template>

<style scoped>
@reference "../tailwindcss/tailwind.css";

.m-date-picker {
  & .m-date-picker__button {
    @apply maz:flex maz:h-full maz:disabled-cursor maz:bg-transparent maz:pe-1 maz:flex-center;
  }

  &:not(.--is-disabled) {
    & .m-date-picker__button {
      @apply maz:cursor-interactive;
    }
  }
}
</style>
