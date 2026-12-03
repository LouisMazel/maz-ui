<script lang="ts">
import type { MazUiTranslationsNestedSchema } from '@maz-ui/translations'
import type { DeepPartial } from '@maz-ui/utils/ts-helpers/DeepPartial'
import { useTranslations } from '@maz-ui/translations/composables/useTranslations'
import MazIcon from './MazIcon.vue'

type NonRecursiveClassValue = string | Record<string, any> | (string | false | null | undefined | Record<string, any>)[]

export interface MazTableHeadersEnriched {
  label: string
  key?: string
  sortable?: boolean
  hidden?: boolean
  srOnly?: boolean
  width?: string
  maxWidth?: string
  minWidth?: string
  classes?: NonRecursiveClassValue
  scope?: ThHTMLAttributes['scope']
  align?: ThHTMLAttributes['align']
  rowspan?: ThHTMLAttributes['rowspan']
  colspan?: ThHTMLAttributes['colspan']
  headers?: ThHTMLAttributes['headers']
}

type MazTableHeadersNormalized = MazTableHeadersEnriched & {
  thHeaders?: ThHTMLAttributes['headers']
  sorted?: 'ASC' | 'DESC'
}

export type MazTableRow<T = Record<string, any>> = Record<string, any> & {
  selected?: boolean
  action?: (row: T) => unknown
  classes?: HTMLAttributes['class']
}

export type MazTableHeader = string | MazTableHeadersEnriched

export interface MazTableProps<T extends MazTableRow<T>> {
  /**
   * CSS class of the table element
   * @type {HTMLAttributes['class']}
   */
  tableClass?: HTMLAttributes['class']
  /**
   * CSS style of the table element
   * @type {HTMLAttributes['style']}
   */
  tableStyle?: HTMLAttributes['style']
  /**
   * List of selected rows
   * @type {(string | boolean | number)[]}
   * @model
   */
  modelValue?: (string | boolean | number)[]
  /**
   * Size of the table
   * @type {MazSize}
   * @values xl, lg, md, sm, xs, mini
   * @default md
   */
  size?: MazSize
  /**
   * Size of the search inputs
   * @type {MazSize}
   * @values xl, lg, md, sm, xs, mini
   */
  inputSize?: MazSize
  /**
   * Title of the table
   * @type {string}
   */
  title?: string
  /**
   * Headers of the table
   * @type {MazTableHeader[]}
   */
  headers?: MazTableHeader[]
  /**
   * Enable sort feature on all columns
   * @type {boolean}
   * @default false
   */
  sortable?: boolean
  /**
   * Align all headers
   * @type {string}
   * @default left
   */
  headersAlign?: ThHTMLAttributes['align']
  /**
   * Rows of the table
   * @type {T[]}
   */
  rows?: T[]
  /**
   * Add hover effect on rows
   * @type {boolean}
   * @default false
   */
  hoverable?: boolean
  /**
   * Enable search feature in table header: a fuzzy search (prefixes, words in any order, typos, accents) in the cells
   * of the rows, which keep their order
   * @type {boolean}
   * @default false
   */
  search?: boolean
  /**
   * Disable search in rows - useful to filter data yourself or make search request to server
   * @type {boolean}
   * @default false
   */
  hideSearchInRow?: boolean
  /**
   * Disable search by column (remove select input "search by")
   * @type {boolean}
   * @default false
   */
  hideSearchBy?: boolean
  /**
   * Search query in input
   * @type {string}
   * @model
   */
  searchQuery?: string
  /**
   * Add background color to odd rows
   * @type {boolean}
   * @default false
   */
  backgroundOdd?: boolean
  /**
   * Add background color to even rows
   * @type {boolean}
   * @default false
   */
  backgroundEven?: boolean
  /**
   * Add shadow to the table
   * @type {boolean}
   * @default false
   */
  elevation?: boolean
  /**
   * add divider between rows
   * @type {boolean}
   * @default false
   */
  divider?: boolean
  /**
   * Caption of the table
   * @type {string}
   */
  caption?: string
  /**
   * Caption side
   * @type {string}
   * @values top, bottom
   * @default bottom
   */
  captionSide?: 'top' | 'bottom'
  /**
   * Add pagination in table footer
   * @type {boolean}
   * @default false
   */
  pagination?: boolean
  /**
   * Current page of pagination
   * @type {number}
   * @model
   * @default 1
   */
  page?: number
  /**
   * Number of items per page
   * @type {number}
   * @model
   * @default 20
   */
  pageSize?: number
  /**
   * Total number of pages
   * @type {number}
   */
  totalPages?: number
  /**
   * Don't paginate rows - useful to make pagination request with your server
   * @type {boolean}
   * @default true
   */
  paginateRows?: boolean
  /**
   * Total number of items
   * @type {number}
   */
  totalItems?: number
  /**
   * Loading state
   * @type {boolean}
   * @default false
   */
  loading?: boolean
  /**
   * Enable selection of rows
   * @type {boolean}
   * @default false
   */
  selectable?: boolean
  /**
   * Enable selection of rows - key of the selected row
   * @type {string}
   */
  selectedKey?: string
  /**
   * Add a toggle at the start of each row to show a detail under it (`expanded-row` slot).
   * The detail is rendered at the first opening, then kept. Set a stable `rowKey` so the opened rows
   * follow their data when the table is sorted or paginated. Ignored with `virtualized` and `animatedRows`
   * @type {boolean}
   * @default false
   */
  expandable?: boolean
  /**
   * Table layout
   * @type {string}
   * @values auto, fixed
   */
  tableLayout?: 'auto' | 'fixed'
  /**
   * Color of the component
   * @type {MazColor}
   * @default primary
   * @values `'primary' | 'secondary' | 'accent' | 'info' | 'success' | 'warning' | 'destructive' | 'contrast' | 'neutral'`
   */
  color?: MazColor
  /**
   * Translations of the table
   * @type {DeepPartial<MazUiTranslationsNestedSchema['table']>}
   * @default Translations from @maz-ui/translations
   */
  translations?: DeepPartial<MazUiTranslationsNestedSchema['table']>
  /**
   * Size radius of the component's border
   * @type {MazRoundedSize}
   * @values none, sm, md, lg, xl, full
   * @default md
   */
  roundedSize?: MazRoundedSize
  /**
   * Enable scrollable on table
   * @type {boolean}
   * @default false
   */
  scrollable?: boolean
  /**
   * Field name used as a stable key for each row (e.g. an id). Gives every row a
   * stable identity so reordering is tracked correctly - required for `animatedRows`
   * to look right. Falls back to the row index when not provided.
   * @type {string}
   */
  rowKey?: string
  /**
   * Animate row reordering with a FLIP transition (rows slide to their new position).
   * Provide a stable `rowKey` for meaningful results. Respects `prefers-reduced-motion`.
   * @type {boolean}
   * @default false
   */
  animatedRows?: boolean
  /**
   * Only render the rows visible in the viewport (plus an overscan) using
   * `@tanstack/vue-virtual`. Keeps the table fast on thousands of rows. Requires
   * `maxHeight` to bound the scroll viewport. Ignored when `animatedRows` is on or
   * when a custom default slot is provided. Rows render client-side only.
   * @type {boolean}
   * @default false
   */
  virtualized?: boolean
  /**
   * Max height of the scroll viewport (any CSS length, e.g. `'400px'`, `'70vh'`).
   * Enables scrolling and, when `virtualized`, bounds the virtualized viewport.
   * @type {string}
   */
  maxHeight?: string
  /**
   * Fixed row height in pixels used by the virtualizer to place rows and size the
   * spacers. Set it to your real row height (virtualized rows should be uniform).
   * @type {number}
   * @default 44
   */
  estimatedRowHeight?: number
  /**
   * Number of rows rendered outside the viewport on each side when `virtualized`.
   * @type {number}
   * @default 10
   */
  overscan?: number
}

