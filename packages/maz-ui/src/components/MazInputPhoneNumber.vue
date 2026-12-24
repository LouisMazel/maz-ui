<script lang="ts" setup>
import type { MazUiTranslationsNestedSchema } from '@maz-ui/translations'
import type { DeepPartial } from '@maz-ui/utils/ts-helpers/DeepPartial'
import type { CountryCallingCode, CountryCode, NationalNumber, NumberType } from 'libphonenumber-js'
import type { HTMLAttributes } from 'vue'
import type { MazPopoverProps } from './MazPopover.vue'

import type { MazColor, MazCountryFlagSrc, MazSize } from './types.ts'
import { useTranslations } from '@maz-ui/translations/composables/useTranslations'
import {
  computed,
  nextTick,
  onBeforeUnmount,
  onMounted,
  provide,
  readonly,
  ref,
  useAttrs,
  useTemplateRef,
  watch,
} from 'vue'
import { provideInnerFieldsWithoutTopLabel, useFieldTopLabel, useGlobalConfig } from '../composables/useGlobalConfig.ts'
import { useInstanceUniqId } from '../composables/useInstanceUniqId.ts'
import { SIZE_TEXT_CLASS } from './constants.ts'
import PhoneInput from './MazInputPhoneNumber/PhoneInput.vue'
import { useLibphonenumber } from './MazInputPhoneNumber/useLibphonenumber.ts'
import { useMazInputPhoneNumber } from './MazInputPhoneNumber/useMazInputPhoneNumber.ts'
import MazSelectCountry from './MazSelectCountry.vue'

defineOptions({
  name: 'MazInputPhoneNumber',
  inheritAttrs: false,
})

const {
  listPosition = 'bottom-start',
  color = 'primary',
  placeholder = undefined,
  class: className,
  autoFormat = 'typing',
  orientation = 'responsive',
  searchThreshold = 0.75,
  countrySelectAttributes = {
    name: 'country',
    autocomplete: 'off',
    style: {
      width: '14rem',
    },
  },
  phoneInputAttributes = {
    name: 'phone',
    autocomplete: 'tel',
    inputmode: 'tel',
  },
  useBrowserLocale = true,
  search = true,
  validationError = true,
  validationSuccess = true,
  example = true,
  disabled = false,
  required = false,
  hideCountrySelect = false,
  showCodeInList = false,
  displayCountryName = false,
  countryLocale = undefined,
  customCountriesList = undefined,
  hideFlags = false,
  id = undefined,
  translations = undefined,
  countryCode = undefined,
  fetchCountry = undefined,
  block = false,
  error = false,
  success = false,
  warning = false,
  hint = undefined,
  assistiveText = undefined,
  modelValue = undefined,
  onlyCountries = undefined,
  ignoredCountries = undefined,
  preferredCountries = undefined,
  label = undefined,
  topLabel = undefined,
} = defineProps<MazInputPhoneNumberProps>()

const emits = defineEmits<{
  /**
   * Emitted when country or phone number changes
   * @property {string} phoneNumber - phoneNumber formatted
   * @example
   * <MazInputPhoneNumber @update:model-value="handleValueChange" />
   */
  'update:model-value': [value: string | undefined | null]
  /**
   * Emitted when selected country changes
   * @property {CountryCode} countryCode - Country code
   * @example
   * <MazInputPhoneNumber @country-code="handleCountryChange" />
   */
  'country-code': [countryCode?: CountryCode | undefined | null]
  /**
   * Emitted when country changes
   * @property {CountryCode} countryCode - Country code
   * @example
   * <MazInputPhoneNumber @update:country-code="handleCountryChange" />
   */
  'update:country-code': [countryCode?: CountryCode | undefined | null]
  /**
   * Emitted when country or phone number changes
   * @property {Results} results - metadata of current phone number
   * @example
   * <MazInputPhoneNumber @data="handleDataChange" />
   */
  'data': [results: MazInputPhoneNumberData]
}>()

export interface MazInputPhoneNumberData {
  isValid: boolean
  isPossible?: boolean
  countryCode?: CountryCode | null
  parsedCountryCode?: CountryCode | null
  countryCallingCode?: CountryCallingCode
  nationalNumber?: NationalNumber
  type?: NumberType
  formatInternational?: string
  formatNational?: string
  uri?: string
  e164?: string
  rfc3966?: string
  possibleCountries?: CountryCode[]
  phoneNumber?: string | null
  ext?: string
}

