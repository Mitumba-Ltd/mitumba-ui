// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest'
import React from 'react'
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { axe, toHaveNoViolations } from 'jest-axe'
import { MitumbaThemeProvider } from '../../../theme'
import { LinkAvailability } from './LinkAvailability'
import type { LinkAvailabilityProps } from './LinkAvailability.types'

expect.extend(toHaveNoViolations)
afterEach(() => cleanup())

const ui = (p: Partial<LinkAvailabilityProps> = {}) => (
  <MitumbaThemeProvider>
    <LinkAvailability
      status="free"
      base="go.example.com/s/"
      slug="mama-njeri"
      freeLabel="is yours"
      takenLabel="is taken. Pick one of these:"
      // eslint-disable-next-line react/jsx-props-no-spreading
      {...p}
    />
  </MitumbaThemeProvider>
)

const taken = { status: 'taken' as const, suggestions: ['mama-njeri-fashions', 'mama-njeri-nairobi'], selected: 'mama-njeri-fashions' }

describe('LinkAvailability', () => {
  it('reads the free result as one sentence in a polite status', () => {
    render(ui())
    const status = screen.getByRole('status')
    expect(status).toHaveAttribute('aria-live', 'polite')
    expect(status).toHaveTextContent('go.example.com/s/mama-njeri is yours')
    expect(document.querySelector('[data-icon="check_circle"]')).toHaveAttribute('aria-hidden', 'true')
  })

  it('shows only the path with short', () => {
    render(ui({ short: true }))
    expect(screen.getByRole('status')).toHaveTextContent(/\/s\/mama-njeri is yours$/)
    expect(screen.getByRole('status')).not.toHaveTextContent('go.example.com')
  })

  it('shows the taken sentence with a link_off icon and the suggestions as a named group of buttons', () => {
    render(ui(taken))
    expect(screen.getByRole('status')).toHaveTextContent('go.example.com/s/mama-njeri is taken. Pick one of these:')
    expect(document.querySelector('[data-icon="link_off"]')).not.toBeNull()
    const group = screen.getByRole('group', { name: 'go.example.com/s/mama-njeri is taken. Pick one of these:' })
    const chips = within(group).getAllByRole('button')
    expect(chips.map((c) => c.textContent)).toEqual(['check/s/mama-njeri-fashions', '/s/mama-njeri-nairobi'])
    expect(chips[0]).toHaveAttribute('aria-pressed', 'true')
    expect(chips[1]).toHaveAttribute('aria-pressed', 'false')
  })

  it('calls onSelect with the slug from a click or the keyboard', () => {
    const onSelect = vi.fn()
    render(ui({ ...taken, onSelect }))
    const chip = screen.getByRole('button', { name: '/s/mama-njeri-nairobi' })
    chip.focus()
    expect(chip).toHaveFocus()
    fireEvent.click(chip)
    expect(onSelect).toHaveBeenCalledWith('mama-njeri-nairobi')
  })

  it('draws the chosen chip with a 2 px greenDark border and the others with 1px border', () => {
    render(ui(taken))
    const [on, off] = screen.getAllByRole('button')
    expect(on).toHaveStyle({ height: '36px', border: '2px solid #2C7A3E', backgroundColor: '#EAF5EC', borderRadius: '18px' })
    expect(off).toHaveStyle({ border: '1px solid #D9D9D5', backgroundColor: '#FFFFFF' })
  })

  it('keeps the last result and sets aria-busy while a check is pending', () => {
    render(ui({ pending: true }))
    expect(screen.getByRole('status')).toHaveAttribute('aria-busy', 'true')
    expect(screen.getByRole('status')).toHaveTextContent('is yours')
  })

  it('has no axe violations free and taken', async () => {
    const { container, rerender } = render(ui())
    expect(await axe(container)).toHaveNoViolations()
    rerender(ui(taken))
    expect(await axe(container)).toHaveNoViolations()
  })
})

describe('LinkAvailability line look', () => {
  it('keeps the box look by default', () => {
    render(ui({ freeLabel: 'is free' }))
    expect(screen.getByRole('status')).toHaveStyle({ backgroundColor: 'rgb(234, 245, 236)' })
  })

  it('says free on one quiet line with a tick', () => {
    const { container } = render(ui({ look: 'line', freeLabel: 'is free' }))
    const status = screen.getByRole('status')
    expect(status).toHaveTextContent('go.example.com/s/mama-njeri is free')
    expect(status.getAttribute('style')).toBeNull()
    expect(container.querySelector('[class*="MuiCircularProgress"]')).toBeNull()
  })

  it('shows a spinner and announces while checking', () => {
    const { container } = render(ui({ look: 'line', status: 'checking', checkingLabel: 'is being checked' }))
    expect(screen.getByRole('status')).toHaveTextContent('go.example.com/s/mama-njeri is being checked')
    expect(screen.getByRole('status')).toHaveAttribute('aria-busy', 'true')
    expect(container.querySelector('[role="progressbar"]')).not.toBeNull()
  })

  it('says taken in words and offers suggestions on the next line', () => {
    const onSelect = vi.fn()
    render(ui({ look: 'line', status: 'taken', takenLabel: 'is taken', suggestions: ['mama-njeri-fashions'], onSelect }))
    expect(screen.getByRole('status')).toHaveTextContent('go.example.com/s/mama-njeri is taken')
    fireEvent.click(within(screen.getByRole('group')).getByRole('button'))
    expect(onSelect).toHaveBeenCalledWith('mama-njeri-fashions')
  })

  it('draws no suggestions when free', () => {
    render(ui({ look: 'line', suggestions: ['a'] }))
    expect(screen.queryByRole('group')).toBeNull()
  })

  it('has no axe violations in each state', async () => {
    const free = render(ui({ look: 'line', freeLabel: 'is free' }))
    expect(await axe(free.container)).toHaveNoViolations()
    free.unmount()
    const takenView = render(ui({ look: 'line', status: 'taken', suggestions: ['x-y'] }))
    expect(await axe(takenView.container)).toHaveNoViolations()
    takenView.unmount()
    const checking = render(ui({ look: 'line', status: 'checking', checkingLabel: 'is being checked' }))
    expect(await axe(checking.container)).toHaveNoViolations()
  })
})
