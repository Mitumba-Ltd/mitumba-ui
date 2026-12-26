import React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import { StateFlow } from './StateFlow'
import type { FlowState } from './StateFlow.types'

const meta: Meta<typeof StateFlow> = {
  title: 'Data/StateFlow',
  component: StateFlow,
  parameters: { layout: 'padded' },
  args: { label: 'Where your money is' },
}
export default meta
type Story = StoryObj<typeof StateFlow>

const retail: FlowState[] = [
  { key: 'pending', label: 'Pending', amount: 'KES 2,600', count: '2 orders', tone: 'info', href: '#pending' },
  { key: 'escrow', label: 'In escrow', amount: 'KES 4,200', count: '3 orders', tone: 'info', href: '#escrow' },
  { key: 'hold', label: 'On hold', amount: 'KES 1,100', count: '1 order', tone: 'warn', href: '#hold' },
  { key: 'ready', label: 'Ready to pay', amount: 'KES 1,724', count: '1 order', tone: 'info', href: '#ready' },
  { key: 'sending', label: 'Sending', amount: 'KES 3,300', count: '2 orders', tone: 'info', href: '#sending' },
  { key: 'sent', label: 'Sent', amount: 'KES 12,480', count: '9 this month', tone: 'done', href: '#sent' },
]

const wholesale: FlowState[] = [
  { key: 'confirm', label: 'Awaiting delivery', amount: 'KES 86,000', count: '2 bale orders', tone: 'info' },
  { key: 'hold', label: 'On hold', amount: 'KES 18,000', count: '1 bale order', tone: 'warn' },
  { key: 'ready', label: 'Ready to pay', amount: 'KES 0', count: 'None now', tone: 'muted' },
  { key: 'sent', label: 'Sent', amount: 'KES 142,000', count: '6 this month', tone: 'done' },
]

const frame = (children: React.ReactNode, width = 960) => <Box sx={{ width, maxWidth: '100%' }}>{children}</Box>

export const SixRetailStates: Story = { render: (a) => frame(<StateFlow label={a.label} states={retail} />) }

export const FourWholesaleStates: Story = { render: (a) => frame(<StateFlow label={a.label} states={wholesale} />, 800) }

export const WithAFailedState: Story = {
  render: (a) => frame(<StateFlow label={a.label} states={[...retail.slice(2), { key: 'failed', label: 'Failed', amount: 'KES 1,724', count: '1 order', tone: 'error' }]} />),
}

export const Zeros: Story = {
  render: (a) =>
    frame(
      <StateFlow
        label={a.label}
        states={retail.map((s) => ({ ...s, amount: 'KES 0', count: 'None now', tone: 'muted' as const }))}
      />,
    ),
}

export const Compact: Story = { render: (a) => frame(<StateFlow label={a.label} states={retail} density="compact" />, 760) }

export const PhoneList: Story = {
  parameters: { viewport: { defaultViewport: 'mobile1' } },
  render: (a) => frame(<StateFlow label={a.label} states={[...retail, { key: 'failed', label: 'Failed', amount: 'KES 1,724', count: '1 order', tone: 'error' }]} layout="list" />, 343),
}

/** The payouts page flow, as chosen. */
export const PayoutsFlow: Story = {
  render: (a) => (
    <Box sx={{ width: 1000, p: 3, bgcolor: tokens.colors.background }}>
      <StateFlow label={a.label} states={retail.slice(1)} />
    </Box>
  ),
}