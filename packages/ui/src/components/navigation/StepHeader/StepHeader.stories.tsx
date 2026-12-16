import React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import { StepHeader } from './StepHeader'

const meta: Meta<typeof StepHeader> = {
  title: 'Navigation/StepHeader',
  component: StepHeader,
  tags: ['autodocs'],
  decorators: [(S) => <Box sx={{ width: 420 }}><S /></Box>],
}
export default meta
type Story = StoryObj<typeof StepHeader>

export const First: Story = { args: { step: 1, total: 3, name: 'About you' } }
export const Middle: Story = { args: { step: 2, total: 3, name: 'Your shop' } }
export const Last: Story = { args: { step: 3, total: 3, name: 'Check and open' } }
export const FiveSteps: Story = { args: { step: 4, total: 5, name: 'Proof of stock' } }
export const TranslatedLabel: Story = { args: { step: 2, total: 3, name: 'Duka lako', label: 'Hatua {step} kati ya {total} · {name}' } }

/** The chosen laptop step: the header, then the step title 16 px under it. */
export const ChosenShopStep: Story = {
  render: () => (
    <Box sx={{ display: 'grid', gap: '16px' }}>
      <StepHeader step={2} total={3} name="Your shop" />
      <Box component="h1" sx={{ m: 0, ...tokens.typography.textStyles.headline, color: tokens.colors.textPrimary }}>
        Name your shop
      </Box>
    </Box>
  ),
}
