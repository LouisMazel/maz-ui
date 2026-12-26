import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { createShortNames, mangleClasses, renameCodeClasses, renameCssClasses, shortClassName } from '../mangle.ts'

function write(file: string, content: string) {
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, content)
}

const names = new Map([
  ['maz:p-2', 'maz:a'],
  ['maz:p-2.5', 'maz:b'],
  ['maz:hover:p-2', 'maz:c'],
  ['maz:group/avatar', 'maz:d'],
  ['maz:content-[\'\']', 'maz:e'],
])

describe('given shortClassName', () => {
  describe('when the index grows', () => {
    it('then the names start with a letter and grow by one character', () => {
      expect([0, 25, 26, 27, 61, 62, 26 + 26 * 36].map(shortClassName)).toEqual(['maz:a', 'maz:z', 'maz:a0', 'maz:b0', 'maz:j1', 'maz:k1', 'maz:a00'])
    })

    it('then every name is unique', () => {
      const all = Array.from({ length: 5000 }, (_, index) => shortClassName(index))

      expect(new Set(all).size).toBe(5000)
    })
  })
})

describe('given createShortNames', () => {
  describe('when the code uses some classes more than others', () => {
    it('then the most used classes get the shortest names, ties sorted by name', () => {
      const { names: result, added } = createShortNames(['maz:d', 'maz:b', 'maz:a', 'maz:flex', 'maz:c'], '"maz:flex maz:b" "maz:flex"')

      expect([...result]).toEqual([['maz:d', 'maz:e'], ['maz:b', 'maz:b'], ['maz:a', 'maz:c'], ['maz:flex', 'maz:a'], ['maz:c', 'maz:d']])
      expect(added).toEqual(['maz:flex', 'maz:b', 'maz:a', 'maz:c', 'maz:d'])
    })
  })

  describe('when a registry holds the names of a previous build', () => {
    it('then the known classes keep their names and the new classes take the next free names', () => {
      const registry = { 'maz:flex': 'maz:a', 'maz:removed': 'maz:b' }
      const result = createShortNames(['maz:p-2', 'maz:flex', 'maz:mt-2'], '"maz:mt-2"', registry)

      expect([...result.names]).toEqual([['maz:p-2', 'maz:d'], ['maz:flex', 'maz:a'], ['maz:mt-2', 'maz:c']])
      expect(result.registry).toEqual({ 'maz:flex': 'maz:a', 'maz:removed': 'maz:b', 'maz:mt-2': 'maz:c', 'maz:p-2': 'maz:d' })
      expect(result.added).toEqual(['maz:mt-2', 'maz:p-2'])
      expect(registry).toEqual({ 'maz:flex': 'maz:a', 'maz:removed': 'maz:b' })
    })

    it('then nothing is added when it knows every class', () => {
      const result = createShortNames(['maz:flex'], '"maz:flex"', { 'maz:flex': 'maz:a' })

      expect(result.added).toEqual([])
      expect([...result.names]).toEqual([['maz:flex', 'maz:a']])
    })
  })
})

describe('given renameCodeClasses', () => {
  describe('when the code has the classes as whole tokens', () => {
    it('then it renames them, the longest class first', () => {
      expect(renameCodeClasses('"maz:p-2 maz:p-2.5 maz:hover:p-2 maz:group/avatar maz:content-[\'\']"', names)).toBe('"maz:a maz:b maz:c maz:d maz:e"')
      expect(renameCodeClasses('{ "maz:p-2": true }', names)).toBe('{ "maz:a": true }')
      expect(renameCodeClasses('"a\\nmaz:p-2\\tmaz:p-2.5"', names)).toBe('"a\\nmaz:a\\tmaz:b"')
    })
  })

  describe('when a class continues in a longer token', () => {
    it('then it is left as is', () => {
      expect(renameCodeClasses('maz:p-20 xmaz:p-2 maz:p-2! maz:p-2/50 maz:group/x', names)).toBe('maz:p-20 xmaz:p-2 maz:p-2! maz:p-2/50 maz:group/x')
    })
  })
})

