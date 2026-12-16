import { readdirSync, readFileSync } from 'node:fs'
import { join, relative } from 'node:path'

const sourceDir = join(__dirname, '../../../src')
const DYNAMIC_CLASS = /maz:[^\s'"`]*\$\{|maz:[^\s'"`]*['"`]\s*\+|\}![\s'"`]/

function template(line: string): string {
  return line.replaceAll('#{', '$' + '{')
}

function sourceFiles(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap(entry => entry.isDirectory()
    ? entry.name === '__tests__'
      ? []
      : sourceFiles(join(dir, entry.name))
    : /\.(?:vue|ts)$/.test(entry.name) && !entry.name.endsWith('.d.ts')
      ? [join(dir, entry.name)]
      : [])
}

describe('given the sources of maz-ui', () => {
  describe('when they are read', () => {
    it('then no `maz:` class is built from parts (`!` added to a class included), the build gives each class a short name', () => {
      const dynamic = sourceFiles(sourceDir).flatMap(file => readFileSync(file, 'utf8').split('\n').flatMap((line, index) => DYNAMIC_CLASS.test(line)
        ? [`${relative(sourceDir, file)}:${index + 1}`]
        : []))

      expect(dynamic).toEqual([])
    })
  })

  describe('when a line builds a class from parts', () => {
    it('then the pattern finds it', () => {
      expect(['`maz:bg-#{color}`', '\'maz:p-\' + size', '`maz:#{variant}:flex`', '`#{TEXT_CLASS[state]}!`'].map(template).every(line => DYNAMIC_CLASS.test(line))).toBe(true)
      expect(['\'maz:flex maz:p-2\'', '`maz:flex #{other}`', '{ \'maz:hidden\': hidden }'].map(template).some(line => DYNAMIC_CLASS.test(line))).toBe(false)
    })
  })
})
