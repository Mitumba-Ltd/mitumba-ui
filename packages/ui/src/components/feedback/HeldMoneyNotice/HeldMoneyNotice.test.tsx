// @vitest-environment jsdom
/* eslint-disable react/jsx-props-no-spreading */
import '@testing-library/jest-dom/vitest'
import React from 'react'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { axe, toHaveNoViolations } from 'jest-axe'
import { tokens } from '@mitumba/tokens'
import { MitumbaThemeProvider } from '../../../theme'
import { MitumbaFormatProvider } from '../../../format/provider'
import { HeldMoneyNotice } from './HeldMoneyNotice'
import type { HeldMoneyNoticeProps } from './HeldMoneyNotice.types'

expect.extend(toHaveNoViolations)
afterEach(() => cleanup())

const props: HeldMoneyNoticeProps = {
  amount: 4250,
  heading: '{amount} is waiting. Verify your identity to get paid.',
  description: 'Your money is held safely until then, never lost. It takes about 2 minutes.',
  actionLabel: 'Verify my identity',
  onAction: () => {},
}
const wrap = (over: Partial<HeldMoneyNoticeProps> = {}, money?: { currencyCode: string; locale: string }) =>
  render(
    <MitumbaThemeProvider>
      <MitumbaFormatProvider money={money}>
        <HeldMoneyNotice {...props} {...over} />
      </MitumbaFormatProvider>
    </MitumbaThemeProvider>,
  )

describe('HeldMoneyNotice', () => {
  it('is a status region that reads the whole sentence, amount included', () => {
    wrap()
    const status = screen.getByRole('status')
    expect(status).toHaveTextContent(/KES\s4,250 is waiting\. Verify your identity to get paid\./)
    expect(status).toHaveTextContent('Your money is held safely until then, never lost. It takes about 2 minutes.')
  })

  it('draws the amount bold, in the money format of the provider', () => {
    wrap({}, { currencyCode: 'TZS', locale: 'en-TZ' })
    const amount = screen.getByText(/TZS\s4,250/)
    expect(amount.tagName).toBe('B')
    expect(screen.queryByText(/KES/)).toBeNull()
  })

  it('shows the heading as given when it has no marker', () => {
    wrap({ heading: 'Money is waiting.' })
    expect(screen.getByText('Money is waiting.')).toBeInTheDocument()
    expect(screen.queryByText(/4,250/)).toBeNull()
  })

  it('uses the warning card look', () => {
    wrap()
    const status = screen.getByRole('status')
    expect(status).toHaveStyle({
      backgroundColor: tokens.colors.warningLight,
      borderRadius: `${tokens.radius.card}px`,
      padding: `${tokens.spacing.lg}px ${tokens.spacing.lgPlus}px`,
      gap: `${tokens.spacing.basePlus}px`,
    })
    expect(status).toHaveStyle({ display: 'flex' })
    expect(screen.getByText('account_balance_wallet')).toHaveAttribute('aria-hidden', 'true')
  })

  it('stacks the notice with compact', () => {
    wrap({ compact: true })
    expect(screen.getByRole('status')).toHaveStyle({ display: 'grid' })
  })

  it('keeps the laptop layout with compact set to false', () => {
    wrap({ compact: false })
    expect(screen.getByRole('status')).toHaveStyle({ display: 'flex' })
  })

  it('calls onAction when the button is pressed, and the button is a native, focusable button', () => {
    const onAction = vi.fn()
    wrap({ onAction })
    const button = screen.getByRole('button', { name: 'Verify my identity' })
    expect(button.tagName).toBe('BUTTON')
    expect(button).toHaveAttribute('type', 'button')
    button.focus()
    expect(button).toHaveFocus()
    fireEvent.click(button)
    expect(onAction).toHaveBeenCalledTimes(1)
  })
  it('has no dismiss control', () => {
    wrap()
    expect(screen.getAllByRole('button')).toHaveLength(1)
  })

  it('has no accessibility violations', async () => {
    const { container } = wrap()
    expect(await axe(container)).toHaveNoViolations()
  })
})
