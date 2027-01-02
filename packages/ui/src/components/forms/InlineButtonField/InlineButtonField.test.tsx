// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest'
import React, { useState } from 'react'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { axe, toHaveNoViolations } from 'jest-axe'
/* eslint-disable react/jsx-props-no-spreading */
import { MitumbaThemeProvider } from '../../../theme'
import { InlineButtonField } from './InlineButtonField'
import type { InlineButtonFieldProps } from './InlineButtonField.types'

expect.extend(toHaveNoViolations)
afterEach(cleanup)

function Harness(props: Partial<InlineButtonFieldProps>) {
  const [value, setValue] = useState('')
  return (
    <MitumbaThemeProvider>
      <InlineButtonField value={value} onChange={setValue} label="Email address" buttonLabel="Notify me" onSubmit={() => {}} {...props} />
    </MitumbaThemeProvider>
  )
}

describe('InlineButtonField', () => {
  it('is an email field named by its label with the button inside the same form', () => {
    render(<Harness />)
    const input = screen.getByRole('textbox', { name: 'Email address' })
    expect(input).toHaveAttribute('type', 'email')
    expect(input).toHaveAttribute('autocomplete', 'email')
    expect(input.closest('form')).toContainElement(screen.getByRole('button', { name: 'Notify me' }))
  })

  it('submits from the button and from Enter, not while loading', () => {
    const onSubmit = vi.fn()
    const { rerender } = render(<Harness onSubmit={onSubmit} />)
    fireEvent.submit(screen.getByRole('textbox').closest('form') as HTMLFormElement)
    expect(onSubmit).toHaveBeenCalledTimes(1)
    rerender(<Harness onSubmit={onSubmit} loading />)
    expect(screen.getByRole('button', { name: 'Notify me' })).toBeDisabled()
    expect(screen.getByRole('button', { name: 'Notify me' })).toHaveAttribute('aria-busy', 'true')
  })

  it('reports typed text', () => {
    const onChange = vi.fn()
    render(<MitumbaThemeProvider><InlineButtonField value="" onChange={onChange} label="Email address" buttonLabel="Notify me" onSubmit={() => {}} /></MitumbaThemeProvider>)
    fireEvent.change(screen.getByRole('textbox'), { target: { value: 'a@b.co' } })
    expect(onChange).toHaveBeenCalledWith('a@b.co')
  })

  it('links an error to the field and announces it', () => {
    render(<Harness error="Enter a valid email" />)
    const input = screen.getByRole('textbox')
    expect(input).toHaveAttribute('aria-invalid', 'true')
    expect(screen.getByRole('alert')).toHaveTextContent('Enter a valid email')
    expect(input.getAttribute('aria-describedby')).toBe(screen.getByRole('alert').id)
  })

  it('has no axe violations', async () => {
    const { container } = render(<Harness placeholder="you@example.com" error="Enter a valid email" />)
    expect(await axe(container)).toHaveNoViolations()
  })
})