export interface MazInputPhoneNumberProps {
  /**
   * Style attribut of the component root element
   * @type {HTMLAttributes['style']}
   */
  style?: HTMLAttributes['style']
  /**
   * Class attribut of the component root element
   * @type {HTMLAttributes['class']}
   */
  class?: HTMLAttributes['class']
  /**
   * The current value of the input field in international format (e.g. +33612345678)
   * @model
   * @type {string | undefined | null}
   * @example "+33612345678"
   */
  modelValue?: string | null
  /**
   * The selected country code (e.g. "FR")
   * @model
   * @type {CountryCode | undefined | null}
   * @example "FR"
   */
  countryCode?: CountryCode | null
  /**
   * Unique identifier for the component
   * @type {string}
   * @example "phone-input-1"
   */
  id?: string
  /**
   * Text displayed when the input is empty
   * @type {string}
   * @example "Enter your phone number"
   */
  placeholder?: string
  /**
   * Static label displayed above the input field. Unlike the floating label, this remains fixed
   * @type {string}
   * @example "User Information"
   */
  topLabel?: string
  /**
   * Label displayed above the input
   * @type {string}
   * @example "Phone Number"
   */
  label?: string
  /**
   * List of country codes to place first in the select list
   * @type {CountryCode[]}
   * @example ["FR", "BE", "GE"]
   */
  preferredCountries?: CountryCode[]
  /**
   * List of country codes to be removed from the select list
   * @type {CountryCode[]}
   * @example ["FR", "BE", "GE"]
   */
  ignoredCountries?: CountryCode[]
  /**
   * List of country codes to only have the countries selected in the select list
   * @type {CountryCode[]}
   * @example ["FR", "BE", "GE"]
   */
  onlyCountries?: CountryCode[]
  /**
   * Locale strings of the component
   * The default values are the translations of the MazUiTranslations plugin
   * @type {Partial<MazUiTranslationsNestedSchema['inputPhoneNumber']>}
   * @default {
   *   countrySelect: {
   *     error: 'Choose country',
   *     placeholder: 'Country code',
   *     searchPlaceholder: 'Search the country',
   *   },
   *   phoneInput: {
   *     placeholder: 'Phone number',
   *     example: 'Example: {example}',
   *   },
   * }
   */
  translations?: Partial<MazUiTranslationsNestedSchema['inputPhoneNumber']>
  /**
   * Position where the list of countries will be opened
   * @type {MazPopoverProps['position']}
   * @values top left, top right, bottom left, bottom right
   * @default "bottom left"
   */
  listPosition?: MazPopoverProps['position']
  /**
   * Component color applied
   * @type {MazColor}
   * @values primary, secondary, accent, info, success, warning, destructive, contrast, neutral
   * @default "primary"
   */
  color?: MazColor
  /**
   * Component size applied
   * @type {MazSize}
   * @values xs, sm, md, lg, xl, mini
   * @default "md"
   */
  size?: MazSize
  /**
   * Remove flags in country list
   * @default false
   */
  hideFlags?: boolean
  /**
   * Source of the flags, instead of the flagcdn.com CDN: a URL template (`/flags/{code}.svg`, `{CODE}` for uppercase)
   * or a function giving the image source of a code. Use `loadCountryFlag` from `maz-ui/country-flags` for the flags of `@maz-ui/icons`.
   * Can be set for the whole app with the `defaults.global.flagSrc` option of the MazUi plugin.
   * @type {MazCountryFlagSrc}
   * @default undefined (flags from flagcdn.com)
   */
  flagSrc?: MazCountryFlagSrc
  /**
   * Make the input disabled
   * @default false
   */
  disabled?: boolean
  /**
   * Make the input required
   * @default false
   */
  required?: boolean
  /**
   * Show the phone number example
   * @default true
   */
  example?: boolean
  /**
   * Disable search input in country list
   * @default true
   */
  search?: boolean
  /**
   * Threshold of the search input in country list where 1 is a perfect match and 0 is a match with any character
   * @type {number}
   * @default 0.75
   */
  searchThreshold?: number
  /**
   * If true, the browser locale will be used
   * @default true
   */
  useBrowserLocale?: boolean
  /**
   * The component will make a request (https://ipwho.is) to get the location of the user and use it to set the default country code
   * @default false
   */
  fetchCountry?: boolean
  /**
   * Hide the country selector
   * @default false
   */
  hideCountrySelect?: boolean
  /**
   * Show country calling code in the country list
   * @default false
   */
  showCodeInList?: boolean
  /**
   * Replace country names
   * @type {Record<CountryCode, string>}
   */
  customCountriesList?: Record<CountryCode, string>
  /**
   * Format the phone number while typing (caret kept in place), when the field loses focus or never
   * @default 'typing'
   */
  autoFormat?: 'blur' | 'typing' | 'disabled' | false
  /**
   * Locale of country list
   * @example "fr-FR"
   */
  countryLocale?: string
  /**
   * Disable validation error UI
   * @default true
   */
  validationError?: boolean
  /**
   * Disable validation success UI
   * @default true
   */
  validationSuccess?: boolean
  /**
   * Add success UI
   * @default false
   */
  success?: boolean
  /**
   * Add error UI
   * @default false
   */
  error?: boolean
  /**
   * Add warning UI
   * @default false
   */
  warning?: boolean
  /**
   * Will replace the calling code by the country name in the country selector
   * @default false
   */
  displayCountryName?: boolean
  /**
   * The input will be displayed in full width
   * @default false
   */
  block?: boolean
  /**
   * Orientation of the inputs in the component
   * @type {'row' | 'col' | 'responsive'}
   * @values row, col, responsive
   * @default "responsive"
   */
  orientation?: 'row' | 'col' | 'responsive'
  /**
   * Meta attributes of the country input
   * @type {Record<string, unknown>}
   * @default { autocomplete: 'off', name: 'country' }
   */
  countrySelectAttributes?: Record<string, unknown>
  /**
   * Meta attributes of the phone number input
   * @type {Record<string, unknown>}
   * @default { autocomplete: 'tel', name: 'phone', inputmode: 'tel' }
   */
  phoneInputAttributes?: Record<string, unknown> & { name: string, inputmode: HTMLAttributes['inputmode'], autocomplete: string }
  /**
   * Helper text displayed below the input to provide additional context or validation feedback
   * @type {string}
   * @example "Must contain at least 8 characters"
   */
  assistiveText?: string
  /**
   * Alternative text that replaces the label when provided. Useful for contextual hints
   * @type {string}
   * @example "This phone number is not valid"
   */
  hint?: string
}

