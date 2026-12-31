// @vitest-environment jsdom
/* eslint-disable react/jsx-props-no-spreading */
import '@testing-library/jest-dom/vitest'
import React from 'react'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { axe, toHaveNoViolations } from 'jest-axe'
import { MitumbaThemeProvider } from '../../../theme'
import { NetworkTilePicker, PayWithList } from '.'
import type { PayWithListProps } from '.'

expect.extend(toHaveNoViolations)
afterEach(cleanup)
const labels = { add: 'Add a way to pay', makeDefault: 'Make default', remove: 'Remove', defaultChip: 'Default', menu: 'More', list: 'Ways to pay' }
const items = [{ id: 'a', label: 'Mobile money', detail: '+254 7** *** 412', isDefault: true }, { id: 'b', label: 'Card', detail: 'Ending 4242' }]
const show = (extra: Partial<PayWithListProps> = {}) => render(<MitumbaThemeProvider><PayWithList items={items} onMakeDefault={() => {}} onRemove={() => {}} onAdd={() => {}} labels={labels} {...extra} /></MitumbaThemeProvider>)

describe('PayWithList', () => {
  it('lists the methods with a masked detail and a Default chip on the default one only', () => {
    show()
    expect(screen.getAllByRole('listitem')).toHaveLength(2)
    expect(screen.getByText('+254 7** *** 412')).toBeInTheDocument()
    expect(screen.getAllByText('Default')).toHaveLength(1)
  })
  it('reports make default, remove and add through the menu and the button', () => {
    const fns = { onMakeDefault: vi.fn(), onRemove: vi.fn(), onAdd: vi.fn() }
    show(fns)
    fireEvent.click(screen.getByRole('button', { name: 'More: Card Ending 4242' }))
    fireEvent.click(screen.getByRole('menuitem', { name: 'Make default' }))
    expect(fns.onMakeDefault).toHaveBeenCalledWith('b')
    fireEvent.click(screen.getByRole('button', { name: 'More: Card Ending 4242' }))
    fireEvent.click(screen.getByRole('menuitem', { name: 'Remove' }))
    expect(fns.onRemove).toHaveBeenCalledWith('b')
    fireEvent.click(screen.getByRole('button', { name: 'Add a way to pay' }))
    expect(fns.onAdd).toHaveBeenCalled()
  })
  it('has no Make default on the default method', () => {
    show()
    fireEvent.click(screen.getByRole('button', { name: 'More: Mobile money +254 7** *** 412' }))
    expect(screen.queryByRole('menuitem', { name: 'Make default' })).toBeNull()
  })
  it('shows the empty state and the loading skeleton', () => {
    show({ items: [], emptyState: <p>No ways to pay yet.</p> })
    expect(screen.getByText('No ways to pay yet.')).toBeInTheDocument()
    cleanup()
    show({ loading: true })
    expect(screen.getByTestId('paywith-skeleton')).toBeInTheDocument()
  })
  it('has no axe violations', async () => {
    const { container } = show()
    expect(await axe(container)).toHaveNoViolations()
  })
})

describe('NetworkTilePicker', () => {
  const tiles = [{ id: 'm', label: 'Mobile money', hint: 'Pay with your phone' }, { id: 'c', label: 'Card' }]
  it('is a radiogroup with one selected tile, and reports the choice', () => {
    const onSelect = vi.fn()
    render(<MitumbaThemeProvider><NetworkTilePicker tiles={tiles} selectedId="m" onSelect={onSelect} label="Choose how you pay" /></MitumbaThemeProvider>)
    expect(screen.getByRole('radiogroup', { name: 'Choose how you pay' })).toBeInTheDocument()
    expect(screen.getByRole('radio', { name: /Mobile money/ })).toHaveAttribute('aria-checked', 'true')
    fireEvent.click(screen.getByRole('radio', { name: 'Card' }))
    expect(onSelect).toHaveBeenCalledWith('c')
  })
  it('has no axe violations', async () => {
    const { container } = render(<MitumbaThemeProvider><NetworkTilePicker tiles={tiles} onSelect={() => {}} label="Choose how you pay" /></MitumbaThemeProvider>)
    expect(await axe(container)).toHaveNoViolations()
  })

  it('radio look: methods are radios, choosing one makes it the default, Add is a button', () => {
    const onMakeDefault = vi.fn()
    const onAdd = vi.fn()
    const radioItems = [{ id: 'a', label: 'M-Pesa', detail: '+254 7•• 678', mark: 'MP', isDefault: true }, { id: 'b', label: 'M-Pesa Till', detail: 'Till 5•12', mark: 'TL' }]
    render(<MitumbaThemeProvider><PayWithList appearance="radio" items={radioItems} onMakeDefault={onMakeDefault} onRemove={() => {}} onAdd={onAdd} labels={{ add: 'Add a payment method', makeDefault: 'Make default', remove: 'Remove', defaultChip: 'Default', menu: 'More', list: 'Ways to pay' }} /></MitumbaThemeProvider>)
    expect(screen.getByRole('radiogroup', { name: 'Ways to pay' })).toBeInTheDocument()
    expect(screen.getByRole('radio', { name: /M-Pesa .*Default/ })).toHaveAttribute('aria-checked', 'true')
    fireEvent.click(screen.getByRole('radio', { name: /M-Pesa Till/ }))
    expect(onMakeDefault).toHaveBeenCalledWith('b')
    expect(screen.queryByRole('button', { name: /More/ })).toBeNull()
    fireEvent.click(screen.getByRole('button', { name: 'Add a payment method' }))
    expect(onAdd).toHaveBeenCalledTimes(1)
  })

  it('marketplace tiles: a radio per tile with the mark and no hint', () => {
    const onSelect = vi.fn()
    render(<MitumbaThemeProvider><NetworkTilePicker appearance="marketplace" label="Choose how you pay" selectedId="mp" onSelect={onSelect} tiles={[{ id: 'mp', label: 'M-Pesa', mark: 'MP', hint: 'ignored' }, { id: 'tl', label: 'M-Pesa Till', mark: 'TL' }]} /></MitumbaThemeProvider>)
    expect(screen.getByText('MP')).toBeInTheDocument()
    expect(screen.queryByText('ignored')).toBeNull()
    fireEvent.click(screen.getByRole('radio', { name: /M-Pesa Till/ }))
    expect(onSelect).toHaveBeenCalledWith('tl')
  })
})
