/* eslint-disable react/jsx-props-no-spreading */
import React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import Box from '@mui/material/Box'
import { AmountBreakdown } from './AmountBreakdown'
import type { AmountLine } from './AmountBreakdown.types'

const meta: Meta<typeof AmountBreakdown> = {
  title: 'Data/AmountBreakdown',
  component: AmountBreakdown,
  tags: ['autodocs'],
  decorators: [(S) => <Box sx={{ width: 380 }}><S /></Box>],
}
export default meta
type Story = StoryObj<typeof AmountBreakdown>

const sale: AmountLine[] = [
  { label: 'Item price', amount: 'KES 1,400' },
  { label: 'Mitumba commission (8%)', amount: 'KES 112', deduction: true },
  { label: 'VAT on commission', amount: 'KES 18', deduction: true },
]

export const Card: Story = {
  args: { lines: sale, totalLabel: 'You\u2019ll receive', total: 'KES 1,270', note: 'Held until the buyer\u2019s 48 hours end.' },
}

/** The order page: "You'll receive" with the payout account in the note. */
export const OrderPage: Story = {
  args: {
    lines: [...sale, { label: 'Deliver for me (rider)', amount: 'KES 150', deduction: true }],
    totalLabel: 'You\u2019ll receive',
    total: 'KES 1,120',
    note: 'Held by Mitumba, then paid to M-Pesa 0712 \u2022\u2022\u2022 448 after the buyer\u2019s 48 hours.',
  },
}

/** The payout drawer's settlement: rows and a ruled total. */
export const Bare: Story = {
  args: { look: 'bare', lines: sale, totalLabel: 'You received', total: 'KES 1,270' },
}

export const WithEstimate: Story = {
  args: { ...Card.args, estimate: true, note: 'The total is final when the buyer\u2019s 48 hours end.' },
}

export const BareWithEstimateAndNote: Story = {
  args: { look: 'bare', lines: sale, totalLabel: 'You\u2019ll receive', total: 'KES 1,270', estimate: true, note: 'Final when the buyer\u2019s 48 hours end.' },
}
