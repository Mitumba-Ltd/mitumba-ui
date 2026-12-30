// @vitest-environment jsdom
/* eslint-disable react/jsx-props-no-spreading */
import '@testing-library/jest-dom/vitest'
import React from 'react'
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { axe, toHaveNoViolations } from 'jest-axe'
import { MitumbaThemeProvider } from '../../../theme'
import { ActiveFilterChips, FilterRail } from '.'
import type { FilterRailProps } from '.'
import { baleGroups, groups, labels } from './FilterRail.fixtures'

expect.extend(toHaveNoViolations)
afterEach(cleanup)

const base: FilterRailProps = { groups, value: {}, onChange: () => {}, onClearAll: () => {}, labels, presentation: 'rail', resultCount: 42 }
const show = (props: Partial<FilterRailProps> = {}) => render(<MitumbaThemeProvider><FilterRail {...base} {...props} /></MitumbaThemeProvider>)

describe('FilterRail as a rail', () => {
  it('has a fieldset with a legend for every group', () => {
    show()
    ;['Price', 'Size', 'Condition', 'Colour', 'Brand'].forEach((name) => expect(screen.getByRole('group', { name })).toBeInTheDocument())
  })

  it('shows counts, and disables a zero-count option that is not chosen', () => {
    show()
    const cond = screen.getByRole('group', { name: 'Condition' })
    expect(within(cond).getByText('130')).toBeInTheDocument()
    expect(within(cond).getByRole('checkbox', { name: /Fair/ })).toBeDisabled()
    expect(within(screen.getByRole('group', { name: 'Size' })).getByRole('checkbox', { name: /XL/ })).toBeDisabled()
  })

  it('keeps a chosen zero-count option enabled so it can be cleared', () => {
    show({ value: { condition: ['fair'] } })
    expect(screen.getByRole('checkbox', { name: /Fair/ })).toBeEnabled()
  })

  it('calls onChange at once on every change', () => {
    const onChange = vi.fn()
    show({ onChange, value: { condition: ['good'] } })
    fireEvent.click(screen.getByRole('checkbox', { name: /Like new/ }))
    expect(onChange).toHaveBeenLastCalledWith({ condition: ['good', 'like_new'] })
    fireEvent.click(screen.getByRole('checkbox', { name: /Good/ }))
    expect(onChange).toHaveBeenLastCalledWith({ condition: [] })
  })

  it('collapses a long group and shows more and less', () => {
    show()
    const brand = screen.getByRole('group', { name: 'Brand' })
    expect(within(brand).getAllByRole('checkbox')).toHaveLength(3)
    fireEvent.click(within(brand).getByRole('button', { name: 'Show more' }))
    expect(within(brand).getAllByRole('checkbox')).toHaveLength(5)
    expect(within(brand).getByRole('button', { name: 'Show less' })).toHaveAttribute('aria-expanded', 'true')
  })

  it('formats the range with the app function and moves the thumbs', () => {
    const onChange = vi.fn()
    show({ onChange })
    expect(screen.getByTestId('range-price-text')).toHaveTextContent('KSh 0 – KSh 5,000')
    const min = screen.getByRole('slider', { name: 'Price, lowest' })
    expect(min).toHaveAttribute('aria-valuetext', 'KSh 0')
    fireEvent.change(min, { target: { value: '1000' } })
    expect(onChange).toHaveBeenLastCalledWith({ price: [1000, 5000] })
  })

  it('never lets the lowest thumb pass the highest', () => {
    const onChange = vi.fn()
    show({ onChange, value: { price: [1000, 2000] } })
    fireEvent.change(screen.getByRole('slider', { name: 'Price, lowest' }), { target: { value: '3000' } })
    expect(onChange).toHaveBeenLastCalledWith({ price: [2000, 2000] })
  })

  it('shows bale facets with a grade dot and a weight range', () => {
    show({ groups: baleGroups })
    expect(screen.getAllByTestId('grade-dot')).toHaveLength(2)
    expect(screen.getByRole('slider', { name: 'Weight, highest' })).toHaveAttribute('aria-valuetext', '120 kg')
  })

  it('clears all', () => {
    const onClearAll = vi.fn()
    show({ onClearAll })
    fireEvent.click(screen.getByRole('button', { name: 'Clear all' }))
    expect(onClearAll).toHaveBeenCalled()
  })

  it('shows skeletons while loading and no groups', () => {
    show({ loading: true })
    expect(screen.getByTestId('filter-rail-skeleton')).toBeInTheDocument()
    expect(screen.queryByRole('group', { name: 'Price' })).toBeNull()
  })

  it('has no axe violations', async () => {
    const { container } = show({ value: { condition: ['good'], price: [500, 2500] } })
    expect(await axe(container)).toHaveNoViolations()
  })
})

describe('FilterRail as a sheet', () => {
  it('holds changes until Apply, which shows the result count', () => {
    const onChange = vi.fn()
    const onClose = vi.fn()
    show({ presentation: 'sheet', open: true, onClose, onChange })
    const dialog = screen.getByRole('dialog', { name: 'Filters' })
    fireEvent.click(within(dialog).getByRole('checkbox', { name: /Like new/ }))
    expect(onChange).not.toHaveBeenCalled()
    fireEvent.click(within(dialog).getByRole('button', { name: 'Show 42 pieces' }))
    expect(onChange).toHaveBeenCalledWith({ condition: ['like_new'] })
    expect(onClose).toHaveBeenCalled()
  })

  it('drops the held changes when it is closed without Apply', () => {
    const onChange = vi.fn()
    const onClose = vi.fn()
    show({ presentation: 'sheet', open: true, onClose, onChange })
    fireEvent.click(screen.getByRole('checkbox', { name: /Like new/ }))
    fireEvent.click(screen.getByRole('button', { name: 'Close' }))
    expect(onChange).not.toHaveBeenCalled()
    expect(onClose).toHaveBeenCalled()
  })

  it('has no axe violations', async () => {
    show({ presentation: 'sheet', open: true, onClose: () => {} })
    expect(await axe(screen.getByRole('dialog'))).toHaveNoViolations()
  })
})

describe('ActiveFilterChips', () => {
  const chipLabels = { remove: (l: string) => `Remove ${l}`, clearAll: 'Clear all' }
  it('removes a chip with a labelled button and clears all', () => {
    const onRemove = vi.fn()
    const onClearAll = vi.fn()
    render(<MitumbaThemeProvider><ActiveFilterChips chips={[{ id: 'size:M', label: 'Size M' }, { id: 'cond:good', label: 'Good' }]} onRemove={onRemove} onClearAll={onClearAll} labels={chipLabels} /></MitumbaThemeProvider>)
    fireEvent.click(screen.getByRole('button', { name: 'Remove Size M' }))
    expect(onRemove).toHaveBeenCalledWith('size:M')
    fireEvent.click(screen.getByRole('button', { name: 'Clear all' }))
    expect(onClearAll).toHaveBeenCalled()
  })

  it('draws nothing without chips', () => {
    const { container } = render(<MitumbaThemeProvider><ActiveFilterChips chips={[]} onRemove={() => {}} onClearAll={() => {}} labels={chipLabels} /></MitumbaThemeProvider>)
    expect(container).toBeEmptyDOMElement()
  })
})