export interface MazTableProvide {
  size: Ref<MazSize>
  hoverable: Ref<boolean>
  backgroundEven: Ref<boolean>
  backgroundOdd: Ref<boolean>
}

export const mazTableKey: InjectionKey<MazTableProvide> = Symbol('maz-table')
</script>

<script lang="ts" setup generic="T extends MazTableRow<T>">
import type { HTMLAttributes, InjectionKey, Ref, ThHTMLAttributes } from 'vue'
import type { MazSelectOption } from './MazSelect.vue'
import type { MazTableVirtualWindow } from './MazTableVirtualizer.vue'
import type { MazColor, MazRoundedSize, MazSize } from './types.ts'
import { MazArrowUp } from '@maz-ui/icons/lazy/MazArrowUp'
import { MazChevronDoubleLeft } from '@maz-ui/icons/lazy/MazChevronDoubleLeft'
import { MazChevronLeft } from '@maz-ui/icons/lazy/MazChevronLeft'
import { MazChevronRight } from '@maz-ui/icons/lazy/MazChevronRight'
import { MazMagnifyingGlass } from '@maz-ui/icons/lazy/MazMagnifyingGlass'

import { computed, defineAsyncComponent, onBeforeMount, onMounted, provide, ref, shallowRef, toRef, TransitionGroup, useTemplateRef, watch } from 'vue'
import { useGlobalConfig } from '../composables/useGlobalConfig.ts'
import { useInstanceUniqId } from '../composables/useInstanceUniqId.ts'
import { hasSlotContent } from '../utils/hasSlotContent.ts'
import { useReactiveSlots } from '../utils/reactiveSlots.ts'

const {
  tableClass,
  tableStyle,
  modelValue,
  inputSize,
  title,
  headers,
  sortable,
  headersAlign = 'left',
  rows,
  hoverable,
  search,
  hideSearchInRow,
  hideSearchBy,
  searchQuery,
  backgroundOdd,
  backgroundEven,
  elevation,
  divider = false,
  caption,
  captionSide = 'bottom',
  pagination,
  page = 1,
  pageSize = 20,
  totalPages,
  paginateRows = true,
  totalItems,
  loading,
  selectable,
  selectedKey,
  expandable = false,
  tableLayout,
  color = 'primary',
  translations,
  scrollable = false,
  rowKey,
  animatedRows = false,
  virtualized = false,
  maxHeight,
  estimatedRowHeight = 44,
  overscan = 10,
} = defineProps<MazTableProps<T>>()

const emits = defineEmits<{
  /**
   * Emitted when a row is selected
   * @arg {(Row | string | number | boolean)[]} value - List of selected rows (if selectedKey is defined, it will be the value of the selectedKey of the row)
   */
  (event: 'update:model-value', value: (MazTableRow<T> | string | number | boolean)[] | undefined): void
  /**
   * Emitted when entering a value in the search input
   * @arg {string} searchQuery - Search query
   */
  (event: 'update:search-query', searchQuery: string | undefined): void
  /**
   * Emitted when the current page of pagination changes
   * @arg {number} page - Current page
   */
  (event: 'update:page', page: number): void
  /**
   * Emitted when the page size of pagination changes
   * @arg {number} pageSize - Current page size
   */
  (event: 'update:page-size', pageSize: number): void
  /**
   * Emitted when the detail of a row is opened or closed
   * @arg {{ row: Row, expanded: boolean }} payload - The row and its new state
   */
  (event: 'expand', payload: { row: MazTableRow<T>, expanded: boolean }): void
}>()

const expandedModel = defineModel<(string | number)[]>('expanded', { default: () => [] })

