/* eslint-disable react/jsx-props-no-spreading, no-void, no-restricted-syntax, no-await-in-loop */
import React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import { StepUpSheet } from './StepUpSheet'

const meta: Meta<typeof StepUpSheet> = {
  title: 'Feedback/StepUpSheet',
  component: StepUpSheet,
  tags: ['autodocs'],
  args: { open: true, summary: 'Add a payout destination', methods: ['passkey', 'totp', 'sms', 'backup_code'], status: 'idle', onCancel: () => undefined, onSubmitCode: () => undefined, onPasskey: () => undefined },
}
export default meta
type Story = StoryObj<typeof StepUpSheet>

export const Passkey: Story = {}
export const AuthenticatorCode: Story = { args: { method: 'totp' } }
export const TextMessageCode: Story = { args: { method: 'sms', phoneHint: '+254 ••• 678', resendIn: 45 } }
export const BackupCode: Story = { args: { method: 'backup_code' } }
export const Checking: Story = { args: { method: 'totp', status: 'working' } }
export const WrongCode: Story = { args: { method: 'totp', status: 'wrong', attemptsLeft: 3 } }
export const Locked: Story = { args: { method: 'totp', status: 'locked', lockedFor: 600 } }
export const Expired: Story = { args: { status: 'expired', onRestart: () => undefined } }
export const Offline: Story = { args: { status: 'offline', onRetry: () => undefined } }
export const NoWayToConfirm: Story = { args: { methods: [], status: 'setup', onSetup: () => undefined } }
export const Phone: Story = { args: { method: 'totp', presentation: 'sheet' }, parameters: { viewport: { defaultViewport: 'mobile1' } }, render: (args) => <StepUpSheet {...args} /> }
