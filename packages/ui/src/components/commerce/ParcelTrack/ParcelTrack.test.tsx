// @vitest-environment jsdom
/* eslint-disable react/jsx-props-no-spreading */
import '@testing-library/jest-dom/vitest'
import React from 'react'
import { cleanup, render, screen, within } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { axe, toHaveNoViolations } from 'jest-axe'
import { MitumbaThemeProvider } from '../../../theme'
import { ParcelTrack } from '.'
import type { ParcelTrackProps } from '.'

expect.extend(toHaveNoViolations)
afterEach(cleanup)
const labels = { history: 'History', collect: 'Where to collect', code: 'Collection code', eta: 'Arrives', noEvents: 'No updates yet', stale: 'Last update', from: 'From', to: 'To' }
const events = [
  { id: 'e1', label: 'Picked up from the shop', place: 'Nairobi', atLabel: 'Mon 09:10', done: true },
  { id: 'e2', label: 'At the pickup point', place: 'Westlands Locker', atLabel: 'Tue 14:00', done: true, current: true },
  { id: 'e3', label: 'Collected', atLabel: '', done: false },
]
const show = (extra: Partial<ParcelTrackProps> = {}) => render(<MitumbaThemeProvider><ParcelTrack from="Nairobi" to="Westlands" labels={labels} events={events} {...extra} /></MitumbaThemeProvider>)

describe('ParcelTrack', () => {
  it('shows the route, courier, number and ETA', () => {
    show({ courierLabel: 'Sendy', parcelNumber: 'SD-4411', etaLabel: 'Thursday' })
    expect(screen.getByText('Nairobi')).toBeInTheDocument()
    expect(screen.getByText('Westlands')).toBeInTheDocument()
    expect(screen.getByText('Sendy · SD-4411')).toBeInTheDocument()
    expect(screen.getByText('Arrives')).toBeInTheDocument()
  })

  it('lists events newest first as an ordered list, with the current step marked', () => {
    show()
    const items = within(screen.getByRole('list')).getAllByRole('listitem')
    expect(items).toHaveLength(3)
    expect(items[0]).toHaveTextContent('Collected')
    expect(items[1]).toHaveAttribute('aria-current', 'step')
    expect(items[2]).toHaveTextContent('Picked up from the shop')
  })

  it('shows the collect panel with a selectable code', () => {
    show({ collect: { placeName: 'Westlands Locker', address: 'Mpaka Road', hoursLabel: 'Mon to Sat, 8 to 20', code: '4821' } })
    expect(screen.getByRole('region', { name: 'Where to collect' })).toBeInTheDocument()
    expect(screen.getByTestId('collect-code')).toHaveTextContent('4821')
    expect(getComputedStyle(screen.getByTestId('collect-code')).userSelect).toBe('all')
  })

  it('shows no collect panel when the parcel is not at a point', () => {
    show()
    expect(screen.queryByRole('region', { name: 'Where to collect' })).toBeNull()
  })

  it('says no events yet, and shows the stale time', () => {
    show({ events: [], stale: { atLabel: 'Mon 09:10' } })
    expect(screen.getByText('No updates yet')).toBeInTheDocument()
    expect(screen.getByText(/Last update Mon 09:10/)).toBeInTheDocument()
  })

  it('has no axe violations', async () => {
    const { container } = show({ collect: { placeName: 'P', address: 'A', code: '1' }, stale: { atLabel: 'x' } })
    expect(await axe(container)).toHaveNoViolations()
  })
})
