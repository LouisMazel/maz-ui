# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Maz UI is a comprehensive Vue 3/Nuxt 3 component library featuring 50+ UI components, composables, directives, and utilities. It's built as a monorepo using NX and pnpm workspaces.

## Development Commands

### Main Commands

- `pnpm install` - Install dependencies (required pnpm)
- `pnpm health` - Run full CI pipeline (lint, typecheck, test, build packages, build docs)
- `pnpm build:packages` - Build all library packages
- `pnpm build:apps` - Build demo applications (docs, nuxt-app, vue-app)
- `pnpm lint:all` - Lint all packages
- `pnpm lint:fix:all` - Auto-fix lint issues across all packages
- `pnpm typecheck:all` - Type check all packages
- `pnpm test:unit:all` - Run unit tests across all packages
- `pnpm test:unit:coverage:all` - Run tests with coverage

### Package-Specific Commands

Within individual packages (e.g., `packages/maz-ui/`):

- `pnpm build` - Build the package (includes typecheck)
- `pnpm lint` - Lint JavaScript and styles
- `pnpm lint:fix` - Auto-fix linting issues
- `pnpm test:unit` - Run unit tests
- `pnpm test:unit:watch` - Run tests in watch mode
- `pnpm test:unit:coverage` - Run tests with coverage
- `pnpm typecheck` - Type check with vue-tsc

### NX Commands

- `pnpm nx:cache:clear` - Clear NX cache

### Cleanup

- `make clean` - Clean all generated files (node_modules, dist, coverage, etc.)

## Architecture

### Monorepo Structure

- `packages/maz-ui/` - Main Maz UI library (Vue components, composables, directives)
- `packages/icons/` - Icon package (@maz-ui/icons) based on Heroicons
- `packages/themes/` - Theme management package (@maz-ui/themes)
- `packages/translations/` - i18n support package (@maz-ui/translations)
- `packages/utils/` - Utility functions package (@maz-ui/utils)
- `packages/eslint-config/` - Shared ESLint configuration
- `packages/nuxt/` - Nuxt 3 module (@maz-ui/nuxt)
- `packages/node/` - Node.js utilities (also `setupAgents`, used by `npx @maz-ui/mcp init` and the Nuxt `agents` option)
- `packages/vite-plugin/` - Vite plugins (@maz-ui/vite-plugin): `MazUiPurgeCss` removes the unused CSS of maz-ui, from the `purge-manifest.json` written by the build of maz-ui
- `packages/mcp/` - MCP server and CLI for AI agents (@maz-ui/mcp): search, component APIs, icons, theme tokens, code review
- `apps/docs/` - Documentation site
- `apps/vue-app/` - Vue 3 demo application
- `apps/nuxt-app/` - Nuxt 3 demo application
- `tools/cli/` - Internal CLI tools
- `tools/agent-docs/` - Generator of the agent knowledge bundle (see below)
- `tools/agent-evals/` - Evals of the agent tooling: `pnpm -F agent-evals eval` gives tasks to the real Claude Code alone, with `init` and with the plugin (costs tokens, never in CI)
- `plugins/maz-ui/` - Claude Code and Codex plugin (skill, MCP server, review hooks), exposed by `.claude-plugin/marketplace.json`; the OpenCode plugin is `packages/mcp/src/opencode.ts` (its build copies the skills and agents of `plugins/maz-ui`)

### Main Library Structure (`packages/maz-ui/src/`)

- `components/` - Vue 3 components with TypeScript props and emit definitions
- `composables/` - Reusable composition functions (e.g., useFormValidator, useToast)
- `directives/` - Vue directives (vClickOutside, vTooltip, vLazyImg, etc.)
- `plugins/` - Vue plugins (toast, dialog, AOS animations, wait overlay)
- `resolvers/` - Auto-import resolvers for bundlers
- `css/` - Base CSS styles and animations
- `tailwindcss/` - TailwindCSS integration and utilities

### Component Architecture

