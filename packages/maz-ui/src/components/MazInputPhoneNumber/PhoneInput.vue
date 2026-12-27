<script lang="ts" setup>
import type { CountryCode } from 'libphonenumber-js'
import type { ComponentPublicInstance } from 'vue'
import type { MazInputProps } from '../MazInput.vue'
import type { MazInputPhoneNumberInjectedData } from '../MazInputPhoneNumber.vue'
import { useTranslations } from '@maz-ui/translations/composables/useTranslations'
import { computed, nextTick, onMounted, ref, useTemplateRef } from 'vue'
import { useInjectStrict } from '../../composables/useInjectStrict.ts'
import MazInput from '../MazInput.vue'
import { computeDeletion, formatWithCaret, getCaretInRewrittenValue } from './caret.ts'
import { useLibphonenumber } from './useLibphonenumber.ts'
import { useMazInputPhoneNumber } from './useMazInputPhoneNumber.ts'

type PhoneInputProps = Omit<MazInputProps, 'modelValue'> & {
  id: string
  locales: {
    placeholder: string
    example: string | undefined
  }
  example: boolean
  hasRadius: boolean
  autoFormat: 'blur' | 'typing' | 'disabled' | false
}

const { placeholder, label, example, locales, autoFormat, name, inputmode, autocomplete, warning, hint, class: className, style: styleAttributes } = defineProps<PhoneInputProps>()

const { getPhoneNumberExample, getAsYouTypeFormat, loadExamples } = useLibphonenumber()
const { sanitizePhoneNumber } = useMazInputPhoneNumber()
const { results, selectedCountry } = useInjectStrict<MazInputPhoneNumberInjectedData>('mazInputPhoneNumberData')

const modelValue = defineModel<string | undefined | null>()

const inputFocused = ref(false)

const asYouTypeFormatted = computed(() => {
  const phoneNumberToFormat = results.value.isValid ? results.value.formatNational : modelValue.value

  return getAsYouTypeFormat(selectedCountry.value, phoneNumberToFormat) || phoneNumberToFormat
})

const displayedPhoneNumber = computed({
  get: () => (!inputFocused.value && autoFormat === 'blur') || autoFormat === 'typing'
    ? asYouTypeFormatted.value
    : modelValue.value,
  set: (value) => {
    modelValue.value = sanitizePhoneNumber(value)
    keepCaretAfterRewrite(value)
  },
})

const inputRef = useTemplateRef<ComponentPublicInstance>('input')

function getInputElement() {
  return inputRef.value?.$el.querySelector('input') as HTMLInputElement | null | undefined
}

function keepCaretAfterRewrite(typedValue: string | undefined | null) {
  const element = getInputElement()

  if (!element || typedValue === undefined || typedValue === null || document.activeElement !== element) {
    return
  }

  const { selectionStart, selectionEnd } = element

  if (selectionStart === null || selectionStart !== selectionEnd) {
    return
  }

  nextTick(() => {
    if (document.activeElement !== element) {
      return
    }

    const caret = getCaretInRewrittenValue({
      previousValue: typedValue,
      previousCaret: selectionStart,
      value: element.value,
    })

    if (caret !== undefined && (element.selectionStart !== caret || element.selectionEnd !== caret)) {
      element.setSelectionRange(caret, caret)
    }
  })
}

function formatInputElement(element: HTMLInputElement) {
  const { selectionStart } = element

  if (selectionStart === null || selectionStart === undefined) {
    return
  }

  const { value, caret } = formatWithCaret(
    element.value,
    selectionStart,
    significant => getAsYouTypeFormat(selectedCountry.value, significant),
  )

  if (value !== element.value) {
    element.value = value
  }

  element.setSelectionRange(caret, caret)
}

function onInput(event: Event) {
  if (autoFormat !== 'typing' || (event as InputEvent).isComposing) {
    return
  }

  formatInputElement(event.target as HTMLInputElement)
}

