import { useWakeLock } from '@composables/useWakeLock.ts'
import { withSetup } from '@tests/helpers/withSetup.ts'
import { flushPromises, mount } from '@vue/test-utils'
import { defineComponent, effectScope, h, KeepAlive, nextTick, ref } from 'vue'

class FakeSentinel extends EventTarget {
  released = false

  release() {
    if (!this.released) {
      this.released = true
      this.dispatchEvent(new Event('release'))
    }
    return Promise.resolve()
  }
}

let sentinels: FakeSentinel[]
let visibility: DocumentVisibilityState
let request: ReturnType<typeof vi.fn>

function heldLocks() {
  return sentinels.filter(sentinel => !sentinel.released).length
}

async function setVisibility(state: DocumentVisibilityState) {
  visibility = state
  document.dispatchEvent(new Event('visibilitychange'))
  await flushPromises()
}

describe('given the useWakeLock composable', () => {
  beforeEach(() => {
    sentinels = []
    visibility = 'visible'
    request = vi.fn(() => {
      const sentinel = new FakeSentinel()
      sentinels.push(sentinel)
      return Promise.resolve(sentinel)
    })
    vi.spyOn(document, 'visibilityState', 'get').mockImplementation(() => visibility)
    Object.defineProperty(navigator, 'wakeLock', { value: { request }, configurable: true })
  })

  afterEach(() => {
    vi.restoreAllMocks()
    Reflect.deleteProperty(navigator, 'wakeLock')
  })

  describe('when it is used without options', () => {
    it('then the lock is held until the component is unmounted', async () => {
      const [{ isActive, isSupported }, app] = withSetup(() => useWakeLock())
      await flushPromises()

      expect(isSupported.value).toBe(true)
      expect(request).toHaveBeenCalledWith('screen')
      expect(isActive.value).toBe(true)

      app.unmount()
      expect(isActive.value).toBe(false)
      expect(heldLocks()).toBe(0)
    })
  })

  describe('when it is used inside a component', () => {
    it('then isSupported is false until the component is mounted, like on the server', () => {
      let valueDuringSetup: boolean | undefined
      const [{ isSupported }, app] = withSetup(() => {
        const result = useWakeLock()
        valueDuringSetup = result.isSupported.value
        return result
      })

      expect(valueDuringSetup).toBe(false)
      expect(isSupported.value).toBe(true)
      app.unmount()
    })
  })

  describe('when enabled changes', () => {
    it('then the lock follows a ref', async () => {
      const enabled = ref(false)
      const [{ isActive }, app] = withSetup(() => useWakeLock({ enabled }))
      await flushPromises()
      expect(request).not.toHaveBeenCalled()

      enabled.value = true
      await flushPromises()
      expect(isActive.value).toBe(true)

      enabled.value = false
      expect(isActive.value).toBe(false)
      expect(heldLocks()).toBe(0)
      app.unmount()
    })

    it('then the lock follows a getter', async () => {
      const status = ref('paused')
      const [{ isActive }, app] = withSetup(() => useWakeLock({ enabled: () => status.value === 'playing' }))

      status.value = 'playing'
      await flushPromises()

      expect(isActive.value).toBe(true)
      app.unmount()
    })
  })

  describe('when the page is hidden then visible again', () => {
    it('then the lock is taken again', async () => {
      const [{ isActive }, app] = withSetup(() => useWakeLock())
      await flushPromises()

      await setVisibility('hidden')
      expect(isActive.value).toBe(false)

      await setVisibility('visible')
      expect(isActive.value).toBe(true)
      expect(request).toHaveBeenCalledTimes(2)
      app.unmount()

      await setVisibility('visible')
      expect(request).toHaveBeenCalledTimes(2)
    })
  })

  describe('when the browser drops the lock by itself', () => {
    it('then isActive is false', async () => {
      const [{ isActive }, app] = withSetup(() => useWakeLock())
      await flushPromises()

      await sentinels[0].release()

      expect(isActive.value).toBe(false)
      expect(request).toHaveBeenCalledTimes(1)
      app.unmount()
    })
  })

  describe('when the request is still pending', () => {
    it('then an unmount releases the lock as soon as it is given', async () => {
      const [{ isActive }, app] = withSetup(() => useWakeLock())
      app.unmount()
      await flushPromises()

      expect(sentinels).toHaveLength(1)
      expect(heldLocks()).toBe(0)
      expect(isActive.value).toBe(false)
    })

    it('then turning it off and on keeps a single lock', async () => {
      const enabled = ref(true)
      const [{ isActive }, app] = withSetup(() => useWakeLock({ enabled }))
      enabled.value = false
      enabled.value = true
      await flushPromises()

      expect(request).toHaveBeenCalledTimes(1)
      expect(isActive.value).toBe(true)
      app.unmount()
    })

    it('then a request refused meanwhile is tried again', async () => {
      request.mockRejectedValueOnce(new Error('hidden'))
      const enabled = ref(true)
      const [{ isActive, error }, app] = withSetup(() => useWakeLock({ enabled }))
      enabled.value = false
      enabled.value = true
      await flushPromises()

      expect(request).toHaveBeenCalledTimes(2)
      expect(isActive.value).toBe(true)
      expect(error.value).toBeUndefined()
      app.unmount()
    })
  })

  describe('when the browser refuses the lock', () => {
    it('then the error is exposed and the next try clears it', async () => {
      const refusal = new Error('Low battery')
      request.mockRejectedValueOnce(refusal)
      const [{ isActive, error }, app] = withSetup(() => useWakeLock())
      await flushPromises()

      expect(isActive.value).toBe(false)
      expect(error.value).toBe(refusal)
      expect(request).toHaveBeenCalledTimes(1)

      await setVisibility('hidden')
      await setVisibility('visible')
      expect(isActive.value).toBe(true)
      expect(error.value).toBeUndefined()
      app.unmount()
    })
  })

  describe('when its component is deactivated in a KeepAlive', () => {
    it('then the lock is released until it is activated again', async () => {
      const shown = ref(true)
      const Page = defineComponent({
        setup() {
          useWakeLock()
          return () => h('p')
        },
      })
      const wrapper = mount(() => h(KeepAlive, () => shown.value ? h(Page) : undefined))
      await flushPromises()
      expect(heldLocks()).toBe(1)

      shown.value = false
      await nextTick()
      await flushPromises()
      expect(heldLocks()).toBe(0)

      shown.value = true
      await nextTick()
      await flushPromises()
      expect(heldLocks()).toBe(1)
      wrapper.unmount()
    })
  })

  describe('when it is used in an effect scope', () => {
    it('then stopping the scope releases the lock', async () => {
      const scope = effectScope()
      scope.run(() => useWakeLock())
      await flushPromises()
      expect(heldLocks()).toBe(1)

      scope.stop()
      expect(heldLocks()).toBe(0)
    })
  })

  describe('when the browser does not have the API', () => {
    it('then nothing happens', async () => {
      Reflect.deleteProperty(navigator, 'wakeLock')
      const [{ isActive, isSupported, error }, app] = withSetup(() => useWakeLock())
      await flushPromises()

      expect(isSupported.value).toBe(false)
      expect(isActive.value).toBe(false)
      expect(error.value).toBeUndefined()
      app.unmount()
    })
  })
})
