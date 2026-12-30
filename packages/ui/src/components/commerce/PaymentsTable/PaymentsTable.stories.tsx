/* eslint-disable react/jsx-props-no-spreading */
import React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import { PaymentsTable } from './PaymentsTable'
import type { PaymentsTableProps } from './PaymentsTable.types'

const meta: Meta = { title: 'Commerce/PaymentsTable', tags: ['autodocs'], parameters: { layout: 'padded' } }
export default meta
type Story = StoryObj
const labels = { month: 'Month', number: 'Invoice', date: 'Date', shops: 'Shops', method: 'Paid with', amount: 'Amount', status: 'Status', receipt: 'Receipt', caption: 'Payments in the month' }
const rows = [
  { id: '1', numberLabel: 'INV-1042', dateLabel: '2 Jan', shops: 'Wanjiru Vintage', methodLabel: 'M-Pesa', amountLabel: 'KSh 2,400', status: 'paid' as const, statusLabel: 'Paid', receiptHref: '#' },
  { id: '2', numberLabel: 'INV-1043', dateLabel: '3 Jan', shops: 'Kilimani Closet', methodLabel: 'Card', amountLabel: '-KSh 600', status: 'refunded' as const, statusLabel: 'Refunded', receiptHref: '#' },
  { id: '3', numberLabel: 'INV-1044', dateLabel: '4 Jan', shops: 'Sample Shop', methodLabel: 'Card', amountLabel: 'KSh 900', status: 'failed' as const, statusLabel: 'Failed' },
  { id: '4', numberLabel: 'INV-1045', dateLabel: '5 Jan', shops: 'Achieng Thrift House', methodLabel: 'M-Pesa', amountLabel: 'KSh 1,100', status: 'pending' as const, statusLabel: 'Pending' },
]
const base: PaymentsTableProps = { months: [{ value: '2027-01', label: 'January 2027' }, { value: '2026-12', label: 'December 2026' }], month: '2027-01', onMonth: () => {}, totals: [{ label: 'Paid in KSh', value: 'KSh 3,500' }, { label: 'Paid in XT$', value: 'XT$ 38.4' }], rows, labels }
export const Table: Story = { render: () => <PaymentsTable {...base} presentation="table" /> }
export const EmptyMonth: Story = { render: () => <PaymentsTable {...base} rows={[]} totals={[]} emptyState={<p>No payments this month.</p>} /> }
export const Loading: Story = { render: () => <PaymentsTable {...base} loading /> }
export const PhoneList: Story = { render: () => <PaymentsTable {...base} presentation="list" />, parameters: { viewport: { defaultViewport: 'mobile1' } } }
