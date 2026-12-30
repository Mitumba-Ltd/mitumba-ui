/* eslint-disable react/jsx-props-no-spreading */
import React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import Box from '@mui/material/Box'
import { LabelledField } from './LabelledField'
import { OTPInput } from '../../forms/OTPInput'

const meta: Meta<typeof LabelledField> = {
  title: 'Foundation/LabelledField',
  component: LabelledField,
  tags: ['autodocs'],
  args: { label: 'Country', htmlFor: 'demo' },
  decorators: [(Story) => <Box sx={{ width: 360 }}><Story /></Box>],
}
export default meta
type Story = StoryObj<typeof LabelledField>

const input = <Box component="input" id="demo" sx={{ width: '100%', height: 52, boxSizing: 'border-box', px: 2 }} />

export const LabelOnly: Story = { args: { children: input } }
export const WithHelp: Story = { args: { help: 'Where your shop is based.', children: input } }
export const WithError: Story = { args: { error: 'Choose a country to continue.', children: input } }
export const Compact: Story = { args: { density: 'compact', help: 'Where your shop is based.', children: input } }
export const Cell: Story = { args: { density: 'cell', children: input } }

/** A select under the shared label, help and error lines. */
export const AroundASelect: Story = {
  render: (args) => (
    <LabelledField {...args} label="Business type" htmlFor="type" help="You can change this later.">
      <Box component="select" id="type" defaultValue="retail" sx={{ width: '100%', height: 52, boxSizing: 'border-box', px: 2 }}>
        <option value="retail">Retail</option>
        <option value="wholesale">Wholesale</option>
      </Box>
    </LabelledField>
  ),
}

/** A code input named by the label (`aria-labelledby`), with the error line below. */
export const AroundACodeInput: Story = {
  render: (args) => (
    <LabelledField {...args} label="Enter the code we sent" labelId="code-label" htmlFor={undefined} errorId="code-err" error="That code is wrong. Check it and try again.">
      <OTPInput variant="boxes" value="123456" onChange={() => undefined} onComplete={() => undefined} error errorId="code-err" aria-label="6-digit code" />
    </LabelledField>
  ),
}
const field = (props: Record<string, unknown>) => <div style={{ maxWidth: 420 }}><LabelledField htmlFor="s" label="Phone number" {...props}><input id="s" defaultValue="0712 345 678" style={{ width: '100%', height: 44, boxSizing: 'border-box', padding: '0 12px', borderRadius: 14, border: '1px solid #ccc' }} /></LabelledField></div>
export const SaveStateSaving: StoryObj<typeof LabelledField> = { render: () => field({ status: 'saving', statusLabel: 'Saving' }) }
export const SaveStateSaved: StoryObj<typeof LabelledField> = { render: () => field({ status: 'saved', statusLabel: 'Saved' }) }
export const SaveStateError: StoryObj<typeof LabelledField> = { render: () => field({ status: 'error', statusLabel: 'Could not save', error: 'That number is already used by another account.' }) }
export const KnownValue: StoryObj<typeof LabelledField> = { render: () => field({ knownValue: true }) }
