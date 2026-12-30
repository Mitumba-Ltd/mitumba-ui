// @vitest-environment jsdom
/* eslint-disable react/jsx-props-no-spreading */
import '@testing-library/jest-dom/vitest'
import React from 'react'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { axe, toHaveNoViolations } from 'jest-axe'
import { MitumbaThemeProvider } from '../../../theme'
import { CheckoutResult } from '.'
import type { CheckoutResultProps } from '.'

expect.extend(toHaveNoViolations)
afterEach(cleanup)
const show = (props: CheckoutResultProps) => render(<MitumbaThemeProvider><CheckoutResult {...props} /></MitumbaThemeProvider>)

describe('CheckoutResult', () => {
  it('is paid: a status with one h1, the amount, one order per shop as a link, and the actions', () => {
    show({ kind: 'paid', title: 'Payment received', amountLabel: 'KSh 4,150', ordersLabel: 'Your orders', orders: [{ shopName: 'Wanjiru Vintage', orderNumber: '#1042', href: '/orders/1042' }, { shopName: 'Kilimani Closet', orderNumber: '#1043', href: '/orders/1043' }], nextStep: <p>Each shop will pack your order.</p>, primary: { label: 'See my orders', href: '/orders' }, secondary: { label: 'Keep browsing', href: '/' } })
    expect(screen.getByRole('status')).toHaveAttribute('data-kind', 'paid')
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
    expect(screen.getByText('KSh 4,150')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /Wanjiru Vintage/ })).toHaveAttribute('href', '/orders/1042')
    expect(screen.getByRole('link', { name: /Kilimani Closet/ })).toHaveAttribute('href', '/orders/1043')
    expect(screen.getByText('Each shop will pack your order.')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'See my orders' })).toHaveAttribute('href', '/orders')
  })

  it('is an invoice with a Pay button', () => {
    const onClick = vi.fn()
    show({ kind: 'invoice', title: 'Invoice', amountLabel: 'KSh 4,150', primary: { label: 'Pay now', onClick } })
    fireEvent.click(screen.getByRole('button', { name: 'Pay now' }))
    expect(onClick).toHaveBeenCalled()
    expect(screen.getByRole('status')).toHaveAttribute('data-kind', 'invoice')
  })

  it('is expired with the time, and the time only shows when expired', () => {
    show({ kind: 'expired', title: 'This checkout expired', expiredAtLabel: 'Expired at 14:20', primary: { label: 'Back to cart', href: '/cart' } })
    expect(screen.getByText('Expired at 14:20')).toBeInTheDocument()
    cleanup()
    show({ kind: 'cancelled', title: 'Checkout cancelled', expiredAtLabel: 'Expired at 14:20' })
    expect(screen.queryByText('Expired at 14:20')).toBeNull()
    expect(screen.getByRole('status')).toHaveAttribute('data-kind', 'cancelled')
  })

  it.each(['paid', 'invoice', 'expired', 'cancelled'] as const)('has no axe violations as %s', async (kind) => {
    const { container } = show({ kind, title: 'Title', text: 'Some text', orders: [{ shopName: 'Shop', orderNumber: '#1', href: '/o' }], primary: { label: 'Go', href: '/' }, secondary: { label: 'Other', onClick: () => {} } })
    expect(await axe(container)).toHaveNoViolations()
  })
})
