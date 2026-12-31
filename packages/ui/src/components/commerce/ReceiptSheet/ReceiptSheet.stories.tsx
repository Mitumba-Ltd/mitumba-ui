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

const chosen: ReceiptSheetProps = {
  ...base, number: 'INV-48217', dateLabel: 'Mon 28 Dec', subtitle: 'Order #A41F7C02 · Invoice INV-48217', paidLines: ['Paid Mon 28 Dec, 15:21', 'M-Pesa SLK4X9Q2R1'],
  shops: [{ name: 'Wanjiru Vintage', items: [{ title: 'Rust wrap dress', quantity: 1, priceLabel: 'KSh 1,400', imageUrl: 'https://placehold.co/112x112/EAF5EC/2C7A3E?text=Dress', detail: 'Size M · Good · sold by Wanjiru Vintage' }] }],
  rows: [{ label: 'Item', value: 'KSh 1,400' }, { label: 'Delivery · pickup point', value: 'KSh 120' }, { label: 'Buyer protection fee (BPF)', value: 'KSh 70' }],
  totalLabel: 'KSh 1,590', note: 'Sold to Amina Njoroge, 14 Argwings Kodhek Road, Kilimani, Nairobi. Mitumba Ltd collects payment for the shop and keeps it until you confirm delivery. Prices in KSh (sample).',
  actions: [{ id: 'sh', label: 'Share', icon: 'share', onClick: () => {} }, { id: 'dl', label: 'Download PDF', icon: 'download', onClick: () => {}, primary: true }],
  labels: { ...base.labels, total: 'Total paid' },
}
/** The chosen `nr-receipt` option B (A sheet): a side sheet at 1280, a bottom sheet at 375. */
export const ChosenSheet: Story = { render: () => <div style={{ minHeight: 800 }}><ReceiptSheet {...chosen} /></div> }
