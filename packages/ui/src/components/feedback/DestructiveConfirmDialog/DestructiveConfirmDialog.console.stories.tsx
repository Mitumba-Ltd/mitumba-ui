/* eslint-disable react/jsx-props-no-spreading */
import React, { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import Box from '@mui/material/Box'
import { DestructiveConfirmDialog } from './DestructiveConfirmDialog'
import { SegmentedChoice } from '../../selection/SegmentedChoice'
import { MitumbaBanner } from '../MitumbaBanner'

const meta: Meta<typeof DestructiveConfirmDialog> = {
  title: 'Feedback/DestructiveConfirmDialog/Console look',
  component: DestructiveConfirmDialog,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
}
export default meta
type Story = StoryObj<typeof DestructiveConfirmDialog>

const reasons = [
  { value: 'sold', title: 'I sold it elsewhere', description: 'The piece is marked sold.' },
  { value: 'damaged', title: 'It is damaged', description: 'The piece goes back to draft for you to check.' },
  { value: 'other', title: 'Another reason', description: 'The piece stays listed.' },
]

const CANCEL_TITLE = 'Can\u2019t sell it?'

function Cancel({ error, submitting }: { error?: string; submitting?: boolean }) {
  const [reason, setReason] = useState<string | null>('sold')
  return (
    <DestructiveConfirmDialog
      look="console"
      open
      onClose={() => undefined}
      title={CANCEL_TITLE}
      description={'Achieng is refunded 1,400 in full and told why. Your trust score loses 5 points; three cancellations in 30 days pause your shop for 7 days.'}
      dismissLabel="Keep the order"
      confirmLabel="Cancel and refund"
      confirmDisabled={reason == null}
      error={error}
      submitting={submitting}
      onConfirm={() => Promise.resolve()}
    >
      <Box sx={{ display: 'grid', gap: '14px' }}>
        <SegmentedChoice layout="stack" marker="radio" selectedFill="light" label="Why" options={reasons} value={reason} onChange={setReason} />
        <MitumbaBanner appearance="strip" severity="info" icon="lightbulb">
          Sold it offline? Mark pieces sold in Listings as soon as they sell, so this does not happen.
        </MitumbaBanner>
      </Box>
    </DestructiveConfirmDialog>
  )
}

/** The cancel dialog of the order page: reason cards and a tip. */
export const CancelOrder: Story = { render: () => <Cancel /> }
export const WithError: Story = { render: () => <Cancel error="We could not cancel the order. Try again." /> }
export const Busy: Story = { render: () => <Cancel submitting /> }
export const Phone: Story = { render: () => <Cancel />, parameters: { viewport: { defaultViewport: 'mobile1' } } }

export const ReportDialog: Story = {
  args: {
    look: 'console',
    open: true,
    width: 470,
    onClose: () => undefined,
    title: 'Report this conversation',
    description: 'Our team reads every report. The other person is not told who reported them.',
    dismissLabel: 'Cancel',
    confirmLabel: 'Send report',
    onConfirm: () => Promise.resolve(),
  },
}

const blockers = [
  { id: 'orders', icon: 'receipt_long', title: '5 orders in progress', hint: 'Finish or cancel them first.', href: '#orders' },
  { id: 'payout', icon: 'payments', title: 'KES 14,957 still to be paid out', hint: 'Wait for the last payout.', href: '#payouts' },
  { id: 'dispute', icon: 'gavel', title: '1 open dispute', hint: 'A decision is due Friday.' },
]

/** A blocked close: the blockers are listed and confirm stays disabled. */
export const BlockedClose: Story = {
  args: {
    look: 'console',
    open: true,
    onClose: () => undefined,
    title: 'Close Wanjiru Vintage',
    description: 'This permanently closes the store and removes all its listings. Completed order history is kept. It can\u2019t be undone.',
    confirmLabel: 'Close the shop',
    blockers,
    onConfirm: () => Promise.resolve(),
  },
}
