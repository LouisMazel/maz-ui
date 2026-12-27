import MazBtn from '@components/MazBtn.vue'
import { mount } from '@vue/test-utils'
import { EXTERNAL_LINKS_INJECTION_KEY } from '@/utils/externalLinks.ts'

function mountWithExternalLinks(attrs: Record<string, unknown>) {
  const openExternal = vi.fn()
  const wrapper = mount(MazBtn, {
    attrs,
    global: {
      provide: { [EXTERNAL_LINKS_INJECTION_KEY as symbol]: { openExternal, isExternalLink: () => true } },
      stubs: { RouterLink: { props: ['to'], template: '<a class="router-link" :data-to="to"><slot /></a>' } },
    },
  })

  return { wrapper, openExternal }
}

describe('given a MazBtn mounted with an href', () => {
  describe('when the href changes and the button is clicked', () => {
    it('opens the new href', async () => {
      const { wrapper, openExternal } = mountWithExternalLinks({ href: 'https://example.com/first' })

      await wrapper.setProps({ href: 'https://example.com/second' })
      await wrapper.trigger('click')

      expect(wrapper.attributes('href')).toBe('https://example.com/second')
      expect(openExternal).toHaveBeenCalledOnce()
      expect(openExternal).toHaveBeenCalledWith('https://example.com/second', expect.any(MouseEvent))
    })
  })

  describe('when the href is removed', () => {
    it('renders a button and opens nothing on click', async () => {
      const { wrapper, openExternal } = mountWithExternalLinks({ href: 'https://example.com/first' })

      await wrapper.setProps({ href: undefined })
      await wrapper.trigger('click')

      expect(wrapper.element.tagName).toBe('BUTTON')
      expect(openExternal).not.toHaveBeenCalled()
    })
  })
})

describe('given a MazBtn mounted without link', () => {
  describe('when an href is set', () => {
    it('renders a link that opens the href', async () => {
      const { wrapper, openExternal } = mountWithExternalLinks({})

      await wrapper.setProps({ href: 'https://example.com/late' })
      await wrapper.trigger('click')

      expect(wrapper.element.tagName).toBe('A')
      expect(openExternal).toHaveBeenCalledWith('https://example.com/late', expect.any(MouseEvent))
    })
  })

  describe('when a to is set', () => {
    it('renders the router link with this to', async () => {
      const { wrapper } = mountWithExternalLinks({})

      await wrapper.setProps({ to: '/runs/2' })

      expect(wrapper.find('.router-link').attributes('data-to')).toBe('/runs/2')
    })
  })
})

describe('given a MazBtn mounted with a to', () => {
  describe('when the to is removed', () => {
    it('renders a button', async () => {
      const { wrapper } = mountWithExternalLinks({ to: '/runs/1' })

      await wrapper.setProps({ to: undefined })

      expect(wrapper.element.tagName).toBe('BUTTON')
    })
  })
})
