// @vitest-environment jsdom
/* eslint-disable react/jsx-props-no-spreading */
import '@testing-library/jest-dom/vitest'
import React from 'react'
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { axe, toHaveNoViolations } from 'jest-axe'
import { MitumbaThemeProvider } from '../../../theme'
import { ReceiptSheet } from '.'
import type { ReceiptSheetProps } from '.'

expect.extend(toHaveNoViolations)
afterEach(() => { cleanup(); vi.unstubAllGlobals() })
const download = vi.fn(); const share = vi.fn()
const props: ReceiptSheetProps = {
  open: true, onClose: () => {}, title: 'Receipt', number: 'R-1042', dateLabel: '2 January 2027',
  shops: [{ name: 'Wanjiru Vintage', items: [{ title: 'Rust wrap dress', quantity: 1, priceLabel: 'KSh 2,400' }], deliveryLabel: 'Collected at Westlands Locker' }],
  rows: [{ label: 'Delivery', value: 'KSh 100' }, { label: 'Refunded', value: '-KSh 100' }], totalLabel: 'KSh 2,400', paidWith: 'M-Pesa ending 0412',
  actions: [{ id: 'dl', label: 'Download', icon: 'download', onClick: download }, { id: 'sh', label: 'Share', icon: 'share', onClick: share }],
  labels: { close: 'Close', total: 'Total', paidWith: 'Paid with', loading: 'Loading the receipt' },
}
const show = (extra: Partial<ReceiptSheetProps> = {}) => render(<MitumbaThemeProvider><ReceiptSheet {...props} {...extra} /></MitumbaThemeProvider>)

describe('ReceiptSheet', () => {
  it('is a labelled dialog with the items, a description list of totals and how it was paid', () => {
    show()
    const dialog = screen.getByRole('dialog', { name: 'Receipt' })
    expect(within(dialog).getByText('R-1042 · 2 January 2027')).toBeInTheDocument()
    expect(within(dialog).getByText(/Rust wrap dress/)).toBeInTheDocument()
    expect(within(dialog).getByText('Refunded').tagName).toBe('DT')
    expect(within(dialog).getByText('KSh 2,400', { selector: 'dd' })).toBeInTheDocument()
    expect(within(dialog).getByText('M-Pesa ending 0412')).toBeInTheDocument()
  })

  it('runs the Download and Share actions', () => {
    show()
    fireEvent.click(screen.getByRole('button', { name: 'Download' }))
    fireEvent.click(screen.getByRole('button', { name: 'Share' }))
    expect(download).toHaveBeenCalled(); expect(share).toHaveBeenCalled()
  })

  it('closes with Escape and the close button', () => {
    const onClose = vi.fn()
    show({ onClose })
    fireEvent.keyDown(screen.getByRole('dialog'), { key: 'Escape' })
    fireEvent.click(screen.getByRole('button', { name: 'Close' }))
    expect(onClose).toHaveBeenCalledTimes(2)
  })

  it('shows a loading state with no rows', () => {
    show({ loading: true })
    expect(screen.getByTestId('receipt-skeleton')).toBeInTheDocument()
    expect(screen.queryByText('Refunded')).toBeNull()
  })

  it('is a bottom sheet on a phone', () => {
    vi.stubGlobal('matchMedia', (query: string) => ({ matches: query.includes('max-width'), media: query, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {} }))
    show()
    expect(screen.getByRole('dialog')).toHaveClass('MuiDrawer-paperAnchorBottom')
  })

  it('draws only the body, with no actions or close button, when printable', () => {
    show({ printable: true })
    expect(screen.queryByRole('dialog')).toBeNull()
    expect(screen.getByRole('heading', { level: 1, name: 'Receipt' })).toBeInTheDocument()
    expect(screen.queryByRole('button')).toBeNull()
  })

  it('has no axe violations', async () => {
    show()
    expect(await axe(screen.getByRole('dialog'))).toHaveNoViolations()
  })
})
