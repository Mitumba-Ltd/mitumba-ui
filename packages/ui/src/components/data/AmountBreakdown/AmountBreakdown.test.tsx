// @vitest-environment jsdom
/* eslint-disable react/jsx-props-no-spreading */
import '@testing-library/jest-dom/vitest'
import React from 'react'
import { cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { axe, toHaveNoViolations } from 'jest-axe'
import { MitumbaThemeProvider } from '../../../theme'
import * as entry from '../../../index'
import { AmountBreakdown } from './AmountBreakdown'
import type { AmountBreakdownProps } from './AmountBreakdown.types'

expect.extend(toHaveNoViolations)
afterEach(() => cleanup())

const base: AmountBreakdownProps = {
  lines: [
    { label: 'Item', amount: '1,400' },
    { label: 'Commission (8%)', amount: '112', deduction: true },
  ],
  totalLabel: 'You\u2019ll receive',
  total: '1,288',
  note: 'Held until the buyer\u2019s 48 hours end.',
}

const ui = (props: Partial<AmountBreakdownProps> = {}) => (
  <MitumbaThemeProvider>
    <AmountBreakdown {...base} {...props} />
  </MitumbaThemeProvider>
)

describe('AmountBreakdown', () => {
  it('is exported from the package entry', () => {
    expect(typeof (entry as Record<string, unknown>).AmountBreakdown).toBe('function')
  })

  it('lists each line as a term and its amount', () => {
    render(ui())
    expect(screen.getAllByRole('term').map((t) => t.textContent)).toContain('Commission (8%)')
    expect(screen.getAllByRole('definition').some((d) => d.textContent?.includes('112'))).toBe(true)
  })

  it('reads a deduction as minus', () => {
    render(ui())
    const dd = screen.getAllByRole('definition').find((d) => d.textContent?.includes('112'))
    expect(dd).toHaveTextContent('minus')
    expect(screen.getAllByRole('definition').find((d) => d.textContent === '1,400')).toBeTruthy()
  })

  it('is a section named by its title, which defaults to the total label', () => {
    const { rerender } = render(ui())
    expect(screen.getByRole('region', { name: 'You\u2019ll receive' })).toBeInTheDocument()
    rerender(ui({ title: 'Settlement' }))
    expect(screen.getByRole('region', { name: 'Settlement' })).toBeInTheDocument()
  })

  it('reads the total once, last, and hides the head total', () => {
    render(ui())
    const totals = screen.getAllByRole('definition').filter((d) => d.textContent === '1,288')
    expect(totals).toHaveLength(1)
    const all = screen.getAllByRole('definition')
    expect(all[all.length - 1]).toBe(totals[0])
  })

  it('draws the bare look with a visible total after the rows', () => {
    render(ui({ look: 'bare', totalLabel: 'You received', note: undefined }))
    expect(screen.queryByRole('region')).toBeNull()
    const terms = screen.getAllByRole('term')
    expect(terms[terms.length - 1]).toHaveTextContent('You received')
    expect(screen.getAllByRole('definition').filter((d) => d.textContent === '1,288')).toHaveLength(1)
  })

  it('shows the note, and marks an estimate in text', () => {
    render(ui({ estimate: true }))
    expect(screen.getByText('Held until the buyer\u2019s 48 hours end.')).toBeInTheDocument()
    expect(screen.getAllByRole('definition').some((d) => d.textContent?.includes('Estimate'))).toBe(true)
  })

  it('uses the given estimate text', () => {
    render(ui({ estimate: true, estimateLabel: 'Imekadiriwa' }))
    expect(screen.getAllByText('Imekadiriwa', { exact: false }).length).toBeGreaterThan(0)
  })

  it.each(['card', 'bare'] as const)('has no accessibility violations in the %s look', async (look) => {
    const { container } = render(ui({ look, estimate: true }))
    expect(await axe(container)).toHaveNoViolations()
  })
})

describe('AmountBreakdown look="statement"', () => {
  it('draws the title, each row, the bold total, a plain note and the links', async () => {
    const { container } = render(<MitumbaThemeProvider><AmountBreakdown look="statement" title="Money" totalLabel="Total paid" total="KSh 1,590" lines={[{ label: 'Item', amount: 'KSh 1,400' }, { label: 'Delivery', amount: 'KSh 120' }]} note="Paid with M-Pesa" links={<a href="#r">Receipt</a>} /></MitumbaThemeProvider>)
    expect(screen.getByText('Money')).toBeInTheDocument()
    expect(screen.getByText('KSh 1,400')).toBeInTheDocument()
    expect(screen.getByText('Total paid')).toBeInTheDocument()
    expect(screen.getByText('KSh 1,590')).toBeInTheDocument()
    expect(screen.getByText('Paid with M-Pesa')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Receipt' })).toBeInTheDocument()
    expect(await axe(container)).toHaveNoViolations()
  })
})
