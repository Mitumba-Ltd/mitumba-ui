// @vitest-environment jsdom
/* eslint-disable react/jsx-props-no-spreading, react/destructuring-assignment */
import '@testing-library/jest-dom/vitest'
import React, { useState } from 'react'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { axe, toHaveNoViolations } from 'jest-axe'
import { tokens } from '@mitumba/tokens'
import { MitumbaThemeProvider } from '../../../theme'
import { MitumbaTextField } from './MitumbaTextField'
import { MitumbaSelect } from '../MitumbaSelect'
import { countGraphemes } from './fieldCounter'
import type { MitumbaTextFieldProps } from './MitumbaTextField.types'

expect.extend(toHaveNoViolations)
afterEach(() => cleanup())
const { colors } = tokens

function Field(props: Partial<MitumbaTextFieldProps>) {
  const [value, setValue] = useState(props.value ?? '')
  return (
    <MitumbaThemeProvider>
      <MitumbaTextField label="Price" hint="500" {...props} value={value} onChange={setValue} />
    </MitumbaThemeProvider>
  )
}
const box = () => screen.getByRole('textbox').parentElement as HTMLElement

describe('MitumbaTextField compact and cell', () => {
  it('keeps the default size and look when no console size is set', () => {
    render(<Field labelPlacement="above" />)
    expect(box()).toHaveStyle({ height: '52px', borderRadius: '14px' })
  })

  it('draws compact at 44 px with radius 12, a 1 px border and 14 px text', () => {
    render(<Field size="compact" />)
    expect(box()).toHaveStyle({ height: '44px', borderRadius: '12px', border: `1px solid ${colors.border}`, backgroundColor: colors.white })
    expect(screen.getByRole('textbox')).toHaveStyle({ fontSize: '14px', fontWeight: '500' })
  })

  it('draws the label above at 12.5 px, tied to the input', () => {
    render(<Field size="compact" />)
    const label = screen.getByText('Price')
    expect(label.tagName).toBe('LABEL')
    expect(label).toHaveStyle({ fontSize: '12.5px', fontWeight: '700' })
    expect(screen.getByLabelText('Price')).toBe(screen.getByRole('textbox'))
  })

  it('draws cell at 36 px with radius 10 and 13.5 px text', () => {
    render(<Field size="cell" label={undefined} aria-label="Fare" />)
    expect(box()).toHaveStyle({ height: '36px', borderRadius: '10px' })
    expect(screen.getByRole('textbox')).toHaveStyle({ fontSize: '13.5px', fontWeight: '600' })
  })

  it('draws help at 12 px and ties it with aria-describedby', () => {
    render(<Field size="compact" helperText="Usually small to send" />)
    const help = screen.getByText('Usually small to send')
    expect(help).toHaveStyle({ fontSize: '12px' })
    expect(screen.getByRole('textbox').getAttribute('aria-describedby')).toContain(help.id)
  })

  it('draws the error with an icon, words, aria-invalid and the error border', () => {
    render(<Field size="compact" error="Add a price of at least 50 to publish." />)
    expect(screen.getByRole('textbox')).toHaveAttribute('aria-invalid', 'true')
    const msg = screen.getByText('Add a price of at least 50 to publish.')
    expect(msg).toBeInTheDocument()
    expect(msg.closest('[aria-live="polite"]')?.querySelector('[data-icon="error"]')).toBeInTheDocument()
    expect(box()).toHaveStyle({ border: `2px solid ${colors.error}` })
    expect(screen.getByRole('textbox').getAttribute('aria-describedby')).toContain(msg.closest('[aria-live]')?.id ?? 'x')
  })

  it('draws a prefix and a suffix as caller text in 600 textSecondary', () => {
    render(<Field size="compact" prefix="KES" suffix="days" />)
    expect(screen.getByText('KES')).toHaveStyle({ fontWeight: '600', color: colors.textSecondary })
    expect(screen.getByText('days')).toBeInTheDocument()
  })

  it('draws disabled with the background fill', () => {
    render(<Field size="compact" disabled />)
    expect(box()).toHaveStyle({ backgroundColor: colors.background })
    expect(screen.getByRole('textbox')).toBeDisabled()
  })

  it('draws multiline min heights', () => {
    render(<Field size="compact" multiline minHeight={88} label="Description" />)
    expect(screen.getByRole('textbox').parentElement).toHaveStyle({ minHeight: '88px', borderRadius: '12px' })
    expect(screen.getByRole('textbox')).toHaveStyle({ fontSize: '13.5px' })
  })

  it('has no axe violations for compact, cell, counters and errors', async () => {
    const { container } = render(
      <MitumbaThemeProvider>
        <MitumbaTextField label="Tagline" hint="Say it" value="hello" onChange={() => undefined} size="compact" counter={{ max: 80 }} helperText="Shown on your page" />
        <MitumbaTextField label="Fare" hint="350" value="" onChange={() => undefined} size="cell" suffix="KES" />
        <MitumbaTextField label="Price" hint="500" value="" onChange={() => undefined} size="compact" error="Add a price." />
      </MitumbaThemeProvider>,
    )
    expect(await axe(container)).toHaveNoViolations()
  })
})