const { size, roundedSize } = useGlobalConfig<{ size: MazSize, roundedSize: MazRoundedSize }>('MazTable', { size: 'md', roundedSize: 'md' })

const MazBtn = defineAsyncComponent(() => import('./MazBtn.vue'))
const MazCheckbox = defineAsyncComponent(() => import('./MazCheckbox.vue'))
const MazInput = defineAsyncComponent(() => import('./MazInput.vue'))
const MazLoadingBar = defineAsyncComponent(() => import('./MazLoadingBar.vue'))
const MazSelect = defineAsyncComponent(() => import('./MazSelect.vue'))
const MazTableCell = defineAsyncComponent(() => import('./MazTableCell.vue'))
const MazTableRowComponent = defineAsyncComponent(() => import('./MazTableRow.vue'))
const MazTableTitle = defineAsyncComponent(() => import('./MazTableTitle.vue'))

const { t } = useTranslations()
/* eslint-disable complexity */
const messages = computed(() => ({
  noResults: translations?.noResults ?? t('table.noResults'),
  actionColumnTitle: translations?.actionColumnTitle ?? t('table.actionColumnTitle'),
  searchByInput: {
    all: translations?.searchByInput?.all ?? t('table.searchByInput.all'),
    placeholder: translations?.searchByInput?.placeholder ?? t('table.searchByInput.placeholder'),
  },
  searchInput: {
    placeholder: translations?.searchInput?.placeholder ?? t('table.searchInput.placeholder'),
  },
  pagination: {
    all: translations?.pagination?.all ?? t('table.pagination.all'),
    rowsPerPage: translations?.pagination?.rowsPerPage ?? t('table.pagination.rowsPerPage'),
    of: translations?.pagination?.of ?? t('table.pagination.of'),
  },
} satisfies MazUiTranslationsNestedSchema['table']))
/* eslint-enable complexity */

const hasDivider = computed<boolean>(
  () => divider && !backgroundEven && !backgroundOdd,
)

provide(mazTableKey, {
  size: toRef(() => size.value),
  hoverable: toRef(() => hoverable),
  backgroundEven: toRef(() => backgroundEven),
  backgroundOdd: toRef(() => backgroundOdd),
})

const rowsNormalized = ref<T[]>(getNormalizedRows())

const isSelectable = computed<boolean>(() => selectable || !!selectedKey)

const currentPage = ref(page)
watch(
  () => page,
  (value) => {
    currentPage.value = value
  },
)
const currentPageModel = computed({
  get: () => currentPage.value,
  set: (value) => {
    currentPage.value = value
    emits('update:page', value)
  },
})

const pageSizeOptions = computed<MazSelectOption[]>(() => [
  { label: messages.value.pagination.all, value: Number.POSITIVE_INFINITY },
  { label: 5, value: 5 },
  { label: 10, value: 10 },
  { label: 20, value: 20 },
  { label: 50, value: 50 },
  { label: 100, value: 100 },
  { label: 200, value: 200 },
])
const pageSizeModelInternal = ref(pageSize)
watch(
  () => pageSize,
  (value) => {
    pageSizeModelInternal.value = value
  },
)
const pageSizeModel = computed({
  get: () => pageSizeModelInternal.value,
  set: (value) => {
    pageSizeModelInternal.value = value
    emits('update:page-size', value)
  },
})

const totalPagesInternal = computed(() => {
  if (totalPages) {
    return totalPages
  }

  return (pageSizeModel.value === Number.POSITIVE_INFINITY || !totalItemsInternal.value)
    ? 1
    : Math.ceil(totalItemsInternal.value / pageSizeModel.value)
})

const totalItemsInternal = computed(() => totalItems ?? rows?.length)

const rowsOfPage = computed(() => {
  if (
    !pagination
    || !paginateRows
    || pageSizeModel.value === Number.POSITIVE_INFINITY
  ) {
    return rowsNormalized.value
  }

  const start = (currentPage.value - 1) * pageSizeModel.value
  const end = start + pageSizeModel.value

  return rowsNormalized.value.slice(start, end)
})

const rowsFromTo = computed(() => {
  return {
    from: (currentPage.value - 1) * pageSizeModel.value + 1,
    to: Math.min(currentPage.value * pageSizeModel.value, totalItemsInternal.value ?? 0),
  }
})

function firstPage() {
  currentPageModel.value = 1
}
function lastPage() {
  currentPageModel.value = totalPagesInternal.value
}

function previousPage() {
  currentPageModel.value--
}
function nextPage() {
  currentPageModel.value++
}

watch(
  () => [rows, modelValue],
  () => {
    rowsNormalized.value = getNormalizedRows()
  },
)

const sortedColumnIndex = ref<number>()
const sortType = ref<'ASC' | 'DESC'>()

const headersNormalized = computed<MazTableHeadersNormalized[]>(() => (getNormalizedHeaders(headers)))

const searchByKey = ref<string>()
const searchByOptions = computed<MazSelectOption[]>(() => {
  const headerOptions: MazSelectOption[] = headersNormalized.value.map(({ label, key }) => ({
    label,
    value: key,
  }))
  return [
    { label: messages.value.searchByInput.all, value: null },
    ...headerOptions,
  ]
})

const searchQueryModelInternal = ref(searchQuery)
watch(
  () => searchQuery,
  (value) => {
    searchQueryModelInternal.value = value
  },
)
const searchQueryModel = computed({
  get: () => searchQueryModelInternal.value,
  set: (value) => {
    searchQueryModelInternal.value = value
    emits('update:search-query', value)
  },
})

