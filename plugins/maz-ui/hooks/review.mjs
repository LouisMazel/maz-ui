#!/usr/bin/env node
/**
 * PostToolUse, Stop and SubagentStop hook (Claude Code and Codex): reviews the file the agent just edited, or the files
 * changed in the task, with `maz-ui-mcp review --hook`.
 * Exit code 2 sends the findings back to the agent, which fixes them.
 * Files outside of a project that installs maz-ui are skipped without spawning anything. maz-ui is looked for from
 * each file: in a pnpm monorepo, the session starts at the root and maz-ui is only installed in the apps.
 */
import { execFileSync, spawnSync } from 'node:child_process'
import { existsSync, readFileSync, realpathSync } from 'node:fs'
import { basename, dirname, isAbsolute, join, relative, resolve, sep } from 'node:path'
import process from 'node:process'

const REVIEWABLE = /\.(?:vue|[cm]?[jt]sx?|css|scss|pcss|postcss)$/
const IGNORED = /[\\/](?:node_modules|dist|\.nuxt|\.output)[\\/]/
const MAZ_UI = 'node_modules/maz-ui/package.json'
const MCP_BIN = 'node_modules/@maz-ui/mcp/bin/maz-ui-mcp.mjs'

function findUp(start, relativePath) {
  let directory = start

  for (;;) {
    const candidate = join(directory, relativePath)

    if (existsSync(candidate))
      return candidate

    const parent = dirname(directory)

    if (parent === directory)
      return undefined

    directory = parent
  }
}

/** The git repository of the session, else its folder: a file edited outside of it belongs to another project */
function projectRoot(cwd) {
  try {
    // eslint-disable-next-line sonarjs/no-os-command-from-path -- the git of the user, run in its own project
    return realpathSync(execFileSync('git', ['rev-parse', '--show-toplevel'], { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim())
  }
  catch {
    return existsSync(cwd) ? realpathSync(cwd) : cwd
  }
}

/** The real path of a file, written or not (`/private/var` for `/var` on macOS) */
function realPath(file) {
  if (existsSync(file))
    return realpathSync(file)

  const parent = dirname(file)

  return parent === file ? file : join(realPath(parent), basename(file))
}

function isInside(file, root) {
  const path = relative(root, realPath(file))

  return path !== '' && path !== '..' && !path.startsWith(`..${sep}`) && !isAbsolute(path)
}

function isReviewable(file, cwd, root) {
  return REVIEWABLE.test(file) && !IGNORED.test(`/${relative(cwd, file)}`) && isInside(file, root)
}

/** Files created or modified in the git repository of the session (staged, unstaged and untracked) */
function changedFiles(cwd) {
  try {
    // eslint-disable-next-line sonarjs/no-os-command-from-path -- the git of the user, run in its own project
    const git = args => execFileSync('git', args, { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] })
    const root = git(['rev-parse', '--show-toplevel']).trim()
    const entries = git(['status', '--porcelain', '-z', '--untracked-files=all']).split('\0')
    const files = []

    for (let index = 0; index < entries.length; index++) {
      const entry = entries[index]
      const status = entry.slice(0, 2)

      // a rename is followed by its former path
      if (status.includes('R') || status.includes('C'))
        index++

      if (entry.length > 3 && !status.includes('D'))
        files.push(join(root, entry.slice(3)))
    }

    return files
  }
  catch {
    return []
  }
}

/** The files of an edit: `file_path` of Claude Code, or the paths in the `apply_patch` of Codex */
function editedFiles(toolInput) {
  if (typeof toolInput?.file_path === 'string')
    return [toolInput.file_path]

  return typeof toolInput?.command === 'string'
    ? [...toolInput.command.matchAll(/^\*\*\* (?:Add File|Update File|Move to): (.+)$/gm)].map(match => match[1].trim())
    : []
}

const input = readFileSync(0, 'utf8')
const { tool_input: toolInput, cwd = process.cwd(), hook_event_name: event, stop_hook_active: stopHookActive } = JSON.parse(input || '{}')
// At the end of a task, the command reviews the files changed in git (written by Edit, or by Bash)
const isStop = event === 'Stop' || event === 'SubagentStop'

if (isStop && stopHookActive)
  process.exit(0)

const files = isStop
  ? changedFiles(cwd)
  : editedFiles(toolInput).map(file => resolve(cwd, file))
const root = projectRoot(cwd)
const mazUi = files.filter(file => isReviewable(file, cwd, root)).map(file => findUp(dirname(file), MAZ_UI)).find(Boolean)

if (!mazUi)
  process.exit(0)

// The @maz-ui/mcp of the app that uses maz-ui, else of the session folder
const installed = findUp(dirname(dirname(dirname(mazUi))), MCP_BIN) ?? findUp(cwd, MCP_BIN)
const [command, args] = installed
  ? [
      process.execPath,
      [installed, 'review', '--hook'],
    ]
  : [
      'npx',
      [
        '-y',
        '@maz-ui/mcp@latest',
        'review',
        '--hook',
      ],
    ]

const result = spawnSync(command, args, {
  input,
  cwd,
  encoding: 'utf8',
  shell: process.platform === 'win32',
})

if (result.status === 2) {
  process.stderr.write(result.stderr)
  process.exit(2)
}

process.exit(0)
