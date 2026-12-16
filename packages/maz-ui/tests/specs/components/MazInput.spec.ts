import MazInput from '@components/MazInput.vue'
import { GLOBAL_CONFIG_INJECTION_KEY } from '@composables/useGlobalConfig.ts'
import { mount, shallowMount } from '@vue/test-utils'

const AUTOFILL_ANIMATION = 'maz-autofill-start'

describe('components/MazInput.vue', () => {
  expect(MazInput).toBeTruthy()

  const wrapper = shallowMount(MazInput, {
    props: {
      modelValue: 'test value',
    },
  })

  it('should have the model value', () => {
    expect(wrapper.vm.modelValue).toBe('test value')
  })

  it('should have an uniq id', () => {
    // @ts-expect-error - test case
    expect(wrapper.vm.instanceId).toBe('MazInput-v-0')
  })

  it('should emit an input event with the new value when the input value changes', () => {
    const input = wrapper.find('input')
    input.setValue('new value')
    expect(wrapper.emitted()['update:model-value'][0]).toEqual(['new value'])
  })

  it('should apply the --has-label class when the label prop is passed', async () => {
    await wrapper.setProps({ label: 'Some label' })
    expect(wrapper.classes()).toContain('--has-label')
  })

  it('should set a whitespace placeholder fallback when no placeholder prop is provided', () => {
    expect(wrapper.find('input').attributes('placeholder')).toBe(' ')
  })

  it('should apply the --is-readonly class when the readonly prop is passed', async () => {
    await wrapper.setProps({ readonly: true })
    expect(wrapper.classes()).toContain('--is-readonly')
  })

  it('should apply the --has-state class and the appropriate color class when the error, warning or success prop is passed', async () => {
    await wrapper.setProps({ error: true })
    expect(wrapper.classes()).toContain('--has-state')

    await wrapper.setProps({ error: false, warning: true })
    expect(wrapper.classes()).toContain('--has-state')

    await wrapper.setProps({ warning: false, success: true })
    expect(wrapper.classes()).toContain('--has-state')
  })

  describe('Given an icon component is passed as startIcon and endIcon props', () => {
    describe('When the component renders', () => {
      it('Then it routes both icons through MazIcon', async () => {
        const IconStub = { name: 'IconStub', template: '<svg class="icon-stub" />' }

        const iconWrapper = mount(MazInput, {
          props: { startIcon: IconStub, endIcon: IconStub },
        })

        await vi.dynamicImportSettled()

        expect(iconWrapper.findAll('.icon-stub')).toHaveLength(2)
      })

      it('Then it accepts a full MazIconProps object and forwards size/title', async () => {
        const wrapper = mount(MazInput, {
          props: {
            startIcon: { icon: '/star.svg', size: 'xl', title: 'Star' },
          },
        })
        await vi.dynamicImportSettled()

        const icon = wrapper.findComponent({ name: 'MazIcon' })
        expect(icon.exists()).toBe(true)
        expect(icon.props('icon')).toBe('/star.svg')
        expect(icon.props('size')).toBe('xl')
        expect(icon.props('title')).toBe('Star')
      })
    })
  })

  describe('Given the autoFocus prop is enabled', () => {
    describe('When the component mounts', () => {
      it('Then it focuses the input element', () => {
        const wrapper = mount(MazInput, {
          attachTo: document.body,
          props: { autoFocus: true },
        })

        expect(document.activeElement).toBe(wrapper.find('input').element)
        wrapper.unmount()
      })
    })
  })

  describe('Given a browser autofill occurs on the input', () => {
    describe('When the autofill value differs from the current modelValue', () => {
      it('Then it emits update:model-value with the autofilled value', async () => {
        const wrapper = mount(MazInput, {
          props: { modelValue: '' },
        })

        const input = wrapper.find('input').element
        input.value = 'autofilled@example.com'
        input.dispatchEvent(
          Object.assign(new Event('animationstart'), { animationName: AUTOFILL_ANIMATION }),
        )
        await wrapper.vm.$nextTick()

        expect(wrapper.emitted('update:model-value')?.[0]).toEqual(['autofilled@example.com'])
      })
    })

    describe('When the autofill value matches the current modelValue', () => {
      it('Then it does not emit update:model-value', async () => {
        const wrapper = mount(MazInput, {
          props: { modelValue: 'same' },
        })

        const input = wrapper.find('input').element
        input.value = 'same'
        input.dispatchEvent(
          Object.assign(new Event('animationstart'), { animationName: AUTOFILL_ANIMATION }),
        )
        await wrapper.vm.$nextTick()

        expect(wrapper.emitted('update:model-value')).toBeUndefined()
      })
    })
  })

  describe('Given the SSR DOM holds an autofilled value before hydration', () => {
    describe('When the component mounts with a matching id', () => {
      it('Then it emits update:model-value with the captured value', () => {
        const ssrInput = document.createElement('input')
        ssrInput.id = 'ssr-input'
        ssrInput.value = 'autofilled@example.com'
        document.body.appendChild(ssrInput)

        try {
          const wrapper = mount(MazInput, {
            props: { id: 'ssr-input', modelValue: '' },
          })

          expect(wrapper.emitted('update:model-value')?.[0]).toEqual(['autofilled@example.com'])
          wrapper.unmount()
        }
        finally {
          ssrInput.remove()
        }
      })
    })

    describe('When the captured value matches the current modelValue', () => {
      it('Then it does not emit update:model-value', () => {
        const ssrInput = document.createElement('input')
        ssrInput.id = 'ssr-input-match'
        ssrInput.value = 'same'
        document.body.appendChild(ssrInput)

        try {
          const wrapper = mount(MazInput, {
            props: { id: 'ssr-input-match', modelValue: 'same' },
          })

          expect(wrapper.emitted('update:model-value')).toBeUndefined()
          wrapper.unmount()
        }
        finally {
          ssrInput.remove()
        }
      })
    })
  })

  describe('Given the component has a registered autofill listener', () => {
    describe('When the component is unmounted', () => {
      it('Then subsequent autofill animations do not emit update:model-value', () => {
        const wrapper = mount(MazInput, {
          props: { modelValue: '' },
        })
        const input = wrapper.find('input').element
        wrapper.unmount()

        input.value = 'late-autofill'
        input.dispatchEvent(
          Object.assign(new Event('animationstart'), { animationName: AUTOFILL_ANIMATION }),
        )

        expect(wrapper.emitted('update:model-value')).toBeUndefined()
      })
    })
  })

  describe('Given a global config provides defaults for MazInput', () => {
    describe('When the component mounts without size or roundedSize props', () => {
      it('Then it applies the global roundedSize and size', () => {
        const config = {
          MazInput: { roundedSize: 'full' as const, size: 'xl' as const },
        }

        const wrapper = mount(MazInput, {
          global: {
            provide: { [GLOBAL_CONFIG_INJECTION_KEY as symbol]: config },
          },
        })

        expect(wrapper.find('.m-input-wrapper').classes()).toContain('maz:rounded-full')
        expect(wrapper.find('.m-input-wrapper-input').classes()).toContain('--xl')
      })
    })

    describe('When the global default applies via defaults.global', () => {
      it('Then it applies the global roundedSize', () => {
        const config = {
          global: { roundedSize: 'lg' as const },
        }

        const wrapper = mount(MazInput, {
          global: {
            provide: { [GLOBAL_CONFIG_INJECTION_KEY as symbol]: config },
          },
        })

        expect(wrapper.find('.m-input-wrapper').classes()).toContain('maz:rounded-lg')
      })
    })

    describe('When an instance prop is passed alongside the global config', () => {
      it('Then the instance prop wins over the global default', () => {
        const config = {
          MazInput: { roundedSize: 'full' as const },
        }

        const wrapper = mount(MazInput, {
          props: { roundedSize: 'none' as const },
          global: {
            provide: { [GLOBAL_CONFIG_INJECTION_KEY as symbol]: config },
          },
        })

        expect(wrapper.find('.m-input-wrapper').classes()).not.toContain('maz:rounded-full')
      })
    })
  })
})

describe('given a MazInput with the border active', () => {
  describe('when it has an error', () => {
    it('then the focused border replaces the border color of the state', () => {
      const wrapper = mount(MazInput, { props: { borderActive: true, error: true } })
      const classes = wrapper.find('.m-input-wrapper').classes()

      expect(classes).toContain('maz:field-focused')
      expect(classes.filter(name => /^maz:(?:dark:)?border-(?:divider|destructive)/.test(name))).toEqual([])
    })
  })

  describe('when it is not active', () => {
    it('then the border has the color of the state', () => {
      const wrapper = mount(MazInput, { props: { error: true } })

      expect(wrapper.find('.m-input-wrapper').classes()).not.toContain('maz:field-focused')
      expect(wrapper.find('.m-input-wrapper').classes().some(name => name.startsWith('maz:border-'))).toBe(true)
    })
  })
})
