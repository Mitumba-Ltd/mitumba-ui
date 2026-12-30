// @vitest-environment jsdom
/* eslint-disable react/jsx-props-no-spreading */
import '@testing-library/jest-dom/vitest'
import React from 'react'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { axe, toHaveNoViolations } from 'jest-axe'
import { MitumbaThemeProvider } from '../../../theme'
import { MarketCartTabs } from '.'
import type { MarketCartTabsProps } from '.'

expect.extend(toHaveNoViolations)
afterEach(cleanup)
const markets = [
  { code: 'KE', label: 'From Kenya', count: 2, subtotalLabel: 'KSh 3,800' },
  { code: 'XX', label: 'From Testland', count: 1, subtotalLabel: 'KSh 1,240', issueLabel: 'One piece needs attention' },
  { code: 'SL', label: 'From Sampleland', count: 3, subtotalLabel: 'KSh 900' },
]
const show = (extra: Partial<MarketCartTabsProps> = {}) => render(
  <MitumbaThemeProvider><MarketCartTabs markets={markets} activeCode="KE" onChange={() => {}} label="Markets in your cart" summary={<button type="button">Checkout Kenya items</button>} {...extra}><p>Lines of Kenya</p></MarketCartTabs></MitumbaThemeProvider>,
)

describe('MarketCartTabs', () => {
  it('is a tablist with the count in each tab name and one selected tab', () => {
    show()
    expect(screen.getByRole('tablist', { name: 'Markets in your cart' })).toBeInTheDocument()
    expect(screen.getAllByRole('tab')).toHaveLength(3)
    expect(screen.getByRole('tab', { name: /From Kenya \(2\)/ })).toHaveAttribute('aria-selected', 'true')
    expect(screen.getByRole('tab', { name: /From Testland \(1\)/ })).toHaveAttribute('aria-selected', 'false')
  })

  it('shows the lines and the one summary and checkout of the market in view, in the tab panel', () => {
    show()
    const panel = screen.getByRole('tabpanel')
    expect(panel).toHaveTextContent('Lines of Kenya')
    expect(panel).toContainElement(screen.getByRole('button', { name: 'Checkout Kenya items' }))
    expect(panel).toHaveAttribute('aria-labelledby', screen.getByRole('tab', { selected: true }).id)
  })

  it('shows each market subtotal and never a total across markets', () => {
    show()
    expect(screen.getByText('KSh 3,800')).toBeInTheDocument()
    expect(screen.getByText('KSh 1,240')).toBeInTheDocument()
    expect(screen.queryByText(/5,940|total/i)).toBeNull()
  })

  it('changes market on a click and with the arrow keys, Home and End', () => {
    const onChange = vi.fn()
    show({ onChange })
    fireEvent.click(screen.getByRole('tab', { name: /From Testland/ }))
    expect(onChange).toHaveBeenLastCalledWith('XX')
    fireEvent.keyDown(screen.getByRole('tab', { name: /From Kenya/ }), { key: 'ArrowRight' })
    expect(onChange).toHaveBeenLastCalledWith('XX')
    fireEvent.keyDown(screen.getByRole('tab', { name: /From Kenya/ }), { key: 'ArrowLeft' })
    expect(onChange).toHaveBeenLastCalledWith('SL')
    fireEvent.keyDown(screen.getByRole('tab', { name: /From Kenya/ }), { key: 'End' })
    expect(onChange).toHaveBeenLastCalledWith('SL')
    fireEvent.keyDown(screen.getByRole('tab', { name: /From Kenya/ }), { key: 'Home' })
    expect(onChange).toHaveBeenLastCalledWith('KE')
  })

  it('only the selected tab is in the tab order', () => {
    show()
    expect(screen.getByRole('tab', { name: /From Kenya/ })).toHaveAttribute('tabindex', '0')
    expect(screen.getByRole('tab', { name: /From Testland/ })).toHaveAttribute('tabindex', '-1')
  })

  it('shows an issue badge with a text name, and the note tied to the panel', () => {
    show({ note: 'Kenya and Testland are paid separately.' })
    expect(screen.getByRole('img', { name: 'One piece needs attention' })).toBeInTheDocument()
    const note = screen.getByText('Kenya and Testland are paid separately.')
    expect(screen.getByRole('tabpanel')).toHaveAttribute('aria-describedby', note.id)
  })

  it('works with two markets', () => {
    show({ markets: markets.slice(0, 2) })
    expect(screen.getAllByRole('tab')).toHaveLength(2)
  })

  it('has no axe violations', async () => {
    const { container } = show({ note: 'Paid separately.' })
    expect(await axe(container)).toHaveNoViolations()
  })
})