/** Composables */
const { fetchCountryCode, getBrowserLocale, getCountryList } = useMazInputPhoneNumber()
const { isCountryAvailable, getPhoneNumberResults } = useLibphonenumber()

const instanceId = useInstanceUniqId({
  componentName: 'MazInputPhoneNumber',
  providedId: id,
})

const { size, flagSrc } = useGlobalConfig<{ size: MazSize, flagSrc: MazCountryFlagSrc | undefined }>('MazInputPhoneNumber', { size: 'md', flagSrc: undefined })

const { labelOnTop, topLabelText } = useFieldTopLabel(() => ({ label, topLabel }))
provideInnerFieldsWithoutTopLabel()

/** Models */

const phoneNumber = ref<string | undefined | null>()
const selectedCountry = ref<CountryCode | undefined>()
const isMounted = ref(false)

/** State */
const { t } = useTranslations()

const messages = computed(() => ({
  countrySelect: {
    error: translations?.countrySelect?.error || t('inputPhoneNumber.countrySelect.error'),
    placeholder: translations?.countrySelect?.placeholder || t('inputPhoneNumber.countrySelect.placeholder'),
    searchPlaceholder: translations?.countrySelect?.searchPlaceholder || t('inputPhoneNumber.countrySelect.searchPlaceholder'),
  },
  phoneInput: {
    placeholder: translations?.phoneInput?.placeholder || t('inputPhoneNumber.phoneInput.placeholder'),
    example: translations?.phoneInput?.example,
  },
} satisfies DeepPartial<MazUiTranslationsNestedSchema['inputPhoneNumber']>))
let lastEmittedPhoneNumber: string | null | undefined

const results = ref<MazInputPhoneNumberData>({
  isValid: false,
  countryCode,
  phoneNumber: modelValue,
})
const phoneInputRef = useTemplateRef('phoneInput')

/** Logic */

function setBrowserLocaleCountry() {
  if (selectedCountry.value || !useBrowserLocale) {
    return
  }

  const countryCode = getBrowserLocale()?.locale

  if (countryCode && isCountryInList(countryCode)) {
    onCountryChanged({ countryCode: countryCode as CountryCode })
  }
}

