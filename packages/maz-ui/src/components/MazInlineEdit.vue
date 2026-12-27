<script lang="ts" setup>
import { MazPencil } from '@maz-ui/icons/static/MazPencil'
import { useTranslations } from '@maz-ui/translations/composables/useTranslations'
import { computed, nextTick, onBeforeUnmount, ref, useTemplateRef, watch } from 'vue'
import { useInstanceUniqId } from '../composables/useInstanceUniqId.ts'
import MazDrawnIcon from './MazDrawnIcon.vue'
import MazIcon from './MazIcon.vue'
import MazRollingText from './MazRollingText.vue'

export interface MazInlineEditProps {
  /**
   * The text
   * @model
   */
  modelValue?: string
  /**
   * Shown (muted) when the text is empty, and in the empty field
   */
  placeholder?: string
  /**
   * Checks the text before it is saved: return `true` when it is valid, or the error message (shown under the field).
   * The text is not saved until it is valid
   * @example (value) => value.length > 2 || 'At least 3 characters'
   */
  validate?: (value: string) => true | string
  /**
   * HTML tag of the displayed text, to keep the right level of heading
   * @default 'span'
   * @example 'h1'
   */
  tag?: string
  /**
   * Leaving the field (blur) saves the text. When `false`, it restores the old text
   * @default true
   */
  submitOnBlur?: boolean
  /**
   * Accessible name of the field
   * @default Translated `Edit`
   */
  label?: string
  /**
   * Disables the editing
   * @default false
   */
  disabled?: boolean
}

export interface MazInlineEditEmits {
  /**
   * Emitted with the new text when it is saved
   */
  (event: 'update:model-value', value: string): void
  /**
   * Emitted with the new text when it is saved (Enter, or blur with `submitOnBlur`)
   */
  (event: 'submit', value: string): void
  /**
   * Emitted when the editing is cancelled (Escape, or blur without `submitOnBlur`)
   */
  (event: 'cancel'): void
}

const {
  modelValue = '',
  placeholder,
  validate,
  tag = 'span',
  submitOnBlur = true,
  label,
  disabled = false,
} = defineProps<MazInlineEditProps>()

const emit = defineEmits<MazInlineEditEmits>()

const FIELD_CLASSES = [
  'maz:m-0 maz:box-border maz:rounded-[0.25em] maz:border-0 maz:border-current maz:border-none maz:px-[0.25em] maz:py-0 maz:text-start',
  'maz:[font:inherit] maz:[letter-spacing:inherit]',
]

const DISPLAY_CLASSES = [
  'maz:min-w-0 maz:cursor-text maz:bg-transparent maz:disabled:cursor-default',
  'maz:hover:not-disabled:bg-foreground/7',
]

/** No hover on a touch screen: the hint is always visible, in a space of its own inside the button (a tap on it edits) */
const TOUCH_SPACE_CLASS = 'maz:[@media(hover:none)]:not-disabled:pe-[calc(0.25em+clamp(0.8em,0.75rem,1em)*1.2)]'
const TOUCH_HINT_CLASS = 'maz:[@media(hover:none)]:inset-s-auto maz:[@media(hover:none)]:inset-e-0'

const INPUT_CLASSES = [
  'maz:w-0 maz:min-w-full maz:bg-(--maz-input-bg,var(--maz-container,transparent)) maz:text-inherit',
  'maz:placeholder:text-muted',
]

const SAVED_DURATION = 1400

const { t } = useTranslations()
const instanceId = useInstanceUniqId({ componentName: 'MazInlineEdit' })

const input = useTemplateRef<HTMLInputElement>('input')
const display = useTemplateRef<HTMLButtonElement>('display')

const editing = ref(false)
const draft = ref(modelValue)
const shown = ref(modelValue)
const snap = ref(false)
const error = ref<string>()
const saved = ref(false)
let savedTimer: ReturnType<typeof setTimeout> | undefined

watch(() => modelValue, (value) => {
  if (!editing.value)
    shown.value = value
})

onBeforeUnmount(() => clearTimeout(savedTimer))

const editLabel = computed(() => label || t('inlineEdit.edit'))
const errorId = computed(() => `${instanceId.value}-error`)
const sizerText = computed(() => draft.value || placeholder || '')
const displayText = computed(() => shown.value || placeholder || '')

async function start() {
  if (disabled || editing.value)
    return

  clearTimeout(savedTimer)
  saved.value = false
  draft.value = modelValue
  error.value = undefined
  editing.value = true
  await nextTick()
  input.value?.focus()
  input.value?.select()
}

async function finish(focusBack: boolean) {
  editing.value = false

  if (focusBack) {
    await nextTick()
    display.value?.focus()
  }
}

async function submit(focusBack = true) {
  const value = draft.value
  const result = validate ? validate(value) : true

  if (result !== true) {
    error.value = result
    input.value?.focus()
    return false
  }

  error.value = undefined
  const changed = value !== modelValue
  shown.value = value
  await finish(focusBack)

  if (changed)
    emit('update:model-value', value)
  emit('submit', value)

  saved.value = true
  savedTimer = setTimeout(() => {
    saved.value = false
  }, SAVED_DURATION)

  return true
}

