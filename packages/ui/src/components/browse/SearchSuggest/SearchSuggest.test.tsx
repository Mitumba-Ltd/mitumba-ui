// @vitest-environment jsdom
/* eslint-disable react/jsx-props-no-spreading */
import '@testing-library/jest-dom/vitest'
import React, { useState } from 'react'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { axe, toHaveNoViolations } from 'jest-axe'
import { MitumbaThemeProvider } from '../../../theme'
import { SearchSuggest } from './SearchSuggest'
import type { SearchSuggestProps } from './SearchSuggest.types'

expect.extend(toHaveNoViolations)
afterEach(cleanup)

const sections: SearchSuggestProps['sections'] = [
  { id: 'queries', title: '', items: [{ id: 'q1', label: 'denim jacket', href: '/search?q=denim+jacket' }, { id: 'q2', label: 'denim jeans', href: '/search?q=denim+jeans' }] },
  { id: 'categories', title: 'In categories', items: [{ id: 'c1', label: 'Denim in Outerwear', meta: '48 pieces', href: '/c/outerwear' }] },
  { id: 'shops', title: 'Shops', items: [{ id: 's1', label: 'Denim Depot Nairobi', meta: 'Nairobi · 4.8 · 61 items', initials: 'DD', href: '/s/dd' }] },
]
function Harness(props: Partial<SearchSuggestProps>) {
  const [value, setValue] = useState('den')
  return <MitumbaThemeProvider><SearchSuggest value={value} onChange={setValue} onClear={() => setValue('')} inputLabel="Search" clearLabel="Clear search" sections={sections} {...props} /></MitumbaThemeProvider>
}

describe('SearchSuggest', () => {
  it('is a combobox that controls a listbox of options in three groups', () => {
    render(<Harness />)
    const input = screen.getByRole('combobox', { name: 'Search' })
    expect(input).toHaveAttribute('aria-controls', screen.getByRole('listbox').id)
    expect(screen.getAllByRole('option')).toHaveLength(4)
    expect(screen.getByRole('group', { name: 'In categories' })).toBeInTheDocument()
    expect(screen.getByRole('group', { name: 'Shops' })).toBeInTheDocument()
  })

  it('shows the typed part of a query in bold and the count under a category', () => {
    render(<Harness />)
    expect(screen.getAllByText('den', { selector: 'b' })).toHaveLength(2)
    expect(screen.getByText('48 pieces')).toBeInTheDocument()
  })

  it('moves with the arrow keys and opens the chosen option with Enter', () => {
    const onSelect = vi.fn()
    render(<Harness onSelect={onSelect} />)
    const input = screen.getByRole('combobox')
    fireEvent.keyDown(input, { key: 'ArrowDown' })
    fireEvent.keyDown(input, { key: 'ArrowDown' })
    expect(input).toHaveAttribute('aria-activedescendant', expect.stringContaining('q2'))
    fireEvent.keyDown(input, { key: 'Enter' })
    expect(onSelect).toHaveBeenCalledWith('queries', 'q2')
    fireEvent.keyDown(input, { key: 'ArrowUp' })
    expect(input.getAttribute('aria-activedescendant')).toContain('q1')
  })

  it('submits the text on Enter when nothing is chosen, and clears with the x', () => {
    const onSubmit = vi.fn()
    render(<Harness onSubmit={onSubmit} />)
    fireEvent.keyDown(screen.getByRole('combobox'), { key: 'Enter' })
    expect(onSubmit).toHaveBeenCalledWith('den')
    fireEvent.click(screen.getByRole('button', { name: 'Clear search' }))
    expect(screen.getByRole('combobox')).toHaveValue('')
    expect(screen.queryByRole('button', { name: 'Clear search' })).not.toBeInTheDocument()
  })

  it('draws no panel without suggestions', () => {
    render(<Harness sections={[]} />)
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument()
    expect(screen.getByRole('combobox')).toHaveAttribute('aria-expanded', 'false')
  })

  it('has no axe violations', async () => {
    const { container } = render(<Harness activeItemId="c1" />)
    expect(await axe(container)).toHaveNoViolations()
  })
})
