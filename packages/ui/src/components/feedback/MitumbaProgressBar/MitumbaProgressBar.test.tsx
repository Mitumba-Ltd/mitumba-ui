// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest'
import React from 'react'
import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { axe, toHaveNoViolations } from 'jest-axe'
import { MitumbaThemeProvider } from '../../../theme'
import { MitumbaProgressBar } from './MitumbaProgressBar'
import type { MitumbaProgressBarProps } from './MitumbaProgressBar.types'

expect.extend(toHaveNoViolations)
afterEach(() => cleanup())

const renderBar = (props: Partial<MitumbaProgressBarProps> = {}) =>
  render(
    <MitumbaThemeProvider>
      {/* eslint-disable-next-line react/jsx-props-no-spreading */}
      <MitumbaProgressBar value={33} label="Step 2 of 3: Your shop" {...props} />
    </MitumbaThemeProvider>,
  )

describe('MitumbaProgressBar', () => {
  it('is a progressbar named by its label with min, max and now', () => {
    renderBar()
    const bar = screen.getByRole('progressbar', { name: 'Step 2 of 3: Your shop' })
    expect(bar).toHaveAttribute('aria-valuemin', '0')
    expect(bar).toHaveAttribute('aria-valuemax', '100')
    expect(bar).toHaveAttribute('aria-valuenow', '33')
  })

  it('shows "<value>%" by default and hides it with showValue={false}', () => {
    const { unmount } = renderBar()
    expect(screen.getByText('33%')).toBeInTheDocument()
    unmount()
    renderBar({ showValue: false })
    expect(screen.queryByText('33%')).not.toBeInTheDocument()
  })

  it.each([[-20, 0], [0, 0], [100, 100], [140, 100]])('clamps %i to %i', (value, expected) => {
    renderBar({ value })
    expect(screen.getByRole('progressbar')).toHaveAttribute('aria-valuenow', String(expected))
    expect(getComputedStyle(screen.getByTestId('progress-fill')).width).toBe(`${expected}%`)
  })

  it('uses aria-label when given', () => {
    renderBar({ 'aria-label': 'Draft progress' })
    expect(screen.getByRole('progressbar', { name: 'Draft progress' })).toBeInTheDocument()
  })

  it('is not focusable', () => {
    renderBar()
    expect(screen.getByRole('progressbar')).not.toHaveAttribute('tabindex')
  })

  it('has no axe violations', async () => {
    const { container } = renderBar()
    expect(await axe(container)).toHaveNoViolations()
  })

  it('segments: a progressbar of n segments with the first `value` filled and optional step labels', () => {
    render(<MitumbaThemeProvider><MitumbaProgressBar label="Order progress" value={2} segments={5} segmentLabels={['Paid', 'Packed', 'On its way', 'Arrived', 'Confirmed']} /></MitumbaThemeProvider>)
    const bar = screen.getByRole('progressbar', { name: 'Order progress' })
    expect(bar).toHaveAttribute('aria-valuemax', '5')
    expect(bar).toHaveAttribute('aria-valuenow', '2')
    expect(bar).toHaveAttribute('aria-valuetext', 'Packed')
    expect(screen.getAllByTestId('progress-segment').filter((s) => s.hasAttribute('data-filled'))).toHaveLength(2)
    expect(screen.getByText('On its way')).toBeInTheDocument()
    expect(screen.queryByText('2%')).toBeNull()
  })
})
