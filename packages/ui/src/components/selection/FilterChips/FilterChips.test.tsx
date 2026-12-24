// @vitest-environment jsdom
/* eslint-disable react/jsx-props-no-spreading */
import '@testing-library/jest-dom/vitest'
import React, { useState } from 'react'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { axe, toHaveNoViolations } from 'jest-axe'
import { tokens } from '@mitumba/tokens'
import { MitumbaThemeProvider } from '../../../theme'
import { FilterChips } from './FilterChips'
import type { FilterChipOption, FilterChipsProps } from './FilterChips.types'

expect.extend(toHaveNoViolations)
vi.setConfig({ testTimeout: 30000 })
afterEach(() => cleanup())
const { colors } = tokens

const options: FilterChipOption[] = [
  { value: 'all', label: 'All' },
  { value: 'answer', label: 'To answer', count: 3 },
  { value: 'quoted', label: 'Quoted', count: 0 },
  { value: 'closed', label: 'Closed', disabled: true },
]

function Harness({ initial, onChange, ...rest }: Partial<FilterChipsProps> & { initial: string | string[] }) {
  const [value, setValue] = useState(initial)
  return (
    <MitumbaThemeProvider>
      <FilterChips label="Filter by state" options={options} {...rest} value={value} onChange={(v) => { setValue(v); onChange?.(v) }} />
    </MitumbaThemeProvider>
  )
}

describe('FilterChips single', () => {
  it('is a radio group whose chosen chip is filled with the primary text colour', () => {
    render(<Harness initial="all" />)
    expect(screen.getByRole('radiogroup', { name: 'Filter by state' })).toBeInTheDocument()
    const all = screen.getByRole('radio', { name: 'All' })
    expect(all).toHaveAttribute('aria-checked', 'true')
    expect(all).toHaveStyle({ backgroundColor: colors.textPrimary, color: colors.white })
    expect(screen.getByRole('radio', { name: 'Quoted, 0' })).toHaveStyle({ backgroundColor: colors.white, color: colors.textPrimary })
  })

  it('puts the count in the accessible name', () => {
    render(<Harness initial="all" />)
    expect(screen.getByRole('radio', { name: 'To answer, 3' })).toBeInTheDocument()
    expect(screen.getByRole('radio', { name: 'Quoted, 0' })).toBeInTheDocument()
  })

  it('chooses on click and never empties by clicking the chosen chip', () => {
    const onChange = vi.fn()
    render(<Harness initial="all" onChange={onChange} />)
    fireEvent.click(screen.getByRole('radio', { name: 'All' }))
    expect(onChange).not.toHaveBeenCalled()
    fireEvent.click(screen.getByRole('radio', { name: 'To answer, 3' }))
    expect(onChange).toHaveBeenCalledWith('answer')
  })

  it('has one tab stop and moves and chooses with the arrows, Home and End, skipping disabled chips', () => {
    const onChange = vi.fn()
    render(<Harness initial="all" onChange={onChange} />)
    const all = screen.getByRole('radio', { name: 'All' })
    expect(all).toHaveAttribute('tabindex', '0')
    expect(screen.getByRole('radio', { name: 'To answer, 3' })).toHaveAttribute('tabindex', '-1')
    all.focus()
    fireEvent.keyDown(all, { key: 'ArrowRight' })
    expect(onChange).toHaveBeenLastCalledWith('answer')
    expect(screen.getByRole('radio', { name: 'To answer, 3' })).toHaveFocus()
    fireEvent.keyDown(screen.getByRole('radio', { name: 'To answer, 3' }), { key: 'End' })
    expect(onChange).toHaveBeenLastCalledWith('quoted')
    fireEvent.keyDown(screen.getByRole('radio', { name: 'Quoted, 0' }), { key: 'ArrowRight' })
    expect(onChange).toHaveBeenLastCalledWith('all')
    fireEvent.keyDown(screen.getByRole('radio', { name: 'All' }), { key: 'ArrowLeft' })
    expect(onChange).toHaveBeenLastCalledWith('quoted')
    fireEvent.keyDown(screen.getByRole('radio', { name: 'Quoted, 0' }), { key: 'Home' })
    expect(onChange).toHaveBeenLastCalledWith('all')
  })

  it('draws a disabled chip quiet and not clickable', () => {
    render(<Harness initial="all" />)
    const closed = screen.getByRole('radio', { name: 'Closed' })
    expect(closed).toBeDisabled()
    expect(closed).toHaveStyle({ backgroundColor: colors.background, color: colors.textTertiary })
  })

  it.each([[30, '12px', '16px'], [32, '12.5px', '16px'], [34, '13px', '17px']] as const)('draws %i px chips with the design text size and corner', (size, fontSize, borderRadius) => {
    render(<Harness initial="all" size={size} />)
    expect(screen.getByRole('radio', { name: 'All' })).toHaveStyle({ height: `${size}px`, fontSize, borderRadius, fontWeight: '700' })
  })

  it('draws the rounded shape with a 10 px corner and 12.5 px text at 34 px', () => {
    render(<Harness initial="all" size={34} shape="rounded" />)
    expect(screen.getByRole('radio', { name: 'All' })).toHaveStyle({ borderRadius: '10px', fontSize: '12.5px' })
  })

  it('scrolls the chosen chip into view on mount and on change', () => {
    const scrollIntoView = vi.fn()
    Element.prototype.scrollIntoView = scrollIntoView
    render(<Harness initial="answer" overflow="scroll" bleed={14} />)
    expect(scrollIntoView).toHaveBeenCalledTimes(1)
    fireEvent.click(screen.getByRole('radio', { name: 'Quoted, 0' }))
    expect(scrollIntoView).toHaveBeenCalledTimes(2)
    expect(screen.getByTestId('filter-chips')).toHaveStyle({ overflowX: 'auto', marginLeft: '-14px' })
  })
})

