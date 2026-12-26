import { WaitHandler, waitInstance, WaitPlugin } from '@plugins/wait.ts'
import { createApp } from 'vue'

describe('given WaitHandler extended', () => {
  let handler: WaitHandler

  beforeEach(() => {
    handler = new WaitHandler()
  })

  describe('when using default loader', () => {
    it('then start should use default loader id', () => {
      handler.start()
      expect(handler.isLoading()).toBe(true)
    })

    it('then stop should use default loader id', () => {
      handler.start()
      handler.stop()
      expect(handler.isLoading()).toBe(false)
    })
  })

  describe('when using loaders getter', () => {
    it('then it should return computed array of active loaders', () => {
      handler.start('loader1')
      handler.start('loader2')
      expect(handler.loaders.value).toContain('loader1')
      expect(handler.loaders.value).toContain('loader2')
    })
  })

  describe('when starting the same loader twice', () => {
    beforeEach(() => {
      handler.start('loader1')
      handler.start('loader1')
    })

    it('then the loader is listed once', () => {
      expect(handler.loaders.value).toEqual(['loader1'])
    })

    describe('when one of the two tasks stops', () => {
      beforeEach(() => {
        handler.stop('loader1')
      })

      it('then the loader is still loading', () => {
        expect(handler.isLoading('loader1')).toBe(true)
      })

      describe('when the second task stops', () => {
        it('then the loader is not loading anymore', () => {
          handler.stop('loader1')

          expect(handler.isLoading('loader1')).toBe(false)
          expect(handler.anyLoading.value).toBe(false)
        })
      })
    })
  })

  describe('when stopping a loader that is not started', () => {
    it('then a later start still loads', () => {
      handler.stop('loader1')
      handler.start('loader1')

      expect(handler.isLoading('loader1')).toBe(true)
    })
  })

  describe('when running a task', () => {
    it('then the loader loads during the task and returns its result', async () => {
      let loadingDuringTask = false

      const result = await handler.run('task', async () => {
        loadingDuringTask = handler.isLoading('task')
        await Promise.resolve()
        return 'done'
      })

      expect(loadingDuringTask).toBe(true)
      expect(result).toBe('done')
      expect(handler.isLoading('task')).toBe(false)
    })

    it('then a synchronous task works too', async () => {
      await expect(handler.run('task', () => 42)).resolves.toBe(42)
      expect(handler.isLoading('task')).toBe(false)
    })
  })

  describe('when a task fails', () => {
    it('then the error is thrown and the loader stops', async () => {
      const error = new Error('failed')

      await expect(handler.run('task', () => Promise.reject(error))).rejects.toBe(error)
      expect(handler.isLoading('task')).toBe(false)
    })

    it('then a synchronous error is thrown and the loader stops', async () => {
      const error = new Error('failed')

      await expect(handler.run('task', () => {
        throw error
      })).rejects.toBe(error)
      expect(handler.isLoading('task')).toBe(false)
    })
  })

  describe('when two tasks run with the same id', () => {
    it('then the loader loads until the last one ends', async () => {
      let finishSlow!: () => void
      const slow = handler.run('save', () => new Promise<void>((resolve) => {
        finishSlow = resolve
      }))

      await handler.run('save', async () => {})

      expect(handler.isLoading('save')).toBe(true)

      finishSlow()
      await slow

      expect(handler.isLoading('save')).toBe(false)
    })
  })

  describe('when isLoading with default', () => {
    it('then it should check default loader', () => {
      expect(handler.isLoading()).toBe(false)
      handler.start()
      expect(handler.isLoading()).toBe(true)
    })
  })

  describe('when using symbol as loader id', () => {
    it('then it should work with symbols', () => {
      const id = Symbol('test-loader')
      handler.start(id)
      expect(handler.isLoading(id)).toBe(true)
      handler.stop(id)
      expect(handler.isLoading(id)).toBe(false)
    })
  })

  describe('when using number as loader id', () => {
    it('then it should work with numbers', () => {
      handler.start(42)
      expect(handler.isLoading(42)).toBe(true)
      handler.stop(42)
      expect(handler.isLoading(42)).toBe(false)
    })
  })

  describe('when chaining start and stop', () => {
    it('then it should return the handler for chaining', () => {
      const result = handler.start('a').start('b').stop('a')
      expect(result).toBe(handler)
      expect(handler.isLoading('a')).toBe(false)
      expect(handler.isLoading('b')).toBe(true)
    })
  })

  describe('when anyLoading is checked', () => {
    it('then it should return false when empty', () => {
      expect(handler.anyLoading.value).toBe(false)
    })

    it('then it should return true when any loader active', () => {
      handler.start('x')
      expect(handler.anyLoading.value).toBe(true)
    })
  })
})

describe('given waitInstance', () => {
  it('then it should be a WaitHandler', () => {
    expect(waitInstance).toBeInstanceOf(WaitHandler)
  })
})

describe('given WaitPlugin', () => {
  it('then it should provide and set global properties', () => {
    const app = createApp({ template: '<div />' })
    const provideSpy = vi.spyOn(app, 'provide')

    app.use(WaitPlugin)

    expect(provideSpy).toHaveBeenCalledWith('mazWait', expect.any(WaitHandler))
    expect(app.config.globalProperties.$mazWait).toBeDefined()
  })
})
