/* eslint-disable react/jsx-props-no-spreading */
import React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import { InfoLine } from './InfoLine'

const ONE_WAY = 'One account sells one way. To do both, use a second account with its own phone number.'

const meta: Meta<typeof InfoLine> = {
  title: 'Feedback/InfoLine',
  component: InfoLine,
  tags: ['autodocs'],
  args: { children: ONE_WAY },
  decorators: [(Story) => <Box sx={{ width: 420 }}><Story /></Box>],
}
export default meta
type Story = StoryObj<typeof InfoLine>

export const Left: Story = {}
export const Centred: Story = { args: { centered: true } }
export const LongLine: Story = {
  args: { children: `${ONE_WAY} Your shop, your payouts and your delivery settings stay with the account you chose, and nothing carries over to the second one.` },
}
export const AnotherIcon: Story = { args: { icon: 'lock', children: 'Your number is only used to send the code.' } }

/** The note under the two choices on the chosen start screen, in the wide card (centred). */
export const ChosenStart: Story = {
  args: { centered: true },
  decorators: [(Story) => <Box sx={{ width: 780 - 2 * 36, p: 0, bgcolor: tokens.colors.surface }}><Story /></Box>],
}
