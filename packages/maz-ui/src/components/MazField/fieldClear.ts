import type { InjectionKey, Ref } from 'vue'
import type { MazSize } from '../types.ts'

/** What the clear button needs to know of the `MazInput` it is shown in */
export const FIELD_CLEAR_CONTEXT: InjectionKey<{ size: Readonly<Ref<MazSize>>, animated: Readonly<Ref<boolean>> }> = Symbol('maz-ui:field-clear')
