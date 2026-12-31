/* eslint-disable react/jsx-props-no-spreading */
import React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import { NetworkTilePicker, PayWithList } from './PayWith'
import type { PayWithListProps } from './PayWith.types'

const meta: Meta = { title: 'Settings/PayWith', tags: ['autodocs'], parameters: { layout: 'padded' } }
export default meta
type Story = StoryObj
const labels = { add: 'Add a way to pay', makeDefault: 'Make default', remove: 'Remove', defaultChip: 'Default', menu: 'More', list: 'Ways to pay' }
const base: PayWithListProps = { items: [{ id: 'a', label: 'Mobile money', detail: '+254 7** *** 412', isDefault: true }, { id: 'b', label: 'Card', detail: 'Ending 4242' }], onMakeDefault: () => {}, onRemove: () => {}, onAdd: () => {}, labels }
const w = (n: React.ReactNode) => <div style={{ maxWidth: 520 }}>{n}</div>
export const List: Story = { render: () => w(<PayWithList {...base} />) }
export const Empty: Story = { render: () => w(<PayWithList {...base} items={[]} emptyState={<p>You have not added a way to pay yet.</p>} />) }
export const Loading: Story = { render: () => w(<PayWithList {...base} loading />) }
export const TilesWithOneSelected: Story = { render: () => w(<NetworkTilePicker label="Choose how you pay" selectedId="m" onSelect={() => {}} tiles={[{ id: 'm', label: 'Mobile money', hint: 'Pay with your phone' }, { id: 'c', label: 'Card', hint: 'Debit or credit' }, { id: 'b', label: 'Bank' }]} />) }

/** The chosen Pay with page (ac-payment, choice B): a radio makes a method the default, a mark tile, Add as a link. */
export const RadioList: Story = {
  render: () => w(<PayWithList {...base} appearance="radio" items={[
    { id: 'a', label: 'M-Pesa', detail: '+254 7•• ••• 678', mark: 'MP', isDefault: true },
    { id: 'b', label: 'M-Pesa Till', detail: 'Till 5•••12', mark: 'TL' },
    { id: 'c', label: 'Visa ending 4821', detail: 'Added at checkout through Paystack', icon: <span style={{ font: '20px sans-serif' }}>▭</span> },
  ]} labels={{ ...labels, add: 'Add a payment method' }} />),
}
/** The add flow (ac-pay-add, choice A): mark tiles, two to a row on a phone and three on a laptop. */
export const MarketplaceTiles: Story = {
  render: () => w(<NetworkTilePicker appearance="marketplace" label="Choose how you pay" selectedId="mp" onSelect={() => {}} tiles={[
    { id: 'mp', label: 'M-Pesa', mark: 'MP' }, { id: 'tl', label: 'M-Pesa Till', mark: 'TL' }, { id: 'am', label: 'Airtel Money', mark: 'AM' }, { id: 'tk', label: 'T-Kash', mark: 'TK' }, { id: 'cd', label: 'Card', mark: 'CD' },
  ]} />),
}