function getSortedRows(rows: T[]) {
  return rows.toSorted((a, b) => {
    if (sortedColumnIndex.value === undefined || sortType.value === undefined)
      return 0

    const aValue = a[headersNormalized.value[sortedColumnIndex.value].key as string]
    const bValue = b[headersNormalized.value[sortedColumnIndex.value].key as string]

    // Comparez les valeurs en fonction du type de données
    if (typeof aValue === 'string' && typeof bValue === 'string') {
      return sortType.value === 'ASC'
        ? aValue.localeCompare(bValue)
        : bValue.localeCompare(aValue)
    }
    else {
      return sortType.value === 'ASC'
        ? aValue - bValue
        : bValue - aValue
    }
  })
}

type FuzzySearchModule = typeof import('@maz-ui/utils/helpers/fuzzySearch')

/** The search engine is loaded with the search: the rows are filtered by substrings meanwhile */
const fuzzySearchModule = shallowRef<FuzzySearchModule>()

watch(() => !hideSearchInRow && (search || typeof searchQueryModel.value === 'string'), async (enabled) => {
  if (enabled && !fuzzySearchModule.value) {
    fuzzySearchModule.value = await import('@maz-ui/utils/helpers/fuzzySearch')
  }
}, { immediate: true })

function getSearchableValue(value: unknown) {
  return typeof value === 'string' || typeof value === 'number' || typeof value === 'boolean'
    ? value
    : undefined
}

/** Every key of the rows, or the column chosen in "search by" */
const searchedKeys = computed(() => {
  if (searchByKey.value) {
    return [searchByKey.value]
  }

  const keys = new Set<string>()

  for (const row of rowsOfPage.value) {
    for (const key of Object.keys(row)) {
      keys.add(key)
    }
  }

  return [...keys]
})

const rowsSearch = computed(() => fuzzySearchModule.value?.createFuzzySearch(rowsOfPage.value as T[], {
  keys: searchedKeys.value.map(key => ({
    key: (row: T) => getSearchableValue(row[key]),
    name: key,
  })),
  sort: 'original',
}))

function getFilteredRows(rows: T[]) {
  if (hideSearchInRow || typeof searchQueryModel.value !== 'string')
    return rowsOfPage.value

  if (rowsSearch.value) {
    return rowsSearch.value.search(searchQueryModel.value).map(result => result.item)
  }

  const query = searchQueryModel.value.toLowerCase()

  return [...rows].filter((row) => {
    if (searchByKey.value) {
      return String(row[searchByKey.value]).toLowerCase().includes(query)
    }

    return Object.values(row).some((value) => {
      if (typeof value === 'string' || typeof value === 'number' || typeof value === 'boolean') {
        return String(value).toLowerCase().includes(query)
      }

      return false
    })
  })
}

const rowsFiltered = computed<T[]>(() => {
  const filteredResults = getFilteredRows(rowsOfPage.value as T[])

  return getSortedRows(filteredResults as T[])
})

const slots = useReactiveSlots()

const hasHeader = computed<boolean>((): boolean => !!(search || title || slots.title))
const hasFooter = computed<boolean>(() => !!pagination)

const totalColumns = computed<number>(
  () => headersNormalized.value.length + (isSelectable.value ? 1 : 0) + (isExpandable.value ? 1 : 0) + (hasSlotContent(slots.actions)
    ? 1
    : 0),
)

const tableWrapper = useTemplateRef<HTMLElement>('tableWrapper')

const isVirtualized = computed<boolean>(() => virtualized && !animatedRows && !hasSlotContent(slots.default))

const isExpandable = computed<boolean>(() => expandable && !isVirtualized.value && !animatedRows)
const expandIdPrefix = useInstanceUniqId({ componentName: 'MazTable' })
const renderedDetails = ref(new Set<string | number>(expandedModel.value))

watch(expandedModel, (keys) => {
  for (const key of keys)
    renderedDetails.value.add(key)
})

function isExpanded(row: T, index: number): boolean {
  return expandedModel.value.includes(getRowKey(row, index))
}

function toggleExpanded(row: T, index: number) {
  const key = getRowKey(row, index)
  const expanded = !expandedModel.value.includes(key)

  expandedModel.value = expanded
    ? [...expandedModel.value, key]
    : expandedModel.value.filter(item => item !== key)
  emits('expand', { row, expanded })
}

function getDetailId(row: T, index: number): string {
  return `${expandIdPrefix.value}-detail-${getRowKey(row, index)}`
}

// Virtualization is lazy-loaded: the provider (and `@tanstack/vue-virtual`) only
// enters the bundle when a table is actually virtualized. It renders nothing and
// pushes its visible window here through the `change` event.
const MazTableVirtualizer = defineAsyncComponent(() => import('./MazTableVirtualizer.vue'))
const virtualWindow = ref<MazTableVirtualWindow>({ indexes: [], paddingTop: 0, paddingBottom: 0 })

const visibleRows = computed<{ row: T, index: number }[]>(() =>
  isVirtualized.value
    ? virtualWindow.value.indexes.map(index => ({ row: rowsFiltered.value[index], index }))
    : rowsFiltered.value.map((row, index) => ({ row, index })),
)

onMounted(() => {
  if (!virtualized)
    return

  if (animatedRows) {
    console.warn('[maz-ui][MazTable] `virtualized` is ignored while `animatedRows` is enabled.')
    return
  }

  if (hasSlotContent(slots.default)) {
    console.warn('[maz-ui][MazTable] `virtualized` is ignored while a custom default slot is provided.')
    return
  }

  if (!maxHeight) {
    console.warn('[maz-ui][MazTable] `virtualized` needs `maxHeight` to bound the scroll viewport, otherwise every row renders.')
  }

  if (!headersNormalized.value.some(header => header.width ?? header.minWidth ?? header.maxWidth)) {
    console.warn('[maz-ui][MazTable] `virtualized` forces `table-layout: fixed`; set a `width` or `minWidth` on headers for stable columns.')
  }
})

