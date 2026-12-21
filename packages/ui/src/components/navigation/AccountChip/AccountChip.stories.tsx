/* eslint-disable react/jsx-props-no-spreading */
import React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import { AccountChip } from './AccountChip'

const meta: Meta<typeof AccountChip> = {
  title: 'Navigation/AccountChip',
  component: AccountChip,
  tags: ['autodocs'],
  args: { name: 'Achieng Otieno', initial: 'A', ariaLabel: 'Account menu' },
}
export default meta
type Story = StoryObj<typeof AccountChip>

export const Default: Story = {}
export const OnGreen: Story = {
  args: { tone: 'onGreen' },
  render: (args) => (
    <Box sx={{ p: 3, bgcolor: tokens.colors.greenDark }}>
      <AccountChip {...args} />
    </Box>
  ),
}
export const LongName: Story = { args: { name: 'Achieng Otieno-Wanjiru Kamau Mwangi Njoroge of Kisumu County' } }
const photo = `data:image/svg+xml;utf8,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64"><rect width="64" height="64" fill="#7D4A24"/><circle cx="32" cy="26" r="12" fill="#EAD7C3"/></svg>')}`
export const ImageAvatar: Story = { args: { imageUrl: photo } }
/** Under 480 px the name and chevron are hidden and the avatar stands alone. */
export const PhoneWidth: Story = { parameters: { viewport: { defaultViewport: 'mobile' } } }
/** A 2 px greenDark outline, 2 px offset; the wrapper pins the focus-visible look. */
export const Focus: Story = {
  render: (args) => (
    <Box sx={{ '& button': { outline: `2px solid ${tokens.colors.greenDark}`, outlineOffset: '2px' } }}>
      <AccountChip {...args} />
    </Box>
  ),
}
export const Expanded: Story = { args: { expanded: true } }

/** The chip at the top right of the laptop frame, as in the chosen start screen. */
export const ChosenTopRight: Story = {
  render: (args) => (
    <Box sx={{ width: 1280, height: 84, position: 'relative', bgcolor: tokens.colors.background }}>
      <Box sx={{ position: 'absolute', right: 28, top: 22 }}>
        <AccountChip {...args} />
      </Box>
    </Box>
  ),
}
