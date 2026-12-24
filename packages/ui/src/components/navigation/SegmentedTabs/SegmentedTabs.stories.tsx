/* eslint-disable react/jsx-props-no-spreading */
import React, { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import Box from '@mui/material/Box'
import { SegmentedTabs } from './SegmentedTabs'
import type { SegmentedTab, SegmentedTabsProps } from './SegmentedTabs.types'

const meta: Meta<typeof SegmentedTabs> = {
  title: 'Navigation/SegmentedTabs',
  component: SegmentedTabs,
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
}
export default meta
type Story = StoryObj<typeof SegmentedTabs>

const period: SegmentedTab[] = [
  { value: 'daily', label: 'Daily' },
  { value: 'weekly', label: 'Weekly' },
  { value: 'monthly', label: 'Monthly' },
]

function Live(props: Partial<SegmentedTabsProps> & { initial: string }) {
  const { initial, ...rest } = props
  const [value, setValue] = useState(initial)
  return <SegmentedTabs label="Period" tabs={period} {...rest} value={value} onChange={setValue} />
}

/** The ink look, 30 px: the money and Home period tabs. */
export const Ink: Story = { render: () => <Live initial="weekly" /> }

export const InkSizes: Story = {
  render: () => (
    <Box sx={{ display: 'grid', gap: 2, justifyItems: 'start' }}>
      <Live initial="daily" size={28} />
      <Live initial="daily" size={30} />
      <Live initial="daily" size={34} />
    </Box>
  ),
}

/** The sunken track with a white thumb and icons: the money sub-tabs. */
export const TrackWithIcons: Story = {
  render: () => (
    <Live
      initial="payouts"
      appearance="track"
      size={34}
      label="Money"
      tabs={[
        { value: 'payouts', label: 'Payouts', icon: 'account_balance_wallet' },
        { value: 'performance', label: 'Performance', icon: 'monitoring' },
      ]}
    />
  ),
}

export const TrackSizes: Story = {
  render: () => (
    <Box sx={{ display: 'grid', gap: 2, justifyItems: 'start' }}>
      <Live initial="daily" appearance="track" size={28} />
      <Live initial="daily" appearance="track" size={30} />
      <Live initial="daily" appearance="track" size={34} />
    </Box>
  ),
}

/** Counts on every tab. */
export const Counts: Story = {
  render: () => (
    <Live
      initial="all"
      appearance="track"
      size={34}
      label="Orders"
      tabs={[
        { value: 'all', label: 'All', count: 11 },
        { value: 'needs', label: 'Needs you', count: 5 },
        { value: 'done', label: 'Done', count: 0 },
      ]}
    />
  ),
}

/** The orders holders on a phone: full width, the flat track, the count on the selected tab only. */
export const PhoneHolders: Story = {
  parameters: { viewport: { defaultViewport: 'mobile1' } },
  render: () => (
    <Box sx={{ width: 347 }}>
      <Live
        initial="needs"
        appearance="track"
        size={34}
        fullWidth
        countOnSelectedOnly
        mode="tabs"
        label="Who has the order"
        tabs={[
          { value: 'needs', label: 'Needs you', count: 5 },
          { value: 'courier', label: 'Courier', count: 2 },
          { value: 'buyer', label: 'Buyer', count: 1 },
          { value: 'done', label: 'Done', count: 2 },
        ]}
      />
    </Box>
  ),
}

/** The inbox list filters: no track, unchosen segments on the page background. */
export const Trackless: Story = {
  render: () => (
    <Live
      initial="all"
      trackless
      label="Show"
      tabs={[
        { value: 'all', label: 'All' },
        { value: 'unread', label: 'Unread', count: 4 },
        { value: 'orders', label: 'Orders' },
        { value: 'listings', label: 'Listings' },
      ]}
    />
  ),
}

/** The Agenda's Day and Week, 28 px. */
export const AgendaDayWeek: Story = {
  render: () => (
    <Live
      initial="day"
      trackless
      size={28}
      label="Agenda view"
      tabs={[
        { value: 'day', label: 'Day' },
        { value: 'week', label: 'Week' },
      ]}
    />
  ),
}

/** The operating days on the away settings. */
export const OperatingDays: Story = {
  render: () => (
    <Live
      initial="weekdays"
      label="Open on"
      tabs={[
        { value: 'every', label: 'Every day' },
        { value: 'weekdays', label: 'Mon to Sat' },
        { value: 'custom', label: 'Custom' },
      ]}
    />
  ),
}

export const Disabled: Story = {
  render: () => (
    <Live
      initial="daily"
      tabs={[
        { value: 'daily', label: 'Daily' },
        { value: 'weekly', label: 'Weekly', disabled: true },
        { value: 'monthly', label: 'Monthly' },
      ]}
    />
  ),
}

export const FullWidthInk: Story = {
  render: () => (
    <Box sx={{ width: 360 }}>
      <Live initial="daily" fullWidth />
    </Box>
  ),
}
