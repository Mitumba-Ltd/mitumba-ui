// @vitest-environment jsdom
import { describe, expect, it } from 'vitest'
import * as entry from './index'

describe('package entry', () => {
  it('exports the shell components an app imports from @mitumba/ui', () => {
    expect(entry.SectionTabsFooter).toBeTypeOf('function')
    expect(entry.MegaMenuHeader).toBeTypeOf('function')
    expect(entry.MobileBottomNav).toBeTypeOf('function')
  })
})
