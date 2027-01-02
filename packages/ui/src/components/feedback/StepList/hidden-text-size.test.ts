import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { execSync } from 'node:child_process'

/**
 * MUI reads a bare `width: 1` as 100% and `margin: -1` as -8px, so a clipped "visually hidden" element is as wide as
 * its container and widens the page (issue #611). A hidden element must use string units.
 */
describe('visually hidden elements', () => {
  it('use 1px, never a bare 1, for width, height and margin', () => {
    const src = join(__dirname, '..', '..', '..')
    const files = execSync("find . -name '*.tsx' -not -name '*.test.tsx' -not -name '*.stories.tsx'", { cwd: src }).toString().trim().split('\n')
    const offenders = files.filter((f) => /^\s*(width|height): 1,$|^\s*margin: -1,$/m.test(readFileSync(join(src, f), 'utf8')))
    expect(offenders).toEqual([])
  })
})
