/* eslint-disable react/jsx-props-no-spreading */
import React from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import { ParcelTrack } from './ParcelTrack'
import type { ParcelTrackProps } from './ParcelTrack.types'

const meta: Meta = { title: 'Commerce/ParcelTrack', tags: ['autodocs'], parameters: { layout: 'padded' } }
export default meta
type Story = StoryObj
const labels = { history: 'History', collect: 'Where to collect', code: 'Collection code', eta: 'Arrives', noEvents: 'No updates yet', stale: 'Last update', from: 'From', to: 'To' }
const base: ParcelTrackProps = { from: 'Nairobi', to: 'Westlands', courierLabel: 'Sendy', parcelNumber: 'SD-4411', etaLabel: 'Thursday', labels, events: [
  { id: 'e1', label: 'Picked up from the shop', place: 'Nairobi', atLabel: 'Mon 09:10', done: true },
  { id: 'e2', label: 'In transit', place: 'Nairobi hub', atLabel: 'Mon 16:40', done: true, current: true },
  { id: 'e3', label: 'At the pickup point', atLabel: '', done: false },
  { id: 'e4', label: 'Collected', atLabel: '', done: false },
] }
const wrap = (p: Partial<ParcelTrackProps>) => <div style={{ maxWidth: 560 }}><ParcelTrack {...base} {...p} /></div>
export const InTransit: Story = { render: () => wrap({}) }
export const AtThePickupPoint: Story = { render: () => wrap({ collect: { placeName: 'Westlands Locker', address: 'Mpaka Road', hoursLabel: 'Mon to Sat, 8:00 to 20:00', code: '4821' } }) }
export const Delivered: Story = { render: () => wrap({ etaLabel: undefined, events: base.events.map((e) => ({ ...e, done: true, current: e.id === 'e4' })) }) }
export const NoEventsYet: Story = { render: () => wrap({ events: [] }) }
export const Stale: Story = { render: () => wrap({ stale: { atLabel: 'Mon 16:40' } }) }
