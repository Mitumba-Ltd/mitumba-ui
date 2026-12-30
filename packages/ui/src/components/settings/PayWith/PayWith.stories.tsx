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
