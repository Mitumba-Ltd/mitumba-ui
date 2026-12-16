// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest'
import React, { useState } from 'react'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { axe, toHaveNoViolations } from 'jest-axe'
import { MitumbaThemeProvider } from '../../../theme'
import { MitumbaTextField } from './MitumbaTextField'
import type { MitumbaTextFieldProps } from './MitumbaTextField.types'

expect.extend(toHaveNoViolations)
afterEach(() => cleanup())

function ui(props: Partial<MitumbaTextFieldProps> = {}) {
  return (
    <MitumbaThemeProvider>
      <MitumbaTextField
        labelPlacement="above"
        label="Shop name"
        hint="For example, Mama Njeri Fashions"
        value=""
        onChange={vi.fn()}
        // eslint-disable-next-line react/jsx-props-no-spreading
        {...props}
      />
    </MitumbaThemeProvider>
  )
}

function Controlled(props: Partial<MitumbaTextFieldProps>) {
  const [value, setValue] = useState('')
  // eslint-disable-next-line react/jsx-props-no-spreading
  return ui({ ...props, value, onChange: setValue })
}

describe('MitumbaTextField labelPlacement="above"', () => {
  it('binds a real label above the field', () => {
    render(ui({ id: 'shop-name' }))
    const input = screen.getByLabelText('Shop name')
    expect(input).toHaveAttribute('id', 'shop-name')
    expect(input.tagName).toBe('INPUT')
    expect(screen.getByText('Shop name').tagName).toBe('LABEL')
  })

  it('draws a 52 px field with radius control and a 1px border', () => {
    render(ui())
    const box = screen.getByLabelText('Shop name').parentElement as HTMLElement
    expect(box).toHaveStyle({ height: '52px', borderRadius: '14px', border: '1px solid #D9D9D5' })
  })

  it('fires onChange with the raw string on every input and keeps the value', () => {
    const onChange = vi.fn()
    render(ui({ onChange, value: '  Mama ' }))
    fireEvent.change(screen.getByLabelText('Shop name'), { target: { value: '  Mama N' } })
    expect(onChange).toHaveBeenCalledWith('  Mama N')
  })

  it('types through the keyboard into a controlled field', () => {
    render(<Controlled />)
    const input = screen.getByLabelText('Shop name') as HTMLInputElement
    input.focus()
    expect(input).toHaveFocus()
    fireEvent.change(input, { target: { value: 'Mama' } })
    expect(input.value).toBe('Mama')
  })

  it('describes the field with the help line', () => {
    render(ui({ id: 'f', helperText: 'Buyers see this name.' }))
    const input = screen.getByLabelText('Shop name')
    expect(input).toHaveAttribute('aria-describedby', 'f-help')
    expect(input).toHaveAccessibleDescription('Buyers see this name.')
    expect(input).not.toHaveAttribute('aria-invalid')
  })

  it('replaces the help line with the error, sets aria-invalid and keeps the value', () => {
    render(ui({ id: 'f', helperText: 'Buyers see this name.', error: 'A national ID number has 7 or 8 digits.', value: '12345' }))
    const input = screen.getByLabelText('Shop name') as HTMLInputElement
    expect(input).toHaveAttribute('aria-invalid', 'true')
    expect(input).toHaveAttribute('aria-describedby', 'f-error')
    expect(input).toHaveAccessibleDescription('A national ID number has 7 or 8 digits.')
    expect(screen.queryByText('Buyers see this name.')).not.toBeInTheDocument()
    expect(input.value).toBe('12345')
    expect(input.parentElement).toHaveStyle({ border: '2px solid #A52714' })
  })

  it('announces the error through a polite live region that is there before the error', () => {
    const { rerender } = render(ui({ id: 'f' }))
    const region = document.getElementById('f-error') as HTMLElement
    expect(region).toHaveAttribute('aria-live', 'polite')
    expect(region).toBeEmptyDOMElement()
    rerender(ui({ id: 'f', error: 'Too short' }))
    expect(document.getElementById('f-error')).toHaveTextContent('Too short')
    expect(document.getElementById('f-error')?.querySelector('[data-icon="error"]')).toHaveAttribute('aria-hidden', 'true')
  })

  it('passes type, autocomplete and inputmode to the input', () => {
    render(ui({ type: 'email', autoComplete: 'email', inputMode: 'email' }))
    const input = screen.getByLabelText('Shop name')
    expect(input).toHaveAttribute('type', 'email')
    expect(input).toHaveAttribute('autocomplete', 'email')
    expect(input).toHaveAttribute('inputmode', 'email')
  })

  it('shows and hides a password with the visibility button', () => {
    render(ui({ label: 'Password', type: 'password', value: 'secret12', autoComplete: 'new-password' }))
    const input = screen.getByLabelText('Password')
    const toggle = screen.getByRole('button', { name: 'Toggle password visibility' })
    expect(input).toHaveAttribute('type', 'password')
    expect(toggle).toHaveAttribute('aria-pressed', 'false')
    fireEvent.click(toggle)
    expect(input).toHaveAttribute('type', 'text')
    expect(toggle).toHaveAttribute('aria-pressed', 'true')
  })

  it('puts the prefix and suffix inside the field', () => {
    render(ui({ prefix: <span>KES</span>, suffix: <span>.00</span> }))
    const box = screen.getByLabelText('Shop name').parentElement as HTMLElement
    expect(box).toHaveTextContent('KES')
    expect(box).toHaveTextContent('.00')
  })

  it('cannot be edited when disabled and stays focusable when read-only', () => {
    const { unmount } = render(ui({ disabled: true }))
    expect(screen.getByLabelText('Shop name')).toBeDisabled()
    unmount()
    render(ui({ readOnly: true, value: 'Fixed' }))
    const input = screen.getByLabelText('Shop name')
    expect(input).toHaveAttribute('readonly')
    input.focus()
    expect(input).toHaveFocus()
  })

  it('leaves the inside look as it was', () => {
    render(
      <MitumbaThemeProvider>
        <MitumbaTextField label="Email" hint="you@example.com" value="" onChange={vi.fn()} autoComplete="email" />
      </MitumbaThemeProvider>,
    )
    const input = screen.getByLabelText('Email')
    expect(input.closest('.MuiOutlinedInput-root')).not.toBeNull()
    expect(input).toHaveAttribute('autocomplete', 'email')
  })

  it('has no axe violations with help and with an error', async () => {
    const { container, rerender } = render(ui({ helperText: 'Buyers see this name.' }))
    expect(await axe(container)).toHaveNoViolations()
    rerender(ui({ error: 'Pick a shorter name.' }))
    expect(await axe(container)).toHaveNoViolations()
  })
})
