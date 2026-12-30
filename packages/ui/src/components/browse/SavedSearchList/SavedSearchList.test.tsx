// @vitest-environment jsdom
/* eslint-disable react/jsx-props-no-spreading */
import '@testing-library/jest-dom/vitest'
import React from 'react'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { axe, toHaveNoViolations } from 'jest-axe'
import { MitumbaThemeProvider } from '../../../theme'
import { SavedSearchList } from '.'
import type { SavedSearchListProps } from '.'

expect.extend(toHaveNoViolations)
afterEach(cleanup)
const labels = { newMatches: (n: number) => `${n} new matches`, alerts: 'Alerts', delete: 'Delete', rename: 'Rename', menu: 'More', renamePrompt: 'New name' }
const rows = [
  { id: 's1', title: 'Denim jacket', filtersLabel: 'M · Good · under KSh 3,000', newCount: 4, alertsOn: true, href: '/search?q=denim+jacket' },
  { id: 's2', title: 'Leather sneakers', alertsOn: false, href: '/search?q=sneakers' },
]
const show = (extra: Partial<SavedSearchListProps> = {}) => render(<MitumbaThemeProvider><SavedSearchList rows={rows} onToggleAlerts={() => {}} onDelete={() => {}} labels={labels} {...extra} /></MitumbaThemeProvider>)

describe('SavedSearchList', () => {
  it('shows the query as a link, the filters as text and the new matches only when there are some', () => {
    show()
    expect(screen.getByRole('link', { name: /Denim jacket/ })).toHaveAttribute('href', '/search?q=denim+jacket')
    expect(screen.getByText('M · Good · under KSh 3,000')).toBeInTheDocument()
    expect(screen.getAllByTestId('new-matches')).toHaveLength(1)
    expect(screen.getByText('4 new matches')).toBeInTheDocument()
  })

  it('has an alerts switch named with the search title that only reports intent', () => {
    const onToggleAlerts = vi.fn()
    show({ onToggleAlerts })
    const on = screen.getByRole('switch', { name: 'Alerts: Denim jacket' })
    const off = screen.getByRole('switch', { name: 'Alerts: Leather sneakers' })
    expect(on).toHaveAttribute('aria-checked', 'true')
    expect(off).toHaveAttribute('aria-checked', 'false')
    fireEvent.click(off)
    expect(onToggleAlerts).toHaveBeenCalledWith('s2', true)
    expect(off).toHaveAttribute('aria-checked', 'false')
  })

  it('opens a menu button and deletes through the app', () => {
    const onDelete = vi.fn()
    show({ onDelete })
    const menu = screen.getByRole('button', { name: 'More: Denim jacket' })
    expect(menu).toHaveAttribute('aria-haspopup', 'menu')
    fireEvent.click(menu)
    fireEvent.click(screen.getByRole('menuitem', { name: 'Delete' }))
    expect(onDelete).toHaveBeenCalledWith('s1')
  })

  it('renames in place when onRename is given, and has no Rename otherwise', () => {
    const onRename = vi.fn()
    show({ onRename })
    fireEvent.click(screen.getByRole('button', { name: 'More: Denim jacket' }))
    fireEvent.click(screen.getByRole('menuitem', { name: 'Rename' }))
    fireEvent.change(screen.getByRole('textbox', { name: 'New name' }), { target: { value: 'Jackets' } })
    fireEvent.submit(screen.getByRole('textbox', { name: 'New name' }))
    expect(onRename).toHaveBeenCalledWith('s1', 'Jackets')
    cleanup()
    show()
    fireEvent.click(screen.getByRole('button', { name: 'More: Denim jacket' }))
    expect(screen.queryByRole('menuitem', { name: 'Rename' })).toBeNull()
  })

  it('shows the empty state and the loading skeleton', () => {
    show({ rows: [], emptyState: <p>No saved searches yet.</p> })
    expect(screen.getByText('No saved searches yet.')).toBeInTheDocument()
    cleanup()
    show({ loading: true })
    expect(screen.getByTestId('saved-search-skeleton')).toBeInTheDocument()
  })

  it('has no axe violations', async () => {
    const { container } = show({ onRename: () => {} })
    expect(await axe(container)).toHaveNoViolations()
  })
})
