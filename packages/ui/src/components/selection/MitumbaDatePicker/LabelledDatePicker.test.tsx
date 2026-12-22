// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest'
import React, { useState } from 'react'
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { axe, toHaveNoViolations } from 'jest-axe'
import { tokens } from '@mitumba/tokens'
import { MitumbaThemeProvider } from '../../../theme'
import { MitumbaFormatProvider } from '../../../format'
import { MitumbaDatePicker } from './MitumbaDatePicker'
import type { MitumbaDatePickerProps } from './MitumbaDatePicker.types'
import { digitsToText, parseDigits, placeholderOf, partOrder } from './dateFieldModel'

expect.extend(toHaveNoViolations)
afterEach(() => cleanup())

function Harness({ initial = null, onChange, locale, ...rest }: Partial<MitumbaDatePickerProps> & { initial?: Date | null; locale?: string }) {
  const [value, setValue] = useState<Date | null>(initial)
  const field = (
    <MitumbaDatePicker
      labelPlacement="above"
      label="Date of birth"
      value={value}
      onChange={(d) => {
        setValue(d)
        onChange?.(d)
      }}
      help={rest.help}
      error={rest.error}
      minDate={rest.minDate}
      maxDate={rest.maxDate}
      disabled={rest.disabled}
    />
  )
  return (
    <MitumbaThemeProvider>
      {locale ? <MitumbaFormatProvider money={{ currencyCode: 'USD', locale }}>{field}</MitumbaFormatProvider> : field}
    </MitumbaThemeProvider>
  )
}

const type = (text: string) => fireEvent.change(screen.getByLabelText('Date of birth'), { target: { value: text } })

describe('dateFieldModel', () => {
  it('reads the order and placeholder from the locale', () => {
    expect(partOrder('en-KE')).toEqual(['day', 'month', 'year'])
    expect(partOrder('en-US')).toEqual(['month', 'day', 'year'])
    expect(placeholderOf('en-KE')).toBe('dd / mm / yyyy')
    expect(placeholderOf('en-US')).toBe('mm / dd / yyyy')
  })
  it('groups typed digits and only shows a separator before a digit', () => {
    expect(digitsToText('14', 'en-KE')).toBe('14')
    expect(digitsToText('143', 'en-KE')).toBe('14 / 3')
    expect(digitsToText('14031994', 'en-KE')).toBe('14 / 03 / 1994')
  })
  it('accepts only real dates inside the range', () => {
    expect(parseDigits('14031994', 'en-KE')).toEqual(new Date(1994, 2, 14))
    expect(parseDigits('31021994', 'en-KE')).toBeNull()
    expect(parseDigits('1403199', 'en-KE')).toBeNull()
    expect(parseDigits('14031994', 'en-KE', new Date(1995, 0, 1))).toBeNull()
    expect(parseDigits('14031994', 'en-KE', undefined, new Date(1993, 0, 1))).toBeNull()
  })
})

