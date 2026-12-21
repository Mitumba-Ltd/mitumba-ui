// @vitest-environment jsdom
/* eslint-disable react/jsx-props-no-spreading */
import '@testing-library/jest-dom/vitest'
import React from 'react'
import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { axe, toHaveNoViolations } from 'jest-axe'
import { MitumbaThemeProvider } from '../../../theme'
import { InfoLine } from './InfoLine'
import type { InfoLineProps } from './InfoLine.types'

expect.extend(toHaveNoViolations)
afterEach(() => cleanup())

const TEXT = 'One account sells one way. To do both, use a second account with its own phone number.'
const wrap = (props: Partial<InfoLineProps> = {}) =>
  render(
    <MitumbaThemeProvider>
      <InfoLine {...props}>{TEXT}</InfoLine>
    </MitumbaThemeProvider>,
  )

describe('InfoLine', () => {
  it('renders the text in a paragraph, not a live region', () => {
    wrap()
    const p = screen.getByText(TEXT)
    expect(p.tagName).toBe('P')
    expect(p.closest('[aria-live],[role="status"],[role="alert"]')).toBeNull()
  })

  it('hides the icon from assistive tech and defaults to info', () => {
    wrap()
    const glyph = screen.getByTestId('info-line-icon').querySelector('[data-icon]')
    expect(glyph).toHaveAttribute('data-icon', 'info')
    expect(glyph).toHaveAttribute('aria-hidden', 'true')
    expect(screen.queryByRole('img')).not.toBeInTheDocument()
  })

  it('draws another icon when given one', () => {
    wrap({ icon: 'lock' })
    expect(screen.getByTestId('info-line-icon').querySelector('[data-icon]')).toHaveAttribute('data-icon', 'lock')
  })

  it('draws a 14 px, 1.45 line height, weight 500 note in textSecondary with a 10 px gap and a 19 px icon, no background', () => {
    wrap()
    const text = getComputedStyle(screen.getByText(TEXT))
    expect(text.fontSize).toBe('14px')
    expect(text.lineHeight).toBe('1.45')
    expect(text.fontWeight).toBe('500')
    expect(text.color).toBe('rgb(107, 107, 101)')
    const row = screen.getByTestId('info-line-icon').parentElement as HTMLElement
    expect(getComputedStyle(row).gap).toBe('10px')
    expect(getComputedStyle(row).alignItems).toBe('flex-start')
    expect(getComputedStyle(row).backgroundColor).toBe('rgba(0, 0, 0, 0)')
    expect(getComputedStyle(screen.getByTestId('info-line-icon')).marginTop).toBe('1px')
    expect(getComputedStyle(screen.getByTestId('info-line-icon').firstElementChild as HTMLElement).width).toBe('19px')
  })

  it('centres the row when centered, with the text left-aligned', () => {
    const { unmount } = wrap()
    const row = () => screen.getByTestId('info-line-icon').parentElement as HTMLElement
    expect(getComputedStyle(row()).justifyContent).toBe('flex-start')
    unmount()
    wrap({ centered: true })
    expect(getComputedStyle(row()).justifyContent).toBe('center')
    expect(getComputedStyle(screen.getByText(TEXT)).textAlign).toBe('left')
  })

  it('has no axe violations', async () => {
    const { container } = wrap()
    expect(await axe(container)).toHaveNoViolations()
  })
})
