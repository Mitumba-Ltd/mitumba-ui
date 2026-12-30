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
