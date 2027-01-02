import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'

const root = join(__dirname, '..', '..')
const pkg = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8')) as {
  sideEffects?: boolean | string[]
  peerDependencies: Record<string, string>
  peerDependenciesMeta?: Record<string, { optional?: boolean }>
}

describe('package contract', () => {
  it('declares no import-time side effects, so a bundler can drop unused exports', () => {
    expect(pkg.sideEffects).toBe(false)
  })

  it('accepts React 18 and 19 and Next 15 and 16, with next optional', () => {
    expect(pkg.peerDependencies.react).toBe('^18.0.0 || ^19.0.0')
    expect(pkg.peerDependencies['react-dom']).toBe('^18.0.0 || ^19.0.0')
    expect(pkg.peerDependencies.next).toBe('^15.0.0 || ^16.0.0')
    expect(pkg.peerDependenciesMeta?.next?.optional).toBe(true)
  })

  // The build runs before the tests in CI. Skipped when nothing has been built yet.
  const built = ['index.js', 'index.mjs'].map((f) => join(root, 'dist', f))
  it.skipIf(!built.every((f) => existsSync(f)))('starts both published bundles with the use client directive', () => {
    for (const file of built) {
      const head = readFileSync(file, 'utf8').trimStart().slice(0, 40)
      expect(head, file).toMatch(/^(['"])use client\1/)
    }
  })
})
