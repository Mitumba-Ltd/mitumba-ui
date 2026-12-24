import React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import { MitumbaPrimaryButton } from './MitumbaPrimaryButton'
import type { ButtonHeight, MitumbaPrimaryButtonProps } from './MitumbaPrimaryButton.types'

const meta: Meta<typeof MitumbaPrimaryButton> = {
  title: 'Foundation/MitumbaPrimaryButton/Console',
  component: MitumbaPrimaryButton,
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof MitumbaPrimaryButton>

const row = { display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '12px' } as const
const HEIGHTS: ButtonHeight[] = [34, 36, 38, 40, 42, 44, 48, 52]
const KINDS: NonNullable<MitumbaPrimaryButtonProps['variant']>[] = ['greenDark', 'outline', 'ghost', 'destructive', 'dangerOutline']

export const EveryHeight: Story = {
  render: () => (
    <Box sx={{ display: 'grid', gap: '12px' }}>
      {HEIGHTS.map((h) => (
        <Box key={h} sx={row}>
          <MitumbaPrimaryButton variant="greenDark" height={h} density="console" label={`Save changes (${h})`} />
          <MitumbaPrimaryButton variant="outline" height={h} density="console" label="Back" startIcon="arrow_back" />
        </Box>
      ))}
    </Box>
  ),
}

export const EveryKind: Story = {
  render: () => (
    <Box sx={row}>
      {KINDS.map((v) => <MitumbaPrimaryButton key={v} variant={v} height={44} label={v} />)}
    </Box>
  ),
}

export const Disabled: Story = {
  render: () => (
    <Box sx={row}>
      {KINDS.map((v) => <MitumbaPrimaryButton key={v} variant={v} height={44} label={`${v} disabled`} disabled />)}
      <MitumbaPrimaryButton variant="dangerOutline" height={40} label="Close the shop" startIcon="lock" disabled />
    </Box>
  ),
}

export const Busy: Story = {
  render: () => (
    <Box sx={row}>
      {KINDS.map((v) => <MitumbaPrimaryButton key={v} variant={v} height={44} label={`${v} busy`} loading />)}
    </Box>
  ),
}

/** The two buttons of a step card: 44 px, with leading icons. */
export const StepCardActions: Story = {
  render: () => (
    <Box sx={row}>
      <MitumbaPrimaryButton variant="greenDark" height={44} startIcon="check_circle" label="Confirm it is available" />
      <MitumbaPrimaryButton variant="outline" height={44} label="I can not sell it" />
    </Box>
  ),
}

/** The cancel dialog: ghost keeps the order, destructive cancels. */
export const CancelDialogActions: Story = {
  render: () => (
    <Box sx={row}>
      <MitumbaPrimaryButton variant="ghost" height={44} label="Keep the order" />
      <MitumbaPrimaryButton variant="destructive" height={44} label="Cancel and refund" />
    </Box>
  ),
}

/** The dark save bar: white and translucent pills at 38 px. */
export const DarkBar: Story = {
  render: () => (
    <Box sx={{ ...row, p: '14px 18px', borderRadius: '16px', backgroundColor: tokens.colors.greenDark, justifyContent: 'flex-end' }}>
      <MitumbaPrimaryButton variant="onDarkSubtle" height={38} label="Discard" />
      <MitumbaPrimaryButton variant="onDark" height={38} label="Save changes" />
    </Box>
  ),
}

/** Page header and row actions: 40 px with icons, 36 px in a banner, 34 px on a tile. */
export const HeadersAndTiles: Story = {
  render: () => (
    <Box sx={{ display: 'grid', gap: '12px' }}>
      <Box sx={row}>
        <MitumbaPrimaryButton variant="outline" height={40} startIcon="visibility" label="View in shop" />
        <MitumbaPrimaryButton variant="greenDark" height={40} startIcon="save" label="Save changes" />
        <MitumbaPrimaryButton variant="ghost" height={40} label="Save as draft" />
      </Box>
      <Box sx={row}>
        <MitumbaPrimaryButton variant="greenDark" height={36} label="Set up" />
        <MitumbaPrimaryButton variant="greenDark" height={34} label="Ask for a price" />
        <MitumbaPrimaryButton variant="outline" height={34} startIcon="chat" label="Message" />
      </Box>
    </Box>
  ),
}

export const DeclineQuote: Story = {
  render: () => <MitumbaPrimaryButton variant="dangerOutline" height={40} label="Decline" />,
}