function getNormalizedHeaders(headers?: MazTableHeader[]): MazTableHeadersNormalized[] {
  return (
    headers?.map(header =>
      typeof header === 'string'
        ? { label: header, align: headersAlign }
        : { align: headersAlign, thHeaders: header.headers, ...header },
    ) ?? []
  )
}

function getNormalizedRows(): T[] {
  return (
    rows?.map(row => ({
      selected: modelValue?.includes(selectedKey ? row[selectedKey] : row),
      ...row,
    })) ?? []
  )
}

function getRowKey(row: T, index: number): string | number {
  return rowKey && row[rowKey] != null
    ? row[rowKey]
    : index
}

function getAriaSort(columnIndex: number): 'ascending' | 'descending' | 'none' {
  if (columnIndex !== sortedColumnIndex.value || sortType.value === undefined)
    return 'none'

  return sortType.value === 'ASC'
    ? 'ascending'
    : 'descending'
}

/**
 * Sortable column headers are focusable: Enter and Space sort them like a click.
 * Keys typed in an element of the header (an input of a custom header) are ignored.
 */
function onSortableHeaderKeydown(event: KeyboardEvent, columnIndex: number) {
  if (event.target !== event.currentTarget || (event.key !== 'Enter' && event.key !== ' '))
    return

  event.preventDefault()
  sortColumn(columnIndex)
}

function sortColumn(columnIndex: number) {
  if (columnIndex === sortedColumnIndex.value) {
    const sortTypeValue = sortType.value === 'DESC'
      ? 'ASC'
      : undefined
    sortType.value
      = sortType.value === undefined
        ? 'DESC'
        : sortTypeValue
  }
  else {
    sortType.value = 'DESC'
  }
  sortedColumnIndex.value = sortType.value === undefined
    ? undefined
    : columnIndex
}

const allSelected = computed<boolean>({
  get: () => rowsFiltered.value.every(row => row.selected) ?? false,
  set: selectAll,
})

function selectAll(value: boolean) {
  for (const row of rowsFiltered.value) {
    row.selected = value
  }

  emitValues()
}

function selectRow(value: boolean, index: number) {
  rowsFiltered.value[index].selected = value

  emitValues()
}

function emitValues(selectedRows?: (T | string | number | boolean)[]) {
  selectedRows = selectedRows ?? getSelectedRows()

  const rows = selectedRows?.length ? selectedRows : undefined

  emits('update:model-value', rows)
}

function getSelectedRows(): (T | string | number | boolean)[] {
  return rowsNormalized.value
    .filter(row => row.selected)
    .map(row => (selectedKey ? row[selectedKey] : row))
}

onBeforeMount(() => {
  const selectedRows = getSelectedRows()

  if (selectedRows?.length) {
    emitValues(selectedRows)
  }
})
</script>

