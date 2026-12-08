import pkg from '../../package.json' with { type: 'json' }

describe('Given the exports of the published package', () => {
  it('Then every subpath has a file to import, for the globs of `optimizeDeps.include` of Vite', () => {
    const typesOnly = Object.entries(pkg.publishConfig.exports)
      .filter(([, value]) => typeof value === 'object' && !('default' in value))
      .map(([subpath]) => subpath)

    expect(typesOnly).toEqual([])
  })
})
