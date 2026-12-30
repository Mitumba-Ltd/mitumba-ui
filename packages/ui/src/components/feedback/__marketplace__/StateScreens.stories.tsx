import React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import Box from '@mui/material/Box'
import { MitumbaBanner } from '../MitumbaBanner/MitumbaBanner'
import { MitumbaToast } from '../MitumbaToast/MitumbaToast'
import { MitumbaSkeleton } from '../MitumbaSkeleton/MitumbaSkeleton'
import { ListingCardSkeleton } from '../../listing/ListingCardSkeleton/ListingCardSkeleton'
import { EmptyState } from '../EmptyState/EmptyState'
import { ErrorState } from '../ErrorState/ErrorState'
import { MitumbaPrimaryButton } from '../../foundation/MitumbaPrimaryButton'
import { StatusPanel } from '../StatusPanel/StatusPanel'

const meta: Meta = { title: 'Marketplace/State screens (chosen use)', parameters: { layout: 'padded' } }
export default meta
type Story = StoryObj

/** acct-account `ac-st-error` A and the other "couldn't load" strips: a notice with Try again. */
export const CouldntLoadNotice: Story = {
  render: () => (
    <Box sx={{ maxWidth: 696 }}>
      <MitumbaBanner appearance="inline" severity="error" actionLabel="Try again" onAction={() => undefined}>
        We couldn’t load your notification settings. Check your connection.
      </MitumbaBanner>
    </Box>
  ),
}

/** screens `offline` D: the floating "you are offline" toast with Try again. */
export const OfflineToast: Story = {
  render: () => (
    <MitumbaToast
      open
      severity="warning"
      duration={0}
      onClose={() => undefined}
      message="You are offline. Showing what you opened earlier. Cart, saved items and messages update when you reconnect."
      action={<button type="button">Try again</button>}
    />
  ),
}

/** home `home-loading` V1: page-shaped skeleton (heading, band of circles, card grid). */
export const HomeLoading: Story = {
  render: () => (
    <Box sx={{ maxWidth: 1214 }}>
      <Box sx={{ p: 3, borderRadius: '20px', bgcolor: 'greenLight' }}>
        <MitumbaSkeleton width={466} height={26} borderRadius={8} />
        <Box sx={{ mt: 1.5 }}><MitumbaSkeleton width={816} height={16} borderRadius={8} /></Box>
        <Box sx={{ mt: 2, display: 'flex', gap: '12px' }}>
          {Array.from({ length: 8 }, (_, i) => <MitumbaSkeleton key={i} variant="circular" width={88} height={88} />)}
        </Box>
      </Box>
      <Box sx={{ mt: 3, display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 2 }}>
        {Array.from({ length: 4 }, (_, i) => <ListingCardSkeleton key={i} variant="plain" />)}
      </Box>
    </Box>
  ),
}

/** acct-wholesale `wb-st-a`: a no-match page with a tile icon, a heading, a line, a quiet and a main action. */
export const EmptyWithNextStep: Story = {
  render: () => (
    <EmptyState
      variant="plain"
      media={{ kind: 'tile', icon: 'search_off' }}
      titleSize="lg"
      lineMaxWidth={420}
      title="No bales match all of these"
      subtitle="Try removing a filter, or ask wholesalers for exactly what you need."
      action={<MitumbaPrimaryButton variant="greenDark" height={44} label="Request bales" onClick={() => undefined} />}
      secondaryAction={<MitumbaPrimaryButton variant="greenOutline" height={44} label="Clear filters" onClick={() => undefined} />}
    />
  ),
}
export const ErrorWithRetry: Story = {
  render: () => <ErrorState variant="plain" type="network" title="The search did not run" subtitle="Your connection may have dropped. Your search is kept." onRetry={() => undefined} />,
}
export const StatusPanelDone: Story = {
  render: () => <StatusPanel icon="check_circle" tone="done" title="Thanks, your review is sent" description="It shows on the listing once the seller has seen it." />,
}

/** states `cart-st-error` B: the floating "keep what we had" strip with a Retry link. */
export const KeepWhatWeHadStrip: Story = {
  render: () => (
    <Box sx={{ maxWidth: 1230 }}>
      <MitumbaBanner appearance="inline" severity="error" actionVariant="link" actionLabel="Retry" onAction={() => undefined} sx={{ boxShadow: 3, borderRadius: '16px' }}>
        Could not refresh. Showing what we had a minute ago.
      </MitumbaBanner>
    </Box>
  ),
}
