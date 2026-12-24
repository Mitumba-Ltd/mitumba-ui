/* eslint-disable react/jsx-props-no-spreading */
import React, { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import Box from '@mui/material/Box'
import { MetricTile, MetricTileGroup } from './MetricTile'

const meta: Meta<typeof MetricTile> = {
  title: 'Data/MetricTile',
  component: MetricTile,
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
}
export default meta
type Story = StoryObj<typeof MetricTile>

const spark = [1100, 0, 2600, 1800, 3100, 2200, 1600]

export const Card: Story = {
  args: { label: 'Sales this week', value: 'KES 12,400', note: '+18% on last week', tone: 'up', icon: 'trending_up', sparkline: spark },
  render: (args) => <Box sx={{ width: 280 }}><MetricTile {...args} /></Box>,
}

export const CardTones: Story = {
  render: () => (
    <MetricTileGroup columns={4}>
      <MetricTile label="Neutral" value="126" note="+4 this week" icon="group" sparkline={spark} />
      <MetricTile label="Up" value="KES 12,400" note="18% on last week" tone="up" icon="trending_up" sparkline={spark} />
      <MetricTile label="Warn" value="9" note="5 need you" tone="warn" icon="receipt_long" sparkline={[1, 0, 2, 1, 2, 2, 1]} />
      <MetricTile label="Down" value="KES 4,700" note="55% on last week" tone="down" icon="trending_down" sparkline={[3, 2, 2, 1, 1, 0, 1]} />
    </MetricTileGroup>
  ),
}

export const CardWithoutSparklineOrNote: Story = {
  render: () => (
    <MetricTileGroup columns={2}>
      <MetricTile label="Followers" value="126" icon="group" />
      <MetricTile label="Views" value="1,284" note="+6% on last week" />
    </MetricTileGroup>
  ),
}

/** The zero state of a new shop: 24 px values and a note in words. */
export const ZeroState: Story = {
  render: () => (
    <MetricTileGroup columns={3}>
      <MetricTile label="Sales this week" value="KES 0" note="Starts with your first sale" valueSize={24} icon="trending_up" />
      <MetricTile label="Orders this week" value="0" note="Nothing yet" valueSize={24} icon="receipt_long" />
      <MetricTile label="Views this week" value="0" note="Share your shop link" valueSize={24} icon="visibility" />
    </MetricTileGroup>
  ),
}

/** Home's four tiles with sparklines. */
export const HomeFourTiles: Story = {
  render: () => (
    <Box sx={{ width: 1180 }}>
      <MetricTileGroup columns={4} gap={16}>
        <MetricTile label="Sales this week" value="KES 12,400" note="+18% on last week" tone="up" icon="trending_up" sparkline={spark} />
        <MetricTile label="Orders this week" value="9" note="5 need you" tone="warn" icon="receipt_long" sparkline={[1, 0, 2, 1, 2, 2, 1]} />
        <MetricTile label="Views this week" value="1,284" note="+6% on last week" tone="up" icon="visibility" sparkline={[150, 162, 190, 210, 230, 182, 160]} />
        <MetricTile label="Followers" value="126" note="+4 this week" icon="group" />
      </MetricTileGroup>
    </Box>
  ),
}

/** The compact tiles on a phone. */
export const Compact: Story = {
  render: () => (
    <Box sx={{ width: 347 }}>
      <MetricTileGroup columns={2} gap={10}>
        <MetricTile look="compact" label="Sales this week" value="KES 12,400" note="+18% on last week" tone="up" />
        <MetricTile look="compact" label="Orders this week" value="9" note="5 need you" tone="warn" />
        <MetricTile look="compact" label="Views this week" value="1,284" note="+6% on last week, the best week since the shop opened" tone="up" />
        <MetricTile look="compact" label="Followers" value="126" note="+4 this week" />
      </MetricTileGroup>
    </Box>
  ),
}

/** The flat "today so far" tiles. */
export const Flat: Story = {
  render: () => (
    <Box sx={{ width: 520 }}>
      <MetricTileGroup columns={3} gap={8}>
        <MetricTile look="flat" label="Sales" value="KES 1,200" note="2 orders" />
        <MetricTile look="flat" label="Views" value="86" note="Most from search" />
        <MetricTile look="flat" label="Messages" value="3" note="1 waiting for you" />
      </MetricTileGroup>
    </Box>
  ),
}

/** The buyer panel's three centred tiles. */
export const BuyerPanelTiles: Story = {
  render: () => (
    <Box sx={{ width: 264 }}>
      <MetricTileGroup columns={3} gap={6}>
        <MetricTile look="flat" align="centre" label="Orders" value="3" />
        <MetricTile look="flat" align="centre" label="Spent" value="KES 4.3k" />
        <MetricTile look="flat" align="centre" label="Disputes" value="0" />
      </MetricTileGroup>
    </Box>
  ),
}

/** A strip of figures in one card, with held and failed values. */
export const Strip: Story = {
  render: () => (
    <Box sx={{ width: 1100 }}>
      <MetricTileGroup layout="strip">
        <MetricTile look="strip" label="Next payout" value="KES 3,085" note="Thursday · to the saved account" valueSize={28} />
        <MetricTile look="strip" label="Coming to you" value="KES 14,957" note="8 orders in escrow or being released" valueSize={24} />
        <MetricTile look="strip" label="Paid this month" value="KES 24,610" note="4 payouts" valueSize={24} />
        <MetricTile look="strip" label="On hold" value="KES 1,452" note="1 dispute" valueSize={24} valueTone="warn" />
      </MetricTileGroup>
    </Box>
  ),
}

/** The phone figures: a 2-column strip. */
export const StripPhone: Story = {
  render: () => (
    <Box sx={{ width: 347 }}>
      <MetricTileGroup layout="strip" columns={2} cellPadding="12px 14px">
        <MetricTile look="strip" label="Proceeds" value="KES 14,957" note="+12%" valueSize={19} />
        <MetricTile look="strip" label="Orders" value="38" note="+4" valueSize={19} />
        <MetricTile look="strip" label="Views" value="2,474" note="-3%" valueSize={19} />
        <MetricTile look="strip" label="Failed" value="KES 640" note="1 payout" valueSize={19} valueTone="error" />
      </MetricTileGroup>
    </Box>
  ),
}

const perf = [
  { key: 'proceeds', label: 'Proceeds', value: 'KES 14,957', delta: '+12% on the last 14 days' },
  { key: 'orders', label: 'Orders', value: '38', delta: '+4' },
  { key: 'views', label: 'Views', value: '2,474', delta: '-3%' },
  { key: 'conversion', label: 'Conversion', value: '1.5%', delta: '+0.2 pts' },
  { key: 'rating', label: 'Rating', value: '4.8', delta: 'Same' },
]

function Switcher({ look }: { look: 'tab' | 'swipe' }) {
  const [value, setValue] = useState('proceeds')
  return (
    <>
      <MetricTileGroup layout="tabs" value={value} onChange={setValue} label="Metric" tabPanelId="metric-chart">
        {perf.map((k) => (
          <MetricTile key={k.key} tabKey={k.key} look={look} label={k.label} value={k.value} note={k.delta} />
        ))}
      </MetricTileGroup>
      <Box id="metric-chart" role="tabpanel" sx={{ p: 2, fontFamily: 'sans-serif' }}>Chart for {value}</Box>
    </>
  )
}

/** The Performance switcher: five tabs that drive the chart. */
export const PerformanceSwitcher: Story = { render: () => <Box sx={{ width: 1100 }}><Switcher look="tab" /></Box> }

/** The swipe tiles on a phone. */
export const SwipeTiles: Story = { render: () => <Box sx={{ width: 347 }}><Switcher look="swipe" /></Box> }

export const SelectedTabAndSwipe: Story = {
  render: () => (
    <Box sx={{ display: 'flex', gap: 2 }}>
      <MetricTile look="tab" selected label="Proceeds" value="KES 14,957" note="+12%" />
      <MetricTile look="swipe" selected label="Proceeds" value="KES 14,957" note="+12%" />
    </Box>
  ),
}
