// @vitest-environment jsdom
/* eslint-disable react/jsx-props-no-spreading */
import '@testing-library/jest-dom/vitest'
import React from 'react'
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { axe, toHaveNoViolations } from 'jest-axe'
import { MitumbaThemeProvider } from '../../../theme'
import { AddressBookSheet } from '.'
import type { AddressBookSheetProps } from '.'

expect.extend(toHaveNoViolations)
afterEach(() => { cleanup(); vi.unstubAllGlobals() })
const labels = { title: 'Your addresses', add: 'Add new address', edit: 'Edit', remove: 'Delete', makeDefault: 'Make default', defaultChip: 'Default', close: 'Close', empty: 'You have no addresses yet.', retry: 'Try again' }
const addresses = [
  { id: 'a', label: 'Home', lines: ['Mpaka Road', 'Westlands, Nairobi'], phone: '+254 700 000 000', isDefault: true, marketLabel: 'Kenya' },
  { id: 'b', label: 'Work', lines: ['Argwings Kodhek Road', 'Kilimani, Nairobi'], marketLabel: 'Kenya' },
  { id: 'c', label: 'Sample', lines: ['1 Sample Street'], marketLabel: 'Testland' },
]
const props: AddressBookSheetProps = { open: true, onClose: () => {}, addresses, onEdit: () => {}, onDelete: () => {}, onMakeDefault: () => {}, onAdd: () => {}, labels }
const show = (extra: Partial<AddressBookSheetProps> = {}) => render(<MitumbaThemeProvider><AddressBookSheet {...props} {...extra} /></MitumbaThemeProvider>)
const phone = () => vi.stubGlobal('matchMedia', (query: string) => ({ matches: query.includes('max-width'), media: query, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {} }))

describe('AddressBookSheet', () => {
  it('is a labelled dialog on the right edge with a Default chip on the default address only', () => {
    show()
    const dialog = screen.getByRole('dialog', { name: 'Your addresses' })
    expect(dialog).toHaveClass('MuiDrawer-paperAnchorRight')
    expect(within(dialog).getAllByText('Default')).toHaveLength(1)
    expect(within(dialog).getAllByRole('button', { name: /^Make default/ })).toHaveLength(2)
  })

  it('reports edit, delete, make default and add', () => {
    const fns = { onEdit: vi.fn(), onDelete: vi.fn(), onMakeDefault: vi.fn(), onAdd: vi.fn() }
    show(fns)
    fireEvent.click(screen.getByRole('button', { name: 'Edit: Work' }))
    fireEvent.click(screen.getByRole('button', { name: 'Delete: Work' }))
    fireEvent.click(screen.getByRole('button', { name: 'Make default: Work' }))
    fireEvent.click(screen.getByRole('button', { name: 'Add new address' }))
    expect(fns.onEdit).toHaveBeenCalledWith('b')
    expect(fns.onDelete).toHaveBeenCalledWith('b')
    expect(fns.onMakeDefault).toHaveBeenCalledWith('b')
    expect(fns.onAdd).toHaveBeenCalled()
  })

  it('is a radiogroup when selecting for checkout', () => {
    const onSelect = vi.fn()
    show({ onSelect, selectedId: 'a' })
    const group = screen.getByRole('radiogroup', { name: 'Your addresses' })
    const radios = within(group).getAllByRole('radio')
    expect(radios).toHaveLength(3)
    expect(radios[0]).toHaveAttribute('aria-checked', 'true')
    fireEvent.click(radios[1])
    expect(onSelect).toHaveBeenCalledWith('b')
  })

  it('has no radios when not selecting', () => {
    show()
    expect(screen.queryByRole('radio')).toBeNull()
  })

  it('closes with Escape and the close button', () => {
    const onClose = vi.fn()
    show({ onClose })
    fireEvent.keyDown(screen.getByRole('dialog'), { key: 'Escape' })
    fireEvent.click(screen.getByRole('button', { name: 'Close' }))
    expect(onClose).toHaveBeenCalledTimes(2)
  })

  it('groups by market with a heading each', () => {
    show({ groupByMarket: true })
    expect(screen.getByRole('heading', { level: 3, name: 'Kenya' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 3, name: 'Testland' })).toBeInTheDocument()
  })

  it('shows empty, loading and error states', () => {
    show({ addresses: [] })
    expect(screen.getByRole('status')).toHaveTextContent('You have no addresses yet.')
    cleanup()
    show({ loading: true })
    expect(screen.getByTestId('address-skeleton')).toBeInTheDocument()
    cleanup()
    const onRetry = vi.fn()
    show({ error: { message: 'We could not load your addresses.', onRetry } })
    fireEvent.click(screen.getByRole('button', { name: 'Try again' }))
    expect(onRetry).toHaveBeenCalled()
  })

  it('is a bottom sheet on a phone', () => {
    phone()
    show()
    expect(screen.getByRole('dialog')).toHaveClass('MuiDrawer-paperAnchorBottom')
  })

  it('draws as a page section without a dialog when inline', () => {
    show({ inline: true })
    expect(screen.queryByRole('dialog')).toBeNull()
    expect(screen.getByRole('region', { name: 'Your addresses' })).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Close' })).toBeNull()
  })

  it('has no axe violations', async () => {
    show({ onSelect: () => {}, selectedId: 'a' })
    expect(await axe(screen.getByRole('dialog'))).toHaveNoViolations()
  })
})
