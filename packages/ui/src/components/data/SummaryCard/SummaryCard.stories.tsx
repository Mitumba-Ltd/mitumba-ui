import React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import Box from '@mui/material/Box'
import { SummaryCard, SummaryMark } from './SummaryCard'
import type { SummaryRow } from './SummaryCard.types'

const meta: Meta<typeof SummaryCard> = {
  title: 'Data/SummaryCard',
  component: SummaryCard,
  tags: ['autodocs'],
  decorators: [(S) => <Box sx={{ width: 460 }}><S /></Box>],
}
export default meta
type Story = StoryObj<typeof SummaryCard>

const noop = () => {}
const rows = (edit: boolean): SummaryRow[] => [
  {
    id: 'shop',
    leading: <SummaryMark initials="MN" />,
    title: 'Mama Njeri Fashions',
    line: 'go.example.com/s/mama-njeri-fashions · Women’s dresses',
    onEdit: edit ? noop : undefined,
  },
  { id: 'you', leading: 'person', title: 'Njeri Wanjiru · 07•• ••• 678 · Nairobi', onEdit: edit ? noop : undefined },
]

export const WithEdit: Story = { args: { rows: rows(true), editLabel: 'Edit', 'aria-label': 'Your details' } }
export const WithoutEdit: Story = { args: { rows: rows(false), 'aria-label': 'Your details' } }
export const MarkRowOnly: Story = { args: { rows: rows(true).slice(0, 1), editLabel: 'Edit' } }
export const IconRowOnly: Story = { args: { rows: rows(true).slice(1), editLabel: 'Edit' } }
export const LongLine: Story = {
  args: {
    rows: [{ ...rows(true)[0], line: 'go.example.com/s/mama-njeri-fashions-and-second-hand-clothes · Women’s dresses and skirts' }],
    editLabel: 'Edit',
  },
}

/** The chosen "Check and open" step: the summary with Edit on each row. */
export const ChosenCheckAndOpen: Story = { args: { rows: rows(true), editLabel: 'Edit', 'aria-label': 'Your shop and your details' } }
