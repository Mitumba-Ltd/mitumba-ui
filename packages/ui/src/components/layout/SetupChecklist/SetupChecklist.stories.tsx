import React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import Box from '@mui/material/Box'
import { SetupChecklist } from './SetupChecklist'
import type { SetupChecklistItem, SetupChecklistLabels } from './SetupChecklist.types'

const labels: SetupChecklistLabels = {
  title: 'Get ready to sell',
  progress: '{done} of {total} done',
  waitingChip: 'Checking',
  optional: 'optional',
  hide: 'Hide',
  readOnlyNote: "The owner is finishing setup. You can't change these.",
  seeAll: 'See all',
  next: 'Next: {item}',
  foldedTitle: "Almost ready: we're checking your ID",
  foldedDescription: 'Usually within 1 business day. Your other 3 steps are done.',
  businessDetails: 'Business details',
  readOnlyShort: 'The owner is finishing setup',
}

const items: SetupChecklistItem[] = [
  { id: 'phone', icon: 'phone_iphone', title: 'Verify your phone', description: 'A code by SMS', doneSummary: 'Verified · 0712 ••• 678', status: 'done', required: true },
  { id: 'payout', icon: 'payments', title: 'Add a payout number', description: 'Where your money goes', status: 'todo', required: true, actionLabel: 'Add', primary: true },
  { id: 'identity', icon: 'badge', title: 'Verify your identity', description: 'A photo of your ID', status: 'todo', required: true, actionLabel: 'Verify' },
  { id: 'terms', icon: 'handshake', title: 'Accept the seller terms', description: 'Fees and refunds', status: 'todo', required: true, actionLabel: 'Review' },
  { id: 'logo', icon: 'image', title: 'Add a shop logo', description: 'Buyers see it first', status: 'todo', required: false, actionLabel: 'Upload' },
]

const waitingOnly: SetupChecklistItem[] = items.map((i) => (i.id === 'identity' ? { ...i, status: 'waiting' } : { ...i, status: 'done', doneSummary: 'Done' }))

const meta: Meta<typeof SetupChecklist> = {
  title: 'Layout/SetupChecklist',
  component: SetupChecklist,
  tags: ['autodocs'],
  args: { items, variant: 'tiles', labels, onAction: () => {}, onHide: () => {}, onSeeAll: () => {} },
}
export default meta
type Story = StoryObj<typeof SetupChecklist>

const laptop = (Story: React.ComponentType) => (
  <Box sx={{ width: 1180 }}>
    <Story />
  </Box>
)
const phone = (Story: React.ComponentType) => (
  <Box sx={{ width: 343 }}>
    <Story />
  </Box>
)
const phoneParams = { viewport: { defaultViewport: 'mobile' } }

export const TilesLaptop: Story = { args: { compact: false }, decorators: [laptop] }
export const TilesPhone: Story = { args: { compact: true }, decorators: [phone], parameters: phoneParams }
export const TilesReadOnly: Story = { args: { compact: false, readOnly: true }, decorators: [laptop] }
export const ListLaptop: Story = { args: { variant: 'list', compact: false }, decorators: [(S) => <Box sx={{ width: 640 }}><S /></Box>] }
export const ListPhone: Story = { args: { variant: 'list', compact: true }, decorators: [phone], parameters: phoneParams }
export const ListReadOnly: Story = { args: { variant: 'list', readOnly: true, compact: false }, decorators: [(S) => <Box sx={{ width: 640 }}><S /></Box>] }
export const NextPhone: Story = { args: { variant: 'next', compact: true }, decorators: [phone], parameters: phoneParams }
export const NextLaptop: Story = { args: { variant: 'next', compact: false }, decorators: [(S) => <Box sx={{ width: 640 }}><S /></Box>] }
export const NextReadOnly: Story = { args: { variant: 'next', readOnly: true }, decorators: [phone] }
export const FoldedLaptop: Story = { args: { variant: 'folded', items: waitingOnly, compact: false }, decorators: [(S) => <Box sx={{ width: 640 }}><S /></Box>] }
export const FoldedPhone: Story = { args: { variant: 'folded', items: waitingOnly, compact: true }, decorators: [phone], parameters: phoneParams }
export const AccordionReadOnly: Story = {
  args: { variant: 'accordion', readOnly: true, items: items.map((i) => (i.id === 'identity' ? { ...i, status: 'waiting' } : i)) },
  decorators: [(S) => <Box sx={{ width: 520 }}><S /></Box>],
}
export const Loading: Story = { args: { variant: 'list', state: 'loading' }, decorators: [(S) => <Box sx={{ width: 640 }}><S /></Box>] }
export const ErrorState: Story = {
  args: { variant: 'list', state: 'error', errorMessage: "We couldn't load your setup steps. Your shop is open and nothing is lost.", retryLabel: 'Try again', onRetry: () => {} },
  decorators: [(S) => <Box sx={{ width: 640 }}><S /></Box>],
}
export const AllDone: Story = {
  args: { variant: 'list', state: 'allDone', allDoneTitle: "You're ready to sell", allDoneDescription: "Payouts go to M-Pesa 0712 ••• 678. This card won't show again.", onDismissAllDone: () => {} },
  decorators: [(S) => <Box sx={{ width: 640 }}><S /></Box>],
}

