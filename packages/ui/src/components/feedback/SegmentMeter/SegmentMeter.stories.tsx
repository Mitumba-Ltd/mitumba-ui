import React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import { SegmentMeter } from './SegmentMeter'

const meta: Meta<typeof SegmentMeter> = {
  title: 'Feedback/SegmentMeter',
  component: SegmentMeter,
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
}
export default meta
type Story = StoryObj<typeof SegmentMeter>

/** Five step bars with the caption below. */
export const Steps: Story = {
  render: () => (
    <Box sx={{ width: 347 }}>
      <SegmentMeter label="New listing progress" total={5} filled={2} caption="Step 2 of 5 · Details" />
    </Box>
  ),
}

/** The phone wizard bar: the page's white bar with the meter inside. */
export const PhoneWizardBar: Story = {
  render: () => (
    <Box sx={{ width: 375, p: '12px 14px', boxSizing: 'border-box', bgcolor: tokens.colors.white, borderBottom: `1px solid ${tokens.colors.divider}` }}>
      <SegmentMeter label="New listing progress" total={5} filled={2} caption="Step 2 of 5 · Details" />
    </Box>
  ),
}

/** Open requests used, 2 of 5. */
export const OpenRequests: Story = {
  render: () => (
    <SegmentMeter kind="usage" label="Open requests" total={5} filled={2} segment={{ width: 16, height: 6 }} gap={3} empty="sunken" caption="2 of 5 open requests" captionPlacement="after" />
  ),
}

/** Open requests used, 5 of 5. */
export const OpenRequestsFull: Story = {
  render: () => (
    <SegmentMeter kind="usage" label="Open requests" total={5} filled={5} segment={{ width: 16, height: 6 }} gap={3} empty="sunken" caption="5 of 5 open requests" captionPlacement="after" />
  ),
}

/** The restock ask meter with the caption first. */
export const RestockAskMeter: Story = {
  render: () => (
    <SegmentMeter kind="usage" label="Open requests" total={5} filled={2} segment={{ width: 16, height: 6 }} gap={3} empty="sunken" caption="2 of 5 open requests" captionPlacement="before" />
  ),
}

/** One bar per shop used. */
export const Shops: Story = {
  render: () => <SegmentMeter kind="usage" label="Shops" total={3} filled={3} segment={{ width: 22, height: 8 }} gap={3} />,
}

/** An order's six steps, the current one in warning. */
export const OrderProgress: Story = {
  render: () => (
    <Box sx={{ width: 260, mt: '10px' }}>
      <SegmentMeter label="Order progress" total={6} filled={2} current="warn" valueText="Step 3 of 6: pack the order" />
    </Box>
  ),
}

/** Overdue: the current step in error. */
export const OrderProgressOverdue: Story = {
  render: () => (
    <Box sx={{ width: 260 }}>
      <SegmentMeter label="Order progress" total={6} filled={2} current="error" valueText="Step 3 of 6: overdue" />
    </Box>
  ),
}

/** Orders by stage: proportional with a legend. */
export const Proportional: Story = {
  render: () => (
    <Box sx={{ width: 520 }}>
      <SegmentMeter
        label="Orders by stage"
        parts={[
          { label: 'Completed', value: 12, tone: 'green' },
          { label: 'In progress', value: 5, tone: 'warn' },
          { label: 'Cancelled', value: 3, tone: 'muted' },
        ]}
      />
    </Box>
  ),
}

/** A zero part is not drawn but stays in the legend. */
export const ProportionalWithZero: Story = {
  render: () => (
    <Box sx={{ width: 520 }}>
      <SegmentMeter
        label="Orders by stage"
        parts={[
          { label: 'Completed', value: 12, tone: 'green' },
          { label: 'In progress', value: 0, tone: 'warn' },
          { label: 'Cancelled', value: 3, tone: 'muted' },
        ]}
      />
    </Box>
  ),
}
