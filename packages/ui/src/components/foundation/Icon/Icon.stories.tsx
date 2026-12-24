/* eslint-disable react/jsx-props-no-spreading */
import React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import { Icon } from './Icon'
import { MitumbaPrimaryButton } from '../MitumbaPrimaryButton'

const meta: Meta<typeof Icon> = {
  title: 'Foundation/Icon',
  component: Icon,
  tags: ['autodocs'],
  args: { name: 'refresh' },
}
export default meta
type Story = StoryObj<typeof Icon>

export const Default: Story = {}
export const Sizes: Story = {
  render: (args) => (
    <Box sx={{ display: 'flex', gap: 3, alignItems: 'center' }}>
      {[16, 20, 24, 32, 48].map((s) => <Icon key={s} {...args} size={s} />)}
    </Box>
  ),
}
export const Filled: Story = {
  render: (args) => (
    <Box sx={{ display: 'flex', gap: 3, alignItems: 'center', color: tokens.colors.greenDark }}>
      <Icon {...args} name="check_circle" />
      <Icon {...args} name="check_circle" filled />
    </Box>
  ),
}
/** With `label` the icon is announced as an image with that name. */
export const Labelled: Story = { args: { name: 'lock', label: 'Locked', size: 24 } }
export const TakesTheTextColour: Story = {
  render: (args) => (
    <Box sx={{ display: 'flex', gap: 3, alignItems: 'center' }}>
      <Box sx={{ color: tokens.colors.errorDark }}><Icon {...args} name="error" filled /></Box>
      <Box sx={{ color: tokens.colors.textSecondary }}><Icon {...args} name="info" /></Box>
    </Box>
  ),
}

/** The chosen delivery step's "Try again": the refresh icon as the start icon of the primary button. */
export const InThePrimaryButton: Story = {
  render: () => (
    <Box sx={{ width: 320 }}>
      <MitumbaPrimaryButton fullWidth label="Try again" icon={<Icon name="refresh" size={20} />} />
    </Box>
  ),
}