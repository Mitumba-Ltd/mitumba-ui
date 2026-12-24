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

// ---------------------------------------------------------------- photo mark, strip and card
const PHOTO =
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='56' height='56'><rect width='56' height='56' fill='%23557a95'/><rect x='14' y='10' width='28' height='38' rx='6' fill='%23a3c4dc'/></svg>"
const next: SummaryRow = { id: 'next', photo: { src: PHOTO, size: 44 }, title: 'Adding to your cart next', line: 'Blue denim jacket, size M - 1,800' }
const item: SummaryRow = { id: 'item', photo: { src: PHOTO, size: 56 }, title: 'Blue denim jacket', line: 'Size M - Delivered by a rider' }

export const PhotoStrip: Story = { args: { appearance: 'strip', rows: [next], 'aria-label': 'Next item' } }
export const PhotoCard: Story = { args: { appearance: 'card', rows: [item], 'aria-label': 'Saved item' } }
export const PhotoFallback: Story = {
  args: { appearance: 'strip', rows: [{ ...next, photo: { src: null, size: 44, fallbackIcon: 'checkroom' } }], 'aria-label': 'Next item' },
}
export const PhotoBrokenSrc: Story = {
  args: { appearance: 'card', rows: [{ ...item, photo: { src: 'https://invalid.example/none.jpg', size: 56 } }], 'aria-label': 'Saved item' },
}
export const PhotoWithEdit: Story = { args: { rows: [{ ...item, onEdit: noop }], editLabel: 'Edit', 'aria-label': 'Saved item' } }
export const PhotoNoEdit: Story = { args: { rows: [item], 'aria-label': 'Saved item' } }
export const PhotoLongLine: Story = {
  args: { appearance: 'strip', rows: [{ ...next, line: 'Blue denim jacket with silver buttons and a corduroy collar, size M - 1,800' }], 'aria-label': 'Next item' },
}

/** The chosen delivery step: the "Adding to your cart next" strip (laptop and phone). */
export const ChosenDeliverStrip: Story = { args: { appearance: 'strip', rows: [next], 'aria-label': 'Next item' } }
/** The chosen delivery step, done: the saved item card. */
export const ChosenDeliverDoneCard: Story = { args: { appearance: 'card', rows: [item], 'aria-label': 'Saved item' } }
