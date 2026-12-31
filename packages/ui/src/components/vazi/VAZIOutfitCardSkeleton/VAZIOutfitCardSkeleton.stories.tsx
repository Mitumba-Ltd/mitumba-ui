import type { Meta, StoryObj } from '@storybook/react'
import Box from '@mui/material/Box'
import { VAZIOutfitCardSkeleton } from './VAZIOutfitCardSkeleton'

const meta: Meta<typeof VAZIOutfitCardSkeleton> = {
  title: 'VAZI/VAZIOutfitCardSkeleton',
  component: VAZIOutfitCardSkeleton,
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof VAZIOutfitCardSkeleton>

export const Default: Story = {}

export const Mobile: Story = {
  parameters: {
    viewport: { defaultViewport: 'mobile' },
  },
}

/** The marketplace loading state of Looks for you (vz-states, choice B): three plain cards in a row. */
export const PlainRow: Story = {
  render: () => (
    <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px', width: 1000 }}>
      <VAZIOutfitCardSkeleton variant="plain" />
      <VAZIOutfitCardSkeleton variant="plain" />
      <VAZIOutfitCardSkeleton variant="plain" />
    </Box>
  ),
}
