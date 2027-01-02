/* eslint-disable react/jsx-curly-brace-presence */
import type { Meta, StoryObj } from '@storybook/react'
import React from 'react'
import { tokens } from '@mitumba/tokens'
import { NotificationItem } from './NotificationItem'
import { NotificationGroup } from '../NotificationFeed'

const NOW = new Date('2026-11-15T10:00:00Z')

const meta: Meta<typeof NotificationItem> = {
  title: 'Notifications/NotificationItem',
  component: NotificationItem,
  parameters: { layout: 'padded' },
  tags: ['autodocs'],
  args: { now: NOW, onNavigate: () => undefined },
}

export default meta

type Story = StoryObj<typeof NotificationItem>

export const UnreadWithActions: Story = {
  args: {
    title: 'Your order is on its way',
    body: 'Gikomba Finds shipped order A1B2C3D4. Expected in 3-5 days.',
    createdAt: '2026-11-15T09:55:00Z',
    unread: true,
    category: 'orders',
    link: { route: '/orders/A1B2C3D4' },
    actions: [
      { label: 'Track order', link: { route: '/orders/A1B2C3D4' } },
      { label: 'Message seller', link: { route: '/messages' } },
    ],
  },
}

export const Read: Story = {
  args: {
    title: 'Payout sent',
    body: 'KES 4,200 is on its way to your M-Pesa.',
    createdAt: '2026-11-14T08:00:00Z',
    unread: false,
    category: 'payments',
  },
}

export const Collapsed: Story = {
  args: {
    title: 'New message report',
    body: 'Reported for spam.',
    createdAt: '2026-11-15T09:30:00Z',
    unread: true,
    category: 'operations',
    count: 3,
    link: { route: '/message-reports' },
  },
}

export const NoLink: Story = {
  args: {
    title: 'Service update',
    body: 'M-Pesa payments are slower than usual this morning.',
    createdAt: '2026-11-15T07:00:00Z',
    unread: false,
    category: 'announcements',
  },
}

export const LongTitleMobile: Story = {
  parameters: { viewport: { defaultViewport: 'mobile1' } },
  decorators: [(Story) => <div style={{ width: 375 }}><Story /></div>],
  args: {
    title: 'A dispute was opened on order A1B2C3D4 and the payout is on hold until it is resolved',
    body: 'Reason: item not as described. The payout is on hold until it\'s resolved.',
    createdAt: '2026-11-15T09:59:30Z',
    unread: true,
    category: 'orders',
    link: { route: '/orders/A1B2C3D4' },
    actions: [{ label: 'View dispute', link: { route: '/orders/A1B2C3D4/dispute' } }, { label: 'Get help', link: { url: 'https://help.mitumba.africa' } }],
  },
}

const img = (t: string) => `https://placehold.co/88x88/EAF5EC/2C7A3E?text=${t}`
/** The chosen `nf-feed` option C (Needs you first) with `nf-actions` A (buttons on the row), at 1280 and 375. */
export const NeedsYouFirst: Story = {
  parameters: { layout: 'fullscreen' },
  render: () => (
    <div style={{ maxWidth: 760, margin: '0 auto', padding: 16, display: 'flex', flexDirection: 'column', gap: 16 }}>
      <NotificationGroup tone="needs-you" title="Needs you" count={3}>
        <NotificationItem look="feed" unread now={NOW} createdAt="2026-11-15T08:00:00Z" timeLabel="2 h ago" lead={{ imageUrl: img('Dress') }} title="Your Rust wrap dress is ready to collect" body="Show code 4 8 2 7 at the Pickup Mtaani point in Kilimani Mall. Held until Fri 1 Jan." actions={[{ label: 'Show the code', link: { route: '#' } }, { label: 'Confirm received', link: { route: '#' } }]} />
        <NotificationItem look="feed" unread now={NOW} createdAt="2026-11-15T05:00:00Z" timeLabel="5 h ago" lead={{ initials: 'KC' }} title="Kilimani Closet · 3 new messages" body={'"Yes, the denim jacket is still available in size L. I can keep it until Friday."'} actions={[{ label: 'Reply', link: { route: '#' } }]} />
        <NotificationItem look="feed" unread now={NOW} createdAt="2026-11-14T10:00:00Z" timeLabel="Yesterday" lead={{ imageUrl: img('Jacket') }} title="Kilimani Closet answered your dispute" body="They offer KSh 900 back and you keep the jacket. Accept it or ask Mitumba to review." actions={[{ label: 'Open the dispute', link: { route: '#' } }]} />
      </NotificationGroup>
      <NotificationGroup tone="list" title="Everything else">
        <NotificationItem look="compact" unread={false} now={NOW} createdAt="2026-11-14T10:00:00Z" timeLabel="Yesterday" lead={{ imageUrl: img('Jeans') }} title="Price dropped on a saved piece" body="Straight-leg jeans are now KSh 950." link={{ route: '#' }} actions={[{ label: 'View', link: { route: '#' } }]} />
        <NotificationItem look="compact" unread={false} now={NOW} createdAt="2026-11-09T10:00:00Z" timeLabel="Mon" lead={{ imageUrl: img('Shoes') }} title="How were the leather sneakers?" body="Leave a review." link={{ route: '#' }} actions={[{ label: 'Review', link: { route: '#' } }]} />
        <NotificationItem look="compact" unread={false} now={NOW} createdAt="2026-11-08T10:00:00Z" timeLabel="Sun" category="payments" title="Refund sent: KSh 855" body="Sent to your M-Pesa." link={{ route: '#' }} actions={[{ label: 'See the refund', link: { route: '#' } }]} />
        <NotificationItem look="compact" unread={false} now={NOW} createdAt="2026-11-08T10:00:00Z" timeLabel="Sun" lead={{ initials: 'WV' }} title="Wanjiru Vintage added 5 new pieces" body="You follow this shop." link={{ route: '#' }} actions={[{ label: 'See new pieces', link: { route: '#' } }]} />
      </NotificationGroup>
    </div>
  ),
}

const panelPhoto = (fill: string) => `data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="88" height="88"><rect width="88" height="88" fill="${fill}"/></svg>`)}`
/** `look="panel"` honours `lead` (a photo, initials or a named icon in the 44 px lead) and `timeLabel`: the rows of the shell's notifications panel (`shell-notifications`). */
export const PanelWithPhotoLeads: Story = {
  name: 'Panel with photo leads',
  parameters: { layout: 'padded' },
  render: () => (
    <div style={{ width: 380, display: 'flex', flexDirection: 'column', gap: 4 }}>
      <NotificationItem look="panel" unread now={NOW} createdAt="2026-11-15T09:48:00Z" timeLabel="12 min ago" lead={{ imageUrl: panelPhoto(tokens.colors.earth) }} title="Your order is on its way" body="Wanjiru Vintage sent the Rust wrap dress. Arrives Thursday." link={{ route: '#' }} />
      <NotificationItem look="panel" unread now={NOW} createdAt="2026-11-15T05:00:00Z" timeLabel="5 h ago" lead={{ icon: 'chat_bubble' }} title="Kilimani Closet replied" body={'"Yes, the denim jacket is still available in size L."'} link={{ route: '#' }} />
      <NotificationItem look="panel" unread={false} now={NOW} createdAt="2026-11-14T10:00:00Z" timeLabel="Yesterday" lead={{ initials: 'AT' }} title="How were the leather sneakers?" body="Your order was delivered. Leave a review for Achieng Thrift House." link={{ route: '#' }} />
    </div>
  ),
}
