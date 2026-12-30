// @vitest-environment jsdom
/* eslint-disable react/jsx-props-no-spreading */
import '@testing-library/jest-dom/vitest'
import React from 'react'
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { axe, toHaveNoViolations } from 'jest-axe'
import { MitumbaThemeProvider } from '../../../theme'
import { HowToMeasure, SizeGuideTable } from '.'

expect.extend(toHaveNoViolations)
afterEach(cleanup)
const wrap = (node: React.ReactElement) => render(<MitumbaThemeProvider>{node}</MitumbaThemeProvider>)
const table = { columns: ['XS', 'S', 'M'], rows: [{ label: 'Chest', values: ['82', '88', '94'] }, { label: 'Waist', values: ['64', '70', '76'] }], caption: 'Dresses and tops' }

describe('SizeGuideTable', () => {
  it('is a real table with a caption, column headers and row headers', () => {
    wrap(<SizeGuideTable {...table} />)
    const t = screen.getByRole('table', { name: 'Dresses and tops' })
    expect(within(t).getAllByRole('columnheader').map((h) => h.textContent)).toEqual(['XS', 'S', 'M'])
    expect(within(t).getByRole('rowheader', { name: 'Chest' })).toBeInTheDocument()
    expect(within(t).getAllByRole('cell', { name: '88' })).toHaveLength(1)
  })

  it('scrolls in a focusable region and keeps the first column sticky by default, or not', () => {
    wrap(<SizeGuideTable {...table} />)
    expect(screen.getByRole('region', { name: 'Dresses and tops' })).toHaveAttribute('tabindex', '0')
    expect(getComputedStyle(screen.getByRole('rowheader', { name: 'Chest' })).position).toBe('sticky')
    cleanup()
    wrap(<SizeGuideTable {...table} stickyFirstColumn={false} />)
    expect(getComputedStyle(screen.getByRole('rowheader', { name: 'Chest' })).position).not.toBe('sticky')
  })

  it('reports the unit and does not convert', () => {
    const onChange = vi.fn()
    wrap(<SizeGuideTable {...table} unitLabel="Unit" unit={{ value: 'cm', options: [{ value: 'cm', label: 'cm' }, { value: 'in', label: 'in' }], onChange }} />)
    expect(screen.getByRole('button', { name: 'cm' })).toHaveAttribute('aria-pressed', 'true')
    fireEvent.click(screen.getByRole('button', { name: 'in' }))
    expect(onChange).toHaveBeenCalledWith('in')
    expect(screen.getByRole('cell', { name: '88' })).toBeInTheDocument()
  })

  it('has no axe violations', async () => {
    const { container } = wrap(<SizeGuideTable {...table} unitLabel="Unit" unit={{ value: 'cm', options: [{ value: 'cm', label: 'cm' }], onChange: () => {} }} />)
    expect(await axe(container)).toHaveNoViolations()
  })
})

describe('HowToMeasure', () => {
  const steps = [{ title: 'Chest', text: 'Measure around the fullest part.', illustration: <svg role="img" aria-label="Chest diagram" /> }, { title: 'Waist', text: 'Measure at the narrowest point.' }]
  it('is an ordered list of steps, with and without an illustration', () => {
    wrap(<HowToMeasure title="How to measure" steps={steps} />)
    expect(screen.getByRole('list')).toBeInTheDocument()
    expect(screen.getAllByRole('listitem')).toHaveLength(2)
    expect(screen.getByRole('heading', { level: 3, name: 'Chest' })).toBeInTheDocument()
    expect(screen.getByRole('img', { name: 'Chest diagram' })).toBeInTheDocument()
    expect(screen.getAllByRole('img')).toHaveLength(1)
  })
  it('has no axe violations', async () => {
    const { container } = wrap(<HowToMeasure title="How to measure" steps={steps} />)
    expect(await axe(container)).toHaveNoViolations()
  })
})
