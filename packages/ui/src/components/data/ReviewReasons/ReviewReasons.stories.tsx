import React, { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import Box from '@mui/material/Box'
import { ReviewReasons } from './ReviewReasons'
import type { ReviewReason } from './ReviewReasons.types'

const meta: Meta<typeof ReviewReasons> = {
  title: 'Data/ReviewReasons',
  component: ReviewReasons,
  tags: ['autodocs'],
  decorators: [(S) => <Box sx={{ width: 464 }}><S /></Box>],
}
export default meta
type Story = StoryObj<typeof ReviewReasons>

const reasons: ReviewReason[] = [
  { id: 'proof', title: 'Proof of stock', reason: 'The photos don’t show the bale labels. Add a photo where we can read them.' },
  { id: 'business', title: 'Business', reason: 'The registration number doesn’t match the business name. Check it against your certificate.' },
]

/** Two reasons: the chosen "a few things to fix" screen. */
export const TwoReasons: Story = { args: { reasons, fixLabel: 'Fix', onFix: () => {} } }

/** One reason is fixed: a check and "Fixed" replace the link; the card stays. */
export const OneFixed: Story = { args: { reasons, fixLabel: 'Fix', onFix: () => {}, fixedIds: ['proof'] } }

/** A long reason wraps. */
export const LongReason: Story = {
  args: {
    reasons: [
      {
        id: 'long',
        title: 'Proof of stock',
        reason:
          'The photos are too dark to read the labels on the bales, and two of them look like the same bale from different sides. Take the photos in daylight, one bale at a time, with the label facing the camera, and add at least one photo of the store sign.',
      },
      reasons[1],
    ],
    fixLabel: 'Fix',
    onFix: () => {},
  },
}

function Interactive() {
  const [fixed, setFixed] = useState<string[]>([])
  return <ReviewReasons reasons={reasons} fixLabel="Fix" onFix={(id) => setFixed((f) => [...f, id])} fixedIds={fixed} />
}

/** Fix marks a reason as fixed in this demo. */
export const FixMarksFixed: Story = { render: () => <Interactive /> }

/** On a 343 px phone column. */
export const Phone: Story = {
  args: { reasons, fixLabel: 'Fix', onFix: () => {} },
  decorators: [(S) => <Box sx={{ width: 343 }}><S /></Box>],
}
