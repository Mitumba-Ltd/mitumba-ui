import React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import Box from '@mui/material/Box'
import { BlockerList } from './BlockerList'

const meta: Meta<typeof BlockerList> = {
  title: 'Feedback/BlockerList',
  component: BlockerList,
  tags: ['autodocs'],
  decorators: [(S) => <Box sx={{ width: 440, p: 2 }}><S /></Box>],
}
export default meta
type Story = StoryObj<typeof BlockerList>

const blockers = [
  { id: 'orders', icon: 'receipt_long', title: '5 orders in progress', hint: 'Finish or cancel them first.', href: '#orders' },
  { id: 'payout', icon: 'payments', title: 'KES 14,957 still to be paid out', hint: 'Wait for the last payout.', href: '#payouts' },
  { id: 'dispute', icon: 'gavel', title: '1 open dispute', hint: 'A decision is due Friday.' },
]

/** Inline on a page: the blocked close section. */
export const Default: Story = { args: { heading: 'Before you can close it', blockers } }

export const WithoutHeading: Story = { args: { blockers } }

export const NoLinks: Story = { args: { heading: 'Before you can continue', blockers: blockers.map(({ href, ...rest }) => rest) } }