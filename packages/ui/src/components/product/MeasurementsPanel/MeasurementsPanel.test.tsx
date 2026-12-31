// @vitest-environment jsdom
/* eslint-disable react/jsx-props-no-spreading */
import '@testing-library/jest-dom/vitest'
import React from 'react'
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { axe, toHaveNoViolations } from 'jest-axe'
import { MitumbaThemeProvider } from '../../../theme'
import { MeasurementsPanel } from '.'
import type { MeasurementsPanelProps } from '.'

expect.extend(toHaveNoViolations)
afterEach(cleanup)
const props: MeasurementsPanelProps = {
  sizeLabel: 'M', fitLabel: 'Fits true to size', rows: [{ label: 'Chest', value: '96 cm' }, { label: 'Length', value: '112 cm' }], sizeGuideHref: '/size-guide',
  labels: { show: 'Show measurements', hide: 'Hide measurements', sizeGuide: 'Size guide', title: 'Measurements', unit: 'Unit' },
}
const show = (extra: Partial<MeasurementsPanelProps> = {}) => render(<MitumbaThemeProvider><MeasurementsPanel {...props} {...extra} /></MitumbaThemeProvider>)

describe('MeasurementsPanel', () => {
  it('is folded: size and fit in one line, table hidden', () => {
    show()
    expect(screen.getByText('M')).toBeInTheDocument()
    expect(screen.getByText(/Fits true to size/)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Show measurements' })).toHaveAttribute('aria-expanded', 'false')
    expect(screen.queryByRole('table')).toBeNull()
  })

  it('opens a table with row headers, and folds again', () => {
    show()
    fireEvent.click(screen.getByRole('button', { name: 'Show measurements' }))
    const table = screen.getByRole('table', { name: 'Measurements' })
    expect(within(table).getByRole('rowheader', { name: 'Chest' })).toBeInTheDocument()
    expect(within(table).getByRole('cell', { name: '96 cm' })).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Hide measurements' }))
    expect(screen.queryByRole('table')).toBeNull()
  })

  it('can start open', () => {
    show({ defaultOpen: true })
    expect(screen.getByRole('table')).toBeInTheDocument()
  })

  it('has no disclosure when there are no measurements, but keeps the size guide link', () => {
    show({ rows: [] })
    expect(screen.queryByRole('button')).toBeNull()
    expect(screen.getByRole('link', { name: 'Size guide' })).toHaveAttribute('href', '/size-guide')
  })

  it('reports the unit choice and does not convert', () => {
    const onChange = vi.fn()
    show({ defaultOpen: true, unitToggle: { value: 'cm', options: [{ value: 'cm', label: 'cm' }, { value: 'in', label: 'in' }], onChange } })
    expect(screen.getByRole('button', { name: 'cm' })).toHaveAttribute('aria-pressed', 'true')
    fireEvent.click(screen.getByRole('button', { name: 'in' }))
    expect(onChange).toHaveBeenCalledWith('in')
    expect(screen.getByText('96 cm')).toBeInTheDocument()
  })

  it('has no axe violations open', async () => {
    const { container } = show({ defaultOpen: true, unitToggle: { value: 'cm', options: [{ value: 'cm', label: 'cm' }, { value: 'in', label: 'in' }], onChange: () => {} } })
    expect(await axe(container)).toHaveNoViolations()
  })
})

describe('marketplace look', () => {
  const rows = [{ label: 'Chest', value: '96 cm' }]
  const labels = { show: 's', hide: 'h', sizeGuide: 'Size guide', title: 'Measurements', measurements: 'Measurements' }
  it('draws three rows, opens one at a time and links the size guide', () => {
    render(<MitumbaThemeProvider><MeasurementsPanel look="marketplace" sizeLabel="Size M" fitLabel="EU 38" rows={rows} sizeGuideHref="/guide" labels={labels} /></MitumbaThemeProvider>)
    expect(screen.getByRole('button', { name: /Size M · EU 38/ })).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByText('96 cm')).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Measurements' }))
    expect(screen.getByRole('button', { name: /Size M/ })).toHaveAttribute('aria-expanded', 'false')
    expect(screen.getByRole('link', { name: 'Size guide' })).toHaveAttribute('href', '/guide')
  })
})
