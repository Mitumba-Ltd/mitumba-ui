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