async function cancel(focusBack = true) {
  if (!editing.value)
    return

  snap.value = true
  shown.value = draft.value
  await nextTick()
  snap.value = false
  error.value = undefined
  shown.value = modelValue
  await finish(focusBack)
  emit('cancel')
}

async function onBlur() {
  if (!editing.value)
    return

  if (!submitOnBlur) {
    await cancel(false)
    return
  }

  if (!(await submit(false)))
    await cancel(false)
}

function onInputKeydown(event: KeyboardEvent) {
  if (event.key === 'Enter' && !event.isComposing) {
    event.preventDefault()
    submit()
  }
  else if (event.key === 'Escape') {
    event.preventDefault()
    event.stopPropagation()
    cancel()
  }
}

function onDisplayKeydown(event: KeyboardEvent) {
  if (event.key === 'F2') {
    event.preventDefault()
    start()
  }
}

function onInput() {
  if (error.value)
    error.value = undefined
}
</script>

<template>
  <component :is="tag" class="m-inline-edit m-reset-css maz:group/inline-edit maz:relative maz:inline-block maz:max-w-full maz:align-bottom" :class="{ '--editing': editing, '--disabled': disabled }">
    <span class="m-inline-edit__grid maz:mx-[-0.25em] maz:inline-grid maz:max-w-[calc(100%+0.5em)] maz:*:col-start-1 maz:*:row-start-1">
      <!-- Hidden while editing only, when it is also `invisible` and out of the tab order -->
      <!-- eslint-disable-next-line vue-a11y/no-aria-hidden-on-focusable -->
      <button
        ref="display"
        type="button"
        class="m-inline-edit__display"
        :class="[FIELD_CLASSES, DISPLAY_CLASSES, TOUCH_SPACE_CLASS, shown ? 'maz:text-inherit' : 'maz:text-muted', { '--empty': !shown, '--hidden': editing, 'maz:invisible': editing }]"
        :disabled
        :tabindex="editing ? -1 : undefined"
        :aria-hidden="editing || undefined"
        @click="start"
        @keydown="onDisplayKeydown"
      >
        <MazRollingText :value="displayText" :animated="!snap" class="m-inline-edit__text" />
        <span class="maz:sr-only">, {{ editLabel }}</span>
      </button>

      <template v-if="editing">
        <span class="m-inline-edit__sizer maz:pointer-events-none maz:invisible maz:px-[0.25em] maz:py-0 maz:whitespace-pre" aria-hidden="true">{{ sizerText }}</span>
        <input
          ref="input"
          v-model="draft"
          type="text"
          class="m-inline-edit__input"
          :class="[FIELD_CLASSES, INPUT_CLASSES]"
          :placeholder
          :aria-label="editLabel"
          :aria-invalid="!!error || undefined"
          :aria-describedby="error ? errorId : undefined"
          @keydown="onInputKeydown"
          @input="onInput"
          @blur="onBlur"
        >
      </template>
    </span>

    <MazIcon v-if="!editing && !saved && !disabled" :icon="MazPencil" class="m-inline-edit__hint maz:pointer-events-none maz:absolute maz:inset-s-full maz:top-1/2 maz:ms-[0.2em] maz:-translate-y-1/2 maz:text-[clamp(0.8em,0.75rem,1em)] maz:text-foreground/65 maz:opacity-0 maz:group-focus-within/inline-edit:opacity-100 maz:group-hover/inline-edit:opacity-100 maz:[@media(hover:none)]:opacity-100" :class="TOUCH_HINT_CLASS" aria-hidden="true" />
    <MazDrawnIcon v-if="saved && !editing" name="check" class="m-inline-edit__saved maz:pointer-events-none maz:absolute maz:inset-s-full maz:top-1/2 maz:ms-[0.2em] maz:-translate-y-1/2 maz:text-[clamp(0.8em,0.75rem,1em)] maz:text-success" :class="TOUCH_HINT_CLASS" />

    <span v-if="error" :id="errorId" class="m-inline-edit__error maz:absolute maz:inset-s-[-0.25em] maz:top-full maz:mt-1.5 maz:px-[0.25em] maz:text-xs/tight maz:font-normal maz:whitespace-nowrap maz:text-destructive" role="alert">{{ error }}</span>
  </component>
</template>

<style scoped>
.m-inline-edit__display,
.m-inline-edit__input {
  outline: var(--maz-focus-ring-width, 2px) solid transparent;
  outline-offset: 1px;
}

.m-inline-edit__display:focus-visible {
  outline-color: var(--maz-focus-ring-color, var(--maz-primary));
}

.m-inline-edit__input {
  outline-color: var(--maz-focus-ring-color, var(--maz-primary));
}

.m-inline-edit__input[aria-invalid='true'] {
  outline-color: var(--maz-destructive);
}

.m-inline-edit__display {
  transition:
    background-color calc(var(--maz-motion-fast, 150ms) * var(--maz-motion-scale, 1)) var(--maz-easing-out, ease-out),
    outline-color calc(var(--maz-motion-normal, 200ms) * var(--maz-motion-scale, 1)) var(--maz-easing-out, ease-out);
}

.m-inline-edit__hint {
  transition: opacity calc(var(--maz-motion-fast, 150ms) * var(--maz-motion-scale, 1)) var(--maz-easing-out, ease-out);
}
</style>