async function setFetchedCountry() {
  const countryBeforeFetch = selectedCountry.value
  const phoneNumberBeforeFetch = phoneNumber.value

  const { data: countryCode, error } = await fetchCountryCode()

  if (error) {
    console.error(`[MazInputPhoneNumber](onMounted) Error while fetching country code - ${error.message}`)
    return
  }

  if (selectedCountry.value === countryBeforeFetch && phoneNumber.value === phoneNumberBeforeFetch && isCountryInList(countryCode)) {
    onCountryChanged({ countryCode })
  }
}

onMounted(() => {
  isMounted.value = true

  const shouldFetchCountry = fetchCountry && !selectedCountry.value

  setBrowserLocaleCountry()

  if (shouldFetchCountry) {
    setFetchedCountry()
  }
})

function updateTheResults({
  phone = phoneNumber.value,
  countryCode = selectedCountry.value,
  checkCountryCode = false,
}: {
  phone?: string | null
  countryCode?: CountryCode | null
  checkCountryCode?: boolean
}) {
  results.value = getPhoneNumberResults({
    phoneNumber: phone,
    countryCode,
    checkCountryCode,
  })
}

let focusPhoneNumberInputTimeout: ReturnType<typeof setTimeout> | undefined

function focus() {
  phoneInputRef.value?.focus()
}

async function selectPhoneNumberInput() {
  await nextTick()

  clearTimeout(focusPhoneNumberInputTimeout)
  focusPhoneNumberInputTimeout = setTimeout(focus, 100)
}

onBeforeUnmount(() => clearTimeout(focusPhoneNumberInputTimeout))

function setSelectedCountry(countryCode?: string | undefined | null) {
  if (!countryCode) {
    selectedCountry.value = undefined
    return
  }

  selectedCountry.value = isCountryAvailable(countryCode)
    ? countryCode as CountryCode
    : undefined
}

const isLetterRegex = /\D/g

function onPhoneNumberChanged({
  newPhoneNumber,
  isExternal = false,
}: {
  newPhoneNumber?: string | null
  isExternal?: boolean
}) {
  updateTheResults({ phone: newPhoneNumber })

  if (results.value.parsedCountryCode && results.value.parsedCountryCode !== selectedCountry.value) {
    onCountryChanged({
      countryCode: results.value.parsedCountryCode,
      updateResults: false,
    })
    updateTheResults({ phone: newPhoneNumber })
  }

  if (results.value.isValid && (autoFormat === 'blur' || autoFormat === 'typing')) {
    phoneNumber.value = results.value.formatNational?.trim().replaceAll(isLetterRegex, '')
  }
  else {
    phoneNumber.value = newPhoneNumber
  }

  if (isExternal && (!newPhoneNumber || (results.value.isValid && results.value.ext))) {
    lastEmittedPhoneNumber = newPhoneNumber
    return
  }

  lastEmittedPhoneNumber = results.value.isValid ? results.value.e164 : results.value.phoneNumber
  emits('update:model-value', lastEmittedPhoneNumber)
}

function onCountryChanged({
  countryCode,
  updateResults = true,
  selectPhoneNumber = false,
}: {
  countryCode?: CountryCode | null
  updateResults?: boolean
  selectPhoneNumber?: boolean
}) {
  if (countryCode !== selectedCountry.value) {
    setSelectedCountry(countryCode)
  }

  if (updateResults) {
    updateTheResults({
      countryCode: selectedCountry.value,
      checkCountryCode: true,
    })
  }

  const code = selectedCountry.value
  emits('country-code', code)
  emits('update:country-code', code)

  if (selectPhoneNumber && code && !results.value.isValid) {
    selectPhoneNumberInput()
  }
}

const countriesList = computed(() => {
  if (!countryLocale && !isMounted.value) {
    return []
  }

  let list = getCountryList(countryLocale, customCountriesList)

  if (onlyCountries) {
    list = list.filter(country => onlyCountries.includes(country.code))
  }

  if (ignoredCountries) {
    list = list.filter(country => !ignoredCountries.includes(country.code))
  }

  if (preferredCountries) {
    const getRank = (code: CountryCode) => {
      const index = preferredCountries.indexOf(code)
      return index === -1
        ? preferredCountries.length
        : index
    }

    list.sort((a, b) => getRank(a.code) - getRank(b.code))
  }

  return list
})

function isCountryInList(countryCode: string) {
  return countriesList.value.some(country => country.code === countryCode)
}

/** Watchers */

