/* eslint-disable react/jsx-props-no-spreading */
import React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import { NotificationItem } from '../NotificationItem'
import { NotificationGroup, NotificationQuickToggles } from '.'

const meta: Meta = { title: 'Notifications/NotificationFeed', tags: ['autodocs'], parameters: { layout: 'padded' } }
export default meta
type Story = StoryObj
const now = new Date('2027-01-02T08:30:00Z')
const menu = [{ id: 'read', label: 'Mark as read' }, { id: 'delete', label: 'Delete' }]
const row = (title: string, extra = {}) => <NotificationItem key={title} title={title} body="Wanjiru Vintage sent the Rust wrap dress." createdAt="2027-01-02T08:00:00Z" now={now} unread category="orders" menu={menu} {...extra} />
export const NeedsYouFirst: Story = {
  render: () => (
    <div style={{ maxWidth: 640, display: 'grid', gap: 24 }}>
      <NotificationGroup title="Needs you" count={1}>{row('The shop answered your report', { emphasis: 'needs-you', needsYouLabel: 'Needs you', actions: [{ label: 'Open the answer', link: { route: '/orders/1' } }] })}</NotificationGroup>
      <NotificationGroup title="Earlier" count={2}>{[row('Your order shipped', { unread: false }), row('Price dropped on a saved piece', { unread: false, category: 'deals' })]}</NotificationGroup>
    </div>
  ),
}
export const QuickToggles: Story = { render: () => <div style={{ height: 320, display: 'flex', justifyContent: 'flex-end' }}><NotificationQuickToggles toggles={[{ id: 'orders', label: 'Order updates', checked: true }, { id: 'deals', label: 'Deals', checked: false }]} onChange={() => {}} settingsHref="#" labels={{ title: 'Quick settings', allSettings: 'All notification settings' }} /></div> }
