import MazInput from '@components/MazInput.vue'
import { GLOBAL_CONFIG_INJECTION_KEY } from '@composables/useGlobalConfig.ts'
import { flushPromises, mount } from '@vue/test-utils'

describe('given a MazInput', () => {
  describe('when clearable and the field has a value', () => {
    it('then the clear button empties the value and emits clear', async () => {
      const wrapper = mount(MazInput, { props: { modelValue: 'abc', clearable: true } })

      await wrapper.find('.m-input-clear').trigger('click')

      expect(wrapper.emitted('update:model-value')?.at(-1)).toEqual([''])
      expect(wrapper.emitted('clear')).toHaveLength(1)
    })

    it('then the clear button has an accessible name', () => {
      const wrapper = mount(MazInput, { props: { modelValue: 'abc', clearable: true, clearLabel: 'Erase' } })

      expect(wrapper.find('.m-input-clear').attributes('aria-label')).toBe('Erase')
    })
  })

  describe('when clearable and the field is empty, disabled or readonly', () => {
    it.each([
      { modelValue: '' },
      { modelValue: 'abc', disabled: true },
      { modelValue: 'abc', readonly: true },
    ])('then no clear button is rendered for %o', (props) => {
      const wrapper = mount(MazInput, { props: { clearable: true, ...props } })

      expect(wrapper.find('.m-input-clear').exists()).toBe(false)
    })
  })

  describe('when not clearable', () => {
    it('then no clear button is rendered', () => {
      const wrapper = mount(MazInput, { props: { modelValue: 'abc' } })

      expect(wrapper.find('.m-input-clear').exists()).toBe(false)
    })
  })

  describe('when success is set', () => {
    it('then a drawn check is rendered', () => {
      const wrapper = mount(MazInput, { props: { modelValue: 'abc', success: true } })

      expect(wrapper.find('.m-input-valid').exists()).toBe(true)
    })

    it('then no check is rendered when animated is false', () => {
      const wrapper = mount(MazInput, { props: { modelValue: 'abc', success: true, animated: false } })

      expect(wrapper.find('.m-input-valid').exists()).toBe(false)
    })

    it('then no check is rendered when error is also set', () => {
      const wrapper = mount(MazInput, { props: { modelValue: 'abc', success: true, error: true } })

      expect(wrapper.find('.m-input-valid').exists()).toBe(false)
    })
  })

  describe('when an assistive text and an error are set', () => {
    it('then the input is invalid and described by the message', () => {
      const wrapper = mount(MazInput, { props: { assistiveText: 'Required', error: true } })
      const input = wrapper.find('input')
      const message = wrapper.find('.m-input-bottom-text')

      expect(input.attributes('aria-invalid')).toBe('true')
      expect(input.attributes('aria-describedby')).toBe(message.attributes('id'))
      expect(message.text()).toBe('Required')
      expect(message.classes()).toContain('maz:text-destructive-600')
    })

    it('then the message follows the next text', async () => {
      const wrapper = mount(MazInput, { props: { assistiveText: 'First', animated: false } })

      await wrapper.setProps({ assistiveText: 'Second', error: true })
      await flushPromises()

      expect(wrapper.find('.m-input-bottom-text').text()).toContain('Second')
    })
  })

  describe('when no assistive text is set', () => {
    it('then the input has no aria-describedby nor aria-invalid', () => {
      const wrapper = mount(MazInput)

      expect(wrapper.find('input').attributes('aria-describedby')).toBeUndefined()
      expect(wrapper.find('input').attributes('aria-invalid')).toBeUndefined()
    })
  })

  describe('when the global topLabel default is set', () => {
    const provide = { [GLOBAL_CONFIG_INJECTION_KEY as symbol]: { global: { topLabel: true } } }

    it('then the label is rendered above the field and not floating', () => {
      const wrapper = mount(MazInput, { props: { label: 'Email' }, global: { provide } })

      expect(wrapper.find('.m-input-top-label').text()).toBe('Email')
      expect(wrapper.find('.m-input-label').exists()).toBe(false)
    })

    it('then a topLabel of the instance wins', () => {
      const wrapper = mount(MazInput, { props: { label: 'Email', topLabel: 'Top' }, global: { provide } })

      expect(wrapper.find('.m-input-top-label').text()).toBe('Top')
    })

    it('then the hint still floats', () => {
      const wrapper = mount(MazInput, { props: { label: 'Email', hint: 'Hint' }, global: { provide } })

      expect(wrapper.find('.m-input-label').text()).toBe('Hint')
    })
  })

  describe('when no global default is set', () => {
    it('then the label floats', () => {
      const wrapper = mount(MazInput, { props: { label: 'Email' } })

      expect(wrapper.find('.m-input-label').text()).toBe('Email')
      expect(wrapper.find('.m-input-top-label').exists()).toBe(false)
    })
  })
})