watch(
  () => [modelValue, countryCode] as const,
  ([phone, country], oldValues) => {
    const [oldPhone, oldCountry] = oldValues ?? []

    if ((country || selectedCountry.value) && country !== oldCountry && country !== selectedCountry.value) {
      onCountryChanged({ countryCode: country })
    }

    if (phone !== oldPhone && phone !== lastEmittedPhoneNumber && phone !== phoneNumber.value) {
      onPhoneNumberChanged({ newPhoneNumber: phone, isExternal: true })
    }
  },
  { immediate: true },
)
watch(
  results,
  value => emits('data', value),
  { immediate: true },
)

/** Inject */
export interface MazInputPhoneNumberInjectedData {
  selectedCountry: typeof selectedCountry
  phoneNumber: typeof phoneNumber
  results: typeof results
}

const countryState = computed(() => ({
  error: error || (validationError
    ? !!phoneNumber.value && !selectedCountry.value
    : false),
  success: success || (validationSuccess ? results.value?.isValid : false),
}))

const phoneState = computed(() => ({
  error: error || (validationError
    ? !!phoneNumber.value && !results.value?.isValid
    : false),
  success: success || (validationSuccess ? results.value.isValid : false),
}))

const stateLabelColor = computed(() => [
  {
    'maz:text-destructive-600': countryState.value.error || phoneState.value.error,
    'maz:text-success-600': countryState.value.success && phoneState.value.success,
    'maz:text-warning-600': warning,
  },
])

const attrs = useAttrs()
const assistiveTextId = computed(() => `${instanceId.value}-assistive-text`)
const phoneInputDescribedBy = computed(() => [
  attrs['aria-describedby'],
  assistiveText ? assistiveTextId.value : undefined,
]
  .filter(Boolean)
  .join(' ') || undefined)

const assistiveTextStateColor = computed(() => [
  {
    'maz:text-destructive-600': countryState.value.error || phoneState.value.error,
    'maz:text-success-600': countryState.value.success && phoneState.value.success,
    'maz:text-warning-600': warning,
    'maz:text-muted': !(countryState.value.error || phoneState.value.error) && !(countryState.value.success && phoneState.value.success) && !warning,
  },
])

defineExpose({
  /**
   * Focus the phone number input
   */
  focus,
  /**
   * Metadata of the current phone number (same as the `data` event)
   */
  results: readonly(results),
})

provide<MazInputPhoneNumberInjectedData>('mazInputPhoneNumberData', {
  selectedCountry,
  phoneNumber,
  results,
})
</script>

