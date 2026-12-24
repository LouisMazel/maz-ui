import MazColorPicker from '@components/MazColorPicker.vue'
import MazDatePicker from '@components/MazDatePicker.vue'
import MazInput from '@components/MazInput.vue'
import MazInputAutocomplete from '@components/MazInputAutocomplete.vue'
import MazInputCode from '@components/MazInputCode.vue'
import MazInputKeyValue from '@components/MazInputKeyValue.vue'
import MazInputNumber from '@components/MazInputNumber.vue'
import MazInputPhoneNumber from '@components/MazInputPhoneNumber.vue'
import MazInputPrice from '@components/MazInputPrice.vue'
import MazInputSecret from '@components/MazInputSecret.vue'
import MazInputTags from '@components/MazInputTags.vue'
import MazSelect from '@components/MazSelect.vue'
import MazSelectCountry from '@components/MazSelectCountry.vue'
import MazSlider from '@components/MazSlider.vue'
import { flushPromises, mount } from '@vue/test-utils'

const FIELDS = {
  MazColorPicker,
  MazDatePicker,
  MazInput,
  MazInputAutocomplete,
  MazInputNumber,
  MazInputPhoneNumber,
  MazInputPrice,
  MazInputSecret,
  MazInputTags,
  MazSelect,
  MazSelectCountry,
}

async function mountField(component: unknown, attrs: Record<string, unknown>) {
  const props = component === MazInputPhoneNumber ? { hideCountrySelect: true } : {}
  const wrapper = mount(component as typeof MazInput, { props: { ...props, ...attrs } })
  await flushPromises()

  return wrapper
}

async function getInput(component: unknown, attrs: Record<string, unknown>) {
  return (await mountField(component, attrs)).find('input')
}

describe.each(Object.entries(FIELDS))('given a %s', (_name, component) => {
  describe('when it only has an aria-label', () => {
    it('then the input has this name', async () => {
      const input = await getInput(component, { 'aria-label': 'Severity' })

      expect(input.attributes('aria-label')).toBe('Severity')
    })
  })

  describe('when it has an aria-label, a label and a placeholder', () => {
    it('then the aria-label names the input', async () => {
      const input = await getInput(component, { 'aria-label': 'Severity', 'label': 'Label', 'placeholder': 'Placeholder' })

      expect(input.attributes('aria-label')).toBe('Severity')
    })
  })

  describe('when it only has a label', () => {
    it('then the label names the input', async () => {
      const input = await getInput(component, { label: 'Label' })

      expect(input.attributes('aria-label')).toBe('Label')
    })
  })

  describe('when it has a top label and a placeholder', () => {
    it('then the top label names the input', async () => {
      const wrapper = await mountField(component, { topLabel: 'Email', placeholder: 'you@example.com' })
      const input = wrapper.find('input')

      expect(wrapper.find(`label[for="${input.attributes('id')}"]`).text()).toBe('Email')
      expect(['Email', undefined]).toContain(input.attributes('aria-label'))
    })
  })
})

describe('given a MazSelect with an aria-label', () => {
  describe('when its list opens', () => {
    it('then the list has the same name', async () => {
      const wrapper = mount(MazSelect, { props: { options: ['a'], ...{ 'aria-label': 'Severity' } }, attachTo: document.body })

      await wrapper.find('input').trigger('click')
      await vi.waitFor(() => expect(document.querySelector('[role="listbox"]')?.getAttribute('aria-label')).toBe('Severity'))
      wrapper.unmount()
    })
  })
})

describe('given a MazInputCode', () => {
  describe('when it has an aria-label', () => {
    it('then it names the group and each input keeps its position', () => {
      const wrapper = mount(MazInputCode, { attrs: { 'aria-label': 'Security code' } })

      expect(wrapper.find('fieldset').attributes('aria-label')).toBe('Security code')
      expect(wrapper.findAll('input').map(input => input.attributes('aria-label')?.split(' ').at(-1))).toEqual(['1', '2', '3', '4'])
    })
  })

  describe('when it has an aria-labelledby', () => {
    it('then it names the group only', () => {
      const wrapper = mount(MazInputCode, { attrs: { 'aria-labelledby': 'title' } })

      expect(wrapper.find('fieldset').attributes('aria-labelledby')).toBe('title')
      expect(wrapper.find('input').attributes('aria-labelledby')).toBeUndefined()
    })
  })
})

describe('given a MazSlider', () => {
  describe('when it has an aria-label and other attributes', () => {
    it('then the cursors have the name and the root keeps the rest', () => {
      const wrapper = mount(MazSlider, { props: { modelValue: [10, 20] }, attrs: { 'aria-label': 'Volume', 'class': 'custom', 'data-test': 'slider' } })

      expect(wrapper.findAll('[role="slider"]').map(cursor => cursor.attributes('aria-label'))).toEqual(['Volume', 'Volume'])
      expect(wrapper.attributes()).toMatchObject({ 'data-test': 'slider', 'class': expect.stringContaining('custom') })
      expect(wrapper.attributes('aria-label')).toBeUndefined()
    })
  })

  describe('when it has an aria-labelledby', () => {
    it('then the cursor is named by it', () => {
      const wrapper = mount(MazSlider, { props: { modelValue: 10 }, attrs: { 'aria-labelledby': 'title' } })

      expect(wrapper.find('[role="slider"]').attributes('aria-labelledby')).toBe('title')
      expect(wrapper.attributes('aria-labelledby')).toBeUndefined()
    })
  })
})

describe('given a MazInputKeyValue with a top label', () => {
  describe('when it has an aria-label', () => {
    it('then the aria-label names the group', () => {
      const wrapper = mount(MazInputKeyValue, { props: { modelValue: {}, topLabel: 'Headers' }, attrs: { 'aria-label': 'HTTP headers' } })

      expect(wrapper.attributes('aria-label')).toBe('HTTP headers')
      expect(wrapper.attributes('aria-labelledby')).toBeUndefined()
    })
  })

  describe('when it has an aria-labelledby', () => {
    it('then it names the group', () => {
      const wrapper = mount(MazInputKeyValue, { props: { modelValue: {}, topLabel: 'Headers' }, attrs: { 'aria-labelledby': 'title' } })

      expect(wrapper.attributes('aria-labelledby')).toBe('title')
    })
  })
})
