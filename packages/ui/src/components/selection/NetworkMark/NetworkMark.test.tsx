// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest'
import React from 'react'
import { cleanup, render } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { axe, toHaveNoViolations } from 'jest-axe'
import { tokens } from '@mitumba/tokens'
import { MitumbaThemeProvider } from '../../../theme'
import { NetworkMark } from './NetworkMark'
import { networkMarkText, networkMarkTone } from './networkMarkText'

expect.extend(toHaveNoViolations)
afterEach(() => cleanup())

describe('networkMarkText', () => {
  it('keeps a short label whole', () => {
    expect(networkMarkText('Alpha')).toBe('Alpha')
    expect(networkMarkText('  Beta   Pay ')).toBe('Beta Pay')
  })
  it('uses the first word when the label is long but the word fits', () => {
    expect(networkMarkText('Gamma Wallet Services')).toBe('Gamma')
  })
  it('falls back to at most three initials', () => {
    expect(networkMarkText('Interconnected Mobile Money Service Group')).toBe('IMM')
    expect(networkMarkText('Extraordinarily')).toBe('E')
  })
})

describe('networkMarkTone', () => {
  it('is stable for an id and ignores case and spaces at the ends', () => {
    expect(networkMarkTone('alpha')).toEqual(networkMarkTone(' ALPHA '))
  })
  it('only uses the library palette', () => {
    const allowed = new Set<string>([tokens.colors.greenDark, tokens.colors.infoDark, tokens.colors.warningDark, tokens.colors.errorDark, tokens.colors.earthDark])
    ;['a', 'b', 'c', 'd', 'e', 'f', 'g'].forEach((id) => expect(allowed.has(networkMarkTone(id).foreground)).toBe(true))
  })
  it('spreads different ids over more than one tone', () => {
    const tones = new Set(['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'].map((id) => networkMarkTone(id).foreground))
    expect(tones.size).toBeGreaterThan(1)
  })
})

describe('NetworkMark', () => {
  it('draws the label text in the tile, hidden from assistive technology', () => {
    const { container } = render(<MitumbaThemeProvider><NetworkMark label="Alpha Pay" mark="alpha" /></MitumbaThemeProvider>)
    const tile = container.querySelector('span[aria-hidden="true"]')!
    expect(tile).toHaveTextContent('Alpha')
  })
  it('takes its tone from the mark id, not the label', () => {
    const one = render(<MitumbaThemeProvider><NetworkMark label="One" mark="same" /></MitumbaThemeProvider>).container.querySelector('span[aria-hidden="true"]')!
    const two = render(<MitumbaThemeProvider><NetworkMark label="Two" mark="same" /></MitumbaThemeProvider>).container.querySelector('span[aria-hidden="true"]')!
    expect(getComputedStyle(one).color).toBe(getComputedStyle(two).color)
  })
  it('scales with size', () => {
    const { container } = render(<MitumbaThemeProvider><NetworkMark label="Alpha" size={22} /></MitumbaThemeProvider>)
    const tile = container.querySelector('span[aria-hidden="true"]') as HTMLElement
    expect(getComputedStyle(tile).width).toBe('22px')
  })
  it('has no accessibility violations beside a title', async () => {
    const { container } = render(<MitumbaThemeProvider><div role="group" aria-label="Alpha Pay"><NetworkMark label="Alpha Pay" mark="alpha" /></div></MitumbaThemeProvider>)
    expect(await axe(container)).toHaveNoViolations()
  })
})
