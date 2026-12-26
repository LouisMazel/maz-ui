import MazDatePicker from '@components/MazDatePicker.vue'
import MazPickerContainer from '@components/MazDatePicker/MazPickerContainer.vue'
import MazInput from '@components/MazInput.vue'
import MazSelect from '@components/MazSelect.vue'
import MazSelectCountry from '@components/MazSelectCountry.vue'
import MazTimePicker from '@components/MazTimePicker.vue'
import MazTimePickerPanel from '@components/MazTimePicker/MazTimePickerPanel.vue'
import { flushPromises, mount } from '@vue/test-utils'

const options = [{ value: 1, label: 'One' }, { value: 2, label: 'Two' }]

const cases = [
  { name: 'MazTimePicker', component: MazTimePicker, props: { modelValue: '14:30' }, empty: '', emptyModel: null },
  { name: 'MazTimePicker with inputProps', component: MazTimePicker, props: { modelValue: '14:30', clearable: false, inputProps: { clearable: true } }, empty: '', emptyModel: '' },
  { name: 'MazDatePicker', component: MazDatePicker, props: { modelValue: '2026-01-15' }, empty: undefined, emptyModel: undefined },
  { name: 'MazDatePicker with inputProps', component: MazDatePicker, props: { modelValue: '2026-01-15', clearable: false, inputProps: { clearable: true } }, empty: undefined, emptyModel: undefined },
  { name: 'MazDatePicker range', component: MazDatePicker, props: { modelValue: { start: '2026-01-15', end: '2026-01-18' }, range: true }, empty: { start: undefined, end: undefined }, emptyModel: { start: undefined, end: undefined } },
  { name: 'MazSelect', component: MazSelect, props: { modelValue: 1, options }, empty: undefined, emptyModel: undefined },
  { name: 'MazSelect multiple', component: MazSelect, props: { modelValue: [1, 2], options, multiple: true }, empty: [], emptyModel: [] },
  { name: 'MazSelectCountry', component: MazSelectCountry, props: { modelValue: 'FR' }, empty: undefined, emptyModel: undefined },
]

describe.each(cases)('given a $name', ({ component, props, empty, emptyModel }) => {
  function mountField(extra: Record<string, unknown> = {}) {
    return mount(component as never, { props: { clearable: true, ...props, ...extra } as never, attachTo: document.body })
  }

  afterEach(() => {
    document.body.innerHTML = ''
  })

  describe('when the clear button is clicked', () => {
    it('then the value is emptied, the field is focused and the panel stays closed', async () => {
      const wrapper = mountField()
      const before = wrapper.emitted('update:model-value')?.length ?? 0

      await wrapper.find('.m-input-clear').trigger('click')

      expect(wrapper.emitted('update:model-value')?.slice(before)).toEqual([[empty]])
      expect(document.activeElement).toBe(wrapper.find('input').element)
      expect(wrapper.find('input').attributes('aria-expanded')).toBe('false')
    })
  })

  describe('when there is nothing to clear or it is disabled', () => {
    it('then the clear button is not shown', () => {
      expect(mountField({ modelValue: emptyModel }).find('.m-input-clear').exists()).toBe(false)
      expect(mountField({ disabled: true }).find('.m-input-clear').exists()).toBe(false)
    })
  })

  describe('when it is not clearable', () => {
    it('then the clear button is not shown', () => {
      expect(mountField({ clearable: false, inputProps: undefined }).find('.m-input-clear').exists()).toBe(false)
    })
  })
})

describe('given a MazSelect with a text for an empty selection', () => {
  describe('when nothing is selected', () => {
    it('then the clear button is not shown', () => {
      const wrapper = mount(MazSelect, { props: { modelValue: [], options, multiple: true, clearable: true, formatInputValue: () => 'None' } as never })

      expect(wrapper.find('.m-input-clear').exists()).toBe(false)
    })
  })
})

describe('given a mini MazSelect', () => {
  describe('when it is clearable', () => {
    it('then the clear button has the size of the field', () => {
      const wrapper = mount(MazSelect, { props: { modelValue: 1, options, clearable: true, size: 'mini' } as never })

      expect(wrapper.find('.m-input-clear').classes().some(name => name.includes('p-0.5'))).toBe(false)
      expect(wrapper.findComponent(MazInput).props('size')).toBe('mini')
    })
  })
})

describe('given an open MazDatePicker with a date and a time', () => {
  const popover = { template: '<div><slot name="trigger" /><slot :close="() => {}" /></div>' }

  beforeEach(() => {
    Element.prototype.scrollTo = vi.fn() as never
  })

  describe('when it is cleared and a date is chosen again', () => {
    it('then the old time does not come back', async () => {
      const wrapper = mount(MazDatePicker, {
        props: { modelValue: '2026-01-15 14:30', time: true, format: 'YYYY-MM-DD HH:mm', clearable: true },
        global: { stubs: { MazPopover: popover } },
      })
      await flushPromises()

      await wrapper.find('.m-input-clear').trigger('click')
      await wrapper.setProps({ modelValue: undefined })
      wrapper.findComponent(MazPickerContainer).findComponent({ name: 'MazPickerCalendar' }).vm.$emit('update:model-value', '2026-01-20')
      await flushPromises()

      expect(wrapper.emitted('update:model-value')?.at(-1)).toEqual(['2026-01-20 00:00'])
    })
  })

  describe('when it has no value', () => {
    it('then the wheels only open on the current time without a calendar', async () => {
      const mountEmpty = async (props: Record<string, unknown>) => {
        const wrapper = mount(MazDatePicker, { props, global: { stubs: { MazPopover: popover } } })
        await vi.waitUntil(() => wrapper.findComponent(MazTimePickerPanel).exists())

        return wrapper
      }
      const onlyTime = await mountEmpty({ onlyTime: true, format: 'HH:mm' })
      const withDate = await mountEmpty({ time: true, format: 'YYYY-MM-DD HH:mm' })

      expect(onlyTime.findComponent(MazTimePickerPanel).props('startNow')).toBe(true)
      expect(withDate.findComponent(MazTimePickerPanel).props('startNow')).toBe(false)
      expect(onlyTime.emitted('update:model-value')).toBeUndefined()
    })
  })
})