describe('given a MazInput with an icon on each side', () => {
  describe.each([
    ['mini', true],
    ['xs', true],
    ['sm', false],
    ['md', false],
  ] as const)('when its size is %s', (size, compact) => {
    it(`then its sides ${compact ? 'have no vertical padding' : 'keep their vertical padding'} and never crop their content`, () => {
      const wrapper = mount(MazInput, { props: { size, startIcon: '<svg />', endIcon: '<svg />' } })

      for (const side of ['.m-input-wrapper-start', '.m-input-wrapper-end']) {
        expect(wrapper.find(side).classes('maz:py-1')).toBe(!compact)
        expect(wrapper.find(side).classes().filter(name => name.includes('-my-'))).toEqual([])
      }
      expect(wrapper.find('.m-input-wrapper-input').classes()).toContain('maz:self-center')
    })
  })
})

describe('given a mini MazInput with a label', () => {
  describe('when it has a value', () => {
    it('then the label leaves its place to the value and still names the input', () => {
      const wrapper = mount(MazInput, { props: { size: 'mini', label: 'Name', modelValue: 'Ada' } })

      expect(wrapper.find('.m-input-label').classes()).toContain('maz:peer-not-placeholder-shown:invisible')
      expect(wrapper.find('input').classes()).toContain('maz:pt-0')
      expect(wrapper.find('input').attributes('aria-label')).toBe('Name')
    })
  })

  describe('when it also has a placeholder', () => {
    it('then the label is shown until the focus, which shows the placeholder', () => {
      const wrapper = mount(MazInput, { props: { size: 'mini', label: 'Name', placeholder: 'Ada' } })
      const label = wrapper.find('.m-input-label').classes()

      expect(label).not.toContain('maz:invisible')
      expect(label).toContain('maz:peer-focus:invisible')
      expect(wrapper.find('input').classes()).toEqual(expect.arrayContaining(['maz:placeholder:opacity-0', 'maz:focus:placeholder:opacity-100']))
    })
  })

  describe('when it has no placeholder', () => {
    it('then the label stays shown on focus', () => {
      const wrapper = mount(MazInput, { props: { size: 'mini', label: 'Name' } })

      expect(wrapper.find('.m-input-label').classes()).not.toContain('maz:peer-focus:invisible')
    })
  })

  describe('when the browser always shows a format in it', () => {
    it('then the label is hidden', () => {
      const wrapper = mount(MazInput, { props: { size: 'mini', label: 'Birthday', type: 'date', placeholder: 'Day' } })

      expect(wrapper.find('.m-input-label').classes()).toContain('maz:invisible')
      expect(wrapper.find('input').classes()).not.toContain('maz:placeholder:opacity-0')
    })
  })
})

describe('given a mini MazInput with a placeholder and no label', () => {
  describe('when it is empty', () => {
    it('then the placeholder is shown', () => {
      const wrapper = mount(MazInput, { props: { size: 'mini', placeholder: 'Ada' } })

      expect(wrapper.find('input').classes()).not.toContain('maz:placeholder:opacity-0')
    })
  })
})

describe('given a loading password MazInput', () => {
  describe.each([
    ['mini', true, '1.5em'],
    ['xs', false, '2em'],
  ] as const)('when its size is %s', (size, tightButton, spinnerSize) => {
    it('then the password button and the spinner fit in the field', async () => {
      const wrapper = mount(MazInput, { props: { size, type: 'password', loading: true } })
      await vi.dynamicImportSettled()
      await flushPromises()

      expect(wrapper.find('.m-input-wrapper-end .m-btn').classes('maz:-my-1')).toBe(tightButton)
      expect(wrapper.find('.m-spinner').attributes('height')).toBe(spinnerSize)
    })
  })
})
