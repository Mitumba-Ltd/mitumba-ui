/* eslint-disable react/jsx-props-no-spreading */
import React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import { ReceiptSheet } from './ReceiptSheet'
import type { ReceiptSheetProps } from './ReceiptSheet.types'

const meta: Meta = { title: 'Commerce/ReceiptSheet', tags: ['autodocs'], parameters: { layout: 'fullscreen' } }
export default meta
type Story = StoryObj
const base: ReceiptSheetProps = {
  open: true, onClose: () => {}, title: 'Receipt', number: 'R-1042', dateLabel: '2 January 2027',
  shops: [{ name: 'Wanjiru Vintage', items: [{ title: 'Rust wrap dress', quantity: 1, priceLabel: 'KSh 2,400' }, { title: 'Silk scarf', quantity: 1, priceLabel: 'KSh 600' }], deliveryLabel: 'Collected at Westlands Locker' }],
  rows: [{ label: 'Items', value: 'KSh 3,000' }, { label: 'Delivery', value: 'KSh 100' }], totalLabel: 'KSh 3,100', paidWith: 'M-Pesa ending 0412',
  actions: [{ id: 'dl', label: 'Download', icon: 'download', onClick: () => {} }, { id: 'sh', label: 'Share', icon: 'share', onClick: () => {} }],
  labels: { close: 'Close', total: 'Total', paidWith: 'Paid with', loading: 'Loading the receipt' },
}
export const Open: Story = { render: () => <div style={{ minHeight: 700 }}><ReceiptSheet {...base} /></div> }
export const Loading: Story = { render: () => <div style={{ minHeight: 700 }}><ReceiptSheet {...base} loading /></div> }
export const WithRefundedLine: Story = { render: () => <div style={{ minHeight: 700 }}><ReceiptSheet {...base} rows={[...base.rows, { label: 'Refunded', value: '-KSh 600' }]} /></div> }
/** The printable page body: no sheet, no actions. */
export const Printable: Story = { render: () => <div style={{ maxWidth: 560, padding: 24 }}><ReceiptSheet {...base} printable /></div> }
export const PhoneBottomSheet: Story = { render: () => <div style={{ minHeight: 700 }}><ReceiptSheet {...base} /></div>, parameters: { viewport: { defaultViewport: 'mobile1' } } }