<template>
  <div class="m-table m-reset-css maz:relative maz:max-w-full" :class="{ '--has-header': hasHeader }">
    <div v-if="hasHeader" class="m-table-header maz:flex maz:max-w-full maz:flex-col maz:items-start maz:justify-between maz:gap-2 maz:py-2 maz:mob-l:flex-row maz:mob-l:items-center">
      <div v-if="title || hasSlotContent(slots.title)" class="m-table-spacer">
        <!--
          @slot Replace the title of the table
        -->
        <slot name="title">
          <span class="m-table-header-title maz:type-label">
            {{ title }}
          </span>
        </slot>
      </div>

      <div v-if="search" class="m-table-header-search maz:flex maz:items-center maz:gap-2">
        <MazSelect
          v-if="!hideSearchBy"
          v-model="searchByKey"
          :rounded-size
          :color
          :style="{ maxWidth: '12rem' }"
          :placeholder="messages.searchByInput.placeholder"
          :size="inputSize ?? size"
          :options="searchByOptions"
        />
        <MazInput
          v-model="searchQueryModel"
          :size="inputSize ?? size"
          :rounded-size
          :color
          :debounce="300"
          :placeholder="messages.searchInput.placeholder"
          :start-icon="MazMagnifyingGlass"
        />
      </div>
    </div>
    <div
      ref="tableWrapper"
      class="m-table-wrapper maz:border maz:border-solid maz:border-divider" :class="[`--rounded-${roundedSize}`, {
        '--scrollable maz:scrollbar-themed maz:overflow-auto': scrollable || isVirtualized,
        '--virtualized': isVirtualized,
        'maz:overflow-hidden': !scrollable && !isVirtualized,
      }]"
      :style="{ maxHeight: (scrollable || isVirtualized) ? maxHeight : undefined }"
    >
      <table
        :class="[{ '--elevation': elevation, '--has-layout': tableLayout }, tableClass]"
        :style="tableStyle"
        :aria-rowcount="isVirtualized ? rowsFiltered.length : undefined"
        class="maz:table maz:w-full maz:border-collapse maz:bg-container"
      >
        <caption v-if="caption || hasSlotContent(slots.caption)">
          <!--
            @slot Add caption on top or bottom of the table
          -->
          <slot name="caption">
            {{ caption }}
          </slot>
        </caption>

        <thead v-if="headersNormalized">
          <!--
            @slot Content in thead element
          -->
          <slot name="thead">
            <MazTableRowComponent is-head>
              <MazTableTitle v-if="isExpandable" align="left" :class="`--${size}`" class="m-table-expand-column" scope="col">
                <span class="maz:sr-only">{{ t('aria.rowDetails') }}</span>
              </MazTableTitle>
              <MazTableTitle
                v-if="isSelectable"
                align="left"
                :class="`--${size}`"
                class="m-table-select-column"
                scope="col"
              >
                <MazCheckbox v-model="allSelected" size="sm" :aria-label="t('aria.selectAll')" />
              </MazTableTitle>
              <MazTableTitle
                v-for="(header, columnIndex) in headersNormalized"
                :key="columnIndex"
                :scope="header.scope ?? 'col'"
                :aria-sort="(header.sortable ?? sortable) ? getAriaSort(columnIndex) : undefined"
                :tabindex="(header.sortable ?? sortable) ? 0 : undefined"
                :align="header.align"
                :rowspan="header.rowspan"
                :colspan="header.colspan"
                :headers="header.thHeaders"
                :style="{ width: header.width, textAlign: header.align, maxWidth: header.maxWidth, minWidth: header.minWidth }"
                class="maz:group"
                :class="[
                  { '--hidden': header.hidden, '--sortable': header.sortable ?? sortable, '--sorted-column': columnIndex === sortedColumnIndex },
                  header.classes,
                  `--${size}`,
                ]"
                @click="(header.sortable ?? sortable) && sortColumn(columnIndex)"
                @keydown="(header.sortable ?? sortable) && onSortableHeaderKeydown($event, columnIndex)"
              >
                <span :class="{ 'maz:sr-only': header.srOnly }">
                  <!--
                  @slot Replace column header
                    @binding {Object} header - Header data
                    @binding {String} label - Header label
                -->
                  <slot name="header" :header="header" :label="header.label">
                    <!--
                      @slot Replace column header label
                        @binding {Object} header - Header data
                        @binding {String} label - Header label
                    -->
                    <slot :name="`header-label-${header.key}`" :header="header" :label="header.label">
                      {{ header.label }}
                    </slot>

                    <div v-if="header.sortable ?? sortable" class="m-table-sort-icon-wrapper">
                      <MazArrowUp
                        aria-hidden="true"
                        class="m-table-sort-icon maz:hidden maz:group-hover:block"
                        :class="{
                          '--sorted': columnIndex === sortedColumnIndex,
                          '--up': sortType === 'DESC',
                          '--down': sortType === 'ASC',
                        }"
                      />
                    </div>
                  </slot>
                </span>
              </MazTableTitle>
              <MazTableTitle v-if="hasSlotContent(slots.actions)" align="left" scope="col" :class="`--${size}`">
                <!--
                  @slot Replace text of actions header
                -->
                <slot name="actions-header">
                  {{ messages.actionColumnTitle }}
                </slot>
              </MazTableTitle>
            </MazTableRowComponent>
          </slot>
        </thead>

        <MazLoadingBar v-if="loading" :color class="maz:absolute!" />

        <component
          :is="animatedRows ? TransitionGroup : 'tbody'"
          v-bind="animatedRows ? { tag: 'tbody', name: 'm-table-row', moveClass: 'm-table-row-move' } : {}"
          :class="{ '--divider': hasDivider }"
        >
          <slot>
            <template v-if="rowsFiltered.length > 0">
              <MazTableVirtualizer
                v-if="isVirtualized"
                :count="rowsFiltered.length"
                :scroll-element="tableWrapper"
                :estimate-size="estimatedRowHeight"
                :overscan="overscan"
                @change="virtualWindow = $event"
              />
              <tr v-if="isVirtualized && virtualWindow.paddingTop > 0" aria-hidden="true" class="m-table-virtual-spacer">
                <td :colspan="totalColumns" :style="{ height: `${virtualWindow.paddingTop}px`, padding: 0, border: 0 }" />
              </tr>
              <template v-for="{ row, index: rowIndex } in visibleRows" :key="getRowKey(row, rowIndex)">
                <MazTableRowComponent
                  :stripe-index="isExpandable ? rowIndex : undefined"
                  :aria-rowindex="isVirtualized ? rowIndex + 1 : undefined"
                  :class="row.classes"
                  @click="row.action && row.action(row)"
                >
                  <MazTableCell v-if="isExpandable" class="m-table-expand-column">
                    <button
                      type="button"
                      class="m-table-expand-button"
                      :aria-expanded="isExpanded(row, rowIndex)"
                      :aria-controls="getDetailId(row, rowIndex)"
                      :aria-label="t('aria.rowDetails')"
                      @click.stop="toggleExpanded(row, rowIndex)"
                    >
                      <MazIcon :icon="MazChevronRight" class="m-table-expand-icon" :class="{ '--open': isExpanded(row, rowIndex) }" aria-hidden="true" />
                    </button>
                  </MazTableCell>
                  <MazTableCell v-if="isSelectable" class="m-table-select-column">
                    <!--
                    @slot Replace checkbox component
                      @binding {Object} row - Row data
                      @binding {Boolean} selected - If selected or not
                  -->
                    <slot name="select" :row="row" :selected="row.selected">
                      <MazCheckbox
                        size="sm"
                        :model-value="row.selected"
                        :aria-label="t('aria.selectRow')"
                        @update:model-value="selectRow($event, rowIndex)"
                      />
                    </slot>
                  </MazTableCell>
                  <MazTableCell
                    v-for="({ key, align, classes }, dataIndex) in headersNormalized"
                    :key="dataIndex"
                    :align="align"
                    :class="[classes, { '--sorted-column': dataIndex === sortedColumnIndex }]"
                  >
                    <!--
                    @slot Replace all row cells
                      @binding {Object} row - Row data
                      @binding {any} value - Cell value
                  -->
                    <slot v-if="key" name="cell" :row="row" :value="row[key]">
                      <!--
                      @slot Replace row cells of column
                        @binding {Object} row - Row data
                        @binding {any} value - Cell value
                    -->
                      <slot :name="`cell-${key}`" :row="row" :value="row[key]">
                        {{ row[key] }}
                      </slot>
                    </slot>
                  </MazTableCell>
                  <MazTableCell v-if="hasSlotContent(slots.actions)">
                    <!--
                    @slot Add actions column
                      @binding {Object} row - Row data
                  -->
                    <slot name="actions" :row="row" />
                  </MazTableCell>
                </MazTableRowComponent>
                <MazTableRowComponent
                  v-if="isExpandable && renderedDetails.has(getRowKey(row, rowIndex))"
                  v-show="isExpanded(row, rowIndex)"
                  :id="getDetailId(row, rowIndex)"
                  :stripe-index="rowIndex"
                  :hoverable="false"
                  class="m-table-expanded-row"
                >
                  <td :colspan="totalColumns" class="m-table-expanded-cell">
                    <!--
                    @slot Detail displayed under a row when it is opened (with `expandable`), rendered at the first opening then kept
                      @binding {Object} row - Row data
                      @binding {Number} index - Row index
                  -->
                    <slot name="expanded-row" :row="row" :index="rowIndex" />
                  </td>
                </MazTableRowComponent>
              </template>
              <tr v-if="isVirtualized && virtualWindow.paddingBottom > 0" aria-hidden="true" class="m-table-virtual-spacer">
                <td :colspan="totalColumns" :style="{ height: `${virtualWindow.paddingBottom}px`, padding: 0, border: 0 }" />
              </tr>
            </template>
            <template v-else>
              <MazTableRowComponent>
                <MazTableCell
                  :colspan="totalColumns"
                >
                  <!--
                    @slot Replace the no results element
                  -->
                  <slot name="no-results">
                    <p class="maz:text-center maz:text-muted">
                      <!--
                        @slot no-results-text - replace no results test only
                      -->
                      <slot name="no-results-text">
                        {{ messages.noResults }}
                      </slot>
                    </p>
                  </slot>
                </MazTableCell>
              </MazTableRowComponent>
            </template>
          </slot>
        </component>
      </table>
    </div>

    <div v-if="hasFooter" class="m-table-footer maz:flex maz:max-w-full maz:justify-end maz:gap-2 maz:py-2">
      <div v-if="pagination" class="m-table-footer-pagination maz:flex maz:items-center maz:gap-4">
        <div class="m-table-footer-pagination-items-per-page maz:flex maz:items-center maz:gap-1">
          <span class="maz:hidden maz:text-body-sm maz:tab-s:block"> {{ messages.pagination.rowsPerPage }} </span>
          <MazSelect
            v-model="pageSizeModel"
            :options="pageSizeOptions"
            :rounded-size
            :size="inputSize ?? size"
            :color="color"
            list-position="top"
            :style="{ maxWidth: '6rem' }"
          />
        </div>

        <span v-if="totalPagesInternal" class="maz:text-body-sm maz:whitespace-nowrap">
          {{ rowsFromTo.from }} - {{ rowsFromTo.to }} {{ messages.pagination.of }} {{ totalItemsInternal }}
        </span>

        <div class="m-table-footer-pagination-buttons maz:flex maz:items-center maz:gap-1">
          <MazBtn
            :disabled="currentPageModel === 1"
            :size="inputSize ?? size"
            color="transparent"
            :rounded-size
            @click="firstPage"
          >
            <MazIcon :icon="MazChevronDoubleLeft" class="maz:text-base" />
          </MazBtn>

          <MazBtn
            :disabled="currentPageModel === 1"
            :size="inputSize ?? size"
            color="transparent"
            :rounded-size
            @click="previousPage"
          >
            <MazIcon :icon="MazChevronLeft" class="maz:text-base" />
          </MazBtn>

          <MazBtn
            :disabled="currentPageModel === totalPagesInternal"
            :size="inputSize ?? size"
            color="transparent"
            :rounded-size
            @click="nextPage"
          >
            <MazIcon :icon="MazChevronLeft" class="maz:rotate-180 maz:text-base" />
          </MazBtn>

          <MazBtn
            :disabled="currentPageModel === totalPagesInternal"
            :size="inputSize ?? size"
            color="transparent"
            :rounded-size
            @click="lastPage"
          >
            <MazIcon :icon="MazChevronDoubleLeft" class="maz:rotate-180 maz:text-base" />
          </MazBtn>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
