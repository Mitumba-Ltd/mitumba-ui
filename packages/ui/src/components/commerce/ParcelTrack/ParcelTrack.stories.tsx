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

const chosen: ParcelTrackProps = {
  from: 'Kisumu', to: 'Nairobi CBD', labels: { ...labels, history: 'Parcel history', collect: 'Collect it here', code: 'Waybill' },
  item: { title: 'Leather sneakers', imageUrl: 'https://placehold.co/112x112/EAF5EC/2C7A3E?text=Shoe' },
  courierLabel: 'Easy Coach', parcelNumber: 'waybill EC-7731904',
  statusTag: { label: 'Ready to collect', tone: 'success' },
  stops: [
    { id: 's1', label: 'Kisumu', timeLabel: 'Left Tue 13:05', state: 'done' },
    { id: 's2', label: 'On the road', state: 'current' },
    { id: 's3', label: 'Nairobi CBD', timeLabel: 'Ready Wed 9:00', state: 'upcoming' },
  ],
  events: [
    { id: 'e5', label: 'Confirmed and packed', detail: 'Achieng Thrift House packed the sneakers.', atLabel: 'Mon 28 Dec, 16:50', atShortLabel: '16:50', done: true, icon: 'storefront' },
    { id: 'e4', label: 'Handed to Easy Coach', detail: 'Achieng Thrift House took the parcel to the Kisumu counter.', atLabel: 'Tue 29 Dec, 12:20', atShortLabel: '12:20', done: true, icon: 'inventory' },
    { id: 'e3', label: 'Left Kisumu', detail: 'Waybill EC-7731904 scanned onto the Easy Coach bus to Nairobi.', atLabel: 'Tue 29 Dec, 13:05', atShortLabel: '13:05', done: true, icon: 'directions_bus' },
    { id: 'e2', label: 'Arrived in Nairobi', detail: 'The bus reached Nairobi. The parcel is being unloaded.', atLabel: 'Tue 29 Dec, 22:15', atShortLabel: '22:15', done: true, icon: 'directions_bus' },
    { id: 'e1', label: 'At the Nairobi CBD parcel desk', detail: 'Easy Coach counter, Accra Road. Ready for collection from 9:00.', atLabel: 'Wed 30 Dec, 07:40', atShortLabel: '07:40', done: true, current: true, icon: 'place' },
  ],
  collect: { placeName: 'Easy Coach parcel desk', address: 'Accra Road, Nairobi CBD', hoursLabel: 'Open 7:00 to 19:00 · held until Sat 2 Jan', codeHint: 'Give the desk your waybill and your ID', code: 'EC-7731904', directions: { label: 'Directions', href: '#directions' }, call: { label: 'Call desk', href: 'tel:+000' } },
  help: { text: 'Something wrong with the parcel?', action: { label: 'Get help with this parcel', href: '#help' } },
}
/** The chosen `nr-track` option A (Route and history); on the order page `or-transit` uses the same body. Laptop 1280 and phone 375. */
export const RouteAndHistory: Story = { parameters: { layout: 'fullscreen' }, render: () => <div style={{ maxWidth: 1000, margin: '0 auto', padding: 24 }}><ParcelTrack {...chosen} /></div> }
