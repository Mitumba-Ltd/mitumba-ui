import React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import Box from '@mui/material/Box'
import { MitumbaBanner } from './MitumbaBanner'

const meta: Meta<typeof MitumbaBanner> = {
  title: 'Feedback/MitumbaBanner/Urgent strip and notice',
  component: MitumbaBanner,
  tags: ['autodocs'],
  decorators: [(S) => <Box sx={{ width: 880 }}><S /></Box>],
}
export default meta
type Story = StoryObj<typeof MitumbaBanner>

const photo = { src: 'https://picsum.photos/seed/strip/64/64' }

/** An overdue order: a photo, a bold lead-in, a border and a solid action. */
export const UrgentStrip: Story = {
  args: {
    appearance: 'strip',
    severity: 'error',
    media: photo,
    lead: 'Overdue by 2 h',
    bordered: true,
    actionVariant: 'solid',
    actionLabel: 'Record the waybill',
    onAction: () => undefined,
    children: 'Hand in Mercy\u2019s parcel at the Easy Coach counter \u00b7 MB-48166',
  },
}

/** The overdue strip on the console Home. */
export const OverdueStrip: Story = {
  args: { ...UrgentStrip.args, media: { ...photo, alt: 'Linen wrap dress' } },
}

export const StripWithLeadOnly: Story = {
  args: { appearance: 'strip', severity: 'warning', lead: 'Due today', children: 'Confirm the piece is still available.', bordered: true },
}

/** The shop is paused. */
export const NoticeWarn: Story = {
  args: {
    appearance: 'notice',
    severity: 'warning',
    icon: 'pause_circle',
    title: 'Your shop is paused',
    children: 'Buyers cannot see your pieces or place orders until you turn it back on.',
    actionLabel: 'Turn it back on',
    onAction: () => undefined,
  },
}

/** Being verified. */
export const NoticeInfo: Story = {
  args: {
    appearance: 'notice',
    severity: 'info',
    icon: 'hourglass_top',
    title: 'We are checking your details',
    children: 'This usually takes one working day. You can keep adding pieces meanwhile.',
    actionLabel: 'See what we need',
    onAction: () => undefined,
  },
}

/** Below 600 px the action becomes a text link under the body. */
export const NoticePhone: Story = {
  decorators: [(S) => <Box sx={{ width: 358 }}><S /></Box>],
  args: NoticeWarn.args,
  parameters: { viewport: { defaultViewport: 'mobile1' } },
}

export const NoticeWithoutAction: Story = {
  args: { appearance: 'notice', severity: 'info', title: 'Saved', children: 'Your changes are live.' },
}