@reference "../tailwindcss/tailwind.css";

.m-table {
  &.--has-header {
    @apply maz:rounded-md;
  }

  &:not(.--has-header) {
    table {
      @apply maz:rounded-md;
    }
  }

  table {
    table-layout: v-bind('isVirtualized ? "fixed" : tableLayout');

    &.--has-layout {
      @apply maz:w-full;
    }

    &.--elevation {
      @apply maz:drop-shadow-md maz:shadow-elevation;
    }

    & .m-table-select-column {
      @apply maz:w-[2.9rem];
    }

    caption {
      @apply maz:p-3;

      caption-side: v-bind('captionSide');
    }

    thead {
      @apply maz:break-all maz:border-b maz:border-divider;

      th {
        @apply maz:gap-2 maz:break-all maz:font-normal maz:text-muted maz:tracking-tight;

        &.--hidden {
          @apply maz:hidden;
        }

        &.--sortable {
          @apply maz:cursor-interactive;

          &:hover {
            background-image: linear-gradient(color-mix(in srgb, var(--maz-foreground) 5%, transparent) 0 0);
          }

          &:focus-visible {
            outline: var(--maz-focus-ring-width, 2px) solid var(--maz-focus-ring-color, var(--maz-primary));
            outline-offset: calc(var(--maz-focus-ring-width, 2px) * -1);
          }
        }

        &.--xl {
          @apply maz:px-5 maz:py-5 maz:text-lg;
        }

        &.--lg {
          @apply maz:px-4 maz:py-4 maz:text-base;
        }

        &.--md {
          @apply maz:px-3 maz:py-3 maz:text-sm;
        }

        &.--sm {
          @apply maz:px-2 maz:py-2 maz:text-xs;
        }

        &.--xs {
          @apply maz:px-1 maz:py-1 maz:text-xs;
        }

        &.--mini {
          @apply maz:px-0.5 maz:py-0.5 maz:text-xs;
        }

        span {
          @apply maz:inline-flex maz:items-center maz:gap-1;

          .m-table-sort-icon-wrapper {
            @apply maz:h-4 maz:w-4;
          }

          .m-table-sort-icon {
            @apply maz:text-muted maz:transition-transform maz:duration-(--duration-normal) maz:ease-out;

            &.--sorted {
              @apply maz:block maz:text-foreground;

              &.--up {
                @apply maz:rotate-0;
              }

              &.--down {
                @apply maz:rotate-180;
              }
            }
          }
        }
      }
    }

    tbody {
      &.--divider {
        @apply maz:divide-y maz:divide-divider;
      }
    }
  }
}

