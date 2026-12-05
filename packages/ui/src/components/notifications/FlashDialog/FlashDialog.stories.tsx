import type { Meta, StoryObj } from '@storybook/react'
import { FlashDialog } from './FlashDialog'

const meta: Meta<typeof FlashDialog> = {
  title: 'Notifications/FlashDialog',
  component: FlashDialog,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
  args: { open: true, onAction: () => {}, onPickNumber: () => {}, onDismiss: () => {} },
}

export default meta
type Story = StoryObj<typeof FlashDialog>

export const Security: Story = {
  args: {
    flash: {
      kind: 'security',
      title: 'New sign-in to your account',
      body: "Someone signed in to your Mitumba account on a device we haven't seen before. Was this you?",
      meta: 'Chrome on Windows · near Nairobi · today, 14:32',
      actions: [{ id: 'secure', label: 'No, secure my account', tone: 'danger' }, { id: 'confirm', label: 'Yes, it was me', tone: 'secondary' }],
      dismissible: false,
    },
  },
}

export const Approval: Story = {
  args: {
    flash: {
      kind: 'approval',
      title: 'Sign in on the web?',
      body: 'Tap the number shown on the sign-in screen.',
      meta: 'Chrome on Windows · near Nairobi',
      numbers: [12, 47, 85],
      expiresAt: new Date(Date.now() + 112_000).toISOString(),
      actions: [{ id: 'deny', label: 'Deny', tone: 'quiet' }],
      dismissible: false,
    },
  },
}

export const ServiceStatus: Story = {
  args: {
    queue: { position: 1, total: 2 },
    flash: {
      kind: 'service_status',
      title: 'M-Pesa payments are delayed',
      body: 'M-Pesa is slow to confirm payments for about an hour. If you paid, your order updates as soon as M-Pesa confirms.',
      actions: [{ id: 'ok', label: 'OK' }],
      dismissible: true,
    },
  },
}

export const AccountPrompt: Story = {
  args: {
    flash: {
      kind: 'account_action',
      title: 'Get order updates on WhatsApp',
      body: "We'll send delivery and payment updates where you already chat. You can turn this off any time in Settings.",
      actions: [{ id: 'connect', label: 'Connect WhatsApp' }, { id: 'later', label: 'Not now', tone: 'quiet' }],
      dismissible: true,
    },
  },
}

export const Console: Story = {
  args: {
    variant: 'console',
    flash: {
      kind: 'service_status',
      title: 'Payouts are paused for a deploy',
      body: 'Payment collection and payouts are paused while workers deploy. They resume automatically.',
      actions: [{ id: 'ok', label: 'OK' }],
      dismissible: true,
    },
  },
}

export const Phone: Story = {
  ...ServiceStatus,
  parameters: { viewport: { defaultViewport: 'mobile1' } },
}
