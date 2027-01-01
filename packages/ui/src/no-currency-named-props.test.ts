import { readFileSync, readdirSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'

// Money props are named for what they are (`price`, `total`, `amount`, `fee`), never for one currency (mitumba-ui#623).
// Every component's public props live in its `.types.ts`; none may declare a property ending in `Kes`.

function typeFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name)
    if (statSync(path).isDirectory()) return typeFiles(path)
    return name.endsWith('.types.ts') ? [path] : []
  })
}

describe('public props', () => {
  it('have no property named for a currency', () => {
    const offenders = typeFiles(join(__dirname, 'components')).flatMap((file) =>
      [...readFileSync(file, 'utf8').matchAll(/^\s*(\w+Kes)\??:/gm)].map((match) => `${file}: ${match[1]}`),
    )
    expect(offenders).toEqual([])
  })
})
