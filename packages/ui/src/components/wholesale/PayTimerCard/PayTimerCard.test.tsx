// @vitest-environment jsdom
/* eslint-disable react/jsx-props-no-spreading */
import '@testing-library/jest-dom/vitest'
import React from 'react'
import { act, cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { axe, toHaveNoViolations } from 'jest-axe'
import { MitumbaThemeProvider } from '../../../theme'
import { PayTimerCard } from '.'

expect.extend(toHaveNoViolations)
afterEach(() => { cleanup(); vi.useRealTimers() })
const labels = { remaining: 'Time left to pay', expired: 'This invoice expired', announce: (m: number) => `${m} minutes left to pay` }
const T0 = new Date('2027-01-02T10:00:00Z').getTime()
const iso = (ms: number) => new Date(T0 + ms).toISOString()
const show = (ms: number, extra = {}) => { let t = T0; const now = () => t; const r = render(<MitumbaThemeProvider><PayTimerCard expiresAt={iso(ms)} now={now} invoice={<p>Invoice INV-9</p>} action={<button type="button">Pay with mobile money</button>} onExpire={() => {}} labels={labels} {...extra} /></MitumbaThemeProvider>); return { ...r, advance: (d: number) => { t += d; act(() => { vi.advanceTimersByTime(d) }) } } }

describe('PayTimerCard', () => {
  it('counts down above the invoice and the action', () => {
    vi.useFakeTimers()
    const { advance } = show(15 * 60000)
    expect(screen.getByTestId('pay-countdown')).toHaveTextContent('15:00')
    expect(screen.getByText('Invoice INV-9')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Pay with mobile money' })).toBeInTheDocument()
    advance(5000)
    expect(screen.getByTestId('pay-countdown')).toHaveTextContent('14:55')
  })
  it('turns urgent under ten minutes', () => {
    vi.useFakeTimers()
    show(9 * 60000)
    expect(screen.getByTestId('pay-countdown').closest('section')).toHaveAttribute('data-state', 'urgent')
  })
  it('stays open above ten minutes', () => {
    vi.useFakeTimers()
    show(20 * 60000)
    expect(screen.getByTestId('pay-countdown').closest('section')).toHaveAttribute('data-state', 'open')
  })
  it('announces at ten, five and one minute only', () => {
    vi.useFakeTimers()
    const { advance } = show(11 * 60000)
    const live = () => screen.getAllByRole('status')[0]
    expect(live()).toHaveTextContent('')
    advance(61000)
    expect(live()).toHaveTextContent('10 minutes left to pay')
    advance(30000)
    expect(live()).toHaveTextContent('10 minutes left to pay')
    advance(5 * 60000)
    expect(live()).toHaveTextContent('5 minutes left to pay')
  })
  it('calls onExpire once and shows the expired state', () => {
    vi.useFakeTimers()
    const onExpire = vi.fn()
    const { advance } = show(3000, { onExpire, expiredContent: <p>The bales went back on sale.</p> })
    advance(4000); advance(4000)
    expect(onExpire).toHaveBeenCalledTimes(1)
    expect(screen.getByText('This invoice expired')).toBeInTheDocument()
    expect(screen.getByText('The bales went back on sale.')).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Pay with mobile money' })).toBeNull()
  })
  it('shows the expired state at once when the app says so', () => {
    vi.useFakeTimers()
    show(60000, { expired: true })
    expect(screen.getByText('This invoice expired')).toBeInTheDocument()
  })
  it('has no axe violations', async () => {
    const { container } = show(20 * 60000)
    expect(await axe(container)).toHaveNoViolations()
  })
})

describe('PayTimerCard marketplace look', () => {
  it('shows the minutes ring, title and hint, then the invoice and action', () => {
    const now = new Date('2027-01-02T10:00:00Z').getTime()
    render(<MitumbaThemeProvider><PayTimerCard look="marketplace" expiresAt={new Date(now + 24 * 60000).toISOString()} now={() => now} invoice={<p>Invoice</p>} action={<button type="button">Pay</button>} onExpire={() => {}} hint="Then back on sale." labels={{ remaining: 'r', expired: 'e', announce: (m) => `${m}`, title: (m) => `${m} minutes to pay` }} /></MitumbaThemeProvider>)
    expect(screen.getByTestId('pay-countdown')).toHaveTextContent('24 minutes to pay')
    expect(screen.getByText('Then back on sale.')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Pay' })).toBeInTheDocument()
  })
})