- Each component is a single `.vue` file with TypeScript `<script setup>` syntax
- Components export props interfaces as `ComponentNameProps`
- Complex components have dedicated subdirectories (e.g., `MazDatePicker/`, `MazInputPhoneNumber/`)
- All components support theming via CSS custom properties
- Components follow a consistent size/color system (`MazSize`, `MazColor` types)
- Component styles are Tailwind classes in the template first (shared between components and purged), states included as variants (`maz:hover:`, `maz:group-hover:`, `maz:data-[state=open]:`, `maz:dark:`); the `<style>` keeps only what a class cannot express (keyframes, transitions on `--maz-motion-*`, `:deep()` on slot or `v-html` content), with `@apply` where possible, and never sets a property that a class of the same element already sets (`tests/specs/components/style-conflicts.spec.ts` checks it).

### Testing

- Uses Vitest with Vue Test Utils and jsdom
- Tests located in `packages/maz-ui/tests/specs/`
- Coverage configured to exclude certain files (types, index files, some composables)
- Global test setup in `tests/vitest-global.setup.ts`

## Important Notes

### Code Style

- Uses @maz-ui/eslint-config (custom ESLint configuration)
- Enforces TypeScript strict mode
- Uses SonarJS rules for code quality
- Auto-formatting with ESLint formatters
- Stylelint for CSS/SCSS/Vue styles

### Build System

- Uses Vite for building with custom plugins
- Components are individually exportable (tree-shakeable)
- CSS is extracted and processed with PostCSS
- Icons are dynamically generated from SVG files
- Supports both ESM and CommonJS outputs
- The `exports` keep a `monorepo:dev` condition (sources for the apps of the monorepo), `publishConfig.exports` is the published copy without it: run `node .github/scripts/publish-exports.mts` after changing the `exports` of a package (checked in CI).

### Agent knowledge bundle (`tools/agent-docs`)

- Single source of the docs for AI agents: it reads `apps/docs/src`, the component sources (vue-component-meta + vue-docgen-api), the Tailwind CSS of the lib and the icon list, and writes:
  - `packages/<dir>/agent-docs/` per published package (its fragment: the docs whose `DocEntry.package` is it, built with the package, gitignored) and `packages/mcp/agent-docs/` (every fragment in `<short>/` + `index.json`)
  - `apps/docs/.vitepress/generated-docs/*.doc.md` (API tables of the component pages) and `llms.txt` / `llms-full.txt` / one flat `.md` per page on maz-ui.com
  - `plugins/maz-ui/skills/maz-ui/SKILL.md` and `plugins/maz-ui/.mcp.json` (inline copy of `scripts/start-server.mjs`, Codex does not expand `${CLAUDE_PLUGIN_ROOT}`) (committed: run `pnpm -F agent-docs generate:plugin` after changing `tools/agent-docs/content` or `start-server.mjs`, a test fails otherwise)
- A new published package needs an entry in `tools/agent-docs/src/packages.ts` and a `generate:agent-docs` script in its `build`.
- The agent rules live in `tools/agent-docs/content/rules.md` (also included in `apps/docs/src/guide/ai-agents.md`).
- The plugins are easy to forget: a change of the MCP server, the CLI, the rules or the review also updates `plugins/maz-ui` (its README, hooks, `plugin.json` and `marketplace.json` descriptions; its hooks run in Claude Code and Codex) and the OpenCode plugin, and a doc that explains how to set up the agents gives the install command (`claude plugin install maz-ui --marketplace LouisMazel/maz-ui`) next to `init`.
- The generator warns about broken internal links and unknown alias ids: keep `pnpm -F agent-docs generate --bundle /tmp/x --strict` clean.
- Docs (site and agent docs): simple and easy to understand but complete, in short sentences, the common case first.
- Docs examples (code fences) must use plain Tailwind classes, never the internal `maz:` prefix (only live demos rendered by the docs site use it).

### Feedback from the apps