.m-table-expand-column {
  @apply maz:w-10;
}

.m-table-expand-button {
  @apply maz:flex maz:cursor-interactive maz:items-center maz:justify-center maz:rounded-md maz:border-none maz:bg-transparent maz:p-1 maz:text-muted maz:outline-none maz:hover:bg-foreground/5 maz:focus-visible:outline-2 maz:focus-visible:outline-primary;
}

.m-table-expand-icon {
  @apply maz:transition-transform maz:duration-(--duration-fast) maz:ease-out maz:motion-reduce:transition-none;

  &.--open {
    @apply maz:rotate-90;
  }
}

.m-table-expanded-cell {
  @apply maz:px-3 maz:py-3;
}

.m-table-wrapper.--scrollable {
  /* With `border-collapse: collapse` the thead bottom border belongs to the
     collapsed grid, not the sticky cells, so it scrolls away. Drop it and redraw
     the divider as an inset shadow on the sticky th, which follows the header
     (and avoids a double line at the top). */
  thead {
    @apply maz:border-b-0;
  }

  thead th {
    @apply maz:sticky maz:top-0 maz:z-1 maz:bg-container;

    box-shadow: inset 0 calc(-1 * var(--maz-border-width, 1px)) 0 var(--maz-color-divider, var(--maz-divider));
  }
}

.m-table-wrapper {
  &:not(.--rounded-none) {
    @apply maz:rounded-xl;
  }

  &.--rounded-sm {
    @apply maz:rounded-xs;

    table {
      @apply maz:rounded-xs;

      thead tr:hover:first-child {
        @apply maz:rounded-b-sm;

        th:first-child {
          @apply maz:rounded-tl-sm;
        }

        th:last-child {
          @apply maz:rounded-tr-sm;
        }
      }

      tbody tr:hover:last-child {
        @apply maz:rounded-b-sm;

        td:first-child {
          @apply maz:rounded-bl-sm;
        }

        td:last-child {
          @apply maz:rounded-br-sm;
        }
      }
    }
  }

  &.--rounded-md {
    @apply maz:rounded-md;

    table {
      @apply maz:rounded-md;

      thead tr:hover:first-child {
        @apply maz:rounded-b-md;

        th:first-child {
          @apply maz:rounded-tl-md;
        }

        th:last-child {
          @apply maz:rounded-tr-md;
        }
      }

      tbody tr:hover:last-child {
        @apply maz:rounded-b-md;

        td:first-child {
          @apply maz:rounded-bl-md;
        }

        td:last-child {
          @apply maz:rounded-br-md;
        }
      }
    }
  }

  &.--rounded-lg {
    @apply maz:rounded-lg;

    table {
      @apply maz:rounded-lg;

      thead tr:hover:first-child {
        @apply maz:rounded-b-lg;

        th:first-child {
          @apply maz:rounded-tl-lg;
        }

        th:last-child {
          @apply maz:rounded-tr-lg;
        }
      }

      tbody tr:hover:last-child {
        @apply maz:rounded-b-lg;

        td:first-child {
          @apply maz:rounded-bl-lg;
        }

        td:last-child {
          @apply maz:rounded-br-lg;
        }
      }
    }
  }

  &.--rounded-xl {
    @apply maz:rounded-xl;

    table {
      @apply maz:rounded-xl;

      thead tr:hover:first-child {
        @apply maz:rounded-b-xl;

        th:first-child {
          @apply maz:rounded-tl-xl;
        }

        th:last-child {
          @apply maz:rounded-tr-xl;
        }
      }

      tbody tr:hover:last-child {
        @apply maz:rounded-b-xl;

        td:first-child {
          @apply maz:rounded-bl-xl;
        }

        td:last-child {
          @apply maz:rounded-br-xl;
        }
      }
    }
  }
}

/* Soft band on the sorted column */
.m-table thead th.--sorted-column {
  background-image: linear-gradient(color-mix(in srgb, var(--maz-foreground) 4%, transparent) 0 0);

  &.--sortable:hover {
    background-image: linear-gradient(color-mix(in srgb, var(--maz-foreground) 9%, transparent) 0 0);
  }
}

.m-table td.--sorted-column {
  position: relative;
  isolation: isolate;

  &::before {
    position: absolute;
    inset: 0;
    z-index: -1;
    background: color-mix(in srgb, var(--maz-foreground) 4%, transparent);
    content: '';
    pointer-events: none;
    transition: opacity calc(var(--maz-motion-normal) * var(--maz-motion-scale)) var(--maz-easing-out);

    @starting-style {
      opacity: 0;
    }
  }
}

/* Reordering animation (FLIP) when `animatedRows` is enabled. The class is set by
   TransitionGroup on the child row element, hence `:deep`. Disabled when the user
   prefers reduced motion. */
:deep(.m-table-row-move) {
  transition: transform calc(var(--maz-motion-slower) * var(--maz-motion-scale)) var(--maz-easing-out);
}

@media (prefers-reduced-motion: reduce) {
  :deep(.m-table-row-move) {
    transition: none;
  }
}
</style>
