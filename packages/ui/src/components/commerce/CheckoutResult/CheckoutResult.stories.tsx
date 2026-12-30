/* eslint-disable react/jsx-props-no-spreading */
import React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import { CheckoutResult } from './CheckoutResult'

const meta: Meta = { title: 'Commerce/CheckoutResult', tags: ['autodocs'], parameters: { layout: 'padded' } }
export default meta
type Story = StoryObj
const orders = [{ shopName: 'Wanjiru Vintage', orderNumber: '#1042', href: '#' }, { shopName: 'Kilimani Closet', orderNumber: '#1043', href: '#' }]
export const Paid: Story = { render: () => <CheckoutResult kind="paid" title="Payment received" text="Thank you. Your money is held until each piece arrives." amountLabel="KSh 4,150" ordersLabel="Your orders" orders={orders} nextStep={<p style={{ margin: 0 }}>Each shop will pack your order. We will message you when it ships.</p>} primary={{ label: 'See my orders', href: '#' }} secondary={{ label: 'Keep browsing', href: '#' }} /> }
export const Invoice: Story = { render: () => <CheckoutResult kind="invoice" title="Your invoice" text="Pay within 30 minutes to keep these pieces." amountLabel="KSh 4,150" primary={{ label: 'Pay now', onClick: () => {} }} secondary={{ label: 'Back to cart', href: '#' }} /> }
export const Expired: Story = { render: () => <CheckoutResult kind="expired" title="This checkout expired" text="The pieces went back on sale." expiredAtLabel="Expired at 14:20" primary={{ label: 'Back to cart', href: '#' }} /> }
export const Cancelled: Story = { render: () => <CheckoutResult kind="cancelled" title="Checkout cancelled" text="Nothing was charged." primary={{ label: 'Back to cart', href: '#' }} /> }
