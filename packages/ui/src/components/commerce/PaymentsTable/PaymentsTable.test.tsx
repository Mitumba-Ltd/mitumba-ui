// @vitest-environment jsdom
/* eslint-disable react/jsx-props-no-spreading */
import '@testing-library/jest-dom/vitest'
import React from 'react'
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { axe, toHaveNoViolations } from 'jest-axe'
import { MitumbaThemeProvider } from '../../../theme'
import { PaymentsTable } from '.'
import type { PaymentsTableProps } from '.'

expect.extend(toHaveNoViolations)
afterEach(cleanup)
const labels = { month: 'Month', number: 'Invoice', date: 'Date', shops: 'Shops', method: 'Paid with', amount: 'Amount', status: 'Status', receipt: 'Receipt', caption: 'Payments in the month' }
const rows = [
  { id: '1', numberLabel: 'INV-1042', dateLabel: '2 Jan', shops: 'Wanjiru Vintage', methodLabel: 'M-Pesa', amountLabel: 'KSh 2,400', status: 'paid' as const, statusLabel: 'Paid', receiptHref: '/orders/1042/receipt' },
  { id: '2', numberLabel: 'INV-1043', dateLabel: '3 Jan', shops: 'Kilimani Closet', methodLabel: 'Card', amountLabel: '-KSh 600', status: 'refunded' as const, statusLabel: 'Refunded' },
  { id: '3', numberLabel: 'INV-1044', dateLabel: '4 Jan', shops: 'Sample Shop', methodLabel: 'Card', amountLabel: 'KSh 900', status: 'failed' as const, statusLabel: 'Failed' },
]
const props: PaymentsTableProps = { months: [{ value: '2027-01', label: 'January 2027' }, { value: '2026-12', label: 'December 2026' }], month: '2027-01', onMonth: () => {}, totals: [{ label: 'Paid in KSh', value: 'KSh 3,300' }, { label: 'Paid in XT$', value: 'XT$ 38.4' }], rows, presentation: 'table', labels }
const all = ['number', 'date', 'shops', 'method', 'amount', 'status', 'receipt'] as const
const show = (extra: Partial<PaymentsTableProps> = {}) => render(<MitumbaThemeProvider><PaymentsTable {...props} columns={[...all]} {...extra} /></MitumbaThemeProvider>)

describe('PaymentsTable', () => {
  it('is a real table with a caption, column headers and the invoice as the row header', () => {
    show()
    const table = screen.getByRole('table', { name: 'Payments in the month' })
    expect(within(table).getAllByRole('columnheader').length).toBeGreaterThanOrEqual(6)
    expect(within(table).getByRole('rowheader', { name: 'INV-1042' })).toBeInTheDocument()
    expect(within(table).getByRole('link', { name: 'Receipt: INV-1042' })).toHaveAttribute('href', '/orders/1042/receipt')
  })
  it('shows the status in words for paid, refunded and failed rows', () => {
    show()
    expect(screen.getByText('Refunded')).toHaveAttribute('data-status', 'refunded')
    expect(screen.getByText('Failed')).toHaveAttribute('data-status', 'failed')
  })
  it('shows one total per currency and never a sum', () => {
    show()
    expect(screen.getByText('KSh 3,300')).toBeInTheDocument()
    expect(screen.getByText('XT$ 38.4')).toBeInTheDocument()
    expect(screen.getAllByRole('term')).toHaveLength(2)
  })
  it('reports a month change', () => {
    const onMonth = vi.fn()
    show({ onMonth })
    expect(screen.getByRole('button', { name: 'January 2027' })).toHaveAttribute('aria-pressed', 'true')
    fireEvent.click(screen.getByRole('button', { name: 'December 2026' }))
    expect(onMonth).toHaveBeenCalledWith('2026-12')
  })
  it('is a list with the same names on a phone', () => {
    show({ presentation: 'list' })
    expect(screen.queryByRole('table')).toBeNull()
    const list = screen.getByRole('list', { name: 'Payments in the month' })
    expect(within(list).getAllByRole('listitem')).toHaveLength(3)
    expect(within(list).getByRole('link', { name: 'Receipt: INV-1042' })).toHaveAttribute('href', '/orders/1042/receipt')
    expect(screen.queryByRole('group', { name: 'Month' })).toBeNull()
  })
  it('shows the empty state for an empty month and a skeleton while loading', () => {
    show({ rows: [], emptyState: <p>No payments this month.</p> })
    expect(screen.getByText('No payments this month.')).toBeInTheDocument()
    cleanup()
    show({ loading: true })
    expect(screen.getByTestId('payments-skeleton')).toBeInTheDocument()
  })
  it('has no axe violations as a table and as a list', async () => {
    const a = show()
    expect(await axe(a.container)).toHaveNoViolations()
    cleanup()
    const b = show({ presentation: 'list' })
    expect(await axe(b.container)).toHaveNoViolations()
  })
  it('draws the chosen columns by default: date, invoice, paid with, amount', () => {
    render(<MitumbaThemeProvider><PaymentsTable {...props} /></MitumbaThemeProvider>)
    const headers = screen.getAllByRole('columnheader').map((h) => h.textContent)
    expect(headers).toEqual(['Date', 'Invoice', 'Paid with', 'Amount'])
    expect(screen.queryByText('Wanjiru Vintage')).toBeNull()
  })
  it('keeps the month chips in the list only when asked', () => {
    show({ presentation: 'list', filterInList: true })
    expect(screen.getByRole('group', { name: 'Month' })).toBeInTheDocument()
  })
})
