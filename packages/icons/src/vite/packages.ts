function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

const SEPARATOR = '[\\\\/]'
/** No `node_modules` folder after: the last one of the path */
const LAST = `(?!(?:.*${SEPARATOR})?node_modules${SEPARATOR})`
/** The last `node_modules` of a path, and the package after it: `@scope/name` or `name` */
const PACKAGE_PATTERN = /[\\/]node_modules[\\/]((?:@[^\\/]+[\\/])?[^\\/]+)[\\/](?!(?:.*[\\/])?node_modules[\\/])/

function toNamesPattern(packages: readonly string[]): string {
  return packages.map(name => escapeRegExp(name).replace('/', SEPARATOR)).join('|')
}

/**
 * The package of a module installed in `node_modules`: the folder after the last `node_modules` of its path, the name
 * it is installed with, whatever installs it: npm, yarn and bun (hoisted or nested), pnpm
 * (`node_modules/.pnpm/name@1.0.0/node_modules/name`), Yarn PnP (`.yarn/cache/name-npm-1.0.0.zip/node_modules/name`).
 * `undefined` out of `node_modules`: the app, or a package linked from the workspace.
 */
export function getPackageName(id: string): string | undefined {
  return PACKAGE_PATTERN.exec(id)?.[1]?.replace('\\', '/')
}

/**
 * The modules the transform skips: the virtual modules, the styles and the modules of `node_modules`, except the ones
 * of the packages to scan (see `getPackageName`). A package linked from the workspace is out of `node_modules`: scanned
 * as the code of the app. A filter of the hook, so that Rolldown does not call the plugin for each dependency.
 */
export function createExcludedPattern(packages: readonly string[]): RegExp {
  if (packages.length === 0)
    return /node_modules|^\0|[?&]type=style/

  return new RegExp(`${SEPARATOR}node_modules${SEPARATOR}${LAST}(?!(?:${toNamesPattern(packages)})${SEPARATOR})|^\\0|[?&]type=style`)
}

/** The modules of the packages to scan, installed in `node_modules`: the ones the pre-bundle of Vite contains */
export function createIncludedPattern(packages: readonly string[]): RegExp {
  return new RegExp(`${SEPARATOR}node_modules${SEPARATOR}${LAST}(?:${toNamesPattern(packages)})${SEPARATOR}`)
}

const ESM_PATTERN = /(?:^|;)[\t ]*(?:import[\s{*"']|export[\s{*])/m
const CJS_PATTERN = /\b(?:module\.exports|exports\.\w+\s*=|require\()/

/**
 * A module in CommonJS: the imports the plugin adds would make it an ES module, that breaks its `require` and
 * `module.exports`. A module converted by `@rollup/plugin-commonjs` before the plugin is an ES module.
 */
export function isCommonJs(code: string, id: string): boolean {
  if (ESM_PATTERN.test(code))
    return false
  return /\.c[jt]s(?:$|\?)/.test(id) || CJS_PATTERN.test(code)
}
