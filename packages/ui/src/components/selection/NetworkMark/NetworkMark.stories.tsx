import React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import Box from '@mui/material/Box'
import { NetworkMark } from './NetworkMark'

const meta: Meta<typeof NetworkMark> = {
  title: 'Selection/NetworkMark',
  component: NetworkMark,
  tags: ['autodocs'],
  args: { label: 'Alpha Pay', mark: 'alpha' },
}
export default meta
type Story = StoryObj<typeof NetworkMark>

export const Default: Story = {}

export const LongLabel: Story = { args: { label: 'Example Mobile Money Service', mark: 'ems' } }

export const Several: Story = {
  render: () => (
    <Box sx={{ display: 'flex', gap: '12px' }}>
      <NetworkMark label="Alpha" mark="alpha" />
      <NetworkMark label="Beta Money" mark="beta" />
      <NetworkMark label="Gamma Wallet Services" mark="gamma" />
      <NetworkMark label="Delta" mark="delta" size={32} />
    </Box>
  ),
}
