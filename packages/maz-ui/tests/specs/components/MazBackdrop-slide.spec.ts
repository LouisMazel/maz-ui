import MazBackdrop from '@components/MazBackdrop.vue'
import { mount } from '@vue/test-utils'

function getRoot(props: Record<string, unknown>) {
  const wrapper = mount(MazBackdrop, {
    props: { modelValue: true, ...props },
    slots: { default: '<div class="panel">Panel</div>' },
    attachTo: document.body,
    global: { stubs: { teleport: false } },
  })

  return { wrapper, root: document.querySelector('.m-backdrop') }
}

describe('given MazBackdrop with the transition of a panel that slides from an edge', () => {
  describe.each(['bottom-sheet-anim', 'drawer-anim-end', 'drawer-anim-top'])('when the transition is %s without a variant', (transitionName) => {
    it('then only the veil fades, the panel stays opaque', () => {
      const { wrapper, root } = getRoot({ transitionName })

      expect(root?.classList.contains('--slide')).toBe(true)

      wrapper.unmount()
    })
  })
})

describe('given MazBackdrop with a transition that fades the whole layer', () => {
  describe.each(['modal-anim', 'backdrop-anim'])('when the transition is %s, even with the drawer variant', (transitionName) => {
    it('then the whole layer fades', () => {
      const { wrapper, root } = getRoot({ transitionName, variant: 'drawer' })

      expect(root?.classList.contains('--slide')).toBe(false)

      wrapper.unmount()
    })
  })
})
