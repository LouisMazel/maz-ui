import MazPopover from '@components/MazPopover.vue'
import { sleep } from '@maz-ui/utils/helpers/sleep'
import { mount } from '@vue/test-utils'

async function mountPopover(trigger: string) {
  const wrapper = mount(MazPopover, { slots: { trigger, default: 'Content' }, attachTo: document.body })
  await sleep(5)
  return wrapper
}

describe('given a MazPopover with a label in its trigger', () => {
  describe('when the label of a field of the trigger is clicked', () => {
    it.each([
      { name: 'linked by its id', trigger: '<div><label for="field">Name</label><input id="field"></div>' },
      { name: 'wrapping the field', trigger: '<label>Name<input></label>' },
    ])('then a label $name opens the panel, and closes it on the next click', async ({ trigger }) => {
      const wrapper = await mountPopover(trigger)

      await wrapper.find('label').trigger('click')
      expect(wrapper.emitted('toggle')).toEqual([[true]])

      await wrapper.find('label').trigger('click')
      expect(wrapper.emitted('toggle')).toEqual([[true], [false]])

      await wrapper.find('input').trigger('click')
      expect(wrapper.emitted('toggle')).toEqual([[true], [false], [true]])

      wrapper.unmount()
    })
  })

  describe('when the field of the label is disabled', () => {
    it('then the click on the label opens the panel', async () => {
      const wrapper = await mountPopover('<div><label for="field">Name</label><input id="field" disabled></div>')

      await wrapper.find('label').trigger('click')

      expect(wrapper.emitted('toggle')).toEqual([[true]])

      wrapper.unmount()
    })
  })

  describe('when the label has no field', () => {
    it('then its click opens the panel', async () => {
      const wrapper = await mountPopover('<div><label>Name</label><button>Open</button></div>')

      await wrapper.find('label').trigger('click')

      expect(wrapper.find('button').attributes('aria-expanded')).toBe('true')

      wrapper.unmount()
    })
  })
})
