// @vitest-environment jsdom
/* eslint-disable react/jsx-props-no-spreading */
import '@testing-library/jest-dom/vitest'
import React from 'react'
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { axe, toHaveNoViolations } from 'jest-axe'
import { MitumbaThemeProvider } from '../../../theme'
import { PickupPointList } from '.'
import type { PickupPointListProps } from '.'

expect.extend(toHaveNoViolations)
afterEach(cleanup)
const labels = { select: 'Choose this point', selected: 'Chosen', openNow: 'Open now', closed: 'Closed', map: 'Map' }
const points = [
  { id: 'a', name: 'Westlands Locker', address: 'Mpaka Road', hoursLabel: 'Mon to Sat, 8:00 to 20:00', distanceLabel: '1.2 km', partnerLabel: 'Locker partner', feeLabel: 'KSh 100', open: true },
  { id: 'b', name: 'Kilimani Desk', address: 'Argwings Kodhek Road', distanceLabel: '3.4 km', open: false },
]
const show = (extra: Partial<PickupPointListProps> = {}) => render(<MitumbaThemeProvider><PickupPointList points={points} labels={labels} label="Pickup points" {...extra} /></MitumbaThemeProvider>)

describe('PickupPointList', () => {
  it('is a plain list when read-only, with distance and hours', () => {
    show()
    expect(screen.queryByRole('radiogroup')).toBeNull()
    expect(screen.getAllByRole('listitem')).toHaveLength(2)
    expect(screen.getByText('1.2 km')).toBeInTheDocument()
    expect(screen.getByText('Mon to Sat, 8:00 to 20:00')).toBeInTheDocument()
    expect(screen.queryByRole('radio')).toBeNull()
  })

  it('marks open now and closed in text', () => {
    show()
    expect(screen.getByText('Open now')).toBeInTheDocument()
    expect(screen.getByText('Closed')).toBeInTheDocument()
  })

  it('is a radiogroup with one radio per point when selectable, and reports the choice', () => {
    const onSelect = vi.fn()
    show({ onSelect, selectedId: 'a' })
    const group = screen.getByRole('radiogroup', { name: 'Pickup points' })
    const radios = within(group).getAllByRole('radio')
    expect(radios).toHaveLength(2)
    expect(radios[0]).toHaveAttribute('aria-checked', 'true')
    expect(screen.getByText('Chosen')).toBeInTheDocument()
    fireEvent.click(radios[1])
    expect(onSelect).toHaveBeenCalledWith('b')
  })

  it('names the place in the map link', () => {
    show({ mapHref: (p) => `/map/${p.id}` })
    expect(screen.getByRole('link', { name: 'Map: Westlands Locker' })).toHaveAttribute('href', '/map/a')
  })

  it('shows the empty state, and skeletons while loading', () => {
    show({ points: [], emptyState: <p>No pickup points here yet.</p> })
    expect(screen.getByText('No pickup points here yet.')).toBeInTheDocument()
    cleanup()
    show({ loading: true })
    expect(screen.getByTestId('pickup-skeleton')).toBeInTheDocument()
  })

  it('has no axe violations in both modes', async () => {
    const a = show({ onSelect: () => {}, selectedId: 'a', mapHref: () => '/m' })
    expect(await axe(a.container)).toHaveNoViolations()
    cleanup()
    const b = show()
    expect(await axe(b.container)).toHaveNoViolations()
  })
})
