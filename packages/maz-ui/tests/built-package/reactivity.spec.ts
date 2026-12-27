import type { Component } from 'vue'
import { MazUiTranslations } from '@maz-ui/translations'
import { mount } from '@vue/test-utils'
import { defineComponent, h, nextTick } from 'vue'

const components = import.meta.glob<{ default: Component }>('../../dist/components/Maz*.js')

const TEXT = 'Added later'

const SLOTS: [name: string, slot: string, props?: Record<string, unknown>][] = [
  ['MazAlert', 'title'],
  ['MazAlert', 'default'],
  ['MazBottomSheet', 'footer', { modelValue: true }],
  ['MazBottomSheet', 'title', { modelValue: true }],
  ['MazCard', 'footer'],
  ['MazCircularProgressBar', 'prefix', { percentage: 5 }],
  ['MazCircularProgressBar', 'suffix', { percentage: 5 }],
  ['MazDialog', 'footer', { modelValue: true }],
  ['MazDrawer', 'title', { modelValue: true }],
  ['MazEmptyState', 'title'],
  ['MazEmptyState', 'description'],
  ['MazEmptyState', 'actions'],
  ['MazIndicator', 'default'],
  ['MazInput', 'end-icon'],
  ['MazList', 'header'],
  ['MazList', 'description'],
  ['MazList', 'default'],
  ['MazList', 'footer'],
  ['MazListItem', 'title'],
  ['MazListItem', 'subtitle'],
  ['MazReadMore', 'default', { maxChars: 50 }],
  ['MazSkeleton', 'default'],
  ['MazTable', 'title', { headers: ['Name'], rows: [{ name: 'A' }] }],
  ['MazTextarea', 'label'],
  ['MazTextarea', 'append'],
  ['MazTooltip', 'content', { modelValue: true }],
]

describe('given a component of the built package', () => {
  afterEach(() => {
    document.body.innerHTML = ''
  })

  describe.each(SLOTS)('when %s gets its %s slot after the first render', (name, slot, props = {}) => {
    it('then the slot is rendered', async () => {
      const { default: component } = await components[`../../dist/components/${name}.js`]!()
      const Parent = defineComponent({
        props: { isShown: Boolean },
        render() {
          return h(component, props, this.isShown ? { [slot]: () => h('b', TEXT) } : {})
        },
      })
      const wrapper = mount(Parent, { attachTo: document.body, global: { plugins: [MazUiTranslations] } })
      await vi.dynamicImportSettled()
      expect(document.body.textContent).not.toContain(TEXT)

      await wrapper.setProps({ isShown: true })
      await vi.dynamicImportSettled()
      await nextTick()

      expect(document.body.textContent).toContain(TEXT)
      wrapper.unmount()
    })
  })
})

describe('given the useRelativeTime composable of the built package', () => {
  describe('when time passes', () => {
    it('then the text is refreshed', async () => {
      vi.useFakeTimers()
      const path = '../../dist/composables/useRelativeTime.js'
      const { useRelativeTime } = await import(/* @vite-ignore */ path)
      const date = new Date(Date.now() - 10 * 60_000)
      const wrapper = mount(defineComponent({
        setup() {
          const { text } = useRelativeTime(date, { locale: 'en' })
          return () => h('time', text.value)
        },
      }))
      expect(wrapper.text()).toBe('10 minutes ago')

      await vi.advanceTimersByTimeAsync(20 * 60_000)

      expect(wrapper.text()).toBe('30 minutes ago')
      wrapper.unmount()
      vi.useRealTimers()
    })
  })
})
