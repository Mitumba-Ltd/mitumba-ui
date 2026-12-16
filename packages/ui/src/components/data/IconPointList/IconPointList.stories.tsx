import React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import { IconPointList } from './IconPointList'
import type { IconPoint } from './IconPointList.types'

const meta: Meta<typeof IconPointList> = {
  title: 'Data/IconPointList',
  component: IconPointList,
  tags: ['autodocs'],
  decorators: [(S) => <Box sx={{ width: 420 }}><S /></Box>],
}
export default meta
type Story = StoryObj<typeof IconPointList>

const terms: IconPoint[] = [
  { icon: 'verified_user', title: 'Sell what you show', description: 'Photos and descriptions match the piece you send.' },
  { icon: 'local_shipping', title: 'Hand over on time', description: 'Pack an order within 2 days of it being paid.' },
  { icon: 'payments', title: 'Get paid after delivery', description: 'Money is released when the buyer has the piece.' },
]

const why: IconPoint[] = [
  { icon: 'badge', title: 'It keeps payouts safe', description: 'Money only goes to the person who owns the shop.' },
  { icon: 'lock', title: 'Your ID stays private', description: 'Buyers never see it.' },
  { icon: 'schedule', title: 'It takes about 2 minutes', description: 'Have your ID card with you.' },
]

export const Small: Story = { args: { points: terms, 'aria-label': 'What you agree to' } }
export const Medium: Story = { args: { points: why, size: 'md', 'aria-label': 'Why we check your ID' } }
export const OnePoint: Story = { args: { points: terms.slice(0, 1) } }

/** The chosen "Check and open" step: an eyebrow, then the terms in the small size. */
export const ChosenAgreeStep: Story = {
  render: () => (
    <Box sx={{ display: 'grid', gap: '16px' }}>
      <Box component="h2" id="agree" sx={{ m: 0, ...tokens.typography.textStyles.eyebrow, color: tokens.colors.textSecondary }}>
        What you agree to
      </Box>
      <IconPointList points={terms} aria-label="What you agree to" />
    </Box>
  ),
}

/** The chosen identity screen: why we check, in the medium size. */
export const ChosenWhyWeCheck: Story = { args: { points: why, size: 'md', 'aria-label': 'Why we check your ID' } }
