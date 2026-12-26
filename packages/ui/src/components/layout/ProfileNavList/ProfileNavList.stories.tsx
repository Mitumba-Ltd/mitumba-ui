import React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import ReceiptLongIcon from '@mui/icons-material/ReceiptLong'
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder'
import SettingsIcon from '@mui/icons-material/Settings'
import StorefrontIcon from '@mui/icons-material/Storefront'
import PeopleAltIcon from '@mui/icons-material/PeopleAlt'
import { ProfileNavList } from './ProfileNavList'

const meta: Meta<typeof ProfileNavList> = {
  title: 'Layout/ProfileNavList',
  component: ProfileNavList,
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
}

export default meta
type Story = StoryObj<typeof ProfileNavList>

export const Default: Story = {
  args: {
    items: [
      { label: 'My Orders', icon: <ReceiptLongIcon />, onClick: () => {}, badge: 2 },
      { label: 'Saved Items', icon: <FavoriteBorderIcon />, onClick: () => {} },
      { label: 'Following', icon: <PeopleAltIcon />, onClick: () => {} },
      { label: 'Seller Dashboard', icon: <StorefrontIcon />, onClick: () => {} },
      { label: 'Account Settings', icon: <SettingsIcon />, onClick: () => {} },
    ],
  },
}

export const Mobile: Story = {
  args: Default.args,
  parameters: { viewport: { defaultViewport: 'mobile' } },
}

export const AsLinks: Story = {
  args: {
    ariaLabel: 'Account',
    items: [
      { label: 'My Orders', icon: <ReceiptLongIcon />, href: '/orders', active: true, badge: 2 },
      { label: 'Saved Items', icon: <FavoriteBorderIcon />, href: '/saved' },
      { label: 'Following', icon: <PeopleAltIcon />, href: '/following' },
      { label: 'Account Settings', icon: <SettingsIcon />, href: '/settings' },
    ],
  },
  parameters: { viewport: { defaultViewport: 'desktop' } },
}

export const AsLinksMobile: Story = {
  args: AsLinks.args,
  parameters: { viewport: { defaultViewport: 'mobile' } },
}

// ---------------------------------------------------------------- grouped look
const yourShop = [
  { label: 'Reviews', icon: <StorefrontIcon />, href: '#reviews', badge: 2, badgeLabel: '2 to answer' },
  { label: 'Team', icon: <PeopleAltIcon />, href: '#team' },
  { label: 'Verification', icon: <ReceiptLongIcon />, href: '#verification' },
]
const settings = [
  { label: 'Account settings', icon: <SettingsIcon />, href: '#settings' },
  { label: 'Close the shop', icon: <FavoriteBorderIcon />, href: '#close', tone: 'danger' as const },
]
const phoneFrame = [(S: React.ComponentType) => <div style={{ width: 343, background: '#F7F7F4', padding: 14 }}><S /></div>]

export const GroupedTwoGroups: Story = { args: { groups: [{ label: 'Your shop', items: yourShop }, { label: 'Settings', items: settings }] }, decorators: phoneFrame, parameters: { viewport: { defaultViewport: 'mobile' } } }
export const GroupedDangerRow: Story = { args: { groups: [{ label: 'Settings', items: settings }] }, decorators: phoneFrame }
/** The chosen phone settings list. */
export const ChosenPhoneSettings: Story = GroupedTwoGroups
