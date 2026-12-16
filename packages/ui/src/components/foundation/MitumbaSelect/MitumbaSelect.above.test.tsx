// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest'
import React, { useState } from 'react'
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { axe, toHaveNoViolations } from 'jest-axe'
import { MitumbaThemeProvider } from '../../../theme'
import { MitumbaFormatProvider } from '../../../format'
import { MitumbaSelect } from './MitumbaSelect'
import type { MitumbaSelectProps } from './MitumbaSelect.types'

expect.extend(toHaveNoViolations)
afterEach(() => cleanup())

const region = { label: 'County', options: ['Kiambu', 'Kisumu', 'Mombasa', 'Nairobi'] }

function Field({ initial = '', onPick, ...p }: Partial<MitumbaSelectProps> & { initial?: string; onPick?: (v: unknown) => void }) {
  const [value, setValue] = useState<MitumbaSelectProps['value']>(initial)
  return (
    <MitumbaThemeProvider>
      <MitumbaFormatProvider region={region}>
        <MitumbaSelect
          labelPlacement="above"
          options={[]}
          placeholder="Choose your county"
          searchPlaceholder="Search counties"
          emptyLabel="No county matches"
          value={value}
          onChange={(v) => {
            setValue(v)
            onPick?.(v)
          }}
          // eslint-disable-next-line react/jsx-props-no-spreading
          {...p}
        />
      </MitumbaFormatProvider>
    </MitumbaThemeProvider>
  )
}

const box = () => screen.getByRole('combobox', { name: 'County' }) as HTMLInputElement

describe('MitumbaSelect labelPlacement="above"', () => {
  it('is one combobox labelled by the market region label, closed at first', () => {
    render(<Field />)
    expect(box()).toHaveAttribute('aria-expanded', 'false')
    expect(box()).toHaveAttribute('aria-controls')
    expect(box()).toHaveAttribute('placeholder', 'Choose your county')
    expect(screen.getByText('County').tagName).toBe('LABEL')
    expect(box().parentElement).toHaveStyle({ height: '52px', borderRadius: '14px' })
    expect(document.querySelector('[data-icon="expand_more"]')).toHaveStyle({ fontSize: '22px' })
  })

  it('shows the chosen label when closed', () => {
    render(<Field initial="Nairobi" />)
    expect(box().value).toBe('Nairobi')
  })

  it('opens with ArrowDown, moves with Up and Down, picks with Enter and keeps focus', () => {
    const onPick = vi.fn()
    render(<Field onPick={onPick} />)
    box().focus()
    fireEvent.keyDown(box(), { key: 'ArrowDown' })
    expect(box()).toHaveAttribute('aria-expanded', 'true')
    const listbox = screen.getByRole('listbox', { name: 'County' })
    expect(within(listbox).getAllByRole('option')).toHaveLength(4)
    expect(box()).toHaveAttribute('aria-activedescendant', within(listbox).getAllByRole('option')[0].id)
    fireEvent.keyDown(box(), { key: 'ArrowDown' })
    fireEvent.keyDown(box(), { key: 'ArrowDown' })
    fireEvent.keyDown(box(), { key: 'ArrowUp' })
    expect(box()).toHaveAttribute('aria-activedescendant', within(listbox).getAllByRole('option')[1].id)
    fireEvent.keyDown(box(), { key: 'Enter' })
    expect(onPick).toHaveBeenCalledWith('Kisumu')
    expect(box()).toHaveAttribute('aria-expanded', 'false')
    expect(box().value).toBe('Kisumu')
    expect(box()).toHaveFocus()
  })

  it('filters as you type and shows the empty text when nothing matches', () => {
    render(<Field />)
    box().focus()
    fireEvent.change(box(), { target: { value: 'mo' } })
    expect(box()).toHaveAttribute('placeholder', 'Search counties')
    expect(screen.getAllByRole('option').map((o) => o.textContent)).toEqual(['Mombasa'])
    fireEvent.change(box(), { target: { value: 'zz' } })
    expect(screen.queryAllByRole('option')).toHaveLength(0)
    expect(screen.getByText('No county matches')).toBeInTheDocument()
  })

  it('closes with Escape and keeps focus on the field', () => {
    render(<Field />)
    box().focus()
    fireEvent.keyDown(box(), { key: 'ArrowDown' })
    fireEvent.keyDown(box(), { key: 'Escape' })
    expect(box()).toHaveAttribute('aria-expanded', 'false')
    expect(box()).toHaveFocus()
  })

  it('marks the chosen option with aria-selected and picks by click', () => {
    const onPick = vi.fn()
    render(<Field initial="Nairobi" onPick={onPick} />)
    fireEvent.keyDown(box(), { key: 'ArrowDown' })
    expect(screen.getByRole('option', { name: /Nairobi/ })).toHaveAttribute('aria-selected', 'true')
    expect(screen.getByRole('option', { name: 'Kiambu' })).toHaveAttribute('aria-selected', 'false')
    expect(screen.getByRole('option', { name: 'Kiambu' })).toHaveStyle({ minHeight: '48px' })
    fireEvent.click(screen.getByRole('option', { name: 'Kiambu' }))
    expect(onPick).toHaveBeenCalledWith('Kiambu')
  })

  it('takes options and label from props over the provider', () => {
    render(<Field label="What you mostly sell" options={[{ value: 'd', label: 'Dresses' }]} />)
    const input = screen.getByRole('combobox', { name: 'What you mostly sell' })
    fireEvent.keyDown(input, { key: 'ArrowDown' })
    expect(screen.getAllByRole('option').map((o) => o.textContent)).toEqual(['Dresses'])
  })

  it('wires the error and help lines', () => {
    const { unmount } = render(<Field help="Where you send orders from." id="c" />)
    expect(box()).toHaveAccessibleDescription('Where you send orders from.')
    unmount()
    render(<Field error="Choose a county." id="c" />)
    expect(box()).toHaveAttribute('aria-invalid', 'true')
    expect(box()).toHaveAccessibleDescription('Choose a county.')
    expect(box().parentElement).toHaveStyle({ border: '2px solid #A52714' })
  })

  it('cannot open when disabled or loading', () => {
    const { unmount } = render(<Field disabled />)
    expect(box()).toBeDisabled()
    unmount()
    render(<Field loading />)
    expect(box()).toBeDisabled()
    expect(box()).toHaveAttribute('aria-busy', 'true')
  })

  it('has no axe violations closed and open', async () => {
    const { container } = render(<Field initial="Nairobi" />)
    expect(await axe(container)).toHaveNoViolations()
    fireEvent.keyDown(box(), { key: 'ArrowDown' })
    expect(await axe(container)).toHaveNoViolations()
  })
})