const counties: FilterChipOption[] = ['Nairobi', 'Kisii', 'Kisumu', 'Mombasa', 'Nakuru', 'Eldoret'].map((c) => ({ value: c.toLowerCase(), label: c }))

describe('FilterChips multiple', () => {
  it('is a group of toggle buttons with aria-pressed, a check when chosen and option-ordered values', () => {
    const onChange = vi.fn()
    render(<Harness initial={['kisii']} multiple options={counties} checkOnSelected onChange={onChange} />)
    expect(screen.getByRole('group', { name: 'Filter by state' })).toBeInTheDocument()
    const kisii = screen.getByRole('button', { name: 'Kisii' })
    expect(kisii).toHaveAttribute('aria-pressed', 'true')
    expect(kisii.querySelector('[data-icon="check"]')).not.toBeNull()
    expect(screen.getByRole('button', { name: 'Nairobi' }).querySelector('[data-icon="check"]')).toBeNull()
    fireEvent.click(screen.getByRole('button', { name: 'Nairobi' }))
    expect(onChange).toHaveBeenLastCalledWith(['nairobi', 'kisii'])
    fireEvent.click(kisii)
    expect(onChange).toHaveBeenLastCalledWith(['nairobi'])
  })

  it('can be emptied', () => {
    const onChange = vi.fn()
    render(<Harness initial={['kisii']} multiple options={counties} onChange={onChange} />)
    fireEvent.click(screen.getByRole('button', { name: 'Kisii' }))
    expect(onChange).toHaveBeenLastCalledWith([])
  })

  it('shows "+N more" after collapseAfter chips and moves focus to the first new chip', () => {
    render(<Harness initial={[]} multiple options={counties} collapseAfter={3} />)
    expect(screen.queryByRole('button', { name: 'Mombasa' })).not.toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: '+3 more' }))
    expect(screen.getByRole('button', { name: 'Mombasa' })).toHaveFocus()
    expect(screen.queryByRole('button', { name: /more/ })).not.toBeInTheDocument()
  })

  it('offers Select all that becomes Clear once every chip is on', () => {
    const onSelectAll = vi.fn()
    const onChange = vi.fn()
    const { rerender } = render(<MitumbaThemeProvider><FilterChips label="Counties" options={counties} multiple value={['nairobi']} onChange={onChange} onSelectAll={onSelectAll} /></MitumbaThemeProvider>)
    fireEvent.click(screen.getByRole('button', { name: 'Select all' }))
    expect(onSelectAll).toHaveBeenCalledTimes(1)
    rerender(<MitumbaThemeProvider><FilterChips label="Counties" options={counties} multiple value={counties.map((c) => c.value)} onChange={onChange} onSelectAll={onSelectAll} /></MitumbaThemeProvider>)
    fireEvent.click(screen.getByRole('button', { name: 'Clear' }))
    expect(onChange).toHaveBeenLastCalledWith([])
  })

  it('has no accessibility violations: single, multiple with checks and scrolling', async () => {
    const { container, rerender } = render(<Harness initial="all" />)
    expect(await axe(container)).toHaveNoViolations()
    rerender(<Harness initial={['kisii']} multiple options={counties} checkOnSelected collapseAfter={3} overflow="scroll" />)
    expect(await axe(container)).toHaveNoViolations()
  })
})
