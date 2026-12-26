/* eslint-disable react/jsx-props-no-spreading */
import React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import Box from '@mui/material/Box'
import { MitumbaAvatar } from '../../foundation/MitumbaAvatar'
import { StatusChip } from '../StatusChip'
import { InvitationCard } from './InvitationCard'

const meta: Meta<typeof InvitationCard> = {
  title: 'Data/InvitationCard',
  component: InvitationCard,
  tags: ['autodocs'],
  args: {
    mark: <MitumbaAvatar shape="square" size={44} tone="earth" name="Corner Stall" />,
    name: 'Corner Stall',
    tag: <StatusChip label="Retail" tone="neutral" size="sm" />,
    line: 'Hassan Abdi invited you as Manager · expires in 3 days',
    allows: <>As <b>Manager</b> you can list items, answer buyers and fulfil orders. You can’t change payouts.</>,
    onAccept: () => {},
    onDecline: () => {},
  },
  decorators: [(S) => <Box sx={{ width: 720 }}><S /></Box>],
}
export default meta
type Story = StoryObj<typeof InvitationCard>

const phone = [(S: React.ComponentType) => <Box sx={{ width: 343 }}><S /></Box>]
export const Regular: Story = {}
export const Compact: Story = { args: { density: 'compact', mark: <MitumbaAvatar shape="square" size={40} tone="earth" name="Corner Stall" /> }, decorators: phone, parameters: { viewport: { defaultViewport: 'mobile' } } }
export const WithStepUp: Story = { args: { stepUp: { text: 'Confirm it’s you with your second factor before you accept.', actionLabel: 'Confirm it’s you', onAction: () => {} } } }
export const BusyAccepting: Story = { args: { busy: 'accept' } }
export const BusyDeclining: Story = { args: { busy: 'decline' } }
export const WithError: Story = { args: { error: 'We couldn’t accept the invitation. Try again.' } }
/** The invitation in a list of invitations. */
export const ChosenListInvitation: Story = { args: { density: 'compact' }, decorators: phone }
/** The invitation at the top of a manager's page. */
export const ChosenManagerInvitation: Story = Regular