function onKeydown(event: KeyboardEvent) {
  if (
    autoFormat !== 'typing'
    || (event.key !== 'Backspace' && event.key !== 'Delete')
    || event.isComposing
    || event.ctrlKey
    || event.altKey
    || event.metaKey
    || event.shiftKey
  ) {
    return
  }

  const element = event.target as HTMLInputElement
  const { selectionStart, selectionEnd } = element

  if (selectionStart === null || selectionEnd === null) {
    return
  }

  const deletion = computeDeletion({
    value: element.value,
    selectionStart,
    selectionEnd,
    direction: event.key === 'Backspace' ? 'backward' : 'forward',
  })

  if (!deletion) {
    return
  }

  event.preventDefault()
  element.value = deletion.value
  element.setSelectionRange(deletion.caret, deletion.caret)
  element.dispatchEvent(new Event('input', { bubbles: true }))
}

const { t } = useTranslations()
function getCountryPhoneNumberExample(selectedCountry?: CountryCode | undefined | null) {
  const example = getPhoneNumberExample(selectedCountry)
  if (!example) {
    return undefined
  }

  return locales.example
    ? locales.example.replace('{example}', example)
    : t('inputPhoneNumber.phoneInput.example', { example })
}

const inputLabelOrPlaceholder = computed(() => {
  if (label || placeholder) {
    return label || placeholder
  }

  const defaultPlaceholder = locales.placeholder

  if (!example || !inputFocused.value) {
    return defaultPlaceholder
  }
  else {
    const phoneExample = getCountryPhoneNumberExample(selectedCountry.value)
    return results.value?.isValid || !phoneExample
      ? defaultPlaceholder
      : phoneExample
  }
})

const inputProps = computed(() => {
  return placeholder
    ? { placeholder: inputLabelOrPlaceholder.value }
    : { label: inputLabelOrPlaceholder.value }
})

onMounted(() => {
  if (example)
    loadExamples()
})

defineExpose({
  /**
   * Focus the input
   * @description This is used to focus the input
   */
  focus: () => {
    getInputElement()?.focus()
  },
})
</script>

<template>
  <MazInput
    :id
    v-bind="{ ...$attrs, ...inputProps }"
    ref="input"
    v-model="displayedPhoneNumber"
    :disabled
    :color
    :error
    :warning
    :hint
    :size
    :success
    block
    :name
    :inputmode
    :autocomplete
    class="m-phone-input maz:min-w-52"
    :class="[
      className,
      {
        '--border-radius': hasRadius,
        'maz:z-1': (error || !results.isValid) || inputFocused,
      },
    ]"
    :style="styleAttributes"
    dir="ltr"
    @keydown="onKeydown"
    @input="onInput"
    @focus="inputFocused = true"
    @blur="inputFocused = false"
  >
    <template v-if="$slots['start-icon']" #start-icon>
      <slot name="start-icon" />
    </template>
    <template v-if="$slots['end-icon']" #end-icon>
      <slot name="end-icon" />
    </template>
    <template v-if="$slots.loader" #loader>
      <slot name="loader" />
    </template>
  </MazInput>
</template>

<style scoped>
@reference "../../tailwindcss/tailwind.css";

.m-phone-input {
  @apply maz:flex-1;
}

/** RESPONSIVE */
.m-input-phone-number {
  & .--responsive .m-phone-input {
    @apply maz:-mt-(--maz-border-width) maz:flex-none maz:mob-l:-ms-(--maz-border-width) maz:mob-l:mt-0 maz:mob-l:flex-auto;

    &.--border-radius {
      &:deep(.m-input-wrapper) {
        @apply maz:rounded-t-none maz:mob-l:rounded-l-none maz:mob-l:rounded-tr-md;
      }
    }
  }

  & .--row .m-phone-input {
    @apply maz:-ms-(--maz-border-width) maz:flex-auto;

    &.--border-radius {
      &:deep(.m-input-wrapper) {
        @apply maz:rounded-l-none;
      }
    }
  }

  & .--col .m-phone-input {
    @apply maz:-mt-(--maz-border-width) maz:ms-0 maz:flex-none;

    &.--border-radius {
      &:deep(.m-input-wrapper) {
        @apply maz:rounded-t-none maz:rounded-bl-md;
      }
    }
  }
}
</style>
