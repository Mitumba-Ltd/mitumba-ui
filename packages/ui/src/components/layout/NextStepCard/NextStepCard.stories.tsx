/* eslint-disable react/jsx-props-no-spreading, react/function-component-definition */
import React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import { MitumbaPrimaryButton } from '../../foundation/MitumbaPrimaryButton'
import { DeadlineChip } from '../../data/StatusChip'
import { NextStepCard } from './NextStepCard'

const meta: Meta<typeof NextStepCard> = {
  title: 'Layout/NextStepCard',
  component: NextStepCard,
  tags: ['autodocs'],
  decorators: [(S) => <Box sx={{ width: 640, p: 2, bgcolor: tokens.colors.background }}><S /></Box>],
}
export default meta
type Story = StoryObj<typeof NextStepCard>

const { colors, radius } = tokens

const deadline = <DeadlineChip label="3 h left" tone="urgent" />

const confirmActions = (
  <>
    <MitumbaPrimaryButton variant="greenDark" height={44} startIcon="check_circle" label={'Confirm it\u2019s available'} />
    <MitumbaPrimaryButton variant="outline" height={44} label={'I can\u2019t sell it'} />
  </>
)

/** A plain stand-in for a choice card, so this story needs no other component. */
const Choice = ({ on, title, line }: { on?: boolean; title: string; line: string }) => (
  <Box sx={{ p: '14px', borderRadius: `${radius.control}px`, border: on ? `2px solid ${colors.greenDark}` : `1px solid ${colors.border}`, bgcolor: on ? colors.greenLight : colors.white }}>
    <Box sx={{ fontSize: 14, fontWeight: 700 }}>{title}</Box>
    <Box sx={{ fontSize: 12.5, color: colors.textSecondary }}>{line}</Box>
  </Box>
)

export const ConfirmStep: Story = {
  args: {
    icon: 'task_alt',
    title: 'Confirm it\u2019s available',
    deadline,
    description: 'Check the piece is still with you. The buyer has paid 1,400; it is held until they have the piece.',
    actions: confirmActions,
  },
}

/** The confirm step in its journey: the raised shadow of the current step. */
export const Raised: Story = { args: { ...ConfirmStep.args, elevation: 'raised' } }

export const Ready: Story = {
  args: {
    icon: 'inventory_2',
    title: 'Parcel is ready',
    deadline,
    description: 'Pack the piece, then choose how it reaches the pickup point.',
    children: (
      <Box sx={{ display: 'grid', gap: '10px' }}>
        <Choice on title={'I\u2019ll drop it off (free)'} line="Kimathi House, Kimathi Street. Open until 7 pm." />
        <Choice title="Deliver for me" line="A rider collects from your stall today." />
      </Box>
    ),
    actions: <MitumbaPrimaryButton variant="greenDark" height={44} startIcon="inventory_2" label="Parcel is ready" />,
  },
}

export const Delivered: Story = {
  args: {
    icon: 'local_shipping',
    tone: 'info',
    title: 'Delivered',
    description: 'The buyer has until Wed 16 Dec, 15:10 to raise a problem; then you are paid.',
    info: { icon: 'local_shipping', text: 'Pickup point \u00b7 PM-77821-NY', action: <a href="#track">Track</a> },
  },
}

export const Tones: Story = {
  render: () => (
    <Box sx={{ display: 'grid', gap: 2 }}>
      {(['warn', 'info', 'earth', 'done', 'muted', 'error'] as const).map((tone) => (
        <NextStepCard key={tone} icon="radio_button_checked" tone={tone} title={`Tone ${tone}`} titleLevel={3} />
      ))}
    </Box>
  ),
}

export const Phone: Story = {
  decorators: [(S) => <Box sx={{ width: 358 }}><S /></Box>],
  args: { ...ConfirmStep.args, density: 'phone' },
}

/** On a phone the actions can live in an ActionBar: leave `actions` out and the card draws no buttons row. */
export const PhoneWithoutActions: Story = {
  decorators: [(S) => <Box sx={{ width: 358 }}><S /></Box>],
  args: { ...ConfirmStep.args, density: 'phone', actions: undefined },
}

const Field = ({ label, value }: { label: string; value: string }) => (
  <Box sx={{ display: 'grid', gap: '6px' }}>
    <Box sx={{ fontSize: 12.5, fontWeight: 700 }}>{label}</Box>
    <Box sx={{ height: 44, display: 'flex', alignItems: 'center', px: '14px', borderRadius: `${radius.lg}px`, border: `1px solid ${colors.border}`, fontSize: 14 }}>{value}</Box>
  </Box>
)

export const Counter: Story = {
  args: {
    icon: 'receipt_long',
    title: 'Record the handover',
    deadline,
    description: 'Take the parcel to the coach counter, then record the waybill number and the fare from the receipt.',
    children: (
      <Box sx={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: '12px' }}>
        <Field label="Waybill number" value="EC-NBO-" />
        <Field label="Fare" value="350 KES" />
      </Box>
    ),
    actions: <MitumbaPrimaryButton variant="greenDark" height={44} startIcon="receipt_long" label="Record the handover" />,
  },
}

export const WholesalePack: Story = {
  args: {
    icon: 'warehouse',
    title: 'Pack for depot pickup',
    deadline,
    description: 'Pack both bales and tag them with the collection code.',
    children: (
      <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
        <Field label="Collection code" value="K7Q-482" />
        <Field label="Depot" value="Stall 112" />
      </Box>
    ),
    actions: (
      <>
        <MitumbaPrimaryButton variant="greenDark" height={44} label="Mark packed" />
        <MitumbaPrimaryButton variant="outline" height={44} label="Print tags" />
      </>
    ),
  },
}

export const DisputeBody: Story = {
  args: {
    icon: 'gavel',
    tone: 'error',
    title: 'Respond to the dispute',
    deadline: <DeadlineChip label="Overdue by 2 h" tone="overdue" />,
    children: (
      <Box sx={{ p: '14px', borderRadius: `${radius.control}px`, bgcolor: colors.background, fontSize: 13.5 }}>
        <strong>Not as described.</strong> The colour is darker than the photos.
      </Box>
    ),
    actions: (
      <>
        <MitumbaPrimaryButton variant="greenDark" height={44} startIcon="send" label="Send my side" />
        <MitumbaPrimaryButton variant="outline" height={44} label="Accept and refund" />
      </>
    ),
  },
}
