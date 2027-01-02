import { describe, expect, it } from 'vitest'
import { tokens } from '../index'

describe('search and sign-in tokens', () => {
  it('names the scrim as a hex colour with alpha', () => {
    expect(tokens.colors.scrim).toMatch(/^#[0-9A-Fa-f]{8}$/)
  })
  it('names the fixed dimensions of the marketplace designs', () => {
    expect(tokens.sizes.followCompactMinWidth).toBe(73)
    expect(tokens.sizes.searchField).toBe(52)
    expect(tokens.sizes.tapTarget).toBe(44)
  })
})

describe('shell look tokens', () => {
  it('names the featured piece photo, the drawer icon tint and the section label spacing', () => {
    expect(tokens.sizes.featuredPieceImage).toBe(160)
    expect(tokens.sizes.drawerIconTile).toBe(36)
    expect(tokens.typography.letterSpacings.sectionLabel).toBe('0.06em')
  })
})
