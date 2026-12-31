/* eslint-disable react/jsx-props-no-spreading */
import React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import { PayTimerCard } from './PayTimerCard'

const meta: Meta = { title: 'Wholesale/PayTimerCard', tags: ['autodocs'], parameters: { layout: 'padded' } }
export default meta
type Story = StoryObj
const labels = { remaining: 'Time left to pay', expired: 'This invoice expired', announce: (m: number) => `${m} minutes left to pay` }
const fixed = new Date('2027-01-02T10:00:00Z').getTime()
const card = (minutes: number, extra = {}) => <div style={{ maxWidth: 480 }}><PayTimerCard expiresAt={new Date(fixed + minutes * 60000).toISOString()} now={() => fixed} invoice={<p style={{ margin: 0 }}>Invoice INV-9 · KSh 19,500</p>} action={<button type="button" style={{ height: 52, width: '100%', borderRadius: 26, border: 0, background: '#2C7A3E', color: '#fff', fontWeight: 700 }}>Pay with mobile money</button>} onExpire={() => {}} labels={labels} {...extra} /></div>
export const MoreThanTenMinutes: Story = { render: () => card(24) }
export const UnderTenMinutesUrgent: Story = { render: () => card(7) }
export const Expired: Story = { render: () => card(0, { expired: true, expiredContent: <p style={{ margin: 0 }}>The bales went back on sale. You can order again.</p> }) }
/** The chosen pay page: a minutes ring card, then the invoice card with the action. */
export const MarketplaceMinutesRing: Story = { render: () => card(24, { look: 'marketplace', hint: 'Then the bales go back on sale. Invoice MB-20418.', labels: { ...labels, title: (m: number) => `${m} minutes to pay` } }) }
