// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest'
import React from 'react'
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { axe, toHaveNoViolations } from 'jest-axe'
import { MitumbaThemeProvider } from '../../../theme'
import { SummaryCard, SummaryMark } from './SummaryCard'
import type { SummaryCardProps, SummaryRow } from './SummaryCard.types'

expect.extend(toHaveNoViolations)
afterEach(() => cleanup())

const onShop = vi.fn()
const onYou = vi.fn()
const rows: SummaryRow[] = [
  { id: 'shop', leading: <SummaryMark initials="MN" />, title: 'Mama Njeri Fashions', line: '/s/mama-njeri · Dresses', onEdit: onShop },
  { id: 'you', leading: 'person', title: 'Njeri Wanjiru · Nairobi', onEdit: onYou },
]
const ui = (p: Partial<SummaryCardProps> = {}) => (
  <MitumbaThemeProvider>
    {/* eslint-disable-next-line react/jsx-props-no-spreading */}
    <SummaryCard rows={rows} editLabel="Edit" aria-label="Your details" {...p} />
  </MitumbaThemeProvider>
)

describe('SummaryCard', () => {
  it('is a named list with one item per row', () => {
    render(ui())
    const list = screen.getByRole('list', { name: 'Your details' })
    expect(within(list).getAllByRole('listitem')).toHaveLength(2)
  })

  it('names each edit button after its row and fires its own onEdit', () => {
    render(ui())
    fireEvent.click(screen.getByRole('button', { name: 'Edit Mama Njeri Fashions' }))
    expect(onShop).toHaveBeenCalledTimes(1)
    expect(onYou).not.toHaveBeenCalled()
    const you = screen.getByRole('button', { name: 'Edit Njeri Wanjiru · Nairobi' })
    you.focus()
    expect(you).toHaveFocus()
    expect(you).toHaveTextContent('Edit')
  })

  it('shows no edit link when a row has no onEdit', () => {
    render(ui({ rows: rows.map((r) => ({ ...r, onEdit: undefined })) }))
    expect(screen.queryByRole('button')).toBeNull()
  })

  it('draws an icon row with a hidden 20 px icon and a mark row with the initials square', () => {
    render(ui())
    expect(document.querySelector('[data-icon="person"]')).toHaveAttribute('aria-hidden', 'true')
    expect(document.querySelector('[data-icon="person"]')).toHaveStyle({ fontSize: '20px' })
    expect(screen.getByText('MN')).toHaveStyle({ width: '46px', height: '46px', borderRadius: '14px' })
  })

  it('cuts the second line to one line with an ellipsis', () => {
    render(ui())
    expect(screen.getByText('/s/mama-njeri · Dresses')).toHaveStyle({ whiteSpace: 'nowrap', textOverflow: 'ellipsis' })
  })

  it('draws the grey box', () => {
    render(ui())
    expect(screen.getByRole('list')).toHaveStyle({ borderRadius: '18px', backgroundColor: '#F7F7F5', border: '1px solid #EAEAE7' })
  })

  it('has no axe violations', async () => {
    const { container } = render(ui())
    expect(await axe(container)).toHaveNoViolations()
  })
})
