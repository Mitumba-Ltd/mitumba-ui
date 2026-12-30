/* eslint-disable react/jsx-props-no-spreading */
import React, { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import { PickupPointList } from './PickupPointList'

const meta: Meta = { title: 'Browse/PickupPointList', tags: ['autodocs'], parameters: { layout: 'padded' } }
export default meta
type Story = StoryObj
const labels = { select: 'Choose this point', selected: 'Chosen', openNow: 'Open now', closed: 'Closed', map: 'Map' }
const points = [
  { id: 'a', name: 'Westlands Locker', address: 'Mpaka Road', hoursLabel: 'Mon to Sat, 8:00 to 20:00', distanceLabel: '1.2 km', partnerLabel: 'Locker partner', feeLabel: 'KSh 100', open: true },
  { id: 'b', name: 'Kilimani Desk', address: 'Argwings Kodhek Road', hoursLabel: 'Mon to Fri, 9:00 to 17:00', distanceLabel: '3.4 km', open: false },
  { id: 'c', name: 'Lavington Shop', address: 'James Gichuru Road', distanceLabel: '4.1 km', open: true },
]
function Pick() {
  const [id, setId] = useState('a')
  return <div style={{ maxWidth: 560 }}><PickupPointList points={points} labels={labels} label="Pickup points" selectedId={id} onSelect={setId} mapHref={(p) => `#${p.id}`} /></div>
}
export const Selectable: Story = { render: () => <Pick /> }
export const ReadOnly: Story = { render: () => <div style={{ maxWidth: 560 }}><PickupPointList points={points} labels={labels} mapHref={(p) => `#${p.id}`} /></div> }
export const Empty: Story = { render: () => <PickupPointList points={[]} labels={labels} emptyState={<p>No pickup points in this city yet.</p>} /> }
export const Loading: Story = { render: () => <div style={{ maxWidth: 560 }}><PickupPointList points={[]} labels={labels} loading /></div> }