<template>
  <div
    :id="instanceId"
    class="m-input-phone-number m-reset-css maz:relative maz:inline-flex maz:flex-col"
    :class="[
      className,
      SIZE_TEXT_CLASS[size],
      { 'maz:w-full': block },
    ]"
    :style
  >
    <!-- eslint-disable-next-line vuejs-accessibility/label-has-for -->
    <label
      v-if="topLabelText"
      :for="`${instanceId}-phone`"
      class="m-input-phone-number__top-label maz:mb-2"
      :style="{ fontWeight: 'var(--maz-input-top-label-font-weight, 600)' }"
      :class="stateLabelColor"
    >
      {{ topLabelText }}
    </label>

    <div
      class="maz:flex maz:items-center maz:align-top"
      :class="[
        orientation && `--${orientation}`,
        orientation === 'col' ? 'maz:flex-col' : orientation === 'row' ? 'maz:flex-row' : 'maz:flex-col maz:mob-l:flex-row',
      ]"
    >
      <MazSelectCountry
        v-if="!hideCountrySelect"
        :id="`${instanceId}-country`"
        class="m-input-phone-number__country-select"
        v-bind="countrySelectAttributes"
        :model-value="selectedCountry"
        :option-input-value-key="displayCountryName ? 'name' : 'dialCode'"
        :color
        :size
        :locale="countryLocale"
        :countries-list="customCountriesList"
        :list-position
        :hide-flags
        :flag-src="flagSrc"
        :search
        :block
        :error="countryState.error"
        :success="countryState.success"
        :aria-invalid="countryState.error || undefined"
        :translations="messages.countrySelect"
        :hint="!!phoneNumber && !selectedCountry ? messages.countrySelect.error : undefined"
        :options="countriesList"
        :disabled
        :warning
        :required
        :search-threshold
        :format-input-value="displayCountryName || !selectedCountry ? undefined : (value) => `+${value}`"
        :show-code-in-list
        :label="messages.countrySelect.placeholder"
        @update:model-value="onCountryChanged({ countryCode: $event, selectPhoneNumber: true })"
      >
        <template #no-results>
          <!--
         @slot Replace the "no results" icon in the country selector list
       -->
          <slot name="no-results" />
        </template>
        <template #selector-flag="{ countryCode: codeCountry }">
          <!--
         @slot Country selector flag
           @binding {String} country-code current selected country code Ex: `"FR"`
       -->
          <slot name="selector-flag" :country-code="codeCountry" />
        </template>
        <template #country-list-flag="{ isSelected, option }">
          <!--
         @slot Country list flag
           @binding {String} country-code country code of option Ex: `"FR"`
           @binding {{ iso2: string; dialCode: string; name: string; }} option country data
           @binding {Boolean} is-selected `true` if option is selected
       -->
          <slot
            name="country-list-flag"
            :country-code="option.code"
            :option="option"
            :is-selected="isSelected"
          />
        </template>
        <template #country-list-code="{ option, isSelected }">
          <!--
         @slot Country list calling code
           @binding {{ code: string; dialCode: string; name: string; }} option country data
           @binding {Boolean} is-selected `true` if option is selected
       -->
          <slot name="country-list-code" :option="option" :is-selected="isSelected">
            <span class="m-input-phone-number__country-list-code maz:min-w-8 maz:text-center maz:text-muted">
              +{{ option.dialCode }}
            </span>
          </slot>
        </template>
        <template #country-list-name="{ option, isSelected }">
          <!--
         @slot Country list name
           @binding {{ code: string; dialCode: string; name: string; }} option country data
           @binding {Boolean} is-selected `true` if option is selected
       -->
          <slot name="country-list-name" :option="option" :is-selected="isSelected" />
        </template>
      </MazSelectCountry>

      <PhoneInput
        :id="`${instanceId}-phone`"
        ref="phoneInput"
        class="m-input-phone-number__phone-input"
        :model-value="phoneNumber"
        v-bind="{ 'aria-label': label || topLabel, ...$attrs, ...phoneInputAttributes }"
        :color
        :size
        :auto-format
        :example
        block
        :disabled
        :required
        :warning
        :hint
        :name="phoneInputAttributes.name"
        :has-radius="!hideCountrySelect"
        :success="phoneState.success"
        :error="phoneState.error"
        :aria-invalid="phoneState.error || undefined"
        :aria-describedby="phoneInputDescribedBy"
        :locales="messages.phoneInput"
        :label="labelOnTop ? undefined : label"
        :placeholder
        @update:model-value="onPhoneNumberChanged({ newPhoneNumber: $event })"
      >
        <template v-if="$slots['start-icon']" #start-icon>
          <!-- @slot Custom content for the inline-start edge of the phone number input -->
          <slot name="start-icon" />
        </template>
        <template v-if="$slots['end-icon']" #end-icon>
          <!-- @slot Custom content for the inline-end edge of the phone number input -->
          <slot name="end-icon" />
        </template>
        <template v-if="$slots.loader" #loader>
          <!-- @slot Custom loader of the phone number input -->
          <slot name="loader" />
        </template>
      </PhoneInput>
    </div>

    <div
      v-if="assistiveText" :id="assistiveTextId" aria-live="polite" class="m-input-phone-number__bottom-text maz:mt-1 maz:text-body-sm" :class="assistiveTextStateColor"
    >
      {{ assistiveText }}
    </div>
  </div>
</template>

<style scoped>
@reference "../tailwindcss/tailwind.css";

.m-input-phone-number {
  & .--col .m-input-phone-number__country-select {
    @apply maz:min-w-full;

    &:deep(.m-select-country__select) {
      @apply maz:min-w-full;

      .m-input-wrapper {
        @apply maz:rounded-b-none maz:rounded-tr-md;
      }
    }
  }

  & .--row .m-input-phone-number__country-select:deep(.m-select-country__select .m-input-wrapper) {
    @apply maz:rounded-r-none;
  }

  & .--responsive .m-input-phone-number__country-select {
    @apply maz:min-w-full maz:mob-l:min-w-[inherit];

    :deep(.m-select-country__select) {
      @apply maz:min-w-full maz:mob-l:min-w-[inherit];
    }

    &:deep(.m-input-wrapper) {
      @apply maz:rounded-bl-none maz:rounded-br-none
        maz:mob-l:rounded-bl-md maz:mob-l:rounded-tr-none;
    }
  }
}
</style>
