// @vitest-environment jsdom
/* eslint-disable react/jsx-props-no-spreading */
import '@testing-library/jest-dom/vitest'
import type React from 'react'
import { cleanup, render, screen, within } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { axe, toHaveNoViolations } from 'jest-axe'
import { MitumbaThemeProvider } from '../../../theme'
import { IncidentTimeline } from './IncidentTimeline'

expect.extend(toHaveNoViolations)
afterEach(cleanup)

const updates = [
  { at: '2027-01-02T10:00:00Z', status: 'Investigating', body: 'We are looking into slow listings.' },
  { at: '2027-01-02T12:30:00Z', status: 'Resolved', body: 'Listings are back to normal.' },
  { at: '2027-01-02T11:00:00Z', status: 'Identified', body: 'A database was overloaded.' },
]
const formatTime = (iso: string) => `T:${iso.slice(11, 16)}`
const wrap = (ui: React.ReactElement) => render(<MitumbaThemeProvider>{ui}</MitumbaThemeProvider>)

describe('IncidentTimeline', () => {
  it('renders updates given in any order newest first', () => {
    wrap(<IncidentTimeline updates={updates} formatTime={formatTime} label="Updates" />)
    const items = within(screen.getByRole('list', { name: 'Updates' })).getAllByRole('listitem')
    expect(items.map((li) => li.querySelector('b')?.textContent)).toEqual(['Resolved', 'Identified', 'Investigating'])
  })

  it('shows the time through formatTime in a time element with a dateTime', () => {
    const { container } = wrap(<IncidentTimeline updates={updates} formatTime={formatTime} />)
    const first = container.querySelector('time') as HTMLElement
    expect(first).toHaveTextContent('T:12:30')
    expect(first).toHaveAttribute('datetime', '2027-01-02T12:30:00Z')
  })

  it('does not change the order of the list passed in', () => {
    const copy = [...updates]
    wrap(<IncidentTimeline updates={copy} formatTime={formatTime} />)
    expect(copy).toEqual(updates)
  })

  it('hides the dot from assistive technology, has a 1 px rule above the list and wraps long words', () => {
    const long = 'x'.repeat(300)
    const { container } = wrap(<IncidentTimeline updates={[{ at: '2027-01-02T10:00:00Z', status: 'Update', body: long }]} formatTime={formatTime} />)
    expect(container.querySelector('li > [aria-hidden]')).not.toBeNull()
    const list = screen.getByRole('list')
    expect(getComputedStyle(list).borderTopWidth).toBe('1px')
    expect(getComputedStyle(screen.getByText(long).parentElement as HTMLElement).overflowWrap).toBe('anywhere')
  })

  it('has no accessibility violations', async () => {
    const { container } = wrap(<IncidentTimeline updates={updates} formatTime={formatTime} label="Updates" />)
    expect(await axe(container)).toHaveNoViolations()
  })
})
