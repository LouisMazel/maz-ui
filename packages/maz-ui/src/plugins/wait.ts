import type { Plugin } from 'vue'
import { computed, ref } from 'vue'
import { warnDeprecated } from '../utils/warnDeprecated.ts'

type LoaderId = string | symbol | number

const DEFAULT_LOADER: LoaderId = 'maz-wait-default-loader'

export class WaitHandler {
  /** Number of running tasks per loader: a loader stays loading until each of its tasks has stopped */
  private _counts = ref(new Map<LoaderId, number>())

  get loaders() {
    return computed(() => [...this._counts.value.keys()])
  }

  /**
   * Stops one task of the loader: the loader stays loading while other tasks started with the same id run
   */
  stop(loaderId: LoaderId = DEFAULT_LOADER) {
    const count = this._counts.value.get(loaderId) ?? 0

    if (count > 1)
      this._counts.value.set(loaderId, count - 1)
    else
      this._counts.value.delete(loaderId)

    return this
  }

  /**
   * Starts a task of the loader. Each `start` needs its `stop`: two tasks started with the same id keep it loading until both have stopped
   */
  start(loaderId: LoaderId = DEFAULT_LOADER) {
    this._counts.value.set(loaderId, (this._counts.value.get(loaderId) ?? 0) + 1)
    return this
  }

  /**
   * Runs a task with the loader started: it stops when the task ends, even when it throws.
   * The result and the error of the task are returned as they are
   * @example
   * ```ts
   * const user = await wait.run('SAVE_USER', () => api.saveUser(form))
   * ```
   */
  async run<T>(loaderId: LoaderId, task: () => T | Promise<T>): Promise<T> {
    this.start(loaderId)

    try {
      return await task()
    }
    finally {
      this.stop(loaderId)
    }
  }

  isLoading(loaderId: LoaderId = DEFAULT_LOADER): boolean {
    return this._counts.value.has(loaderId)
  }

  get anyLoading() {
    return computed(() => this._counts.value.size > 0)
  }
}

/**
 * On the server, the loaders are never started: a state shared by every request would leak between them
 */
export class ServerWaitHandler extends WaitHandler {
  override stop() {
    return this
  }

  override start() {
    return this
  }
}

export const waitInstance = new WaitHandler()

/**
 * @deprecated `useWait()` works without it, it will be removed in v6. https://maz-ui.com/plugins/wait
 */
// Removed in v6 (plans/ROADMAP.md): deprecated WaitPlugin
export const WaitPlugin: Plugin = {
  install: (app) => {
    warnDeprecated('WaitPlugin', 'WaitPlugin is deprecated and will be removed in v6: useWait() works without any plugin, remove app.use(WaitPlugin). https://maz-ui.com/plugins/wait')

    app.provide('mazWait', waitInstance)
    app.config.globalProperties.$mazWait = waitInstance
  },
}

declare module 'vue' {
  interface ComponentCustomProperties {
    /**
     * Wait handler instance, provided by the deprecated `WaitPlugin`
     * @deprecated use `useWait()` from `maz-ui/composables/useWait`, it will be removed in v6
     */
    // Removed in v6 (plans/ROADMAP.md): deprecated WaitPlugin
    $mazWait: WaitHandler
  }
}
