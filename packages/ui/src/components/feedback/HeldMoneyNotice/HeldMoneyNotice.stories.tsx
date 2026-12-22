/* eslint-disable react/jsx-props-no-spreading */
import React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import Box from '@mui/material/Box'
import { HeldMoneyNotice } from './HeldMoneyNotice'

const meta: Meta<typeof HeldMoneyNotice> = {
  title: 'Feedback/HeldMoneyNotice',
  component: HeldMoneyNotice,
  tags: ['autodocs'],
  args: {
    amount: 4250,
    heading: '{amount} is waiting. Verify your identity to get paid.',
    description: 'Your money is held safely until then, never lost. It takes about 2 minutes.',
    actionLabel: 'Verify my identity',
    onAction: () => {},
  },
}
export default meta
type Story = StoryObj<typeof HeldMoneyNotice>

/** Laptop (the chosen look): the action sits on the right. */
export const Default: Story = {
  args: { compact: false },
  decorators: [(Story) => <Box sx={{ width: 760 }}><Story /></Box>],
}

/** Phone: stacked, with a full-width action. */
export const Compact: Story = {
  args: { compact: true },
  decorators: [(Story) => <Box sx={{ width: 343 }}><Story /></Box>],
  parameters: { viewport: { defaultViewport: 'mobile' } },
}

/** `compact` unset: the layout follows the `md` breakpoint, so resize the canvas to see it change. */
export const FollowsBreakpoint: Story = {
  decorators: [(Story) => <Box sx={{ maxWidth: 760 }}><Story /></Box>],
}

/** A long amount and a longer second line wrap inside the card. */
export const LongContent: Story = {
  args: {
    compact: true,
    amount: 12345678,
    description: 'Your money is held safely until then, never lost. It takes about 2 minutes and you will need your ID and a phone with a camera.',
  },
  decorators: [(Story) => <Box sx={{ width: 343 }}><Story /></Box>],
}

/** The Money page, as chosen: the notice above the held order, on a laptop. */
export const ChosenMoneyPage: Story = {
  args: { compact: false },
  render: (args) => (
    <Box sx={{ width: 760, display: 'grid', gap: '16px' }}>
      <HeldMoneyNotice {...args} />
    </Box>
  ),
}
