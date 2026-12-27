import { useWakeLock } from '@composables/useWakeLock.ts'

vi.mock('@maz-ui/utils/helpers/isClient', () => ({
  isClient: () => false,
}))

describe('given the useWakeLock composable on the server', () => {
  describe('when it is called', () => {
    it('then it is not supported and does nothing', () => {
      const { isActive, isSupported } = useWakeLock()

      expect(isSupported.value).toBe(false)
      expect(isActive.value).toBe(false)
    })
  })
})
