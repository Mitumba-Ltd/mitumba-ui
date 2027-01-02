// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest'
import React from 'react'
import { cleanup, render, screen, within } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { axe, toHaveNoViolations } from 'jest-axe'
import { MitumbaThemeProvider } from '../../../theme'
import { NoMatchState } from './NoMatchState'

expect.extend(toHaveNoViolations)
afterEach(cleanup)

const show = (filters = ['Grade A', 'Over 60 kg', 'Nairobi']) => render(
  <MitumbaThemeProvider>
    <NoMatchState title="Wholesale bales" titleIcon="inventory_2" filters={filters} filtersLabel="Active filters" emptyTitle="No bales match all of these" emptyText="Try removing a filter." secondaryAction={<button type="button">Clear filters</button>} primaryAction={<button type="button">Request bales</button>} />
  </MitumbaThemeProvider>,
)

describe('NoMatchState', () => {
  it('has the page heading, the filters as a list, and the empty block with both actions', () => {
    show()
    expect(screen.getByRole('heading', { level: 1, name: /Wholesale bales/ })).toBeInTheDocument()
    expect(within(screen.getByRole('list', { name: 'Active filters' })).getAllByRole('listitem').map((i) => i.textContent)).toEqual(['Grade A', 'Over 60 kg', 'Nairobi'])
    expect(screen.getByRole('heading', { level: 2, name: 'No bales match all of these' })).toBeInTheDocument()
    expect(screen.getByRole('status')).toContainElement(screen.getByRole('button', { name: 'Clear filters' }))
    expect(screen.getByRole('button', { name: 'Request bales' })).toBeInTheDocument()
  })

  it('draws no filter list without filters', () => {
    show([])
    expect(screen.queryByRole('list')).not.toBeInTheDocument()
  })

  it('has no axe violations', async () => {
    const { container } = show()
    expect(await axe(container)).toHaveNoViolations()
  })
})
