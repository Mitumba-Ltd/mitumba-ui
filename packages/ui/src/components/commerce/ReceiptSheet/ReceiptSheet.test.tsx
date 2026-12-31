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

  it('draws the chosen sheet: body heading with the paid lines, a photo row, a note and a filled primary action', () => {
    show({
      subtitle: 'Order #A41F7C02 · Invoice INV-48217', paidLines: ['Paid Mon 28 Dec, 15:21', 'M-Pesa SLK4X9Q2R1'], note: 'Sold to a buyer.',
      shops: [{ name: 'Wanjiru Vintage', items: [{ title: 'Rust wrap dress', quantity: 1, priceLabel: 'KSh 1,400', imageUrl: 'x.png', detail: 'Size M · Good · sold by Wanjiru Vintage' }] }],
      actions: [{ id: 'sh', label: 'Share', icon: 'share', onClick: share }, { id: 'dl', label: 'Download PDF', icon: 'download', onClick: download, primary: true }],
    })
    const dialog = screen.getByRole('dialog', { name: 'Receipt' })
    expect(within(dialog).getByText('Order #A41F7C02 · Invoice INV-48217')).toBeInTheDocument()
    expect(within(dialog).getByText('M-Pesa SLK4X9Q2R1')).toBeInTheDocument()
    expect(within(dialog).queryByText('Paid with')).toBeNull()
    expect(within(dialog).getByText('Rust wrap dress')).toBeInTheDocument()
    expect(within(dialog).getByText('Size M · Good · sold by Wanjiru Vintage')).toBeInTheDocument()
    expect(within(dialog).queryByRole('heading', { name: 'Wanjiru Vintage' })).toBeNull()
    expect(within(dialog).getByText('Sold to a buyer.')).toBeInTheDocument()
    const buttons = within(dialog).getAllByRole('button').filter((b) => b.textContent !== 'close')
    expect(buttons.map((b) => b.textContent)).toEqual(expect.arrayContaining(['shareShare', 'downloadDownload PDF']))
  })

  it('names each shop when there are several', () => {
    show({ shops: [{ name: 'Shop A', items: [{ title: 'A', quantity: 1, priceLabel: '1' }] }, { name: 'Shop B', items: [{ title: 'B', quantity: 2, priceLabel: '2' }] }] })
    expect(screen.getByRole('heading', { name: 'Shop A' })).toBeInTheDocument()
    expect(screen.getByText('B × 2')).toBeInTheDocument()
  })
})
