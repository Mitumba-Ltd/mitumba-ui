import React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import { CountBadge, DeadlineChip, StatusChip } from './StatusChip'
import type { ChipTone } from './StatusChip.types'

const { colors } = tokens

const meta: Meta<typeof StatusChip> = {
  title: 'Data/StatusChip',
  component: StatusChip,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof StatusChip>

const TONES: ChipTone[] = ['done', 'info', 'warn', 'earth', 'muted', 'error', 'neutral', 'sold', 'removed']
const row = { display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '10px' } as const

export const Default: Story = { args: { label: 'Live', tone: 'done' } }

export const EveryTone: Story = {
  render: () => (
    <Box sx={row}>
      {TONES.map((t) => <StatusChip key={t} label={t} tone={t} />)}
    </Box>
  ),
}

export const Sizes: Story = {
  render: () => (
    <Box sx={row}>
      <StatusChip label="With Mitumba" tone="earth" size="md" />
      <StatusChip label="Manager" tone="info" size="sm" />
      <StatusChip label="Estimate" size="xs" shape="tag" />
    </Box>
  ),
}

export const Tags: Story = {
  render: () => (
    <Box sx={row}>
      <StatusChip label="Cheapest" tone="done" size="sm" shape="tag" />
      <StatusChip label="Best rated" tone="earth" size="sm" shape="tag" />
      <StatusChip label="Ready to publish" tone="done" size="sm" shape="tag" icon="check_circle" />
      <StatusChip label="Needs a price" tone="warn" size="sm" shape="tag" icon="error" />
    </Box>
  ),
}

export const OnImage: Story = {
  render: () => (
    <Box sx={{ position: 'relative', width: 160, height: 120, borderRadius: '12px', backgroundColor: colors.textPrimary }}>
      <Box sx={{ position: 'absolute', top: 8, left: 8 }}>
        <StatusChip label="2 left" tone="warn" onImage />
      </Box>
    </Box>
  ),
}

export const Deadlines: Story = {
  render: () => (
    <Box sx={row}>
      <DeadlineChip label="Overdue by 2 h" tone="overdue" />
      <DeadlineChip label="3 h left" tone="urgent" />
      <DeadlineChip label="Ends tomorrow, 10 am" tone="calm" />
      <DeadlineChip label="Wed, 10 am" tone="quiet" />
      <Box sx={{ fontSize: 12 }}><DeadlineChip label="Thu, 9 am" tone="quiet" dense /></Box>
    </Box>
  ),
}

export const Counts: Story = {
  render: () => (
    <Box sx={row}>
      <CountBadge count={3} tone="warn" label="3 orders need you" />
      <CountBadge count={12} tone="soft" />
      <CountBadge count={4} tone="unread" label="4 unread" />
      <CountBadge count={120} tone="unread" size={18} label="99 or more unread" />
      <CountBadge count={0} showZero />
    </Box>
  ),
}

/** A board card: state, deadline and the count of the column. */
export const BoardCard: Story = {
  render: () => (
    <Box sx={{ width: 320, p: '14px', borderRadius: '18px', border: `1px solid ${colors.divider}`, backgroundColor: colors.white }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: '10px' }}>
        <span style={{ fontWeight: 800 }}>Needs you</span>
        <CountBadge count={2} tone="warn" label="2 orders need you" />
      </Box>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <StatusChip label="You: confirm it is available" tone="warn" />
        <DeadlineChip label="3 h left" tone="urgent" />
      </Box>
    </Box>
  ),
}

/** A listing row and a shop row. */
export const ListingAndShopRows: Story = {
  render: () => (
    <Box sx={{ display: 'grid', gap: '12px' }}>
      <Box sx={row}>
        <StatusChip label="Live" tone="done" />
        <StatusChip label="Draft" tone="warn" />
        <StatusChip label="Sold" tone="sold" />
        <StatusChip label="Removed" tone="removed" />
      </Box>
      <Box sx={row}>
        <StatusChip label="Owner" tone="done" size="sm" />
        <StatusChip label="Wholesale" tone="earth" size="sm" shape="tag" />
        <StatusChip label="Primary" tone="info" size="sm" shape="tag" />
      </Box>
    </Box>
  ),
}

/** The badge on a header icon in the marketplace shell: dark green, a 2 px white ring, heading font. */
export const ChosenShellIconBadge: Story = {
  render: () => (
    <Box sx={{ display: 'flex', gap: 3, p: 2, bgcolor: colors.surface }}>
      {[3, 12, 120].map((n) => (
        <Box key={n} sx={{ position: 'relative', width: 44, height: 44, display: 'grid', placeItems: 'center' }}>
          <Box sx={{ position: 'absolute', top: 2, right: 0 }}><CountBadge count={n} tone="unread" onIcon label={`${n} unread`} /></Box>
        </Box>
      ))}
    </Box>
  ),
}
