import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useMutationObserver } from '../composables/useMutationObserver.ts'

export function useScrollOverflow(target: () => HTMLElement | null | undefined, onMeasure?: () => void) {
  const overflowX = ref(false)
  const overflowY = ref(false)

  let resizeObserver: ResizeObserver | undefined

  function update() {
    const element = target()

    overflowX.value = !!element && element.scrollWidth - element.clientWidth > 1
    overflowY.value = !!element && element.scrollHeight - element.clientHeight > 1
    onMeasure?.()
  }

  function observe(element: HTMLElement | null | undefined) {
    resizeObserver?.disconnect()
    resizeObserver = undefined
    update()

    if (typeof ResizeObserver === 'undefined' || !element)
      return

    resizeObserver = new ResizeObserver(update)
    resizeObserver.observe(element)
    for (const child of element.children)
      resizeObserver.observe(child)
  }

  function onChildrenChange(records: MutationRecord[]) {
    for (const { addedNodes, removedNodes } of records) {
      for (const node of removedNodes) {
        if (node instanceof Element)
          resizeObserver?.unobserve(node)
      }
      for (const node of addedNodes) {
        if (node instanceof Element)
          resizeObserver?.observe(node)
      }
    }
    update()
  }

  onMounted(() => watch(target, observe, { immediate: true, flush: 'post' }))
  onBeforeUnmount(() => resizeObserver?.disconnect())

  useMutationObserver(target, onChildrenChange, { childList: true })

  return { overflowX, overflowY, update }
}