describe('given renameCssClasses', () => {
  describe('when the selectors have the classes at any depth', () => {
    it('then it renames them and escapes the new names', () => {
      const css = '.maz\\:p-2,.maz\\:p-2\\.5{a:b}.maz\\:hover\\:p-2:hover{a:b}:is(:where(.maz\\:group\\/avatar):hover .maz\\:p-2){a:b}.x:not(.maz\\:p-2){a:b}@media print{.maz\\:p-2{a:b}}'

      expect(renameCssClasses(css, names)).toBe('.maz\\:a,.maz\\:b{a:b}.maz\\:c:hover{a:b}:is(:where(.maz\\:d):hover .maz\\:a){a:b}.x:not(.maz\\:a){a:b}@media print{.maz\\:a{a:b}}')
    })
  })

  describe('when the selectors have strings, attributes and other classes', () => {
    it('then it leaves them as is', () => {
      const css = '#id\\:x.other[data-a=".maz\\:p-2"][data-b=x\\].maz\\:p-2]:is([title=\'.maz:p-2\'], .maz\\:p-2):lang(".maz\\:p-2")::after{content:".maz\\:p-2"}'

      expect(renameCssClasses(css, names)).toBe('#id\\:x.other[data-a=".maz\\:p-2"][data-b=x\\].maz\\:p-2]:is([title=\'.maz:p-2\'], .maz\\:a):lang(".maz\\:p-2")::after{content:".maz\\:p-2"}')
    })
  })

  describe('when no selector has a class to rename', () => {
    it('then it returns the same CSS', () => {
      const css = '.other { color: red }'

      expect(renameCssClasses(css, names)).toBe(css)
    })
  })
})

describe('given mangleClasses', () => {
  let dist: string

  beforeAll(() => {
    dist = join(mkdtempSync(join(tmpdir(), 'maz-mangle-')), 'dist')
    write(join(dist, 'css/main.css'), '.maz\\:flex{a:b}.maz\\:p-2{a:b}.x:not(.maz\\:hidden){a:b}.other{a:b}')
    write(join(dist, 'assets/MazBtn.css'), '.m-btn .maz\\:p-2{a:b}')
    write(join(dist, 'assets/MazCard.css'), '.m-card{a:b}')
    write(join(dist, 'chunks/btn.js'), 'const c = "maz:p-2 maz:flex maz:typo"')
    write(join(dist, 'components/MazCard.js'), 'const c = "maz:p-2 maz:hidden maz:hover:x-[1px]"')
    write(join(dist, 'components/MazNone.js'), 'const c = "m-none"')
    write(join(dist, 'components/MazCard.d.ts'), 'type A = "maz:p-2"')
  })

  afterAll(() => {
    rmSync(dirname(dist), { recursive: true, force: true })
  })

  describe('when it runs on the build of maz-ui', () => {
    it('then it renames the classes of the CSS files and of the JavaScript files, not of the declarations, and lists the classes without CSS', () => {
      const { names: result, unknown, registry, added } = mangleClasses(dist, { 'maz:flex': 'maz:b', 'maz:old': 'maz:a' })

      expect([...result]).toEqual([['maz:flex', 'maz:b'], ['maz:hidden', 'maz:d'], ['maz:p-2', 'maz:c']])
      expect(added).toEqual(['maz:p-2', 'maz:hidden'])
      expect(registry).toEqual({ 'maz:flex': 'maz:b', 'maz:old': 'maz:a', 'maz:p-2': 'maz:c', 'maz:hidden': 'maz:d' })
      expect(unknown).toEqual(['maz:hover:x-[1px]', 'maz:typo'])
      expect(readFileSync(join(dist, 'css/main.css'), 'utf8')).toBe('.maz\\:b{a:b}.maz\\:c{a:b}.x:not(.maz\\:d){a:b}.other{a:b}')
      expect(readFileSync(join(dist, 'assets/MazBtn.css'), 'utf8')).toBe('.m-btn .maz\\:c{a:b}')
      expect(readFileSync(join(dist, 'chunks/btn.js'), 'utf8')).toBe('const c = "maz:c maz:b maz:typo"')
      expect(readFileSync(join(dist, 'components/MazCard.js'), 'utf8')).toBe('const c = "maz:c maz:d maz:hover:x-[1px]"')
      expect(readFileSync(join(dist, 'components/MazCard.d.ts'), 'utf8')).toBe('type A = "maz:p-2"')
    })
  })
})
