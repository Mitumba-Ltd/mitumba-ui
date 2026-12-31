import React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import { SettingsHub } from './SettingsHub'

const meta: Meta = { title: 'Settings/SettingsHub', tags: ['autodocs'], parameters: { layout: 'padded' } }
export default meta
type Story = StoryObj
const groups = [
  { id: 'buying', title: 'Buying', cards: [{ id: 'addr', title: 'Addresses', summary: '2 addresses', icon: 'home', href: '#' }, { id: 'pay', title: 'Pay with', summary: 'M-Pesa and a card', icon: 'payments', href: '#' }, { id: 'orders', title: 'Orders and returns', summary: '1 in progress', icon: 'receipt_long', href: '#' }] },
  { id: 'selling', title: 'Selling', cards: [{ id: 'shop', title: 'Your shop', summary: 'Open', icon: 'storefront', href: '#', external: true }] },
  { id: 'account', title: 'Your account', cards: [{ id: 'details', title: 'Personal details', summary: 'Phone not added', icon: 'person', href: '#', badge: 'Add a phone' }, { id: 'security', title: 'Security', summary: 'Password and devices', icon: 'shield', href: '#' }] },
]
export const Hub: Story = { render: () => <SettingsHub groups={groups} externalLabel="Opens in a new tab" /> }
/** Phone (375): a list. */
export const PhoneList: Story = { render: () => <SettingsHub groups={groups} externalLabel="Opens in a new tab" />, parameters: { viewport: { defaultViewport: 'mobile1' } } }

const hubCards = [
  ['person', 'Profile', 'Name, photo, phone and region'], ['location_on', 'Addresses', '3 saved'], ['payments', 'Payment methods', 'M-Pesa, 1 default'],
  ['notifications_none', 'Notifications', 'Quiet hours 22:00 to 07:00'], ['tune', 'Preferences', 'Language, sizes, privacy'], ['shield', 'Security', 'Passkey, 2 devices signed in'], ['link', 'Linked accounts', 'Google connected'],
].map(([icon, title, summary]) => ({ id: title.toLowerCase(), title, summary, icon, href: '#' }))
/** The chosen hub (ac-nav, choice C), laptop 1280: seven tiles, three to a row, the icon above the text. */
export const MarketplaceTiles: Story = { render: () => <div style={{ width: 720 }}><SettingsHub appearance="marketplace" groups={[{ id: 'all', cards: hubCards }]} /></div> }
/** The same on a phone, 375: one card per row with a chevron. */
export const MarketplaceRows: Story = { render: () => <div style={{ width: 343 }}><SettingsHub appearance="marketplace" groups={[{ id: 'all', cards: hubCards }]} /></div>, parameters: { viewport: { defaultViewport: 'mobile1' } } }
