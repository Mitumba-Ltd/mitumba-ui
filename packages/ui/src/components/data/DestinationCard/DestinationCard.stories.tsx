import React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import { StatusChip } from '../StatusChip'
import { TextLink } from '../../navigation/TextLink'
import { AddTile, DestinationCard } from './DestinationCard'

const meta: Meta<typeof DestinationCard> = {
  title: 'Data/DestinationCard',
  component: DestinationCard,
  parameters: { layout: 'padded' },
}
export default meta
type Story = StoryObj<typeof DestinationCard>

function W({ children }: { children: React.ReactNode }) {
  return <Box sx={{ width: 300 }}>{children}</Box>
}

const links = (...names: string[]) => (
  <>
    {names.map((n) => (
      <TextLink key={n} onClick={() => {}}>{n}</TextLink>
    ))}
  </>
)

export const Default: Story = {
  render: () => (
    <W>
      <DestinationCard label="Mobile money · 0712 ••• 678" holder="Wanjiru Kamau" icon="smartphone" state="default" tag="Default" />
    </W>
  ),
}

export const PendingFortySevenOfFortyEight: Story = {
  render: () => (
    <W>
      <DestinationCard
        label="Bank · ••••4410"
        holder="Wanjiru Kamau"
        icon="account_balance"
        state="pending"
        tag={<StatusChip label="Becoming default Thu" tone="info" size="sm" />}
        hold={{ left: 47, total: 48, text: '47 h to go of 48' }}
        actions={links('Cancel change')}
      />
    </W>
  ),
}

export const PendingOneOfFortyEight: Story = {
  render: () => (
    <W>
      <DestinationCard
        label="Bank · ••••4410"
        holder="Wanjiru Kamau"
        icon="account_balance"
        state="pending"
        tag={<StatusChip label="Becoming default Thu" tone="info" size="sm" />}
        hold={{ left: 1, total: 48, text: '1 h to go of 48' }}
        actions={links('Cancel change')}
      />
    </W>
  ),
}

export const OtherWithActions: Story = {
  render: () => (
    <W>
      <DestinationCard label="Mobile money · 0733 ••• 111" holder="Wanjiru Kamau" icon="smartphone" state="other" actions={links('Make default', 'Remove')} />
    </W>
  ),
}

export const AddTileEnabled: Story = {
  render: () => (
    <W>
      <AddTile title="Add a payout destination" hint="Up to 5" onClick={() => {}} />
    </W>
  ),
}

export const AddTileDisabled: Story = {
  render: () => (
    <W>
      <AddTile title="Add a payout destination" hint="You have 5 of 5. Remove one to add another." disabled />
    </W>
  ),
}

/** "Where you're paid", as chosen: three columns with a gap of 16. */
export const WherePaid: Story = {
  render: () => (
    <Box sx={{ width: 960, p: 3, bgcolor: tokens.colors.background, display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '16px' }}>
      <DestinationCard label="Mobile money · 0712 ••• 678" holder="Wanjiru Kamau" icon="smartphone" state="default" tag="Default" />
      <DestinationCard
        label="Bank · ••••4410"
        holder="Wanjiru Kamau"
        icon="account_balance"
        state="pending"
        tag={<StatusChip label="Becoming default Thu" tone="info" size="sm" />}
        hold={{ left: 47, total: 48, text: '47 h to go of 48' }}
        actions={links('Cancel change')}
      />
      <DestinationCard label="Mobile money · 0733 ••• 111" holder="Wanjiru Kamau" icon="smartphone" state="other" actions={links('Make default', 'Remove')} />
      <AddTile title="Add a payout destination" hint="Up to 5" onClick={() => {}} />
    </Box>
  ),
}