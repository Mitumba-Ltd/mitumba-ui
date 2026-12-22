// @vitest-environment jsdom
/* eslint-disable react/jsx-props-no-spreading */
import '@testing-library/jest-dom/vitest'
import React from 'react'
import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { axe, toHaveNoViolations } from 'jest-axe'
import { MitumbaThemeProvider } from '../../../theme'
import { ShopPreviewStrip } from './ShopPreviewStrip'
import type { ShopPreviewStripProps } from './ShopPreviewStrip.types'

expect.extend(toHaveNoViolations)
afterEach(() => cleanup())

const props: ShopPreviewStripProps = {
  mark: 'KT',
  name: 'Kamau Threads',
  placeholderName: 'Your shop',
  line: '/s/kamau-threads · Menswear',
  placeholderLine: 'Your name stays private',
  label: 'Preview',
}
const wrap = (over: Partial<ShopPreviewStripProps> = {}) =>
  render(
    <MitumbaThemeProvider>
      <ShopPreviewStrip {...props} {...over} />
    </MitumbaThemeProvider>,
  )

describe('ShopPreviewStrip', () => {
  it('is a group named by the label and shows the name and the line', () => {
    wrap()
    expect(screen.getByRole('group', { name: 'Preview' })).toBeInTheDocument()
    expect(screen.getByText('Kamau Threads')).toBeInTheDocument()
    expect(screen.getByText('/s/kamau-threads · Menswear')).toBeInTheDocument()
  })

  it('hides the initials mark from assistive tech', () => {
    wrap()
    const mark = screen.getByTestId('shop-preview-mark')
    expect(mark).toHaveAttribute('aria-hidden', 'true')
    expect(mark).toHaveTextContent('KT')
  })

  it('shows the placeholders when the name and the line are empty', () => {
    wrap({ name: '', line: undefined })
    expect(screen.getByText('Your shop')).toBeInTheDocument()
    expect(screen.getByText('Your name stays private')).toBeInTheDocument()
    expect(screen.queryByText('Kamau Threads')).not.toBeInTheDocument()
  })

  it('updates as the values change', () => {
    const { rerender } = wrap({ name: '', line: '' })
    expect(screen.getByText('Your shop')).toBeInTheDocument()
    rerender(
      <MitumbaThemeProvider>
        <ShopPreviewStrip {...props} name="Kamau Threads" />
      </MitumbaThemeProvider>,
    )
    expect(screen.getByText('Kamau Threads')).toBeInTheDocument()
  })

  it('draws the mark 44 px square with 13 px corners and 16 px initials, as in the design', () => {
    wrap()
    const style = getComputedStyle(screen.getByTestId('shop-preview-mark'))
    expect(style.width).toBe('44px')
    expect(style.height).toBe('44px')
    expect(style.borderRadius).toBe('13px')
    expect(style.fontSize).toBe('16px')
    expect(style.fontWeight).toBe('800')
  })

  it('draws the name at 15 px, weight 800, and keeps the line on one row with an ellipsis', () => {
    wrap()
    expect(getComputedStyle(screen.getByText('Kamau Threads')).fontSize).toBe('15px')
    expect(getComputedStyle(screen.getByText('Kamau Threads')).fontWeight).toBe('800')
    const line = getComputedStyle(screen.getByText('/s/kamau-threads · Menswear'))
    expect(line.whiteSpace).toBe('nowrap')
    expect(line.textOverflow).toBe('ellipsis')
  })

  it('has no focusable controls (display only)', () => {
    wrap()
    expect(screen.queryAllByRole('button')).toHaveLength(0)
    expect(screen.queryAllByRole('link')).toHaveLength(0)
  })

  it('accepts a logo as the mark', () => {
    wrap({ mark: <img src="/logo.png" alt="" /> })
    expect(screen.getByTestId('shop-preview-mark').querySelector('img')).not.toBeNull()
  })

  it('has no accessibility violations', async () => {
    const { container } = wrap()
    expect(await axe(container)).toHaveNoViolations()
  })
})