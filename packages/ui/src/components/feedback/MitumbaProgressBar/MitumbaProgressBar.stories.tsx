import React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import { MitumbaProgressBar } from './MitumbaProgressBar'

const meta: Meta<typeof MitumbaProgressBar> = {
  title: 'Feedback/MitumbaProgressBar',
  component: MitumbaProgressBar,
  tags: ['autodocs'],
  args: { value: 33, label: 'Step 2 of 3: Your shop' },
  decorators: [(S) => <Box sx={{ width: 358 }}><S /></Box>],
}
export default meta
type Story = StoryObj<typeof MitumbaProgressBar>

/** Label, value and bar. */
export const Default: Story = {}

/** 0%: only the track. */
export const Empty: Story = { args: { value: 0, label: 'Step 1 of 3: About you' } }

/** 100%: the fill spans the track. */
export const Full: Story = { args: { value: 100, label: 'Step 3 of 3: Agree and open' } }

/** Without the percentage. */
export const NoValue: Story = { args: { showValue: false } }

/** Continue opening your shop: the bar inside the saved-draft card (card body 358 px wide on a laptop). */
export const ChosenResumeCard: Story = {
  decorators: [
    (S) => (
      <Box sx={{ width: 358, p: `${tokens.spacing.lgPlus}px ${tokens.spacing.xl}px`, bgcolor: tokens.colors.surface, border: `1px solid ${tokens.colors.divider}`, borderRadius: `${tokens.radius.cardLg}px`, boxShadow: tokens.shadows.hairline }}>
        <S />
      </Box>
    ),
  ],
}

/** The checkout steps of the marketplace (wb-checkout, choice A): three 6 px segments, all filled. */
export const SegmentsCheckout: Story = {
  render: () => <div style={{ width: 542 }}><MitumbaProgressBar label="Checkout step 3 of 3" value={3} segments={3} /></div>,
}
/** The order journey (wb-orders): five segments with a label under each, two done. */
export const SegmentsJourney: Story = {
  render: () => <div style={{ width: 588 }}><MitumbaProgressBar label="Order progress" value={2} segments={5} segmentLabels={['Paid', 'Packed', 'On its way', 'Arrived', 'Confirmed']} /></div>,
}
