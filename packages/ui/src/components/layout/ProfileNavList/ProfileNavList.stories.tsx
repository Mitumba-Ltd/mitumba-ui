import React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import ReceiptLongIcon from '@mui/icons-material/ReceiptLong'
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder'
import SettingsIcon from '@mui/icons-material/Settings'
import StorefrontIcon from '@mui/icons-material/Storefront'
import PeopleAltIcon from '@mui/icons-material/PeopleAlt'
import PersonOutlineIcon from '@mui/icons-material/PersonOutline'
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined'
import PaymentsOutlinedIcon from '@mui/icons-material/PaymentsOutlined'
import NotificationsNoneIcon from '@mui/icons-material/NotificationsNone'
import TuneIcon from '@mui/icons-material/Tune'
import ShieldOutlinedIcon from '@mui/icons-material/ShieldOutlined'
import LinkIcon from '@mui/icons-material/Link'
import Inventory2OutlinedIcon from '@mui/icons-material/Inventory2Outlined'
import Box from '@mui/material/Box'
import DownloadIcon from '@mui/icons-material/FileDownloadOutlined'
import HistoryIcon from '@mui/icons-material/History'
import LockOutlinedIcon from '@mui/icons-material/LockOutlined'
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline'
import { ProfileNavList } from './ProfileNavList'
import { ProfileCard } from '../ProfileCard/ProfileCard'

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

const buying = [
  { label: 'Orders', description: '1 on its way', icon: <ReceiptLongIcon />, href: '/orders' },
  { label: 'Saved items', description: '12 pieces, 1 price drop', icon: <FavoriteBorderIcon />, href: '/saved' },
  { label: 'Following', description: '5 shops', icon: <PeopleAltIcon />, href: '/following' },
  { label: 'Bale orders', description: 'Wholesale', icon: <Inventory2OutlinedIcon />, href: '/wholesale/orders' },
]
const selling = [{ label: 'Start selling', description: 'Open a shop in 5 minutes', icon: <StorefrontIcon />, href: '/sell' }]
const account = [
  { label: 'Profile', description: 'Name, photo, phone and region', icon: <PersonOutlineIcon />, href: '/settings/profile' },
  { label: 'Addresses', description: '3 saved', icon: <LocationOnOutlinedIcon />, href: '/settings/addresses' },
  { label: 'Payment methods', description: 'M-Pesa, 1 default', icon: <PaymentsOutlinedIcon />, href: '/settings/payment-methods' },
  { label: 'Notifications', description: 'Quiet hours 22:00 to 07:00', icon: <NotificationsNoneIcon />, href: '/settings/notifications' },
  { label: 'Preferences', description: 'Language, sizes, privacy', icon: <TuneIcon />, href: '/settings/preferences' },
  { label: 'Security', description: 'Passkey, 2 devices signed in', icon: <ShieldOutlinedIcon />, href: '/settings/security' },
  { label: 'Linked accounts', description: 'Google connected', icon: <LinkIcon />, href: '/settings/linked-accounts' },
]

/** The marketplace settings hub (ac-profile, choice C), laptop 1280: the identity card, then Buying and Selling beside Your account. */
export const SettingsHubLaptop: Story = {
  render: () => (
    <Box sx={{ width: 1000, mx: 'auto', display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <ProfileCard appearance="identity" name="Amina Njoroge" subtitle="amina.njoroge@example.com" roles={[{ label: 'Buyer' }, { label: 'Kenya · KSh', color: 'secondary' }]} actionLabel="Edit profile" onAction={() => {}} />
      <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
        <ProfileNavList appearance="settings" items={[]} groups={[{ label: 'Buying', items: buying }, { label: 'Selling', items: selling }]} />
        <ProfileNavList appearance="settings" items={[]} groups={[{ label: 'Your account', items: account }]} />
      </Box>
    </Box>
  ),
}
/** The same on a phone, 375: one column, no Edit profile button. */
export const SettingsHubPhone: Story = {
  parameters: { viewport: { defaultViewport: 'mobile1' } },
  render: () => (
    <Box sx={{ width: 375, p: '16px', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <ProfileCard appearance="identity" name="Amina Njoroge" subtitle="amina.njoroge@example.com" roles={[{ label: 'Buyer' }, { label: 'Kenya · KSh', color: 'secondary' }]} actionLabel="Edit profile" onAction={() => {}} />
      <ProfileNavList appearance="settings" items={[]} groups={[{ label: 'Buying', items: buying }, { label: 'Selling', items: selling }, { label: 'Your account', items: account }]} />
    </Box>
  ),
}

/** Your data (np-data, choice A): rows with a small action button at the right, then the danger row with a chevron. */
export const SettingsActionRows: Story = {
  render: () => (
    <Box sx={{ width: 654, display: 'grid', gap: '16px' }}>
      <ProfileNavList
        appearance="settings"
        items={[
          { label: 'Download my data', description: 'A file with your profile, orders, addresses and messages. Ready in a day.', icon: <DownloadIcon />, action: { label: 'Request', onAction: () => {} } },
          { label: 'Search and browsing history', description: 'Cleared 3 weeks ago', icon: <HistoryIcon />, action: { label: 'Clear', onAction: () => {} } },
          { label: 'Who sees my profile', description: 'Name and photo on reviews', icon: <LockOutlinedIcon />, action: { label: 'Change', onAction: () => {} } },
        ]}
        ariaLabel="Your data"
      />
      <ProfileNavList appearance="settings" items={[{ label: 'Delete my account', description: 'Starts from Security and sends a link by email.', icon: <DeleteOutlineIcon />, tone: 'danger', href: '/settings/delete-account' }]} ariaLabel="Delete account" />
    </Box>
  ),
}
