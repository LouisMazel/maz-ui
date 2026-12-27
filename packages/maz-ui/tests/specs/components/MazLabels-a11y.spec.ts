import MazAccordion from '@components/MazAccordion.vue'
import MazChecklist from '@components/MazChecklist.vue'
import MazTextarea from '@components/MazTextarea.vue'
import { mount } from '@vue/test-utils'

const items = [{ label: 'Apple', value: 'apple' }]

describe('given a MazTextarea with a floating label', () => {
  describe('when it is rendered', () => {
    it('then a single label names the textarea', () => {
      const wrapper = mount(MazTextarea, { props: { id: 'message', label: 'Message' } })

      expect(wrapper.findAll('label[for="message"]')).toHaveLength(1)
      expect(wrapper.find('label label').exists()).toBe(false)
      expect(wrapper.find('label .m-textarea__label').text()).toBe('Message')
    })
  })
})

describe('given a MazChecklist with a title', () => {
  describe('when it has no search', () => {
    it('then the title names the group of checkboxes and is not a label', () => {
      const wrapper = mount(MazChecklist, { props: { title: 'Fruits', items } })
      const titleId = wrapper.attributes('aria-labelledby')

      expect(wrapper.find('.search-label').element.tagName).toBe('DIV')
      expect(wrapper.attributes('role')).toBe('group')
      expect(wrapper.find(`[id="${titleId}"]`).text()).toBe('Fruits')
    })
  })

  describe('when it receives an aria-label', () => {
    it('then the aria-label names the group', () => {
      const wrapper = mount(MazChecklist, { props: { title: 'Fruits', items }, attrs: { 'aria-label': 'Basket' } })

      expect(wrapper.attributes('aria-label')).toBe('Basket')
      expect(wrapper.attributes('aria-labelledby')).toBeUndefined()
    })
  })

  describe('when it has a search', () => {
    it('then the title is the label of the search input', () => {
      const wrapper = mount(MazChecklist, { props: { title: 'Fruits', items, search: true } })
      const label = wrapper.find('.search-label')

      expect(label.element.tagName).toBe('LABEL')
      expect(label.attributes('for')).toMatch(/-query$/)
    })
  })
})

describe('given a MazChecklist without title', () => {
  describe('when it is rendered', () => {
    it('then it has no unnamed group', () => {
      const wrapper = mount(MazChecklist, { props: { items } })

      expect(wrapper.attributes('role')).toBeUndefined()
      expect(wrapper.attributes('aria-labelledby')).toBeUndefined()
    })
  })
})

describe('given a MazAccordion', () => {
  describe('when it is rendered', () => {
    it('then its headers do not submit the form around it', () => {
      const wrapper = mount(MazAccordion, { slots: { 'title-1': 'Title', 'content-1': 'Content' } })

      expect(wrapper.find('.m-accordion__header').attributes('type')).toBe('button')
      expect(wrapper.attributes('role')).toBeUndefined()
    })
  })
})
