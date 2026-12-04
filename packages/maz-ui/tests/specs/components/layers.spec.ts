import { readdirSync, readFileSync } from 'node:fs'
import { join, relative } from 'node:path'

const componentsDir = join(__dirname, '../../../src/components')

function vueFiles(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap(entry => entry.isDirectory()
    ? vueFiles(join(dir, entry.name))
    : entry.name.endsWith('.vue')
      ? [join(dir, entry.name)]
      : [])
}

describe('given the styles of the components', () => {
  describe('when they are read', () => {
    it('then none of them uses a cascade layer, the components layer is an opt-in of the build', () => {
      const layered = vueFiles(componentsDir)
        .filter(file => [...readFileSync(file, 'utf8').matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g)].some(([, style]) => /@layer\b/.test(style!)))
        .map(file => relative(componentsDir, file))

      expect(layered).toEqual([])
    })
  })
})
