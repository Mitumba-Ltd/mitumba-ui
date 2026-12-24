/* eslint-disable react/jsx-props-no-spreading */
import React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import { HeldOrderRow } from './HeldOrderRow'
import { HeldMoneyNotice } from '../../feedback/HeldMoneyNotice/HeldMoneyNotice'

const PHOTO =
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='48' height='48'><rect width='48' height='48' fill='%23b5651d'/><path d='M16 8h16l4 10-6 4v18H18V22l-6-4z' fill='%23f2c9a0'/></svg>"

const meta: Meta<typeof HeldOrderRow> = {
  title: 'Commerce/HeldOrderRow',
  component: HeldOrderRow,
  tags: ['autodocs'],
  args: {
    title: 'Floral summer dress',
    photoSrc: PHOTO,
    buyer: 'Mercy W.',
    deliveredText: 'Delivered Monday 14 December',
    amount: 4250,
    heldLabel: 'Held',
  },
}
export default meta
type Story = StoryObj<typeof HeldOrderRow>

const laptop = (Story: React.ComponentType) => (
  <Box sx={{ width: 760 }}>
    <Story />
  </Box>
)
const phone = (Story: React.ComponentType) => (
  <Box sx={{ width: 343 }}>
    <Story />
  </Box>
)

/** Laptop: 20 px side padding. */
export const Default: Story = { args: { compact: false }, decorators: [laptop] }
/** Phone: 16 px side padding. */
export const Compact: Story = { args: { compact: true }, decorators: [phone] }
/** No photo: the fallback icon on `earthLight`. */
export const PhotoFallback: Story = { args: { photoSrc: null, fallbackIcon: 'checkroom', compact: false }, decorators: [laptop] }
/** A photo that fails to load falls back the same way. */
export const PhotoBroken: Story = { args: { photoSrc: 'https://invalid.example/none.jpg', compact: false }, decorators: [laptop] }
/** Long title and second line stay on one line each; the amount and chip never shrink. */
export const LongText: Story = {
  args: {
    compact: true,
    title: 'Vintage corduroy jacket with silver buttons and a wide collar',
    buyer: 'Mercy Wanjiku Kamau',
    deliveredText: 'Delivered Wednesday 16 December',
    amount: 1234567,
  },
  decorators: [phone],
}
/** Pressable: the whole row is a button (hover and focus). */
export const Pressable: Story = {
  args: { compact: false, onPress: () => {} },
  decorators: [laptop],
  play: async ({ canvasElement }) => {
    canvasElement.querySelector('button')?.focus()
  },
}
/** `compact` unset: follows the `md` breakpoint. */
export const FollowsBreakpoint: Story = { decorators: [(S) => <Box sx={{ maxWidth: 760 }}><S /></Box>] }

const heading = (
  <Box component="h2" sx={{ m: 0, fontFamily: tokens.typography.fontFamilies.heading, fontSize: 16, fontWeight: 800, lineHeight: 1.2, color: tokens.colors.textPrimary }}>
    Coming to you
  </Box>
)
const notice = {
  amount: 4250,
  heading: '{amount} is waiting. Verify your identity to get paid.',
  description: 'Your money is held safely until then, never lost. It takes about 2 minutes.',
  actionLabel: 'Verify my identity',
  onAction: () => {},
}

/** The chosen Money page (laptop, 1280): the notice, then one row under "Coming to you". */
export const ChosenMoneyWaitingLaptop: Story = {
  render: (args) => (
    <Box sx={{ width: 760, display: 'grid', gap: '16px' }}>
      <HeldMoneyNotice {...notice} compact={false} />
      <Box sx={{ display: 'grid', gap: '12px' }}>
        {heading}
        <Box component="ul" aria-label="Coming to you" sx={{ listStyle: 'none', m: 0, p: 0 }}>
          <li>
            <HeldOrderRow {...args} compact={false} />
          </li>
        </Box>
      </Box>
    </Box>
  ),
}

/** The chosen Money page (phone, 375). */
export const ChosenMoneyWaitingPhone: Story = {
  render: (args) => (
    <Box sx={{ width: 343, display: 'grid', gap: '16px' }}>
      <HeldMoneyNotice {...notice} compact />
      <Box sx={{ display: 'grid', gap: '12px' }}>
        {heading}
        <Box component="ul" aria-label="Coming to you" sx={{ listStyle: 'none', m: 0, p: 0 }}>
          <li>
            <HeldOrderRow {...args} compact />
          </li>
        </Box>
      </Box>
    </Box>
  ),
  parameters: { viewport: { defaultViewport: 'mobile' } },
}
