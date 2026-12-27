import type { MaybeRefOrGetter } from 'vue'
import type { UseWindowOptions } from './useWindow.ts'
import { computed, getCurrentInstance, getCurrentScope, onActivated, onDeactivated, onMounted, onScopeDispose, readonly, ref, toValue, watch } from 'vue'
import { useEventListener } from './useEventListener.ts'
import { useWindow } from './useWindow.ts'

export interface UseWakeLockOptions extends UseWindowOptions {
  /**
   * Keep the screen on: a boolean, a ref or a getter. The lock is taken and released when it changes
   * @default true
   */
  enabled?: MaybeRefOrGetter<boolean>
}

/**
 * Keeps the screen on while the page is visible (Screen Wake Lock API): a recipe, a timer, a presentation, a TV screen.
 * The browser drops the lock when the page is hidden: it is taken again when the page is back.
 * It is released when the scope is disposed. Does nothing on the server or in a browser without the API.
 *
 * @example
 * const { isActive } = useWakeLock()
 * const { isActive } = useWakeLock({ enabled: isPlaying })
 */
export function useWakeLock(options: UseWakeLockOptions = {}) {
  const { enabled = true, ...windowOptions } = options
  const { window } = useWindow(windowOptions)

  const hasWakeLock = !!window?.navigator?.wakeLock
  const inComponent = getCurrentInstance() !== null
  const isSupported = ref(hasWakeLock && !inComponent)
  const isActive = ref(false)
  const error = ref<unknown>()

  const isPageVisible = ref(window?.document.visibilityState === 'visible')
  const isPaused = ref(false)
  const isWanted = computed(() => hasWakeLock && !isPaused.value && isPageVisible.value && toValue(enabled))

  let lock: WakeLockSentinel | undefined
  let isRequesting = false
  let hasChangedMeanwhile = false

  function release() {
    const released = lock
    lock = undefined
    isActive.value = false
    released?.release().catch(() => {})
  }

  function hold(sentinel: WakeLockSentinel) {
    lock = sentinel
    isActive.value = true

    // The browser can drop the lock by itself (page hidden, battery saver)
    sentinel.addEventListener('release', () => {
      if (lock === sentinel) {
        lock = undefined
        isActive.value = false
      }
    }, { once: true })
  }

  async function request() {
    isRequesting = true
    hasChangedMeanwhile = false
    error.value = undefined

    try {
      hold(await window!.navigator.wakeLock.request('screen'))
    }
    catch (caught) {
      error.value = caught
    }

    isRequesting = false

    if (!isWanted.value)
      release()
    else if (!lock && hasChangedMeanwhile)
      await request()
  }

  function update() {
    if (isRequesting)
      hasChangedMeanwhile = true
    else if (!isWanted.value)
      release()
    else if (!lock)
      request()
  }

  useEventListener(() => window?.document, 'visibilitychange', () => {
    isPageVisible.value = window!.document.visibilityState === 'visible'
  })

  watch(isWanted, update, { immediate: true, flush: 'sync' })

  if (inComponent) {
    onMounted(() => {
      isSupported.value = hasWakeLock
    })
    onActivated(() => {
      isPaused.value = false
    })
    onDeactivated(() => {
      isPaused.value = true
    })
  }

  if (getCurrentScope()) {
    onScopeDispose(() => {
      isPaused.value = true
      release()
    })
  }

  return {
    /** The screen is kept on right now */
    isActive: readonly(isActive),
    /** Why the browser refused the last request (battery saver, permission...), `undefined` otherwise */
    error: readonly(error),
    /** The browser has the Screen Wake Lock API (it needs https or localhost), `false` on the server and until the component is mounted */
    isSupported: readonly(isSupported),
  }
}

export type UseWakeLockReturn = ReturnType<typeof useWakeLock>
