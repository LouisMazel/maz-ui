import type { Component } from 'vue'
import MazAlert from '@components/MazAlert.vue'
import MazEmptyState from '@components/MazEmptyState.vue'
import MazList from '@components/MazList.vue'
import MazListItem from '@components/MazListItem.vue'
import MazStepper from '@components/MazStepper.vue'
import { mount } from '@vue/test-utils'
import { nextTick, ref } from 'vue'

function mountWithConditionalSlot(component: Component, slot: string, selector: string, defaultSlot = '') {
  const show = ref(false)

  const wrapper = mount({
    components: { Tested: component, MazListItem },
    setup: () => ({ show }),
    template: `<Tested><template v-if="show" #${slot}><span class="added">Added</span></template>${defaultSlot}</Tested>`,
  })

  return { wrapper, show, selector }
}

const CASES = [
  { name: 'MazList footer', component: MazList, slot: 'footer', selector: '.m-list__footer', defaultSlot: '<MazListItem title="First" />' },
  { name: 'MazList header', component: MazList, slot: 'header', selector: '.m-list__title', defaultSlot: '<MazListItem title="First" />' },
  { name: 'MazAlert title', component: MazAlert, slot: 'title', selector: '.m-alert-title', defaultSlot: 'Content' },
  { name: 'MazEmptyState actions', component: MazEmptyState, slot: 'actions', selector: '.added', defaultSlot: '' },
]

describe.each(CASES)('given $name added by the parent after the first render', ({ component, slot, selector, defaultSlot }) => {
  describe('when the slot appears', () => {
    it('then its content is rendered', async () => {
      const { wrapper, show } = mountWithConditionalSlot(component, slot, selector, defaultSlot)

      expect(wrapper.find(selector).exists()).toBe(false)

      show.value = true
      await nextTick()

      expect(wrapper.find(selector).exists()).toBe(true)
      expect(wrapper.find('.added').exists()).toBe(true)
    })
  })

  describe('when the slot disappears again', () => {
    it('then its content is removed', async () => {
      const { wrapper, show } = mountWithConditionalSlot(component, slot, selector, defaultSlot)

      show.value = true
      await nextTick()
      show.value = false
      await nextTick()

      expect(wrapper.find('.added').exists()).toBe(false)
    })
  })
})

describe('given a MazStepper with a step added by the parent after the first render', () => {
  describe('when the step appears', () => {
    it('then it is counted as a step', async () => {
      const show = ref(false)
      const wrapper = mount({
        components: { MazStepper },
        setup: () => ({ show }),
        template: `
          <MazStepper>
            <template #title-1>One</template>
            <template #content-1>First</template>
            <template v-if="show" #title-2>Two</template>
            <template v-if="show" #content-2>Second</template>
          </MazStepper>
        `,
      })

      expect(wrapper.findAll('.m-stepper__header')).toHaveLength(1)

      show.value = true
      await nextTick()

      expect(wrapper.findAll('.m-stepper__header')).toHaveLength(2)
    })
  })
})
