import MazListItem from '@components/MazListItem.vue'
import { mount } from '@vue/test-utils'

const SIZES = [
  { size: 'sm', padding: 0.75 },
  { size: 'md', padding: 1 },
  { size: 'lg', padding: 1.25 },
  { size: 'xl', padding: 1.5 },
] as const

describe('given a MazListItem with an aria-label', () => {
  describe('when the row is interactive', () => {
    it.each([
      { name: 'clickable', props: { clickable: true } },
      { name: 'collapsible', props: { collapsible: true } },
      { name: 'a link', props: { href: '/game' } },
    ])('then the name goes on the control of a row that is $name', ({ props }) => {
      const wrapper = mount(MazListItem, { props: { title: '501', ...props }, attrs: { 'aria-label': 'Change the game', 'class': 'custom', 'data-test': 'row' } })

      expect(wrapper.find('.m-list-item__main').attributes('aria-label')).toBe('Change the game')
      expect(wrapper.attributes('aria-label')).toBeUndefined()
      expect(wrapper.attributes('data-test')).toBe('row')
      expect(wrapper.classes()).toContain('custom')
    })

    it('then an aria-labelledby goes on the control too', () => {
      const wrapper = mount(MazListItem, { props: { title: '501', clickable: true }, attrs: { 'aria-labelledby': 'title' } })

      expect(wrapper.find('button').attributes('aria-labelledby')).toBe('title')
      expect(wrapper.attributes('aria-labelledby')).toBeUndefined()
    })
  })

  describe('when the row is static', () => {
    it('then the name stays on the row', () => {
      const wrapper = mount(MazListItem, { props: { title: '501' }, attrs: { 'aria-label': 'Game' } })

      expect(wrapper.attributes('aria-label')).toBe('Game')
      expect(wrapper.find('.m-list-item__main').attributes('aria-label')).toBeUndefined()
    })
  })
})

describe('given a MazListItem with actions', () => {
  describe('when it has a size', () => {
    it.each(SIZES)('then the actions of a $size row keep a space above and below', ({ size, padding }) => {
      const wrapper = mount(MazListItem, { props: { title: 'Sets', size }, slots: { 'actions': '<button>+</button>', 'start-actions': '<button>-</button>' } })

      expect(wrapper.find('.m-list-item__actions').attributes('style')).toContain(`* ${padding} *`)
      expect(wrapper.find('.m-list-item__start-actions').attributes('style')).toContain(`* ${padding} *`)
    })
  })
})
