import React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import { HighlightBand, HighlightBandAction } from './HighlightBand'

const meta: Meta<typeof HighlightBand> = {
  title: 'Feedback/HighlightBand',
  component: HighlightBand,
  parameters: { layout: 'padded' },
}
export default meta
type Story = StoryObj<typeof HighlightBand>

const positive = {
  tone: 'positive' as const,
  label: 'Next payout · Thursday',
  amount: 'KES 1,724',
  note: '3 orders · after the buyers’ 48 hours',
  chip: { icon: 'smartphone', text: 'Mobile money •••678' },
}

export const PositiveLaptop: Story = {
  render: () => (
    <Box sx={{ width: 880 }}>
      <HighlightBand tone={positive.tone} label={positive.label} amount={positive.amount} note={positive.note} chip={positive.chip} />
    </Box>
  ),
}

export const PositivePhone: Story = {
  parameters: { viewport: { defaultViewport: 'mobile1' } },
  render: () => (
    <Box sx={{ width: 343 }}>
      <HighlightBand tone={positive.tone} label={positive.label} amount={positive.amount} note={positive.note} chip={positive.chip} />
    </Box>
  ),
}

export const FailedWithAction: Story = {
  render: () => (
    <Box sx={{ width: 880 }}>
      <HighlightBand
        tone="failed"
        title="A payout of 1,724 didn’t go through"
        description="The number it was sent to didn’t accept the money. Check the details and we’ll try again."
        action={<HighlightBandAction onClick={() => {}}>Check payout details</HighlightBandAction>}
      />
    </Box>
  ),
}

export const FailedNoAction: Story = {
  render: () => (
    <Box sx={{ width: 880 }}>
      <HighlightBand tone="failed" title="A payout of 1,724 didn’t go through" description="We’ll try again on Thursday." />
    </Box>
  ),
}

/** The payouts page band, as chosen. */
export const PayoutsBand: Story = {
  render: () => (
    <Box sx={{ width: 960, p: 3, bgcolor: tokens.colors.background }}>
      <HighlightBand tone="positive" label="Next payout · Thursday" amount="KES 12,480" note="9 orders · after the buyers’ 48 hours" chip={{ icon: 'smartphone', text: 'Mobile money •••678' }} />
    </Box>
  ),
}

/** The wholesale earnings band, as chosen. */
export const WholesaleEarningsBand: Story = {
  render: () => (
    <Box sx={{ width: 960, p: 3, bgcolor: tokens.colors.background }}>
      <HighlightBand tone="positive" label="Next payout · Friday" amount="KES 86,000" note="2 bale orders · after delivery is confirmed" chip={{ icon: 'account_balance', text: 'Bank •••4410' }} />
    </Box>
  ),
}