/** Home on a laptop: tiles, one per item. */
export const ChosenHomeLaptop: Story = TilesLaptop
/** Home on a phone: two tile columns, required items only. */
export const ChosenHomePhone: Story = TilesPhone
/** Beside "Your shop is open" on a laptop: the list card. */
export const ChosenShopOpenLaptop: Story = ListLaptop
/** "Your shop is open" on a phone: the next-step card. */
export const ChosenShopOpenPhone: Story = NextPhone

// ---------------------------------------------------------------- no sideways scroll on a phone
const longItems: SetupChecklistItem[] = [
  { id: 'phone', icon: 'phone_iphone', title: 'Verify your phone number for deliveries', description: 'A code by SMS to the number buyers and riders call', doneSummary: 'Verified', status: 'done', required: true },
  { id: 'payout', icon: 'payments', title: 'Add a payout number for your money', description: 'Where your money goes after each delivered order', status: 'todo', required: true, actionLabel: 'Add', primary: true },
  { id: 'identity', icon: 'badge', title: 'Verify your identity with a photo', description: 'A photo of your ID and a selfie', status: 'waiting', required: true },
  { id: 'terms', icon: 'handshake', title: 'Accept the seller terms and the fees', description: 'Fees, refunds and what happens in a dispute', status: 'todo', required: true, actionLabel: 'Review' },
  { id: 'logo', icon: 'image', title: 'Add a shop logo', description: 'Buyers see it first', status: 'todo', required: false, actionLabel: 'Upload' },
]
const variants = ['tiles', 'list', 'next', 'folded', 'accordion'] as const
/** A page of the given width (16 px side padding) with every variant, long text. It must not scroll sideways. */
const narrowPage = (width: number) => (
  <Box sx={{ width, boxSizing: 'border-box', px: '16px', display: 'grid', gap: '24px', outline: '1px dashed #9A9A93' }}>
    {variants.map((variant) => (
      <SetupChecklist key={variant} items={longItems} variant={variant} labels={labels} compact onAction={() => {}} onHide={() => {}} onSeeAll={() => {}} />
    ))}
  </Box>
)
export const LongTextPhone320: Story = { render: () => narrowPage(320), parameters: phoneParams }
export const LongTextPhone375: Story = { render: () => narrowPage(375), parameters: phoneParams }

// ---------------------------------------------------------------- numbered
const numberedItems: SetupChecklistItem[] = [
  { id: 'shop', icon: 'storefront', title: 'Name your shop', description: 'Buyers see this first', doneSummary: 'Your shop has a name', status: 'done', required: true },
  { id: 'listing', icon: 'add_photo_alternate', title: 'List your first item', description: 'Photos, a price and a size', status: 'todo', required: true, actionLabel: 'List an item', main: true },
  { id: 'payout', icon: 'payments', title: 'Add a payout destination', description: 'Where your money goes', status: 'todo', required: true, actionLabel: 'Add' },
  { id: 'identity', icon: 'badge', title: 'Verify your identity', description: 'A photo of your ID', status: 'todo', required: true, actionLabel: 'Verify' },
  { id: 'publish', icon: 'public', title: 'Open your shop to buyers', description: 'Visible once you are verified', status: 'locked', lockedReason: "Opens once you're verified", required: true },
]
const numberedLabels: SetupChecklistLabels = { ...labels, title: 'Get your shop ready' }
const numberedWidth = (S: React.ComponentType) => <Box sx={{ width: 760 }}><S /></Box>

/** One step done, the next one tinted, one locked. */
export const NumberedNew: Story = { args: { variant: 'numbered', items: numberedItems, labels: numberedLabels, compact: false, progress: { done: 1, total: 5, text: '1 of 5 done' } }, decorators: [numberedWidth] }
export const NumberedAllDone: Story = {
  args: { variant: 'numbered', items: numberedItems.map((i) => ({ ...i, status: 'done', main: false })), labels: numberedLabels, compact: false },
  decorators: [numberedWidth],
}
export const NumberedPhone: Story = { args: { variant: 'numbered', items: numberedItems, labels: numberedLabels, compact: true }, decorators: [phone], parameters: phoneParams }
export const NumberedReadOnly: Story = { args: { variant: 'numbered', items: numberedItems, labels: numberedLabels, compact: false, readOnly: true }, decorators: [numberedWidth] }
/** The wholesale store waiting for verification: the last step is locked. */
export const NumberedWholesalePending: Story = {
  args: {
    variant: 'numbered',
    labels: { ...labels, title: 'While we check' },
    compact: false,
    items: [
      { id: 'details', icon: 'badge', title: 'Send your business details', description: 'Registration and a contact', doneSummary: 'Sent', status: 'done', required: true },
      { id: 'payout', icon: 'payments', title: 'Add a payout destination', description: 'Where your money goes', status: 'todo', required: true, actionLabel: 'Add', main: true },
      { id: 'bale', icon: 'inventory_2', title: 'List your first bale', description: 'Photos, grade and price', status: 'locked', lockedReason: "Opens once you're verified", required: true },
    ],
  },
  decorators: [numberedWidth],
}
/** The new shop's list, as chosen. */
export const ChosenNewShopLaptop: Story = NumberedNew
