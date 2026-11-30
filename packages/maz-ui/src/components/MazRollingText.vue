<script lang="ts" setup>
import { useTranslations } from '@maz-ui/translations/composables/useTranslations'
import { computed, onBeforeUnmount, reactive, ref, shallowRef, useTemplateRef, watch } from 'vue'
import { useReducedMotion } from '../composables/useReducedMotion.ts'
import { readMotionDuration, readMotionEasing } from '../utils/motionTokens.ts'

export interface MazRollingTextProps {
  /**
   * The text or the number to display. Only the characters that change roll
   */
  value: string | number
  /**
   * Options of `Intl.NumberFormat` used when `value` is a number
   */
  format?: Intl.NumberFormatOptions
  /**
   * Any BCP 47 locale used to format numbers. Falls back to the locale of `@maz-ui/translations`
   * when its plugin is installed, then to the locale of the browser
   */
  locale?: string
  /**
   * `up`: the new characters come from the bottom, `down`: from the top, `auto`: numbers roll up when
   * they increase and down when they decrease, text rolls up
   * @default 'auto'
   */
  direction?: 'up' | 'down' | 'auto'
  /**
   * Roll the characters. When `false`, the text changes instantly
   * @default true
   */
  animated?: boolean
  /**
   * HTML tag of the root element
   * @default 'span'
   */
  tag?: string
  /**
   * Delay each changed character a little (capped) to get a wave effect
   * @default true
   */
  stagger?: boolean
}

export interface MazRollingTextEmits {
  /**
   * Emitted when the last rolling character has finished its animation
   */
  (event: 'animation-end'): void
}

interface Cell {
  id: string
  char: string
  prev?: string
  generation: number
  delay: number
  sign: 1 | -1
  shift: number
  rolling: boolean
}

interface Ghost {
  key: string
  id: string
  char: string
  delay: number
  sign: 1 | -1
  start: number
}

interface Change {
  before: ReturnType<typeof measure>
  changedIds: Set<string>
}

const {
  value,
  format,
  locale,
  direction = 'auto',
  animated = true,
  tag = 'span',
  stagger = true,
} = defineProps<MazRollingTextProps>()
const emit = defineEmits<MazRollingTextEmits>()
const STAGGER_STEP = 25
const STAGGER_MAX = 150

const { shouldReduceMotion } = useReducedMotion()

function getTranslationsLocale() {
  try {
    return useTranslations().locale
  }
  catch {
    return undefined
  }
}

const translationsLocale = getTranslationsLocale()

const isNumeric = computed(() => typeof value === 'number')

const text = computed(() =>
  typeof value === 'number'
    ? new Intl.NumberFormat(locale || translationsLocale?.value || undefined, format).format(value)
    : value,
)

const RTL_CHARACTER = /[\u0590-\u08FF\uFB1D-\uFDFF\uFE70-\uFEFF]/u
const STRONG_CHARACTER = /[\p{L}\u0590-\u08FF]/u

const textDirection = computed<'ltr' | 'rtl'>(() => {
  if (isNumeric.value)
    return 'ltr'

  const firstStrong = [...text.value].find(char => STRONG_CHARACTER.test(char))

  return firstStrong && RTL_CHARACTER.test(firstStrong)
    ? 'rtl'
    : 'ltr'
})

function toCells(characters: string[], numeric: boolean): Cell[] {
  return characters.map((char, index) => ({
    id: numeric ? `r${characters.length - 1 - index}` : `l${index}`,
    char,
    generation: 0,
    delay: 0,
    sign: 1,
    shift: 0,
    rolling: false,
  }))
}

const cells = reactive<Cell[]>(toCells([...text.value], isNumeric.value))

const root = useTemplateRef<HTMLElement>('root')
const ghosts = ref<Ghost[]>([])
const change = shallowRef<Change>()
let slides: Animation[] = []
let changeCount = 0

function cancelSlides() {
  for (const slide of slides)
    slide.cancel()
  slides = []
}

function measure() {
  if (!root.value)
    return

  const { left, width } = root.value.getBoundingClientRect()
  const edge = textDirection.value === 'rtl' ? 'right' : 'left'
  const elements = [...root.value.querySelectorAll<HTMLElement>('.m-rolling-text__cell')]
  const positions = new Map(elements.map((element, index) => [
    cells[index]?.id,
    element.getBoundingClientRect()[edge] - left,
  ]))

  return { left, width, elements, positions }
}

function keepPreviousPositions({ before, changedIds }: Change) {
  cancelSlides()
  const after = measure()

  if (!before || !after)
    return

  const rootShift = before.left - after.left
  const isShiftFromResize = Math.abs(rootShift) <= Math.abs(before.width - after.width) + 1
  const offset = isShiftFromResize ? rootShift : 0
  const timing = {
    duration: readMotionDuration('--maz-motion-normal', 250),
    easing: readMotionEasing('--maz-easing-out', 'ease-out'),
  }

  for (const ghost of ghosts.value) {
    const position = (before.positions.get(ghost.id) ?? 0) + offset

    ghost.start = textDirection.value === 'rtl' ? after.width - position : position
  }

  for (const [index, cell] of cells.entries()) {
    const from = before.positions.get(cell.id)
    const to = after.positions.get(cell.id)

    if (from === undefined || to === undefined)
      continue

    const shift = from - to + offset

    if (changedIds.has(cell.id)) {
      cell.shift = shift
    }
    else if (Math.abs(shift) > 0.5 && typeof after.elements[index]?.animate === 'function') {
      slides.push(after.elements[index].animate(
        [{ transform: `translateX(${shift}px)` }, { transform: 'translateX(0)' }],
        timing,
      ))
    }
  }
}

