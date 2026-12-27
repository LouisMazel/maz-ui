import { DialogHandler } from '@plugins/dialog/DialogHandler.ts'
import { flushPromises } from '@vue/test-utils'
import { createApp } from 'vue'

describe('given DialogHandler prompt', () => {
  let handler: DialogHandler
  let counter = 0
  const yes = () => `Yes ${counter}`
  const no = () => `No ${counter}`

  beforeEach(() => {
    counter += 1
    handler = new DialogHandler(createApp({}), {
      identifier: `prompt-${counter}`,
      acceptText: yes(),
      rejectText: no(),
    })
  })

  afterEach(() => {
    const active = (handler as unknown as { activeDialogs: Map<string, { destroy: () => void }> }).activeDialogs
    active.forEach(entry => entry.destroy())
  })

  const findButton = (text: string) =>
    [...document.body.querySelectorAll('button')].reverse().find(b => b.textContent?.trim() === text)

  async function findField() {
    await vi.waitFor(() => expect(document.body.querySelector('.m-dialog-confirm-prompt input')).not.toBeNull(), { timeout: 5000 })

    return document.body.querySelector('.m-dialog-confirm-prompt input') as HTMLInputElement
  }

  async function type(value: string) {
    const field = await findField()
    field.value = value
    field.dispatchEvent(new Event('input', { bubbles: true }))
    await flushPromises()
  }

  async function click(text: string) {
    await vi.waitFor(() => expect(findButton(text)).toBeDefined(), { timeout: 5000 })
    findButton(text)?.click()
    await flushPromises()
  }

  async function pressEnter() {
    const field = await findField()
    field.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }))
    await flushPromises()
  }

  describe('when the user types a value and accepts', () => {
    it('then the promise resolves with the value', async () => {
      const promise = handler.prompt({ title: 'Rename', label: 'Name' })
      await type('^5.0.0')
      await click(yes())

      await expect(promise).resolves.toBe('^5.0.0')
    })

    it('then the field has the label and the placeholder', async () => {
      const promise = handler.prompt({ label: 'Name', placeholder: 'my-name' })
      const field = await findField()

      expect(field.getAttribute('aria-label')).toBe('Name')
      expect(field.getAttribute('placeholder')).toBe('my-name')

      await click(no())
      await promise
    })
  })

  describe('when a default value is given', () => {
    it('then the field starts with it and accept resolves with it', async () => {
      const promise = handler.prompt({ defaultValue: 'initial' })
      const field = await findField()

      expect(field.value).toBe('initial')

      await click(yes())

      await expect(promise).resolves.toBe('initial')
    })
  })

  describe('when no value is typed', () => {
    it('then accept resolves with an empty string', async () => {
      const promise = handler.prompt()
      await findField()
      await click(yes())

      await expect(promise).resolves.toBe('')
    })
  })

  describe('when the user presses Enter', () => {
    it('then the promise resolves with the value', async () => {
      const promise = handler.prompt()
      await type('from enter')
      await pressEnter()

      await expect(promise).resolves.toBe('from enter')
    })
  })

  describe('when the dialog opens', () => {
    it('then the field has the focus', async () => {
      const promise = handler.prompt()
      const field = await findField()

      await vi.waitFor(() => expect(document.activeElement).toBe(field))

      await click(no())
      await promise
    })
  })

  describe('when the user rejects', () => {
    it('then the promise resolves with undefined', async () => {
      const promise = handler.prompt({ defaultValue: 'initial' })
      await click(no())

      await expect(promise).resolves.toBeUndefined()
    })
  })

  describe('when the dialog is replaced by another one with the same identifier', () => {
    it('then the promise resolves with undefined', async () => {
      const first = handler.prompt()
      await findField()
      handler.prompt()

      await expect(first).resolves.toBeUndefined()
    })
  })

  describe('when the validation returns an error message', () => {
    it('then the message is shown, accept is blocked and the promise stays pending', async () => {
      const validate = vi.fn((value: string) => value.length > 2 || 'Too short')
      const promise = handler.prompt({ validate })
      const onSettled = vi.fn()
      promise.then(onSettled)

      await type('ab')
      await click(yes())

      expect(validate).toHaveBeenCalledWith('ab')
      expect(document.body.textContent).toContain('Too short')
      expect(onSettled).not.toHaveBeenCalled()

      await click(no())
      await promise
    })

    it('then Enter is blocked too', async () => {
      const promise = handler.prompt({ validate: () => 'Nope' })
      const onSettled = vi.fn()
      promise.then(onSettled)

      await type('a')
      await pressEnter()

      expect(document.body.textContent).toContain('Nope')
      expect(onSettled).not.toHaveBeenCalled()

      await click(no())
      await promise
    })

    it('then the message disappears when the user types again and accept works once valid', async () => {
      const promise = handler.prompt({ validate: value => value.length > 2 || 'Too short' })

      await type('ab')
      await click(yes())
      expect(document.body.textContent).toContain('Too short')

      await type('abc')
      expect(document.body.textContent).not.toContain('Too short')

      await click(yes())

      await expect(promise).resolves.toBe('abc')
    })
  })

  describe('when the validation is async', () => {
    it('then it blocks with its message then accepts a valid value', async () => {
      const promise = handler.prompt({
        validate: async value => (await Promise.resolve(value === 'free')) || 'Already taken',
      })

      await type('taken')
      await click(yes())
      expect(document.body.textContent).toContain('Already taken')

      await type('free')
      await click(yes())

      await expect(promise).resolves.toBe('free')
    })
  })

  describe('when the validation returns false', () => {
    it('then accept is blocked without message', async () => {
      const promise = handler.prompt({ validate: () => false })
      const onSettled = vi.fn()
      promise.then(onSettled)

      await type('a')
      await click(yes())

      expect(onSettled).not.toHaveBeenCalled()

      await click(no())
      await promise
    })
  })

  describe('when the user types again while an async validation runs', () => {
    it('then the promise resolves with the validated value', async () => {
      let release: (value: boolean) => void = () => {}
      const validate = vi.fn(() => new Promise<boolean>((resolve) => {
        release = resolve
      }))
      const promise = handler.prompt({ title: 'Rename', validate })
      await type('first')
      await pressEnter()
      await type('second')
      release(true)

      await expect(promise).resolves.toBe('first')
    })
  })

  describe('when the user submits twice while an async validation runs', () => {
    it('then the value is validated once', async () => {
      let release: (value: boolean) => void = () => {}
      const validate = vi.fn(() => new Promise<boolean>((resolve) => {
        release = resolve
      }))
      const promise = handler.prompt({ title: 'Rename', validate })
      await type('value')
      await pressEnter()
      await pressEnter()
      release(true)

      await expect(promise).resolves.toBe('value')
      expect(validate).toHaveBeenCalledTimes(1)
    })
  })

  describe('when Enter ends the composition of an input method', () => {
    it('then the dialog stays open', async () => {
      const validate = vi.fn(() => true)
      handler.prompt({ title: 'Rename', validate })
      const field = await findField()
      field.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true, isComposing: true }))
      await flushPromises()

      expect(validate).not.toHaveBeenCalled()
      expect(document.body.querySelector('.m-dialog-confirm-prompt')).not.toBeNull()
    })
  })
})