- The apps using maz-ui write their feedback in `feedbacks.local.md` (gitignored). Read it when asked to handle it, or before changing a component it mentions, and follow `.claude/commands/feedbacks.md` (`/feedbacks`).
- Not everything is to be taken: some points are already done or already possible, and what only serves one app is refused, or generalized when the idea is good. Nothing of an app (name, path, screen) goes in the code, the docs, the commits or the PRs.
- No breaking change without an explicit approval, whatever the source of the request: it includes the default look, texts, order and DOM, not only the API (list in `.claude/commands/feedbacks.md`).
- What is accepted is handled right away: ask before adding it to `plans/` or postponing it.

### Branch Strategy

- Main branch: `master`
- Current working branch: `fix/beta`
- Allowed version branches: `master`, `develop`, `release/*`, `fix/*`

### Release groups

`relizy.config.ts` releases the packages in two groups (`monorepo.groups`), listed explicitly: a new published package must be added to one of them.

- `ecosystem` (`unified`): `maz-ui`, `@maz-ui/icons`, `@maz-ui/mcp`, `@maz-ui/nuxt`, `@maz-ui/themes`, `@maz-ui/translations`, `@maz-ui/utils`, `@maz-ui/vite-plugin`. Every package released at once, on the same version (the consumers keep all of them on one version), the `v*` tags and the version of the root `package.json`.
- `tooling` (`independent`): `@maz-ui/eslint-config`, `@maz-ui/node`, `@maz-ui/stylelint-config`, `@maz-ui/upgrade`. One version line and one tag per package (`@maz-ui/eslint-config@5.1.0`), kept out of the root `CHANGELOG.md`.

### Dependencies

- Vue 3.5+ and Vue Router 4+ (peer dependencies)
- Chart.js for MazChart component
- libphonenumber-js for phone number validation
- dayjs for date handling
- TailwindCSS for styling utilities
- Valibot for form validation

### Declaring dependencies

- Every project (package, app, tool) declares the dependencies it imports or runs, in its own `package.json`: pnpm does not hoist the dependencies to the root `node_modules`, an undeclared dependency fails to resolve (pnpm ignores the `.npmrc` settings other than auth and registry since pnpm 11: the `node_modules` settings go in `pnpm-workspace.yaml`).
- A dependency shared by several projects is declared with `catalog:`, its version lives in the `catalog` of `pnpm-workspace.yaml`. A dependency used by a single project keeps its version in its `package.json`: move it to the catalog when a second project needs it, and back when only one project still uses it. `@maz-ui/eslint-config` does not enforce the catalog for every dependency: `.github/scripts/check-deps.mts` checks this rule (run `node .github/scripts/check-deps.mts` after changing the dependencies).
- `peerDependencies` keep their ranges, never `catalog:`.
- Internal packages use `workspace:^` (published as `^<version>`).
- A package with a peer dependency also declares it in its `devDependencies`, with a version inside the peer range: `.github/scripts/check-deps.mts` checks it too.
- The root `package.json` only lists the tools of the repository (nx, relizy, husky, lint-staged...).

## Unit Testing Guidelines

### Test Writing Rules

- Unit tests must always:
- Be written in English
- Have no comments
- Respect TypeScript and ESLint rules
- Use the Gherkin method (Given / When / Then): Given and When should each be in a separate describe block and "Then" block must be inside an "it" block, not a "describe" block
- Utility functions from vitest do not need to be imported
- Do not use conditional language in test descriptions (no "should", "must", etc.)

### Coverage Requirements

- **ALWAYS run `pnpm test:unit:coverage` (or `CI=1 pnpm vitest run --coverage` from `packages/maz-ui`) before opening a PR that touches `packages/maz-ui/src/**`**. Plain `pnpm test:unit` does not enforce the thresholds.
- The coverage thresholds are defined in the `vitest.config.ts` of each package: round numbers, fixed by hand (no `autoUpdate`), the target is 90%+ everywhere. A run that drops below any threshold fails.
- New code must keep the global thresholds for **statements / branches / functions / lines** green. Per-file 100% is not enough — adding many covered functions can still shift the global ratio.
- Never lower a threshold to make a PR pass: add the missing tests. Raise it (round number) when the coverage clearly goes above.
