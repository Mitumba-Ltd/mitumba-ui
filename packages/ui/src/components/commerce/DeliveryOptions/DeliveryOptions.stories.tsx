/* eslint-disable react/jsx-props-no-spreading */
import React, { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import { DeliveryOptionList, SummaryRail } from './DeliveryOptions'
import type { DeliveryShop } from './DeliveryOptions.types'

const meta: Meta = { title: 'Commerce/DeliveryOptions', tags: ['autodocs'], parameters: { layout: 'padded' } }
export default meta
type Story = StoryObj
const places = [{ id: 'p1', name: 'Westlands Locker', address: 'Mpaka Road', distanceLabel: '1.2 km', open: true }, { id: 'p2', name: 'Kilimani Desk', address: 'Argwings Kodhek Road', distanceLabel: '3.4 km', open: false }]
const shop = (id: string, name: string, extra: Partial<DeliveryShop> = {}): DeliveryShop => ({ id, name, itemsLabel: '2 pieces', options: [{ id: 'pick', title: 'Collect from a pickup point', detail: 'Ready Thursday', feeLabel: 'KSh 100', places }, { id: 'door', title: 'Door delivery', detail: 'Arrives Friday', feeLabel: 'KSh 250' }], ...extra })
const labels = { retry: 'Try again', places: 'Places to collect from' }
function Demo({ shops }: { shops: DeliveryShop[] }) {
  const [state, setState] = useState(shops)
  return <div style={{ maxWidth: 640 }}><DeliveryOptionList shops={state} labels={labels} onSelect={(s, o, p) => setState((cur) => cur.map((x) => (x.id === s ? { ...x, selectedId: o, selectedPlaceId: p } : x)))} /></div>
}
export const OneShop: Story = { render: () => <Demo shops={[shop('a', 'Wanjiru Vintage')]} /> }
export const TwoShops: Story = { render: () => <Demo shops={[shop('a', 'Wanjiru Vintage'), shop('b', 'Kilimani Closet')]} /> }
export const OptionSelectedWithPlaces: Story = { render: () => <Demo shops={[shop('a', 'Wanjiru Vintage', { selectedId: 'pick', selectedPlaceId: 'p1' })]} /> }
export const NoOptionAvailable: Story = { render: () => <div style={{ maxWidth: 640 }}><DeliveryOptionList shops={[]} labels={labels} error={{ message: 'No delivery option is available to this address.', onRetry: () => {} }} onSelect={() => {}} /></div> }
export const Loading: Story = { render: () => <div style={{ maxWidth: 640 }}><DeliveryOptionList shops={[]} labels={labels} loading onSelect={() => {}} /></div> }
const rail = { title: 'Order summary', rows: [{ label: 'Items', value: 'KSh 3,800' }, { label: 'Delivery', value: 'KSh 350' }], total: { label: 'Total', value: 'KSh 4,150' }, action: <button type="button" style={{ height: 48, width: '100%', borderRadius: 24, border: 0, background: '#2C7A3E', color: '#fff', fontWeight: 700 }}>Pay KSh 4,150</button>, note: 'Your money is held until the piece arrives.' }
export const Rail: Story = { render: () => <div style={{ maxWidth: 360 }}><SummaryRail {...rail} phoneBar={false} /></div> }
export const PhoneTotalBar: Story = { render: () => <SummaryRail {...rail} phoneBar labels={{ showDetails: 'Show details', hideDetails: 'Hide details' }} />, parameters: { viewport: { defaultViewport: 'mobile1' } } }
