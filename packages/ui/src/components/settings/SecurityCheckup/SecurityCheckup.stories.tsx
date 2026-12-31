/* eslint-disable react/jsx-props-no-spreading */
import React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import { SecurityCheckup } from './SecurityCheckup'
import type { SecurityCheckupProps } from './SecurityCheckup.types'

const meta: Meta = { title: 'Settings/SecurityCheckup', tags: ['autodocs'], parameters: { layout: 'padded' } }
export default meta
type Story = StoryObj
const rows: SecurityCheckupProps['rows'] = [
  { id: 'pw', title: 'Password', state: 'Changed 3 months ago', tone: 'good', action: { label: 'Change', onClick: () => {} }, children: <p style={{ margin: 0 }}>The change-password form goes here.</p> },
  { id: '2fa', title: 'Second step', state: 'Not set up', tone: 'attention', action: { label: 'Set up', onClick: () => {} } },
  { id: 'pk', title: 'Passkeys', state: '1 passkey', tone: 'good', action: { label: 'Manage', onClick: () => {} } },
  { id: 'dev', title: 'Signed-in devices', state: '3 devices', tone: 'neutral', action: { label: 'Review', onClick: () => {} } },
]
const w = (n: React.ReactNode) => <div style={{ maxWidth: 640 }}>{n}</div>
export const AllGood: Story = { render: () => w(<SecurityCheckup summary={{ tone: 'good', title: 'Your account is well protected', text: 'Nothing to do right now.' }} rows={rows.map((r) => ({ ...r, tone: 'good' as const, state: r.id === '2fa' ? 'On' : r.state }))} />) }
export const NeedsAttention: Story = { render: () => w(<SecurityCheckup summary={{ tone: 'attention', title: 'One thing to do', text: 'Add a second step to protect your account.' }} rows={rows} />) }
export const RowOpen: Story = { render: () => w(<SecurityCheckup summary={{ tone: 'attention', title: 'One thing to do', text: 'Add a second step.' }} rows={rows} defaultOpenId="pw" />) }

const chosenRows: SecurityCheckupProps['rows'] = [
  { id: 'pk', icon: 'key', title: 'Passkeys', state: '1 passkey', href: '#passkeys' },
  { id: '2fa', icon: 'vpn_key', title: 'Second factor', state: 'Authenticator app and SMS', href: '#second-factor' },
  { id: 'dev', icon: 'devices', title: 'Where you are signed in', state: '3 devices', href: '#devices' },
  { id: 'pw', icon: 'lock', title: 'Password', state: 'Changed 3 months ago', href: '#password' },
]
/** The chosen `ac-security` option A (Security checkup): a summary card with one next step, then a separate list. 1280 and 375. */
export const ChosenCheckup: Story = { parameters: { layout: 'fullscreen' }, render: () => <div style={{ maxWidth: 696, margin: '0 auto', padding: 16 }}><SecurityCheckup summary={{ tone: 'good', title: 'Your account is well protected', text: 'A passkey and a second method are on. 1 step left.' }} nextStep={{ title: 'Verify your phone number for SMS', text: 'So we can reach you if you lose a device', href: '#phone' }} rows={chosenRows} /></div> }
