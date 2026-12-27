import type { StylelintConfig, StylelintRules } from '../types.ts'
import { useLogicalSpec } from './use-logical-spec.ts'

/**
 * Stylelint plugin that flags physical CSS properties (`top`/`right`/`left`/
 * `bottom`, `margin-left`, `padding-right`, `border-left-color`, …) and
 * suggests their logical counterparts (`inset-block`, `margin-inline-start`,
 * …). Critical for any design system that supports RTL.
 *
 * Built in (port of `stylelint-use-logical-spec`), same rule name.
 */
export const LOGICAL_PLUGIN = [useLogicalSpec] satisfies StylelintConfig['plugins']

/**
 * Flag every physical property/value that has a logical equivalent.
 * `liberty/use-logical-spec` is the rule name exposed by the plugin.
 *
 * The third argument `except` is intentionally empty — we want a clean
 * baseline. Teams that need to allow specific physical props (e.g. they
 * deliberately compute `top: 0` for a fixed header that can't be flipped)
 * can override the rule in their own config.
 */
export const logicalRules: StylelintRules = {
  'liberty/use-logical-spec': ['always'],
}
