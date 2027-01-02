import React, { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import { MitumbaPrimaryButton } from '../../foundation/MitumbaPrimaryButton'
import { ActionBar } from './ActionBar'

const { colors } = tokens

const meta: Meta<typeof ActionBar> = {
  title: 'Layout/ActionBar',
  component: ActionBar,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
}
export default meta
type Story = StoryObj<typeof ActionBar>

/** A frame that stands in for the page or sheet, so the bar can sit inside it with position absolute. */
function Frame({ children, width = '100%' }: { children: React.ReactNode; width?: number | string }) {
  return (
    <Box sx={{ position: 'relative', width, height: 280, maxWidth: '100%', overflow: 'hidden', backgroundColor: colors.background, border: `1px solid ${colors.divider}` }}>
      <Box sx={{ p: '24px', color: colors.textSecondary, fontSize: 14 }}>Page content</Box>
      {children}
    </Box>
  )
}

const ghost44 = (label: string) => <MitumbaPrimaryButton label={label} variant="ghost" height={44} />
const solid44 = (label: string, icon?: string) => <MitumbaPrimaryButton label={label} variant="greenDark" height={44} startIcon={icon} />
const outline48 = (label: string) => <MitumbaPrimaryButton label={label} variant="outline" height={48} />
const solid48 = (label: string) => <MitumbaPrimaryButton label={label} variant="greenDark" height={48} />

export const LightLaptop: Story = {
  render: () => (
    <Frame>
      <ActionBar layout="laptop" position="absolute" start={ghost44('Save as draft')} end={solid44('Continue', 'arrow_forward')} />
    </Frame>
  ),
}

export const LightPhoneTwoButtons: Story = {
  render: () => (
    <Frame width={375}>
      <ActionBar layout="phone" position="absolute" start={outline48('Save draft')} end={solid48('Publish')} flex={[1, 1.3]} />
    </Frame>
  ),
}

export const LightPhoneOneButton: Story = {
  render: () => (
    <Frame width={375}>
      <ActionBar layout="phone" position="absolute" end={solid48('Parcel is ready')} />
    </Frame>
  ),
}

export const Dark: Story = {
  render: () => (
    <Frame>
      <ActionBar
        tone="dark"
        layout="laptop"
        position="absolute"
        message="You changed the tagline and 2 counties"
        start={<MitumbaPrimaryButton label="Discard" variant="onDarkSubtle" height={38} />}
        end={<MitumbaPrimaryButton label="Save changes" variant="onDark" height={38} />}
      />
    </Frame>
  ),
}

export const Busy: Story = {
  render: () => (
    <Frame>
      <ActionBar layout="laptop" position="absolute" start={ghost44('Back')} end={<MitumbaPrimaryButton label="Publish" variant="greenDark" height={44} startIcon="publish" loading />} />
    </Frame>
  ),
}

export const Hidden: Story = {
  render: function Render() {
    const [open, setOpen] = useState(false)
    return (
      <Frame>
        <Box sx={{ p: '24px' }}>
          <MitumbaPrimaryButton label={open ? 'Hide the bar' : 'Show the bar'} variant="outline" height={40} onClick={() => setOpen(!open)} />
        </Box>
        <ActionBar
          tone="dark"
          layout="laptop"
          position="absolute"
          open={open}
          message="You changed the tagline"
          start={<MitumbaPrimaryButton label="Discard" variant="onDarkSubtle" height={38} onClick={() => setOpen(false)} />}
          end={<MitumbaPrimaryButton label="Save changes" variant="onDark" height={38} onClick={() => setOpen(false)} />}
        />
      </Frame>
    )
  },
}

/** The wizard footer of a listing step: Back on the left, Continue (or Publish on the last step) on the right. */
export const ListingStepFooter: Story = {
  render: () => (
    <Frame>
      <ActionBar layout="laptop" position="absolute" start={ghost44('Back')} end={solid44('Publish', 'publish')} />
    </Frame>
  ),
}

/** The phone quote form: Cancel and Send quote share the width 1 to 1.4. */
export const PhoneQuoteForm: Story = {
  render: () => (
    <Frame width={375}>
      <ActionBar layout="phone" position="absolute" start={outline48('Cancel')} end={solid48('Send quote')} />
    </Frame>
  ),
}

/** The shop page's unsaved-changes bar. */
export const ShopUnsavedBar: Story = {
  render: () => (
    <Frame>
      <ActionBar
        tone="dark"
        layout="laptop"
        position="absolute"
        message="You changed the shop name, the tagline and 2 counties"
        start={<MitumbaPrimaryButton label="Discard" variant="onDarkSubtle" height={38} />}
        end={<MitumbaPrimaryButton label="Save changes" variant="onDark" height={38} />}
      />
    </Frame>
  ),
}

/** The chosen profile save bar (`ac-profile-set` C): a white laptop bar, the change summary at the left, Discard and Save at the right. */
export const ChosenProfileSaveBar: Story = {
  render: () => (
    <Frame>
      <ActionBar position="absolute" layout="laptop" messageIcon="edit" message={<><strong>1 unsaved change</strong> · Display name</>} start={ghost44('Discard')} end={solid44('Save changes')} />
    </Frame>
  ),
}