describe('counter', () => {
  it('counts grapheme clusters: an emoji is one', () => {
    expect(countGraphemes('abc')).toBe(3)
    expect(countGraphemes('a\u{1F469}\u200D\u{1F469}b')).toBe(3)
  })

  it('shows 34/80 as the suffix and turns red past the maximum without blocking typing', () => {
    render(<Field size="compact" counter={{ max: 5 }} />)
    const input = screen.getByRole('textbox')
    fireEvent.change(input, { target: { value: 'abcd' } })
    expect(screen.getByTestId('field-counter')).toHaveTextContent('4/5')
    expect(screen.getByTestId('field-counter')).toHaveStyle({ color: colors.textSecondary })
    fireEvent.change(input, { target: { value: 'abcdefg' } })
    expect(input).toHaveValue('abcdefg')
    expect(screen.getByTestId('field-counter')).toHaveTextContent('7/5')
    expect(screen.getByTestId('field-counter')).toHaveStyle({ color: colors.errorDark })
  })

  it('shows the count and minimum under the field and turns green once met', () => {
    render(<Field size="compact" multiline counter={{ min: 5, placement: 'below' }} />)
    const input = screen.getByRole('textbox')
    fireEvent.change(input, { target: { value: 'abc' } })
    expect(screen.getByTestId('field-counter')).toHaveTextContent('3 characters')
    expect(screen.getByTestId('field-counter')).toHaveTextContent('at least 5')
    expect(screen.getByTestId('field-counter')).toHaveStyle({ color: colors.textSecondary })
    fireEvent.change(input, { target: { value: 'abcdef' } })
    expect(screen.getByTestId('field-counter')).toHaveStyle({ color: colors.greenDark })
  })

  it('announces politely only when the minimum is reached or the maximum passed, not on every key', () => {
    render(<Field size="compact" counter={{ min: 3, max: 5 }} />)
    const input = screen.getByRole('textbox')
    const live = screen.getByTestId('field-counter-live')
    expect(live).toHaveAttribute('aria-live', 'polite')
    expect(live.textContent).toBe('')
    fireEvent.change(input, { target: { value: 'a' } })
    expect(live.textContent).toBe('')
    fireEvent.change(input, { target: { value: 'abc' } })
    expect(live).toHaveTextContent('Minimum reached')
    // Still between min and max: the message is unchanged, so nothing new is announced.
    fireEvent.change(input, { target: { value: 'abcd' } })
    expect(live).toHaveTextContent('Minimum reached')
    fireEvent.change(input, { target: { value: 'abcdef' } })
    expect(live).toHaveTextContent('Limit passed')
  })
})

describe('MitumbaSelect compact and cell', () => {
  const options = [{ value: 'owner', label: 'Owner' }, { value: 'manager', label: 'Manager' }, { value: 'packer', label: 'Packer' }]
  const renderSelect = (size: 'compact' | 'cell' | undefined, onChange: (v: string | number | (string | number)[]) => void = () => undefined) =>
    render(
      <MitumbaThemeProvider>
        <MitumbaSelect label="Role" value="manager" options={options} onChange={onChange} size={size} />
      </MitumbaThemeProvider>,
    )

  it('draws compact at 44 px, the value, and a 20 px expand icon', () => {
    renderSelect('compact')
    const input = screen.getByRole('combobox')
    expect(input).toHaveValue('Manager')
    expect(input.parentElement).toHaveStyle({ height: '44px', borderRadius: '12px' })
    expect(input.parentElement?.querySelector('[data-icon="expand_more"]')).toHaveStyle({ width: '20px' })
    expect(screen.getByRole('combobox', { name: 'Role' })).toBe(input)
  })

  it('draws cell at 36 px', () => {
    renderSelect('cell')
    expect(screen.getByRole('combobox').parentElement).toHaveStyle({ height: '36px', borderRadius: '10px' })
  })

  it('is used from the keyboard: arrows move, Enter picks, Escape closes', () => {
    const picked: unknown[] = []
    renderSelect('compact', (v) => { picked.push(v) })
    const input = screen.getByRole('combobox')
    input.focus()
    fireEvent.keyDown(input, { key: 'ArrowDown' })
    expect(input).toHaveAttribute('aria-expanded', 'true')
    fireEvent.keyDown(input, { key: 'ArrowDown' })
    fireEvent.keyDown(input, { key: 'Enter' })
    expect(picked).toEqual(['packer'])
    fireEvent.keyDown(input, { key: 'ArrowDown' })
    fireEvent.keyDown(input, { key: 'Escape' })
    expect(input).toHaveAttribute('aria-expanded', 'false')
  })

  it('has no axe violations', async () => {
    const { container } = renderSelect('compact')
    expect(await axe(container)).toHaveNoViolations()
  })
})
