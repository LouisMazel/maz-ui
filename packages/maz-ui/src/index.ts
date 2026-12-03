// Root entry (`maz-ui`) — type-only public surface.
//
// Components, composables, directives and plugins keep their own subpath
// entries (`maz-ui/components`, `maz-ui/composables`, …) so tree-shaking stays
// optimal: the root intentionally ships NO runtime component barrel. It only
// re-exports the public types (design-system scales, plugin config and the
// types of every component: `MazBtnProps`, `MazCommandPaletteItem`), which are
// erased at build time and cost nothing at runtime.

export type * from './components/index.ts'
export type { MazColor, MazIconName, MazIconNames, MazIconOptions, MazIconSource, MazIconString, MazNeutralColor, MazRoundedSize, MazSize, MazSizeUnit } from './components/types.ts'
export type { GlobalizableProps, MazComponentName, MazUiDefaultsOptions } from './composables/useGlobalConfig.ts'
export type { MazUiOptions } from './plugins/maz-ui.ts'
