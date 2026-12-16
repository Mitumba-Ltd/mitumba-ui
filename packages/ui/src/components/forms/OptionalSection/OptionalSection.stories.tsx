import React, { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import Box from '@mui/material/Box'
import { OptionalSection } from './OptionalSection'

const meta: Meta<typeof OptionalSection> = {
  title: 'Forms/OptionalSection',
  component: OptionalSection,
  tags: ['autodocs'],
  decorators: [(S) => <Box sx={{ width: 420 }}><S /></Box>],
}
export default meta
type Story = StoryObj<typeof OptionalSection>

function Fields() {
  const [tagline, setTagline] = useState('')
  return (
    <label htmlFor="tagline" style={{ display: 'grid', gap: 7, fontFamily: 'Open Sans', fontSize: 14, fontWeight: 700 }}>
      Tagline
      <input id="tagline" value={tagline} onChange={(e) => setTagline(e.target.value)} style={{ height: 44, padding: '0 14px', fontSize: 15 }} />
    </label>
  )
}

const base = {
  icon: 'add_photo_alternate',
  title: 'Add a tagline, logo and banner',
  description: 'Optional. You can do this later.',
  children: <Fields />,
}

export const Closed: Story = { args: base }
export const Open: Story = { args: { ...base, defaultOpen: true } }

function ControlledDemo() {
  const [open, setOpen] = useState(false)
  return (
    <Box sx={{ display: 'grid', gap: 2 }}>
      {/* eslint-disable-next-line react/jsx-props-no-spreading */}
      <OptionalSection {...base} open={open} onOpenChange={setOpen} />
      <span>{open ? 'Open' : 'Closed'}</span>
    </Box>
  )
}
export const Controlled: Story = { render: () => <ControlledDemo /> }

/** The chosen shop step: the dashed row closed under the shop fields. */
export const ChosenShopStep: Story = { args: base }
