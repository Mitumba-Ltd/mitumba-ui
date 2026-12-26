/* eslint-disable react/jsx-props-no-spreading, react/function-component-definition */
import React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import { JourneyTimeline } from './JourneyTimeline'
import type { JourneyStep } from './JourneyTimeline.types'

const meta: Meta<typeof JourneyTimeline> = {
  title: 'Feedback/JourneyTimeline',
  component: JourneyTimeline,
  tags: ['autodocs'],
  decorators: [(S) => <Box sx={{ width: 560, p: 2 }}><S /></Box>],
}
export default meta
type Story = StoryObj<typeof JourneyTimeline>

const { colors, radius, shadows } = tokens

/** A stand-in for the card an app puts in the open slot. */
const Slot = ({ title }: { title: string }) => (
  <Box sx={{ p: '20px 22px', borderRadius: `${radius.card}px`, bgcolor: colors.white, border: `1px solid ${colors.divider}`, boxShadow: shadows.currentStep, fontFamily: tokens.typography.fontFamilies.body }}>
    <Box sx={{ fontFamily: tokens.typography.fontFamilies.heading, fontSize: 19, fontWeight: 800, lineHeight: 1.2 }}>{title}</Box>
    <Box sx={{ mt: '12px', fontSize: 13, color: colors.textSecondary }}>Confirm the piece is still available. The buyer has paid and the money is held.</Box>
  </Box>
)

const ORDER: Omit<JourneyStep, 'status' | 'time' | 'content'>[] = [
  { id: 'paid', label: 'Paid' },
  { id: 'confirmed', label: 'Seller confirms' },
  { id: 'ready', label: 'Parcel is ready' },
  { id: 'handover', label: 'Handed to the courier' },
  { id: 'delivered', label: 'Delivered' },
  { id: 'released', label: 'Money released' },
]
const TIMES = ['Today, 11:42 \u00b7 M-Pesa', 'Today, 11:58', 'Today, 14:20', 'Mon 14 Dec, 09:30', 'Mon 14 Dec, 15:10', '']

/** The order's journey with `current` at the given index. */
const order = (current: number, slot?: React.ReactNode): JourneyStep[] =>
  ORDER.map((s, i) => {
    let status: JourneyStep['status'] = 'todo'
    if (i < current) status = 'done'
    else if (i === current) status = 'current'
    return { ...s, status, time: i < current ? TIMES[i] : undefined, content: i === current ? slot : undefined }
  })

export const Default: Story = { args: { label: 'Order journey', steps: order(2) } }

export const CurrentWithSlot: Story = {
  args: { label: 'Order journey', steps: order(1, <Slot title={'Confirm it\u2019s available'} />) },
}

/** The confirm page: one step done, the open card under the current one. */
export const ConfirmPage: Story = {
  args: { label: 'Order journey', steps: order(1, <Slot title={'Confirm it\u2019s available'} />) },
}

/** The packed page: two steps done, the open card under the current one. */
export const PackedPage: Story = {
  args: { label: 'Order journey', steps: order(2, <Slot title="Parcel is ready" />) },
}

/** The delivered page: the buyer's window is the current step. */
export const DeliveredPage: Story = {
  args: { label: 'Order journey', steps: order(4, <Slot title="Delivered" />) },
}

/** A paid payout's journey in a drawer. */
export const Small: Story = {
  decorators: [(S) => <Box sx={{ width: 392 }}><S /></Box>],
  args: {
    label: 'How it got here',
    size: 'sm',
    steps: [
      ['Paid by Peter', 'Thu 3 Dec, 09:00'],
      ['Delivered to Nairobi \u00b7 CBD point', 'Tue 8 Dec, 15:20'],
      ['Peter\u2019s 48 hours ended', 'Thu 10 Dec, 15:20'],
      ['Released by Mitumba', 'Fri 11 Dec, 16:05'],
      ['Paid to M-Pesa \u00b7\u00b7 4521', 'Sat 12 Dec, 09:14'],
    ].map(([label, detail]) => ({ id: label, label, detail, status: 'done' as const })),
  },
}

/** A plan with a "when" column: "Your first sale". */
export const Plan: Story = {
  decorators: [(S) => <Box sx={{ width: 420 }}><S /></Box>],
  args: {
    label: 'Your first sale',
    size: 'plan',
    steps: [
      { id: 'a', when: 'Today', label: 'A buyer pays', detail: 'The money is held for you.', status: 'current' },
      { id: 'b', when: 'Day 2', label: 'You send it', detail: 'Confirm, pack and hand it over.', status: 'todo' },
      { id: 'c', when: '1\u20132 days', label: 'It is delivered', detail: 'The buyer has 48 hours to check it.', status: 'todo' },
      { id: 'd', when: 'Day 5', label: 'You are paid', detail: 'To the account you chose.', status: 'todo' },
    ],
  },
}
