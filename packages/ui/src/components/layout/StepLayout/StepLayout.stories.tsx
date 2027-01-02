/* eslint-disable react/jsx-props-no-spreading */
import React, { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import Box from '@mui/material/Box'
import { MaterialSymbol } from '../../../internal/MaterialSymbol'
import { StepLayout, StepOption, StepStatusRow } from '.'

const meta: Meta<typeof StepLayout> = {
  title: 'Layout/StepLayout',
  component: StepLayout,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
}
export default meta
type Story = StoryObj<typeof StepLayout>

const aside = { eyebrow: 'Account security', headline: 'One thing left before you continue', points: ['It takes about a minute', 'You can change it later'], icon: <MaterialSymbol name="shield" size={40} /> }
const account = { name: 'Amina Njoroge', email: 'amina@example.com', role: 'Owner' }

function Choose() {
  const [value, setValue] = useState('app')
  return (
    <StepLayout stepKey="choose" aside={aside} account={account} onSignOut={() => {}} stage={{ step: 1, total: 3 }} title="How do you want to get codes?" subtitle="Pick one. You can add another later." primary={{ label: 'Continue', onClick: () => {} }} secondary={{ label: 'Back', onClick: () => {} }}>
      <Box role="radiogroup" aria-label="Method" sx={{ display: 'grid', gap: '12px' }}>
        <StepOption selected={value === 'app'} onSelect={() => setValue('app')} icon={<MaterialSymbol name="smartphone" size={22} />} title="Authenticator app" detail="A code from an app on your phone" badge="Recommended" />
        <StepOption selected={value === 'sms'} onSelect={() => setValue('sms')} icon={<MaterialSymbol name="sms" size={22} />} title="Text message" detail="A code sent to your number" />
        <StepOption selected={false} onSelect={() => {}} icon={<MaterialSymbol name="key" size={22} />} title="Security key" detail="A key you plug in or tap" disabled disabledReason="Not available on this device" />
      </Box>
    </StepLayout>
  )
}

export const Choice: Story = { render: () => <Choose /> }

export const Status: Story = {
  args: { stepKey: 'status', aside, account, onSignOut: () => {}, title: 'Your checks', subtitle: 'Where things stand.', primary: { label: 'Continue', onClick: () => {}, disabled: true } },
  render: (args) => (
    <StepLayout {...args}>
      <StepStatusRow tone="done" icon={<MaterialSymbol name="check" size={20} />} label="Email confirmed" detail="amina@example.com" />
      <StepStatusRow icon={<MaterialSymbol name="phone" size={20} />} label="Phone number" detail="Add one to get codes" trailing={<button type="button">Add</button>} />
      <StepStatusRow tone="locked" icon={<MaterialSymbol name="lock" size={20} />} label="Payout details" detail="Opens after the phone number" />
    </StepLayout>
  ),
}

export const Phone: Story = { ...Choice, parameters: { viewport: { defaultViewport: 'mobile1' } } }
