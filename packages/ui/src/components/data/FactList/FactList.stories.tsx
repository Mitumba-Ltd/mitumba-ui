import React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import Box from '@mui/material/Box'
import { FactList } from './FactList'

const meta: Meta<typeof FactList> = {
  title: 'Data/FactList',
  component: FactList,
  tags: ['autodocs'],
  decorators: [(S, ctx) => <Box sx={{ width: (ctx.parameters.width as number | undefined) ?? 460, maxWidth: '100%' }}><S /></Box>],
}
export default meta
type Story = StoryObj<typeof FactList>

/** What was matched. */
export const Matched: Story = {
  args: {
    'aria-label': 'Your payout',
    items: [
      { icon: 'account_balance_wallet', label: 'Payouts to', value: 'Alpha Pay 0700 *** 678' },
      { icon: 'how_to_reg', label: 'Name check', value: 'Matched' },
      { icon: 'event', label: 'Next payout', value: 'Friday 18 December' },
    ],
  },
}

/** What was read from the ID. */
export const Verified: Story = {
  args: {
    'aria-label': 'Your details',
    items: [
      { icon: 'badge', label: 'Name as registered', value: 'Jane Doe' },
      { icon: 'pin', label: 'ID ending', value: '*** 4321' },
      { icon: 'account_balance_wallet', label: 'Payouts go to', value: 'Alpha Pay 0700 *** 678' },
    ],
  },
}

/** What is in review. */
export const InReview: Story = {
  args: {
    'aria-label': 'In review',
    items: [
      { icon: 'send', label: 'Sent', value: 'Today, 14:05' },
      { icon: 'photo_camera', label: 'Photos', value: '2 of 2' },
      { icon: 'lock_clock', label: 'Held until then', value: '4,250' },
    ],
  },
}

/** A long value wraps under its label on a narrow phone instead of being cut. */
export const NarrowPhoneWrap: Story = {
  decorators: [(S) => <Box sx={{ width: 300 }}><S /></Box>],
  args: {
    'aria-label': 'Your payout',
    items: [
      { icon: 'account_balance_wallet', label: 'Payouts to', value: 'Alpha Pay 0700 *** 678 in the name of Jane Wanjiru Doe' },
      { icon: 'how_to_reg', label: 'Name check', value: 'Matched' },
    ],
  },
}

export const SingleRow: Story = { args: { items: [{ icon: 'how_to_reg', label: 'Name check', value: 'Matched' }] } }

/** The chosen payout and identity screens: the box under the status line. */
export const ChosenPayoutReady: Story = Matched

/** The chosen settings lists: a titled card of icon rows. */
export const IconsLook: StoryObj<typeof FactList> = { args: { look: 'icons', title: 'We remove', items: [{ icon: 'delete_outline', label: 'Your profile and photo', tone: 'error' }, { icon: 'delete_outline', label: 'Your messages', tone: 'error' }] } }

/** The chosen shop about page (shop-about V1): the facts grid inside the "About the shop" card. */
export const ShopFacts: StoryObj<typeof FactList> = {
  args: { look: 'tiles', 'aria-label': 'Shop facts', items: [{ icon: 'location_on', label: 'Based in', value: 'Nairobi' }, { icon: 'calendar_today', label: 'Selling on Mitumba', value: 'Since 2023' }, { icon: 'schedule', label: 'Replies in', value: 'About an hour' }, { icon: 'local_shipping', label: 'Ships within', value: '2 days' }] },
  parameters: { layout: 'padded', width: 654 },
  decorators: [(S) => <Box sx={{ boxSizing: 'border-box', bgcolor: '#fff', p: '20px', border: '1px solid #EAEAE7', borderRadius: '16px' }}><S /></Box>],
}
