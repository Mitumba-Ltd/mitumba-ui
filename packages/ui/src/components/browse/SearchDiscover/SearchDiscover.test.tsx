// @vitest-environment jsdom
/* eslint-disable react/jsx-props-no-spreading */
import '@testing-library/jest-dom/vitest'
import React, { useState } from 'react'
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { axe, toHaveNoViolations } from 'jest-axe'
import { MitumbaThemeProvider } from '../../../theme'
import { SearchDiscover } from './SearchDiscover'
import type { SearchDiscoverProps } from './SearchDiscover.types'

expect.extend(toHaveNoViolations)
afterEach(cleanup)

const audiences = [{ id: 'women', label: 'Women' }, { id: 'men', label: 'Men' }, { id: 'kids', label: 'Kids' }]
function Harness(props: Partial<SearchDiscoverProps>) {
  const [audience, setAudience] = useState('women')
  return (
    <MitumbaThemeProvider>
      <SearchDiscover
        title="Find your next piece" audiences={audiences} audience={audience} onAudienceChange={setAudience} audienceLabel="Who it is for" shelfTitle="Popular right now"
        recent={{ title: 'Recent searches', clearLabel: 'Clear', onClear: () => {}, items: [{ id: 'a', label: 'denim jacket', href: '/search?q=denim' }, { id: 'b', label: 'kitenge fabric' }] }}
        {...props}
      ><p>Shelf</p></SearchDiscover>
    </MitumbaThemeProvider>
  )
}

describe('SearchDiscover', () => {
  it('has the page heading, a tab list, and the shelf as the selected tab\'s panel under its heading', () => {
    render(<Harness />)
    expect(screen.getByRole('heading', { level: 1, name: 'Find your next piece' })).toBeInTheDocument()
    const tabs = screen.getAllByRole('tab')
    expect(tabs.map((t) => t.textContent)).toEqual(['Women', 'Men', 'Kids'])
    expect(tabs[0]).toHaveAttribute('aria-selected', 'true')
    const panel = screen.getByRole('tabpanel')
    expect(panel).toHaveAccessibleName('Women')
    expect(within(panel).getByRole('heading', { level: 2, name: 'Popular right now' })).toBeInTheDocument()
  })

  it('changes tab by click and by the arrow keys', () => {
    render(<Harness />)
    fireEvent.click(screen.getByRole('tab', { name: 'Men' }))
    expect(screen.getByRole('tab', { name: 'Men' })).toHaveAttribute('aria-selected', 'true')
    fireEvent.keyDown(screen.getByRole('tab', { name: 'Men' }), { key: 'ArrowRight' })
    expect(screen.getByRole('tab', { name: 'Kids' })).toHaveAttribute('aria-selected', 'true')
    fireEvent.keyDown(screen.getByRole('tab', { name: 'Kids' }), { key: 'ArrowRight' })
    expect(screen.getByRole('tab', { name: 'Women' })).toHaveAttribute('aria-selected', 'true')
  })

  it('lists recent searches as links or buttons and clears them', () => {
    const onClear = vi.fn()
    render(<Harness recent={{ title: 'Recent searches', clearLabel: 'Clear', onClear, items: [{ id: 'a', label: 'denim jacket', href: '/search?q=denim' }, { id: 'b', label: 'kitenge fabric' }] }} />)
    expect(screen.getByRole('link', { name: 'denim jacket' })).toHaveAttribute('href', '/search?q=denim')
    expect(screen.getByRole('button', { name: 'kitenge fabric' })).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Clear' }))
    expect(onClear).toHaveBeenCalled()
  })

  it('draws no recent section without items', () => {
    render(<Harness recent={{ title: 'Recent searches', clearLabel: 'Clear', onClear: () => {}, items: [] }} />)
    expect(screen.queryByText('Recent searches')).not.toBeInTheDocument()
  })

  it('has no axe violations', async () => {
    const { container } = render(<Harness />)
    expect(await axe(container)).toHaveNoViolations()
  })
})
