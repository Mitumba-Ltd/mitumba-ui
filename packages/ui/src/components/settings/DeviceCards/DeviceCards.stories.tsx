import React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import { DeviceCard, LinkedAccountRow } from './DeviceCards'

const meta: Meta = { title: 'Settings/DeviceCards', tags: ['autodocs'], parameters: { layout: 'padded' } }
export default meta
type Story = StoryObj
const dl = { thisDevice: 'This device', signOut: 'Sign out' }
const ll = { connect: 'Connect', disconnect: 'Disconnect', soon: 'Soon', connected: 'Connected' }
const w = (n: React.ReactNode) => <div style={{ maxWidth: 560, display: 'grid', gap: 12 }}>{n}</div>
export const CurrentDevice: Story = { render: () => w(<DeviceCard name="Pixel 7 · Chrome" placeLabel="Nairobi" lastActiveLabel="Active now" current labels={dl} />) }
export const OtherDevice: Story = { render: () => w(<DeviceCard name="Old laptop · Firefox" placeLabel="Kisii" lastActiveLabel="3 days ago" onSignOut={() => {}} labels={dl} />) }
export const SigningOut: Story = { render: () => w(<DeviceCard name="Old laptop · Firefox" lastActiveLabel="3 days ago" onSignOut={() => {}} busy labels={dl} />) }
export const LinkedAccounts: Story = {
  render: () => w(
    <ul style={{ margin: 0, padding: 0, display: 'grid', gap: 12 }}>
      <LinkedAccountRow provider="Google" state="connected" detail="a@example.com" onDisconnect={() => {}} labels={ll} />
      <LinkedAccountRow provider="Facebook" state="available" onConnect={() => {}} labels={ll} />
      <LinkedAccountRow provider="Apple" state="soon" labels={ll} />
      <LinkedAccountRow provider="Google" state="connected" blockedReason="This is your only way to sign in." labels={ll} />
    </ul>,
  ),
}

/** The chosen Security devices list (ac-sessions, choice A): white cards, a light green tile for this device. */
export const MarketplaceDevices: Story = {
  render: () => w(
    <>
      <DeviceCard appearance="marketplace" name="Chrome on Windows" placeLabel="Nairobi, Kenya" lastActiveLabel="Now" icon="laptop_mac" current labels={dl} />
      <DeviceCard appearance="marketplace" name="Mitumba app on Pixel 7" placeLabel="Nairobi, Kenya" lastActiveLabel="2 hours ago" icon="smartphone" onSignOut={() => {}} labels={dl} />
      <DeviceCard appearance="marketplace" name="Safari on iPad" placeLabel="Kisumu, Kenya" lastActiveLabel="5 days ago" icon="tablet_mac" onSignOut={() => {}} labels={dl} />
    </>,
  ),
}
/** The chosen linked accounts list (ac-linked, choice A): rows in one bordered card, letter tiles, Disconnect in red. */
export const MarketplaceLinked: Story = {
  render: () => (
    <ul style={{ margin: 0, padding: 0, maxWidth: 654, border: '1px solid #E2E2DE', borderRadius: 16, overflow: 'hidden', background: '#fff' }}>
      <LinkedAccountRow appearance="marketplace" mark="G" provider="Google" state="connected" detail="amina.njoroge@gmail.com · last used today" onDisconnect={() => {}} labels={{ ...ll, connected: 'Connected' }} />
      <LinkedAccountRow appearance="marketplace" mark="A" provider="Apple" state="soon" detail="Coming soon" labels={{ ...ll, soon: 'Coming soon' }} />
    </ul>
  ),
}
