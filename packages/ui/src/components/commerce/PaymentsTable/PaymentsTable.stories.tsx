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
export const Table: Story = { render: () => <PaymentsTable {...base} presentation="table" columns={['number', 'date', 'shops', 'method', 'amount', 'status', 'receipt']} /> }
export const EmptyMonth: Story = { render: () => <PaymentsTable {...base} rows={[]} totals={[]} emptyState={<p>No payments this month.</p>} /> }
export const Loading: Story = { render: () => <PaymentsTable {...base} loading /> }
export const PhoneList: Story = { render: () => <PaymentsTable {...base} presentation="list" />, parameters: { viewport: { defaultViewport: 'mobile1' } } }

const chosenRows = [
  { id: 'a', dateLabel: 'Mon 28 Dec', numberLabel: 'INV-48217', methodLabel: 'M-Pesa SLK4X9Q2R1', amountLabel: 'KSh 4,410', shops: 'Wanjiru Vintage, Achieng Thrift House', detail: '2 orders · Wanjiru Vintage, Achieng Thrift House', status: 'paid' as const, statusLabel: 'Paid' },
  { id: 'b', dateLabel: 'Sat 19 Dec', numberLabel: 'INV-47602', methodLabel: 'M-Pesa SLH1B7T0Q4', amountLabel: 'KSh 2,140', shops: 'Kilimani Closet', detail: '1 order · Kilimani Closet', status: 'paid' as const, statusLabel: 'Paid' },
  { id: 'c', dateLabel: 'Sun 27 Dec', numberLabel: 'INV-48105', methodLabel: 'M-Pesa SLJ3K2P8W6', amountLabel: 'KSh 855', shops: 'Kilimani Closet', detail: '1 order · Kilimani Closet · refunded in full', status: 'paid' as const, statusLabel: 'Paid' },
  { id: 'd', dateLabel: 'Tue 8 Dec', numberLabel: 'INV-46218', methodLabel: 'Card ····4821', methodIcon: 'credit_card', amountLabel: 'KSh 1,275', shops: 'Kilimani Closet', detail: '1 order · Kilimani Closet', status: 'paid' as const, statusLabel: 'Paid' },
]
const chosen: PaymentsTableProps = { ...base, months: [{ value: '2026-12', label: 'December 2026' }, { value: '2026-11', label: 'November' }, { value: 'earlier', label: 'Earlier' }], month: '2026-12', totals: [{ label: 'Spent in December:', value: 'KSh 8,680' }, { label: 'refunded', value: 'KSh 855' }], rows: chosenRows }
/** The chosen `nr-payments` option B (Table by month) at 1280; at 375 the list of option A that B uses on a phone. */
export const TableByMonth: Story = { parameters: { layout: 'fullscreen' }, render: () => <div style={{ maxWidth: 1000, margin: '0 auto', padding: 16 }}><PaymentsTable {...chosen} /></div> }
