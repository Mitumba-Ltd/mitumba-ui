import React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import { SwipeRow } from './SwipeRow'

const meta: Meta<typeof SwipeRow> = {
  title: 'Layout/SwipeRow',
  component: SwipeRow,
  parameters: { layout: 'padded', viewport: { defaultViewport: 'mobile1' } },
}
export default meta
type Story = StoryObj<typeof SwipeRow>

function Phone({ children }: { children: React.ReactNode }) {
  return <Box sx={{ width: 375, p: '0 14px', bgcolor: tokens.colors.background, overflow: 'hidden' }}>{children}</Box>
}

function Card({ title, lines = 3, height = 150 }: { title: string; lines?: number; height?: number }) {
  return (
    <Box sx={{ boxSizing: 'border-box', height, p: '14px', bgcolor: tokens.colors.white, border: `1px solid ${tokens.colors.divider}`, borderRadius: `${tokens.radius.card}px` }}>
      <Box sx={{ fontWeight: 800, fontSize: 14 }}>{title}</Box>
      {Array.from({ length: lines }, (_, i) => (
        <Box key={`l${String(i)}`} sx={{ mt: 1, fontSize: 12.5, color: tokens.colors.textSecondary }}>
          Line {i + 1}
        </Box>
      ))}
    </Box>
  )
}

export const ThreeQuoteCards: Story = {
  render: () => (
    <Phone>
      <SwipeRow label="Quotes" itemWidth={300} gap={12}>
        <Card title="Mama Thrift" height={190} />
        <Card title="Nyota Bales" height={190} />
        <Card title="Kisii Wholesale" height={190} />
      </SwipeRow>
    </Phone>
  ),
}

export const FiveMetricCards: Story = {
  render: () => (
    <Phone>
      <SwipeRow label="Performance" itemWidth={130} gap={8}>
        {['Orders', 'Revenue', 'Views', 'Saves', 'Reviews'].map((t) => (
          <Card key={t} title={t} lines={1} height={96} />
        ))}
      </SwipeRow>
    </Phone>
  ),
}

export const OneCard: Story = {
  render: () => (
    <Phone>
      <SwipeRow label="Quotes" itemWidth="100%">
        <Card title="Mama Thrift" height={190} />
      </SwipeRow>
    </Phone>
  ),
}

/** The phone compare screen: quote cards with page dots. */
export const PhoneCompare: Story = {
  render: () => (
    <Phone>
      <SwipeRow label="Quotes to compare" itemWidth={300} gap={12}>
        <Card title="Mama Thrift · KES 18,000" height={210} />
        <Card title="Nyota Bales · KES 17,400" height={210} />
        <Card title="Kisii Wholesale · KES 19,200" height={210} />
      </SwipeRow>
    </Phone>
  ),
}

/** The phone Performance row of metric cards. */
export const PhonePerformance: Story = {
  render: () => (
    <Phone>
      <SwipeRow label="This week" itemWidth={130} gap={8}>
        {['Orders', 'Revenue', 'Views', 'Saves', 'Reviews'].map((t) => (
          <Card key={t} title={t} lines={2} height={96} />
        ))}
      </SwipeRow>
    </Phone>
  ),
}