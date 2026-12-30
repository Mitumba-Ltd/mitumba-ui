// @vitest-environment jsdom
/* eslint-disable react/jsx-props-no-spreading */
import '@testing-library/jest-dom/vitest'
import React from 'react'
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { axe, toHaveNoViolations } from 'jest-axe'
import { MitumbaThemeProvider } from '../../../theme'
import { DeliveryOptionList, SummaryRail } from '.'
import type { DeliveryOptionListProps, SummaryRailProps } from '.'

expect.extend(toHaveNoViolations)
afterEach(() => { cleanup(); vi.unstubAllGlobals() })
const wrap = (node: React.ReactElement) => render(<MitumbaThemeProvider>{node}</MitumbaThemeProvider>)
const places = [{ id: 'p1', name: 'Westlands Locker', address: 'Mpaka Road', distanceLabel: '1.2 km' }, { id: 'p2', name: 'Kilimani Desk', address: 'Argwings Kodhek Road' }]
const shops = [
  { id: 's1', name: 'Wanjiru Vintage', itemsLabel: '2 pieces', selectedId: 'pick', options: [{ id: 'pick', title: 'Collect from a pickup point', detail: 'Ready Thursday', feeLabel: 'KSh 100', places }, { id: 'door', title: 'Door delivery', detail: 'Arrives Friday', feeLabel: 'KSh 250' }] },
  { id: 's2', name: 'Kilimani Closet', itemsLabel: '1 piece', options: [{ id: 'door', title: 'Door delivery', detail: 'Arrives Saturday', feeLabel: 'KSh 250' }] },
]
const labels = { retry: 'Try again', places: 'Places to collect from' }
const list = (extra: Partial<DeliveryOptionListProps> = {}) => wrap(<DeliveryOptionList shops={shops} onSelect={() => {}} labels={labels} {...extra} />)

describe('DeliveryOptionList', () => {
  it('has a fieldset with radios for each shop', () => {
    list()
    expect(screen.getByRole('group', { name: /Wanjiru Vintage/ })).toBeInTheDocument()
    expect(screen.getByRole('group', { name: /Kilimani Closet/ })).toBeInTheDocument()
    const first = screen.getByRole('group', { name: /Wanjiru Vintage/ })
    expect(within(first).getAllByRole('radio', { name: /Collect|Door/ })).toHaveLength(2)
    expect(within(first).getByRole('radio', { name: /Collect from a pickup point/ })).toBeChecked()
    expect(within(first).getByText('KSh 100')).toBeInTheDocument()
  })

  it('reports a chosen option, and a chosen place of the chosen option', () => {
    const onSelect = vi.fn()
    list({ onSelect })
    fireEvent.click(screen.getByRole('radio', { name: /Door delivery.*Arrives Friday/ }))
    expect(onSelect).toHaveBeenLastCalledWith('s1', 'door')
    const group = screen.getByRole('radiogroup', { name: 'Places to collect from' })
    fireEvent.click(within(group).getByRole('radio', { name: /Kilimani Desk/ }))
    expect(onSelect).toHaveBeenLastCalledWith('s1', 'pick', 'p2')
  })

  it('shows places only for the chosen option, and none for a shop with no choice made', () => {
    list()
    expect(screen.getAllByRole('radiogroup')).toHaveLength(1)
  })

  it('shows an error with Retry, and skeletons while loading', () => {
    const onRetry = vi.fn()
    list({ error: { message: 'No delivery option is available.', onRetry } })
    expect(screen.getByRole('alert')).toHaveTextContent('No delivery option is available.')
    fireEvent.click(screen.getByRole('button', { name: 'Try again' }))
    expect(onRetry).toHaveBeenCalled()
    cleanup()
    list({ loading: true })
    expect(screen.getByTestId('delivery-skeleton')).toBeInTheDocument()
  })

  it('has no axe violations', async () => {
    const { container } = list()
    expect(await axe(container)).toHaveNoViolations()
  })
})

describe('SummaryRail', () => {
  const props: SummaryRailProps = { title: 'Order summary', rows: [{ label: 'Items', value: 'KSh 3,800' }, { label: 'Delivery', value: 'KSh 350' }], total: { label: 'Total', value: 'KSh 4,150' }, action: <button type="button">Pay KSh 4,150</button>, note: 'Pay safely.' }
  it('is a sticky aside with the rows, the total and the action', () => {
    wrap(<SummaryRail {...props} phoneBar={false} />)
    const rail = screen.getByRole('complementary', { name: 'Order summary' })
    expect(within(rail).getByText('KSh 3,800')).toBeInTheDocument()
    expect(within(rail).getByRole('status')).toHaveTextContent('Total')
    expect(within(rail).getByRole('status')).toHaveAttribute('aria-live', 'polite')
    expect(getComputedStyle(rail).position).toBe('sticky')
    expect(within(rail).getByRole('button', { name: 'Pay KSh 4,150' })).toBeInTheDocument()
    expect(screen.getByText('Pay safely.')).toBeInTheDocument()
  })
  it('is a total bar with a details disclosure on a phone', () => {
    wrap(<SummaryRail {...props} phoneBar labels={{ showDetails: 'Show details', hideDetails: 'Hide details' }} />)
    expect(screen.getByTestId('summary-bar')).toBeInTheDocument()
    expect(screen.queryByText('KSh 3,800')).toBeNull()
    fireEvent.click(screen.getByRole('button', { name: 'Show details' }))
    expect(screen.getByText('KSh 3,800')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Hide details' })).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByRole('button', { name: 'Pay KSh 4,150' })).toBeInTheDocument()
  })
  it('has no axe violations in both forms', async () => {
    const a = wrap(<SummaryRail {...props} phoneBar={false} />)
    expect(await axe(a.container)).toHaveNoViolations()
    cleanup()
    const b = wrap(<SummaryRail {...props} phoneBar />)
    expect(await axe(b.container)).toHaveNoViolations()
  })
})
