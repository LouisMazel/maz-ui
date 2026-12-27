import MazExpandAnimation from '@components/MazExpandAnimation.vue'
import { mount } from '@vue/test-utils'

describe('given a MazExpandAnimation with a field', () => {
  describe('when it opens and closes', () => {
    it('then its content is inert only while it is closed', async () => {
      const wrapper = mount(MazExpandAnimation, { props: { modelValue: false }, slots: { default: '<input>' } })
      expect(wrapper.attributes('inert')).toBeDefined()

      await wrapper.setProps({ modelValue: true })
      expect(wrapper.attributes('inert')).toBeUndefined()

      await wrapper.setProps({ modelValue: false })
      expect(wrapper.attributes('inert')).toBeDefined()
    })
  })
})
