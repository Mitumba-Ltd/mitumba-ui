// @vitest-environment jsdom
/* eslint-disable react/jsx-props-no-spreading -- test harness forwards props */
import '@testing-library/jest-dom/vitest'
import React, { useState } from 'react'
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { axe, toHaveNoViolations } from 'jest-axe'
import { MitumbaThemeProvider } from '../../../theme'
import { ChipCombobox, matchesOption } from './ChipCombobox'
import type { ChipComboboxProps } from './ChipCombobox.types'

expect.extend(toHaveNoViolations)
afterEach(() => cleanup())

const options = [
  { value: 'GB', label: 'UK', keywords: ['United Kingdom', 'Britain'] },
  { value: 'US', label: 'USA', keywords: ['United States', 'America'] },
  { value: 'CA', label: 'Canada' },
  { value: 'CI', label: 'Côte d’Ivoire' },
]

function Harness({ initial = [], onChange, ...rest }: Partial<ChipComboboxProps> & { initial?: string[] }) {
  const [value, setValue] = useState<string[]>(initial)
  return (
    <MitumbaThemeProvider>
      <ChipCombobox label="Import origins" options={options} value={value} onChange={(next) => { setValue(next); onChange?.(next) }} {...rest} />
    </MitumbaThemeProvider>
  )
}

describe('matchesOption', () => {
  it('matches the label or a keyword, ignoring case and accents', () => {
    expect(matchesOption(options[0]!, 'britain')).toBe(true)
    expect(matchesOption(options[0]!, 'uk')).toBe(true)
    expect(matchesOption(options[3]!, 'cote')).toBe(true)
    expect(matchesOption(options[2]!, 'zzz')).toBe(false)
    expect(matchesOption(options[2]!, '  ')).toBe(true)
  })
})

describe('ChipCombobox', () => {
  it('names the combobox by its label and shows a chip with the option label for each value', () => {
    render(<Harness initial={['GB', 'CA']} />)
    expect(screen.getByRole('combobox', { name: 'Import origins' })).toBeInTheDocument()
    expect(screen.getByText('UK')).toBeInTheDocument()
    expect(screen.getByText('Canada')).toBeInTheDocument()
    expect(screen.queryByText('GB')).toBeNull()
  })

  it('filters the list as you type, including other names, and says when nothing matches', () => {
    render(<Harness />)
    const input = screen.getByRole('combobox', { name: 'Import origins' })
    fireEvent.focus(input)
    fireEvent.change(input, { target: { value: 'america' } })
    const list = screen.getByRole('listbox')
    expect(within(list).getAllByRole('option').map((o) => o.textContent)).toEqual(['USA'])
    fireEvent.change(input, { target: { value: 'zzz' } })
    expect(screen.getByText('No match')).toBeInTheDocument()
  })

  it('chooses with the keyboard (arrow down, Enter) and keeps the list open for the next', () => {
    const onChange = vi.fn()
    render(<Harness onChange={onChange} />)
    const input = screen.getByRole('combobox', { name: 'Import origins' })
    fireEvent.keyDown(input, { key: 'ArrowDown' })
    fireEvent.keyDown(input, { key: 'Enter' })
    expect(onChange).toHaveBeenLastCalledWith(['GB'])
    expect(screen.getByRole('listbox')).toBeInTheDocument()
    fireEvent.keyDown(input, { key: 'ArrowDown' })
    fireEvent.keyDown(input, { key: 'Enter' })
    expect(onChange).toHaveBeenLastCalledWith(['GB', 'US'])
  })

  it('chooses with a click', () => {
    const onChange = vi.fn()
    render(<Harness onChange={onChange} />)
    fireEvent.mouseDown(screen.getByRole('combobox', { name: 'Import origins' }))
    fireEvent.click(screen.getByRole('option', { name: 'Canada' }))
    expect(onChange).toHaveBeenCalledWith(['CA'])
  })

  it('removes a chip with its button, named from the label', () => {
    const onChange = vi.fn()
    render(<Harness initial={['GB', 'CA']} onChange={onChange} />)
    fireEvent.click(screen.getByRole('button', { name: 'Remove UK' }))
    expect(onChange).toHaveBeenCalledWith(['CA'])
    expect(screen.queryByRole('button', { name: 'Remove UK' })).toBeNull()
  })

  it('removes the last chip with Backspace in an empty field', () => {
    const onChange = vi.fn()
    render(<Harness initial={['GB', 'CA']} onChange={onChange} />)
    fireEvent.keyDown(screen.getByRole('combobox', { name: 'Import origins' }), { key: 'Backspace' })
    expect(onChange).toHaveBeenCalledWith(['GB'])
  })

  it('draws no remove buttons when disabled', () => {
    render(<Harness initial={['GB']} disabled />)
    expect(screen.queryByRole('button', { name: /Remove/ })).toBeNull()
    expect(screen.getByRole('combobox', { name: 'Import origins' })).toBeDisabled()
  })

  it('shows the error as an alert and marks the field invalid; help shows without one', () => {
    const { rerender } = render(<Harness helperText="Where your bales come from" />)
    expect(screen.getByText('Where your bales come from')).toBeInTheDocument()
    rerender(<Harness error="Choose at least one." />)
    expect(screen.getByRole('alert')).toHaveTextContent('Choose at least one.')
    expect(screen.getByRole('combobox', { name: 'Import origins' })).toHaveAttribute('aria-invalid', 'true')
  })

  it('has no accessibility violations', async () => {
    const { container } = render(<Harness initial={['GB']} helperText="Help" />)
    expect(await axe(container)).toHaveNoViolations()
  })
})
