import MazDropdown from '@components/MazDropdown.vue'
import MazPopover from '@components/MazPopover.vue'
import { mount } from '@vue/test-utils'
import { nextTick } from 'vue'

const TRIGGER = '<template #trigger="{ toggle }"><button @click="toggle">Menu</button></template>'

async function mountIn(component: typeof MazPopover | typeof MazDropdown, props: Record<string, unknown>, trigger = TRIGGER) {
  const wrapper = mount(component as typeof MazPopover, {
    props,
    slots: { trigger, default: '<template #default="{ toggle }"><button class="in-panel" @click="toggle">Close</button></template>' },
    global: { stubs: { teleport: true } },
    attachTo: document.body,
  })
  await nextTick()
  return wrapper
}

type Wrapper = Awaited<ReturnType<typeof mountIn>>

const isOpen = (wrapper: Wrapper) => wrapper.find('.m-popover-panel').exists()
const button = (wrapper: Wrapper) => wrapper.find('.m-popover-trigger button')
const hover = (wrapper: Wrapper) => wrapper.find('.m-popover-trigger').trigger('mouseenter')

describe.each([
  ['MazPopover', MazPopover],
  ['MazDropdown', MazDropdown],
])('given a %s whose trigger slot calls toggle on click', (_name, component) => {
  let wrapper: Wrapper

  beforeEach(() => {
    vi.useFakeTimers()
  })

  afterEach(() => {
    wrapper.unmount()
    vi.useRealTimers()
  })

  describe('when the hover opened it', () => {
    beforeEach(async () => {
      wrapper = await mountIn(component, { trigger: 'hover' })
      await hover(wrapper)
    })

    it('then the clicks keep it open', async () => {
      await button(wrapper).trigger('click')
      expect(isOpen(wrapper)).toBe(true)

      vi.advanceTimersByTime(5000)
      await button(wrapper).trigger('click')
      expect(isOpen(wrapper)).toBe(true)
    })

    it('then leaving it closes it', async () => {
      await button(wrapper).trigger('click')
      await wrapper.find('.m-popover-trigger').trigger('mouseleave')
      vi.advanceTimersByTime(1000)
      await nextTick()

      expect(isOpen(wrapper)).toBe(false)
    })

    it('then the keyboard closes it', async () => {
      await button(wrapper).trigger('keydown', { key: 'Enter' })
      await button(wrapper).trigger('click')
      vi.advanceTimersByTime(1000)
      await nextTick()

      expect(isOpen(wrapper)).toBe(false)
    })
  })

  describe('when the hover trigger is used with the keyboard only', () => {
    it('then each click opens or closes it', async () => {
      wrapper = await mountIn(component, { trigger: 'hover' })
      await button(wrapper).trigger('click')
      expect(isOpen(wrapper)).toBe(true)

      await button(wrapper).trigger('click')
      vi.advanceTimersByTime(1000)
      await nextTick()
      expect(isOpen(wrapper)).toBe(false)
    })
  })

  describe('when the trigger is click', () => {
    it('then each click counts once', async () => {
      wrapper = await mountIn(component, { trigger: 'click' })
      await button(wrapper).trigger('click')
      expect(isOpen(wrapper)).toBe(true)

      await button(wrapper).trigger('click')
      expect(isOpen(wrapper)).toBe(false)
    })
  })
})

describe('given a MazPopover opened by the hover', () => {
  describe('when its panel calls toggle', () => {
    it('then it closes', async () => {
      vi.useFakeTimers()
      const wrapper = await mountIn(MazPopover, { trigger: 'hover' })
      await hover(wrapper)
      await wrapper.find('.in-panel').trigger('click')
      vi.advanceTimersByTime(1000)
      await nextTick()

      expect(isOpen(wrapper)).toBe(false)
      wrapper.unmount()
      vi.useRealTimers()
    })
  })

  describe('when the hover is left before the end of the delay, then the model opens it', () => {
    it('then a click closes it', async () => {
      vi.useFakeTimers()
      const wrapper = await mountIn(MazPopover, { trigger: 'hover', delay: 300 })
      await hover(wrapper)
      await wrapper.find('.m-popover-trigger').trigger('mouseleave')
      vi.advanceTimersByTime(1000)
      await wrapper.setProps({ modelValue: true })
      vi.advanceTimersByTime(300)
      await nextTick()
      await hover(wrapper)
      await button(wrapper).trigger('click')
      vi.advanceTimersByTime(1000)
      await nextTick()

      expect(isOpen(wrapper)).toBe(false)
      wrapper.unmount()
      vi.useRealTimers()
    })
  })

  describe('when it is clicked then left before the end of the delay', () => {
    it('then it does not open', async () => {
      vi.useFakeTimers()
      const wrapper = await mountIn(MazPopover, { trigger: 'hover', delay: 300 })
      await hover(wrapper)
      await button(wrapper).trigger('click')
      await wrapper.find('.m-popover-trigger').trigger('mouseleave')
      vi.advanceTimersByTime(300)
      await nextTick()

      expect(isOpen(wrapper)).toBe(false)
      wrapper.unmount()
      vi.useRealTimers()
    })
  })
})