describe('MitumbaDatePicker labelPlacement="above"', () => {
  it('is a labelled text input with the locale placeholder', () => {
    render(<Harness />)
    const input = screen.getByLabelText('Date of birth')
    expect(input.tagName).toBe('INPUT')
    expect(input).toHaveAttribute('placeholder', 'dd / mm / yyyy')
  })

  it('draws the chosen field: 52 px, radius control, 1px border, 21 px calendar_month icon in textSecondary', () => {
    render(<Harness initial={new Date(1994, 2, 14)} />)
    const input = screen.getByLabelText('Date of birth')
    expect(input).toHaveValue('14 / 03 / 1994')
    expect(input.parentElement).toHaveStyle({ height: '52px', borderRadius: `${tokens.radius.control}px`, borderStyle: 'solid', borderWidth: '1px', borderColor: tokens.colors.border })
    const icon = screen.getByText('calendar_month')
    expect(icon).toHaveStyle({ width: '21px', color: tokens.colors.textSecondary })
  })

  it('calls onChange with the date once it is typed in full', () => {
    const onChange = vi.fn()
    render(<Harness onChange={onChange} />)
    type('14031994')
    expect(screen.getByLabelText('Date of birth')).toHaveValue('14 / 03 / 1994')
    expect(onChange).toHaveBeenLastCalledWith(new Date(1994, 2, 14))
  })

  it('does not call onChange for a partly typed or impossible date', () => {
    const onChange = vi.fn()
    render(<Harness onChange={onChange} />)
    type('1403')
    type('31021994')
    expect(onChange).not.toHaveBeenCalled()
  })

  it('calls onChange(null) when a typed date is broken', () => {
    const onChange = vi.fn()
    render(<Harness initial={new Date(1994, 2, 14)} onChange={onChange} />)
    type('1403199')
    expect(onChange).toHaveBeenLastCalledWith(null)
  })

  it('refuses a typed date outside minDate and maxDate', () => {
    const onChange = vi.fn()
    render(<Harness onChange={onChange} minDate={new Date(1990, 0, 1)} maxDate={new Date(2000, 0, 1)} />)
    type('14031985')
    type('14032005')
    expect(onChange).not.toHaveBeenCalled()
    type('14031995')
    expect(onChange).toHaveBeenCalledWith(new Date(1995, 2, 14))
  })

  it('writes the date in the order of the locale', () => {
    const onChange = vi.fn()
    render(<Harness locale="en-US" onChange={onChange} />)
    expect(screen.getByLabelText('Date of birth')).toHaveAttribute('placeholder', 'mm / dd / yyyy')
    type('03141994')
    expect(onChange).toHaveBeenCalledWith(new Date(1994, 2, 14))
  })

  it('names the calendar button "Choose date" and opens a labelled dialog from it', () => {
    render(<Harness />)
    const button = screen.getByRole('button', { name: 'Choose date' })
    expect(button).toHaveAttribute('aria-haspopup', 'dialog')
    fireEvent.click(button)
    expect(screen.getByRole('dialog', { name: 'Choose date' })).toBeInTheDocument()
    expect(screen.getByRole('grid')).toBeInTheDocument()
  })

  it('opens from Alt+ArrowDown in the field', () => {
    render(<Harness />)
    fireEvent.keyDown(screen.getByLabelText('Date of birth'), { key: 'ArrowDown', altKey: true })
    expect(screen.getByRole('dialog')).toBeInTheDocument()
  })

  it('does not open from plain ArrowDown', () => {
    render(<Harness />)
    fireEvent.keyDown(screen.getByLabelText('Date of birth'), { key: 'ArrowDown' })
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('picks a day from the calendar, writes it in the field and closes', async () => {
    const onChange = vi.fn()
    render(<Harness initial={new Date(1994, 2, 14)} onChange={onChange} />)
    fireEvent.click(screen.getByRole('button', { name: 'Choose date' }))
    fireEvent.click(screen.getByRole('button', { name: /Friday, 18 March 1994|18 March 1994/ }))
    expect(onChange).toHaveBeenCalledWith(new Date(1994, 2, 18))
    expect(screen.getByLabelText('Date of birth')).toHaveValue('18 / 03 / 1994')
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument())
  })

  it('moves between months and years with the buttons', () => {
    render(<Harness initial={new Date(1994, 2, 14)} />)
    fireEvent.click(screen.getByRole('button', { name: 'Choose date' }))
    expect(screen.getByText('March 1994')).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Next month' }))
    expect(screen.getByText('April 1994')).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Previous year' }))
    expect(screen.getByText('April 1993')).toBeInTheDocument()
  })

  it('navigates the days with the arrow keys and focuses the day', () => {
    render(<Harness initial={new Date(1994, 2, 14)} />)
    fireEvent.click(screen.getByRole('button', { name: 'Choose date' }))
    const first = screen.getByRole('button', { name: /14 March 1994/ })
    expect(first).toHaveFocus()
    expect(first).toHaveAttribute('tabindex', '0')
    fireEvent.keyDown(first, { key: 'ArrowRight' })
    expect(screen.getByRole('button', { name: /15 March 1994/ })).toHaveFocus()
    fireEvent.keyDown(screen.getByRole('button', { name: /15 March 1994/ }), { key: 'ArrowDown' })
    expect(screen.getByRole('button', { name: /22 March 1994/ })).toHaveFocus()
    fireEvent.keyDown(screen.getByRole('button', { name: /22 March 1994/ }), { key: 'PageDown' })
    expect(screen.getByRole('button', { name: /22 April 1994/ })).toHaveFocus()
    fireEvent.keyDown(screen.getByRole('button', { name: /22 April 1994/ }), { key: 'PageUp', shiftKey: true })
    expect(screen.getByRole('button', { name: /22 April 1993/ })).toHaveFocus()
  })

  it('closes on Escape', async () => {
    render(<Harness />)
    fireEvent.click(screen.getByRole('button', { name: 'Choose date' }))
    fireEvent.keyDown(screen.getByRole('dialog'), { key: 'Escape' })
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument())
  })

  it('disables days outside the range', () => {
    render(<Harness initial={new Date(1994, 2, 14)} minDate={new Date(1994, 2, 10)} maxDate={new Date(1994, 2, 20)} />)
    fireEvent.click(screen.getByRole('button', { name: 'Choose date' }))
    expect(screen.getByRole('button', { name: /, 9 March 1994/ })).toBeDisabled()
    expect(screen.getByRole('button', { name: /10 March 1994/ })).toBeEnabled()
    expect(screen.getByRole('button', { name: /20 March 1994/ })).toBeEnabled()
    expect(screen.getByRole('button', { name: /21 March 1994/ })).toBeDisabled()
  })

  it('starts the week on the locale first day', () => {
    render(<Harness locale="en-US" initial={new Date(1994, 2, 14)} />)
    fireEvent.click(screen.getByRole('button', { name: 'Choose date' }))
    expect(screen.getAllByRole('columnheader')[0]).toHaveAttribute('aria-label', 'Sunday')
  })

  it('shows help, then the error in its place, tied with aria-describedby', () => {
    const { rerender } = render(<Harness help="As on your ID" />)
    const input = screen.getByLabelText('Date of birth')
    expect(screen.getByText('As on your ID')).toBeInTheDocument()
    expect(input).not.toHaveAttribute('aria-invalid')
    rerender(<Harness help="As on your ID" error="Enter a date" />)
    const message = screen.getByText('Enter a date')
    expect(screen.queryByText('As on your ID')).not.toBeInTheDocument()
    expect(input).toHaveAttribute('aria-invalid', 'true')
    expect(input.getAttribute('aria-describedby')).toContain(message.closest('[id]')?.id)
  })

  it('draws the error with a 2px errorDark border', () => {
    render(<Harness error="Enter a date" />)
    expect(screen.getByLabelText('Date of birth').parentElement).toHaveStyle({ borderWidth: '2px', borderColor: tokens.colors.errorDark })
  })

  it('is disabled as a whole', () => {
    render(<Harness disabled />)
    expect(screen.getByLabelText('Date of birth')).toBeDisabled()
    expect(screen.getByRole('button', { name: 'Choose date' })).toBeDisabled()
  })

  it('has no accessibility violations', async () => {
    const { container } = render(<Harness help="As on your ID" />)
    expect(await axe(container)).toHaveNoViolations()
  })
})
