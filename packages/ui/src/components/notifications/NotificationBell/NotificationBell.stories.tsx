import type { Meta, StoryObj } from '@storybook/react'
import { NotificationBell } from './NotificationBell'

const meta: Meta<typeof NotificationBell> = {
  title: 'Notifications/NotificationBell',
  component: NotificationBell,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  args: { onClick: () => undefined },
}

export default meta

type Story = StoryObj<typeof NotificationBell>

export const None: Story = { args: { count: 0 } }
export const Some: Story = { args: { count: 7 } }
export const Many: Story = { args: { count: 120 } }
export const AsLink: Story = { args: { count: 2, href: '/notifications', size: 'small' } }

/** The 44 px round bell of the marketplace header, with its dark green count badge (laptop 1280 and phone 375 alike). */
export const ChosenShellBell: Story = { args: { count: 3, appearance: 'shell' } }
export const ChosenShellBellNone: Story = { args: { count: 0, appearance: 'shell' } }
