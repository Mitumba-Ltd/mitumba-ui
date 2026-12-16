// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest'
import React, { useState } from 'react'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { axe, toHaveNoViolations } from 'jest-axe'
import { MitumbaThemeProvider } from '../../../theme'
import { MitumbaFormatProvider } from '../../../format'
import { PhoneInput } from './PhoneInput'
import type { PhoneInputProps } from './PhoneInput.types'

expect.extend(toHaveNoViolations)
afterEach(() => cleanup())

function Field({ initial = '', ...p }: Partial<PhoneInputProps> & { initial?: string }) {
  const [value, setValue] = useState(initial)
  return (
    <MitumbaThemeProvider>
      {/* eslint-disable-next-line react/jsx-props-no-spreading */}
      <PhoneInput label="Phone for payouts" id="pay" value={value} onChange={setValue} {...p} />
    </MitumbaThemeProvider>
  )
}

const input = () => screen.getByRole('textbox') as HTMLInputElement

describe('PhoneInput with a label', () => {
  it('binds the label and puts the calling code in the accessible name', () => {
    render(<Field />)
    expect(screen.getByText('Phone for payouts').tagName).toBe('LABEL')
    expect(input()).toHaveAccessibleName(/^Phone for payouts \+254/)
    expect(input()).toHaveAttribute('type', 'tel')
    expect(input()).toHaveAttribute('inputmode', 'tel')
    expect(input()).toHaveAttribute('autocomplete', 'tel-national')
  })

  it('takes the calling code, length and placeholder from the provider', () => {
    render(
      <MitumbaThemeProvider>
        <MitumbaFormatProvider phone={{ callingCode: '+256', nationalLength: [9], example: '+256712345678' }}>
          <PhoneInput label="Phone" value="" onChange={vi.fn()} />
        </MitumbaFormatProvider>
      </MitumbaThemeProvider>,
    )
    expect(screen.getByText('+256')).toBeInTheDocument()
    expect(screen.getByRole('textbox')).toHaveAccessibleName(/\+256/)
  })

  it('gives digits only, at most the plan length, and groups them when not focused', () => {
    const onChange = vi.fn()
    render(
      <MitumbaThemeProvider>
        <PhoneInput label="Phone" value="712345678" onChange={onChange} />
      </MitumbaThemeProvider>,
    )
    expect(input().value).toBe('712 345 678')
    fireEvent.change(input(), { target: { value: '7a12-345 6789' } })
    expect(onChange).toHaveBeenCalledWith('712345678')
  })

  it('draws a 52 px field with radius control', () => {
    render(<Field />)
    expect(input().parentElement).toHaveStyle({ height: '52px', borderRadius: '14px' })
  })

  it('shows the Verified chip, read after the value, and no Verify button', () => {
    render(<Field initial="712345678" verified verifiedLabel="Verified" onVerify={vi.fn()} verifyLabel="Verify" help="The number you signed up with." />)
    expect(screen.queryByRole('button')).toBeNull()
    expect(screen.getByText('Verified')).toHaveStyle({ height: '28px' })
    expect(input()).toHaveAccessibleDescription('The number you signed up with. Verified')
  })

  it('shows a Verify button that fires onVerify and is described by the field label', () => {
    const onVerify = vi.fn()
    render(<Field onVerify={onVerify} verifyLabel="Verify" />)
    const button = screen.getByRole('button', { name: 'Verify' })
    expect(button).toHaveAccessibleDescription('Phone for payouts')
    expect(button).toHaveStyle({ height: '34px' })
    button.focus()
    expect(button).toHaveFocus()
    fireEvent.click(button)
    expect(onVerify).toHaveBeenCalledTimes(1)
  })

  it('shows a spinner, disables the button and sets aria-busy while verifying', () => {
    const onVerify = vi.fn()
    render(<Field onVerify={onVerify} verifyLabel="Verify" verifying />)
    const button = screen.getByRole('button', { name: 'Verify' })
    expect(button).toBeDisabled()
    expect(button).toHaveAttribute('aria-busy', 'true')
    expect(screen.getByTestId('verify-spinner')).toHaveAttribute('aria-hidden', 'true')
  })

  it('shows the error under the field, sets aria-invalid and keeps the number', () => {
    render(<Field initial="712345678" error="This number is on another account." help="Help" />)
    expect(input()).toHaveAttribute('aria-invalid', 'true')
    expect(input()).toHaveAccessibleDescription('This number is on another account.')
    expect(input().parentElement).toHaveStyle({ border: '2px solid #A52714' })
    expect(input().value).toBe('712 345 678')
  })

  it('is disabled', () => {
    render(<Field disabled />)
    expect(input()).toBeDisabled()
  })

  it('leaves the unlabelled look as it was', () => {
    render(
      <MitumbaThemeProvider>
        <PhoneInput value="" onChange={vi.fn()} error="Bad" />
      </MitumbaThemeProvider>,
    )
    expect(document.getElementById('phone-error')).toHaveTextContent('Bad')
  })

  it('has no axe violations', async () => {
    const { container } = render(<Field onVerify={vi.fn()} verifyLabel="Verify" help="A different number from your account. Verify it with a code." />)
    expect(await axe(container)).toHaveNoViolations()
  })
})
