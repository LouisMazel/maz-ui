import { useMazDialogConfirm } from '@/components/MazDialogConfirm.vue'

describe('useMazDialogConfirm', () => {
  it('should add a dialog to the state when showDialogAndWaitChoice is called', () => {
    const { dialogState, showDialogAndWaitChoice, accept } = useMazDialogConfirm()
    const identifier = 'test-dialog'

    expect(dialogState.value).toHaveLength(0)

    showDialogAndWaitChoice(identifier)
    expect(dialogState.value).toHaveLength(1)
    expect(dialogState.value[0].id).toBe(identifier)
    accept(dialogState.value[0])
  })

  it('should remove a dialog from the state when accept is called', async () => {
    vi.useFakeTimers()
    const { dialogState, accept } = useMazDialogConfirm()
    const identifier = 'test-dialog'

    // @ts-expect-error - test case
    dialogState.value = [
      { id: identifier, isActive: true },
    ]

    const response = await accept(dialogState.value[0])

    expect(response).toBe('accept')

    vi.advanceTimersByTime(500)

    // removeDialog(identifier)
    expect(dialogState.value).toHaveLength(0)

    vi.useRealTimers()
  })

  it('should resolve the dialog when resolveDialog is called', async () => {
    const { dialogState, accept } = useMazDialogConfirm()
    const identifier = 'test-dialog'
    let resolved = false

    const promise = new Promise((resolve) => {
      dialogState.value = [
        { id: identifier, isActive: true, accept: resolve },
      ]
    }).then(() => {
      resolved = true
    })

    accept(dialogState.value[0])
    await promise
    expect(resolved).toBe(true)
  })

  it('should reject the dialog when rejectDialog is called', async () => {
    const { dialogState, reject } = useMazDialogConfirm()
    const identifier = 'test-dialog'
    let rejected = false

    const promise = new Promise((_resolve, reject) => {
      // @ts-expect-error - test case
      dialogState.value = [
        { id: identifier, isActive: true, reject },
      ]
    }).catch(() => {
      rejected = true
    })

    reject(dialogState.value[0])
    await promise
    expect(rejected).toBe(true)
  })
})

describe('given two dialogs with the same identifier', () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })

  afterEach(() => {
    useMazDialogConfirm().dialogState.value = []
    vi.useRealTimers()
  })

  describe('when the second one opens just after the answer to the first one', () => {
    it('then only the first one is removed and the second one can be answered', async () => {
      const { dialogState, showDialogAndWaitChoice, accept } = useMazDialogConfirm()
      dialogState.value = []
      const first = showDialogAndWaitChoice('same-dialog')
      await accept(dialogState.value[0], 'first')
      const second = showDialogAndWaitChoice('same-dialog')

      vi.advanceTimersByTime(500)

      expect(dialogState.value).toHaveLength(1)
      expect(dialogState.value[0].isActive).toBe(true)
      await accept(dialogState.value[0], 'second')
      await expect(first).resolves.toBe('first')
      await expect(second).resolves.toBe('second')
    })
  })
})
