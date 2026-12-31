import type { Meta, StoryObj } from '@storybook/react'
import { DestructiveConfirmDialog } from './DestructiveConfirmDialog'
import { FactList } from '../../data/FactList'

const meta: Meta<typeof DestructiveConfirmDialog> = {
  title: 'Feedback/DestructiveConfirmDialog',
  component: DestructiveConfirmDialog,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
}

export default meta
type Story = StoryObj<typeof DestructiveConfirmDialog>

export const Default: Story = {
  args: {
    open: true,
    onClose: () => {},
    title: 'Delete this store',
    description: 'This will permanently delete your store, all listings, and order history. This action cannot be undone.',
    confirmPhrase: 'KisumuKicks',
    onConfirm: () => new Promise<void>((r) => { setTimeout(r, 1000) }),
  },
}

export const WithBlockers: Story = {
  args: {
    open: true,
    onClose: () => {},
    title: 'Delete your account',
    description: 'Your account and all associated data will be permanently removed.',
    blockers: ['You have 2 active stores — delete them first', 'You have pending orders that must be completed'],
    onConfirm: () => Promise.resolve(),
  },
}

export const WithTotp: Story = {
  args: {
    open: true,
    onClose: () => {},
    title: 'Delete your account',
    description: 'This will permanently delete your account. All data will be lost.',
    confirmPhrase: 'DELETE',
    requireTotp: true,
    onConfirm: () => new Promise<void>((r) => { setTimeout(r, 1000) }),
  },
}

export const Submitting: Story = {
  args: { ...Default.args, submitting: true },
}

export const Mobile: Story = {
  args: Default.args,
  parameters: { viewport: { defaultViewport: 'mobile' } },
}

export const WithHeadingDesktop: Story = {
  args: { ...Default.args, titleLevel: 2 },
  parameters: { viewport: { defaultViewport: 'desktop' } },
}

export const WithHeadingMobile: Story = {
  args: { ...Default.args, titleLevel: 2 },
  parameters: { viewport: { defaultViewport: 'mobile' } },
}

/** The chosen delete account page: two icon lists, then the inline typed confirmation. The button stays grey until DELETE is typed. */
export const InlineDeleteAccount: Story = {
  parameters: { layout: 'padded' },
  render: () => (
    <div style={{ maxWidth: 343 }}>
      <DestructiveConfirmDialog
        look="inline" open onClose={() => {}} titleLevel={1} title="Delete your account" description="This cannot be undone. Read what happens first."
        confirmPhrase="DELETE" confirmLabel="Delete my account" dismissLabel="Keep my account" onConfirm={async () => {}}
      >
        <FactList look="icons" title="We remove" items={['Your profile and photo', 'Saved items and follows', 'Addresses and payment methods', 'Your messages'].map((label) => ({ icon: 'delete_outline', label, tone: 'error' as const }))} />
        <FactList look="icons" title="We keep, without your name" items={['Past orders and payments, as the law requires', 'Reviews you wrote, shown as "a buyer"'].map((label) => ({ icon: 'lock', label }))} />
      </DestructiveConfirmDialog>
    </div>
  ),
}
