import type { Slots } from 'vue'
import { onBeforeUpdate, shallowRef, useSlots } from 'vue'

/**
 * The slots of the component, read again at each render. `useSlots()` is not reactive: a `computed` that reads it
 * keeps its first value when the parent adds or removes a slot later (`<template v-if="show" #footer>`).
 */
export function useReactiveSlots<T extends object = Slots>(slots: T = useSlots() as T): T {
  const version = shallowRef(0)

  onBeforeUpdate(() => {
    version.value++
  })

  function track() {
    // eslint-disable-next-line ts/no-unused-expressions
    version.value
  }

  return new Proxy(slots, {
    get(target, key, receiver) {
      track()
      return Reflect.get(target, key, receiver)
    },
    has(target, key) {
      track()
      return Reflect.has(target, key)
    },
    ownKeys(target) {
      track()
      return Reflect.ownKeys(target)
    },
  })
}