onBeforeUnmount(cancelSlides)

watch([text, isNumeric, () => value], ([newText, numeric, newValue], [oldText, wasNumeric, oldValue]) => {
  if (newText === oldText && numeric === wasNumeric)
    return

  const characters = [...newText]

  if (!animated || shouldReduceMotion.value) {
    cancelSlides()
    ghosts.value = []
    cells.splice(0, cells.length, ...toCells(characters, numeric))
    return
  }

  const sign = direction === 'down' || (direction === 'auto' && typeof newValue === 'number' && typeof oldValue === 'number' && newValue < oldValue) ? -1 : 1
  const before = measure()
  const changedIds = new Set<string>()
  const previous = new Map(cells.map(cell => [cell.id, cell]))
  let changedIndex = 0

  function getDelay() {
    const delay = stagger ? Math.min(changedIndex * STAGGER_STEP, STAGGER_MAX) : 0
    changedIndex++

    return delay
  }

  const next = toCells(characters, numeric).map((cell) => {
    const old = previous.get(cell.id)

    if (old?.char === cell.char)
      return old

    cell.prev = old?.char
    cell.generation = (old?.generation ?? 0) + 1
    cell.rolling = true
    cell.sign = sign
    cell.delay = getDelay()
    changedIds.add(cell.id)

    return cell
  })

  const nextIds = new Set(next.map(cell => cell.id))

  changeCount++
  ghosts.value = cells
    .filter(cell => !nextIds.has(cell.id))
    .map(({ id, char }) => ({ key: `${changeCount}-${id}`, id, char, delay: getDelay(), sign, start: 0 }))

  cells.splice(0, cells.length, ...next)
  change.value = { before, changedIds }
})

watch(change, newChange => newChange && keepPreviousPositions(newChange), { flush: 'post' })

function getStyle(cell: Cell) {
  return { '--m-rolling-from': `${cell.sign * 100}%`, '--m-rolling-shift': `${cell.shift}px`, 'animationDelay': `${cell.delay}ms` }
}

function getGhostStyle({ sign, delay, start }: Ghost) {
  return { '--m-rolling-from': `${sign * 100}%`, 'animationDelay': `${delay}ms`, 'insetInlineStart': `${start}px` }
}

function onRollEnd(cell: Cell) {
  cell.rolling = false
  cell.prev = undefined

  emitWhenDone()
}

function onGhostEnd(key: string) {
  ghosts.value = ghosts.value.filter(ghost => ghost.key !== key)
  emitWhenDone()
}

function emitWhenDone() {
  if (ghosts.value.length === 0 && !cells.some(item => item.rolling))
    emit('animation-end')
}

function onLeaveEnd(cell: Cell) {
  cell.prev = undefined
}
</script>

<template>
  <component
    :is="tag"
    ref="root"
    class="m-rolling-text m-reset-css maz:relative maz:inline-block maz:whitespace-pre"
    :class="{ 'm-rolling-text--numeric maz:tabular-nums': isNumeric }"
    :dir="textDirection"
  >
    <span class="maz:sr-only">{{ text }}</span>

    <span class="m-rolling-text__chars" aria-hidden="true"><span
      v-for="cell in cells"
      :key="cell.id"
      class="m-rolling-text__cell"
    ><span
      v-if="cell.prev !== undefined"
      :key="`out-${cell.generation}`"
      class="m-rolling-text__char m-rolling-text__char--out"
      :style="getStyle(cell)"
      @animationend="onLeaveEnd(cell)"
    >{{ cell.prev }}</span><span
      :key="`in-${cell.generation}`"
      class="m-rolling-text__char"
      :class="{ 'm-rolling-text__char--in': cell.rolling }"
      :style="getStyle(cell)"
      @animationend="cell.rolling && onRollEnd(cell)"
    >{{ cell.char }}</span></span></span>

    <span v-if="ghosts.length" aria-hidden="true"><span
      v-for="ghost in ghosts"
      :key="ghost.key"
      class="m-rolling-text__char m-rolling-text__char--out m-rolling-text__char--removed"
      :style="getGhostStyle(ghost)"
      @animationend="onGhostEnd(ghost.key)"
    >{{ ghost.char }}</span></span>
  </component>
</template>

<style scoped>
.m-rolling-text {
  unicode-bidi: isolate;
}

.m-rolling-text--numeric {
  direction: ltr;
}

.m-rolling-text__cell {
  position: relative;
  display: inline-block;
}

.m-rolling-text__char {
  display: inline-block;
}

.m-rolling-text__char--out {
  position: absolute;
  inset-block-start: 0;
  inset-inline-start: 0;
  translate: var(--m-rolling-shift, 0);
  animation: m-rolling-text-out calc(var(--maz-motion-normal, 250ms) * var(--maz-motion-scale, 1))
    var(--maz-easing-out, ease-out) both;
  pointer-events: none;
}

.m-rolling-text__char--in {
  animation: m-rolling-text-in calc(var(--maz-motion-normal, 250ms) * var(--maz-motion-scale, 1))
    var(--maz-easing-out, ease-out) both;
}

@keyframes m-rolling-text-in {
  from {
    opacity: 0;
    transform: translateY(var(--m-rolling-from));
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes m-rolling-text-out {
  from {
    opacity: 1;
    transform: translateY(0);
  }

  to {
    opacity: 0;
    transform: translateY(calc(var(--m-rolling-from) * -1));
  }
}
</style>
