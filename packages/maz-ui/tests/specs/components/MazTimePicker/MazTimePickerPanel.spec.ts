import MazTimePickerPanel from '@components/MazTimePicker/MazTimePickerPanel.vue'
import MazTimePickerWheel from '@components/MazTimePicker/MazTimePickerWheel.vue'
import { mount } from '@vue/test-utils'
import { nextTick } from 'vue'

function mountPanel(props: Record<string, unknown> = {}) {
  return mount(MazTimePickerPanel, { props: { variant: 'wheel', hour12: false, step: 1, locale: 'en-US', ...props } })
}

function wheels(wrapper: ReturnType<typeof mount>) {
  return wrapper.findAllComponents(MazTimePickerWheel)
}

describe('given a MazTimePickerPanel', () => {
  beforeEach(() => {
    Element.prototype.scrollTo = vi.fn() as never
  })

  describe('when disabledHours is set', () => {
    it('then these hours are disabled in the hour wheel', () => {
      const wrapper = mountPanel({ modelValue: '14:30', disabledHours: [0, 1, 23] })

      const disabled = wheels(wrapper)[0]!.props('items')
        .filter((item: { disabled?: boolean }) => item.disabled)
        .map((item: { key: number }) => item.key)

      expect(disabled).toEqual([0, 1, 23])
    })
  })

  describe('when the variant is wheel in 24 hours', () => {
    it('then it renders the hours and the minutes', () => {
      const wrapper = mountPanel({ modelValue: '14:30' })

      expect(wheels(wrapper)).toHaveLength(2)
      expect(wheels(wrapper)[0]!.props('items')).toHaveLength(24)
      expect(wheels(wrapper)[0]!.props('modelValue')).toBe(14)
      expect(wheels(wrapper)[1]!.props('modelValue')).toBe(30)
    })

    it('then the minutes follow the step', () => {
      const wrapper = mountPanel({ modelValue: '14:32', step: 15 })

      expect(wheels(wrapper)[1]!.props('items').map((item: { key: number }) => item.key)).toEqual([0, 15, 30, 45])
      expect(wheels(wrapper)[1]!.props('modelValue')).toBe(30)
    })

    it('then nothing is selected without a value', () => {
      const wrapper = mountPanel()

      expect(wheels(wrapper)[0]!.props('modelValue')).toBeUndefined()
    })

    it('then choosing an hour keeps the minutes', () => {
      const wrapper = mountPanel({ modelValue: '14:30' })

      wheels(wrapper)[0]!.vm.$emit('update:model-value', 9)

      expect(wrapper.emitted('update:model-value')?.[0]).toEqual(['09:30'])
    })

    it('then choosing minutes keeps the hour', () => {
      const wrapper = mountPanel({ modelValue: '14:30' })

      wheels(wrapper)[1]!.vm.$emit('update:model-value', 45)

      expect(wrapper.emitted('update:model-value')?.[0]).toEqual(['14:45'])
    })

    it('then commit emits select with the time', () => {
      const wrapper = mountPanel({ modelValue: '14:30' })

      wheels(wrapper)[0]!.vm.$emit('commit')

      expect(wrapper.emitted('select')?.[0]).toEqual(['14:30'])
    })

    it('then the hours without an allowed time are disabled', () => {
      const wrapper = mountPanel({ modelValue: '10:00', min: '09:00', max: '11:59' })
      const items = wheels(wrapper)[0]!.props('items') as { key: number, disabled: boolean }[]

      expect(items.find(item => item.key === 8)!.disabled).toBe(true)
      expect(items.find(item => item.key === 10)!.disabled).toBe(false)
      expect(items.find(item => item.key === 12)!.disabled).toBe(true)
    })

    it('then the disabled times disable minutes', () => {
      const wrapper = mountPanel({ modelValue: '10:00', disabledTimes: ['10:15'] })
      const items = wheels(wrapper)[1]!.props('items') as { key: number, disabled: boolean }[]

      expect(items.find(item => item.key === 15)!.disabled).toBe(true)
    })

    it('then an hour whose minute is not allowed picks the first allowed minute', () => {
      const wrapper = mountPanel({ modelValue: '09:15', min: '10:30', step: 15 })

      wheels(wrapper)[0]!.vm.$emit('update:model-value', 10)

      expect(wrapper.emitted('update:model-value')?.[0]).toEqual(['10:30'])
    })
  })

  describe('when the variant is wheel in 12 hours', () => {
    it('then it renders the period and the hours from 12', () => {
      const wrapper = mountPanel({ modelValue: '15:10', hour12: true })

      expect(wheels(wrapper)).toHaveLength(3)
      expect((wheels(wrapper)[0]!.props('items') as { key: number }[]).map(item => item.key)).toEqual([12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11])
      expect(wheels(wrapper)[0]!.props('modelValue')).toBe(3)
      expect(wheels(wrapper)[2]!.props('modelValue')).toBe('pm')
    })

    it('then midnight is 12 AM', () => {
      const wrapper = mountPanel({ modelValue: '00:10', hour12: true })

      expect(wheels(wrapper)[0]!.props('modelValue')).toBe(12)
      expect(wheels(wrapper)[2]!.props('modelValue')).toBe('am')
    })

    it('then choosing an hour keeps the period', () => {
      const wrapper = mountPanel({ modelValue: '15:10', hour12: true })

      wheels(wrapper)[0]!.vm.$emit('update:model-value', 5)

      expect(wrapper.emitted('update:model-value')?.[0]).toEqual(['17:10'])
    })

    it('then choosing 12 AM gives 00', () => {
      const wrapper = mountPanel({ modelValue: '09:10', hour12: true })

      wheels(wrapper)[0]!.vm.$emit('update:model-value', 12)

      expect(wrapper.emitted('update:model-value')?.[0]).toEqual(['00:10'])
    })

    it('then choosing the period shifts by 12 hours', () => {
      const wrapper = mountPanel({ modelValue: '09:10', hour12: true })

      wheels(wrapper)[2]!.vm.$emit('update:model-value', 'pm')

      expect(wrapper.emitted('update:model-value')?.[0]).toEqual(['21:10'])
    })
  })

  describe('when there is no value', () => {
    beforeEach(() => {
      vi.useFakeTimers()
      vi.setSystemTime(new Date(2026, 0, 15, 17, 42))
    })

    afterEach(() => {
      vi.useRealTimers()
    })

    async function mountEmpty(props: Record<string, unknown> = {}) {
      const wrapper = mountPanel(props)
      await nextTick()

      return wrapper
    }

    function startKeys(wrapper: ReturnType<typeof mount>) {
      return wheels(wrapper).map(wheel => wheel.props('startKey'))
    }

    it('then the wheels open on the current time and nothing is chosen', async () => {
      const wrapper = await mountEmpty()

      expect(startKeys(wrapper)).toEqual([17, 42])
      expect(wheels(wrapper).map(wheel => wheel.props('modelValue'))).toEqual([undefined, undefined])
      expect(wrapper.emitted('update:model-value')).toBeUndefined()
    })

    it('then the current time is rounded to the step, on the next hour when it is closer', async () => {
      expect(startKeys(await mountEmpty({ step: 15 }))).toEqual([17, 45])

      vi.setSystemTime(new Date(2026, 0, 15, 17, 55))
      expect(startKeys(await mountEmpty({ step: 15 }))).toEqual([18, 0])
    })

    it('then the wheels open on the closest allowed time', async () => {
      expect(startKeys(await mountEmpty({ max: '12:30' }))).toEqual([12, 30])
      expect(startKeys(await mountEmpty({ min: '19:15' }))).toEqual([19, 15])
      expect(startKeys(await mountEmpty({ disabledHours: [17] }))).toEqual([18, 0])
    })

    it('then the wheels stay on the first items when no time is allowed', async () => {
      expect(startKeys(await mountEmpty({ min: '12:00', max: '10:00' }))).toEqual([undefined, undefined])
    })

    it('then the wheels open in the period of the current time in 12 hours', async () => {
      expect(startKeys(await mountEmpty({ hour12: true }))).toEqual([5, 42, 'pm'])
    })

    it('then a choice in a wheel keeps what the other ones show', async () => {
      const wrapper = await mountEmpty({ hour12: true })

      wheels(wrapper)[0]!.vm.$emit('update:model-value', 9)
      wheels(wrapper)[1]!.vm.$emit('update:model-value', 10)
      wheels(wrapper)[2]!.vm.$emit('update:model-value', 'am')

      expect(wrapper.emitted('update:model-value')).toEqual([['21:42'], ['17:10'], ['05:42']])
    })

    it('then commit chooses the time shown', async () => {
      const wrapper = await mountEmpty()

      wheels(wrapper)[0]!.vm.$emit('commit')

      expect(wrapper.emitted('update:model-value')).toEqual([['17:42']])
      expect(wrapper.emitted('select')).toEqual([['17:42']])
    })

    it('then without startNow the wheels start at midnight', async () => {
      const wrapper = await mountEmpty({ startNow: false })

      wheels(wrapper)[0]!.vm.$emit('commit')
      wheels(wrapper)[0]!.vm.$emit('update:model-value', 9)
      wheels(wrapper)[1]!.vm.$emit('update:model-value', 20)

      expect(startKeys(wrapper)).toEqual([undefined, undefined])
      expect(wrapper.emitted('select')).toBeUndefined()
      expect(wrapper.emitted('update:model-value')).toEqual([['09:00'], ['00:20']])
    })
  })

  describe('when the variant is slots', () => {
    it('then it renders the times between min and max as radios', () => {
      const wrapper = mountPanel({ variant: 'slots', min: '09:00', max: '10:30', step: 30 })

      expect(wrapper.find('[role="radiogroup"]').exists()).toBe(true)
      expect(wrapper.findAll('input[type="radio"]')).toHaveLength(4)
    })

    it('then the current slot is checked and selected', () => {
      const wrapper = mountPanel({ variant: 'slots', min: '09:00', max: '10:30', step: 30, modelValue: '09:30' })

      expect((wrapper.findAll('input')[1]!.element as HTMLInputElement).checked).toBe(true)
      expect(wrapper.findAll('.m-time-picker-panel__slot.--selected')).toHaveLength(1)
    })

    it('then it uses the slots prop and ignores invalid entries', () => {
      const wrapper = mountPanel({ variant: 'slots', slots: ['09:00', '9:45', 'x'] })

      expect(wrapper.findAll('input')).toHaveLength(2)
    })

    it('then it disables the disabled times and the times out of range', () => {
      const wrapper = mountPanel({ variant: 'slots', slots: ['08:00', '09:00', '10:00'], min: '08:30', disabledTimes: ['10:00'] })

      expect(wrapper.findAll('input').map(input => input.attributes('disabled') !== undefined)).toEqual([true, false, true])
    })

    it('then choosing a slot emits the value and select', async () => {
      const wrapper = mountPanel({ variant: 'slots', min: '09:00', max: '10:00', step: 30 })

      await wrapper.findAll('input')[2]!.trigger('change')

      expect(wrapper.emitted('update:model-value')?.[0]).toEqual(['10:00'])
      expect(wrapper.emitted('select')?.[0]).toEqual(['10:00'])
    })

    it('then it disables everything when disabled', () => {
      const wrapper = mountPanel({ variant: 'slots', slots: ['09:00'], disabled: true })

      expect(wrapper.find('input').attributes('disabled')).toBeDefined()
    })

    it('then the radios share the given name', () => {
      const wrapper = mountPanel({ variant: 'slots', slots: ['09:00', '10:00'], name: 'meeting' })

      expect(wrapper.findAll('input').every(input => input.attributes('name') === 'meeting')).toBe(true)
    })
  })
})
