import { defineConfig } from 'relizy'
import { buildPublishedPackages } from './scripts/release.ts'

export default defineConfig({
  projectName: 'maz-ui',
  types: {
    feat: { title: '🚀 Features', semver: 'minor' },
    style: { title: '💄 Styles', semver: 'patch' },
    test: { title: '🧪 Tests' },
    clean: { title: '🧹 Clean' },
    chore: false,
    examples: false,
    ci: false,
  },

  changelog: {
    groupByPr: true,
  },

  ai: {
    providers: {
      'claude-code': {
        oauthToken: process.env.YOLO_PROVIDER_API_KEY,
        model: 'sonnet',
      },
    },
    includeDiff: true,
    includePrDescription: true,
    providerRelease: { enabled: true },
    social: {
      twitter: { enabled: true },
    },
  },

  templates: {
    emptyChangelogContent: 'No relevant changes since last release',
    changelogTitle: '{{newVersion}} ({{date}})',
    twitterMessage: '🚀 {{releaseTitle}}\n\n{{changelog}}\n\n{{changelogUrl}}\n{{releaseUrl}}',
  },

  scopeMap: {
    lib: 'maz-ui',
  },

  prComment: {
    mode: 'recreate',
  },

  monorepo: {
    // Explicit lists: a new published package must be put in a group
    groups: [
      {
        // The library and its ecosystem: every package released at once on the same version (a consumer keeps all of
        // them on one version, so a single copy of maz-ui), the `v*` tags and the version of the root package.json
        name: 'ecosystem',
        title: 'Ecosystem',
        versionMode: 'unified',
        packages: [
          'packages/icons',
          'packages/maz-ui',
          'packages/mcp',
          'packages/nuxt',
          'packages/themes',
          'packages/translations',
          'packages/utils',
          'packages/vite-plugin',
        ],
      },
      {
        // Tooling with its own version line and tags (`@maz-ui/eslint-config@5.1.0`)
        name: 'tooling',
        title: 'Tooling',
        versionMode: 'independent',
        packages: [
          'packages/eslint-config',
          'packages/node',
          'packages/stylelint-config',
          'packages/upgrade',
          'packages/vite-svg-loader',
        ],
        changelog: { rootChangelog: false },
      },
    ],
  },

  publish: {
    access: 'public',
  },

  hooks: {
    'before:publish': (config, _dryRun, context) => buildPublishedPackages(config.cwd, context),
  },

  commitlint: {
    changelogLinter: 'oxc',
    scopes: [
      'clean',
      'deps',
      'ecosystem',
      'release',
    ],
    rules: {
      'single-package': [
        'error',
        {
          exceptScopes: ['deps', 'ecosystem'],
        },
      ],
    },
  },

  sync: {
    rules: [
      {
        from: 'master',
        to: ['develop'],
      },
    ],
  },

  social: {
    changelogUrl: 'https://maz-ui.com/changelog',
    twitter: { enabled: true },
  },
})
