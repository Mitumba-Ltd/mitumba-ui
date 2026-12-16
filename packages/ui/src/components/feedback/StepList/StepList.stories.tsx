import React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import { StepList } from './StepList'

const meta: Meta<typeof StepList> = {
  title: 'Feedback/StepList',
  component: StepList,
  tags: ['autodocs'],
  decorators: [(S) => <Box sx={{ width: 358 }}><S /></Box>],
}
export default meta
type Story = StoryObj<typeof StepList>

/** Icons, as on the saved-draft card: done with a detail, current, to do. */
export const IconsResume: Story = {
  args: {
    'aria-label': 'Your steps',
    items: [
      { id: 'you', label: 'About you', status: 'done', detail: 'Achieng Otieno · Kisumu' },
      { id: 'shop', label: 'Your shop', status: 'current' },
      { id: 'open', label: 'Agree and open', status: 'todo' },
    ],
  },
}

/** Icons, framed, with a spinner on the step in progress. */
export const IconsChecking: Story = {
  parameters: { chromatic: { pauseAnimationAtEnd: true } },
  args: {
    'aria-label': 'Checking',
    framed: true,
    items: [
      { id: 'details', label: 'Details sent', status: 'done' },
      { id: 'selfie', label: 'Selfie taken', status: 'done' },
      { id: 'register', label: 'Register check', status: 'current', busy: true },
    ],
  },
}

/** Numbers, framed: the first step is current. */
export const NumbersWaiting: Story = {
  args: {
    'aria-label': 'What happens next',
    marks: 'numbers',
    framed: true,
    items: [
      { id: 'first', label: 'First payout, up to a set amount', status: 'current' },
      { id: 'name', label: 'The provider tells us the name', status: 'todo' },
      { id: 'rest', label: 'The name matches: the rest goes out', status: 'todo' },
    ],
  },
}

/** The saved-draft card on "Continue opening your shop" (laptop card body). */
export const ChosenResumeCard: Story = {
  render: (args) => (
    <Box sx={{ p: `${tokens.spacing.lgPlus}px ${tokens.spacing.xl}px`, bgcolor: tokens.colors.surface, border: `1px solid ${tokens.colors.divider}`, borderRadius: `${tokens.radius.cardLg}px`, boxShadow: tokens.shadows.hairline }}>
      {/* eslint-disable-next-line react/jsx-props-no-spreading */}
      <StepList {...args} />
    </Box>
  ),
  args: IconsResume.args,
}
