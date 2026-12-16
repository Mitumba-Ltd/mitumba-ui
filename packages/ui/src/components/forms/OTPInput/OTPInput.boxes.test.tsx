// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest'
import React, { useState } from 'react'
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { axe, toHaveNoViolations } from 'jest-axe'
import { MitumbaThemeProvider } from '../../../theme'
import { OTPInput } from './OTPInput'
import type { OTPInputProps } from './OTPInput.types'

expect.extend(toHaveNoViolations)
afterEach(() => {
  cleanup()
  vi.useRealTimers()
})

function Field({ initial = '', ...p }: Partial<OTPInputProps> & { initial?: string }) {
  const [value, setValue] = useState(initial)
  return (
    <MitumbaThemeProvider>
      {/* eslint-disable-next-line react/jsx-props-no-spreading */}
      <OTPInput variant="boxes" aria-label="6-digit code" value={value} onChange={setValue} onComplete={vi.fn()} {...p} />
    </MitumbaThemeProvider>
  )
}

const input = () => screen.getByRole('textbox', { name: '6-digit code' }) as HTMLInputElement

describe('OTPInput variant="boxes"', () => {
  it('is one named field with the one-time-code hints, and six hidden boxes', () => {
    render(<Field />)
    expect(screen.getAllByRole('textbox')).toHaveLength(1)
    expect(input()).toHaveAttribute('autocomplete', 'one-time-code')
    expect(input()).toHaveAttribute('inputmode', 'numeric')
    expect(input()).toHaveAttribute('pattern', '[0-9]*')
    const boxes = screen.getAllByTestId('otp-box')
    expect(boxes).toHaveLength(6)
    boxes.forEach((b) => expect(b).toHaveAttribute('aria-hidden', 'true'))
  })

  it('sizes the boxes from size: 52 x 60 by default, digit 24 px, radius 14', () => {
    const { unmount } = render(<Field initial="3" />)
    expect(screen.getAllByTestId('otp-box')[0]).toHaveStyle({ width: '52px', height: '60px', fontSize: '24px', borderRadius: '14px' })
    unmount()
    render(<Field size={46} gap={8} />)
    expect(screen.getAllByTestId('otp-box')[0]).toHaveStyle({ width: '46px', height: '53px' })
  })

  it('keeps digits only, at most six, and fills all boxes from a paste', () => {
    render(<Field />)
    fireEvent.change(input(), { target: { value: '38 14-72 99' } })
    expect(input().value).toBe('381472')
    expect(screen.getAllByTestId('otp-box').map((b) => b.textContent)).toEqual(['3', '8', '1', '4', '7', '2'])
  })

  it('fires onComplete once at the sixth digit, and again only after a digit is removed and added', () => {
    const onComplete = vi.fn()
    render(<Field onComplete={onComplete} />)
    fireEvent.change(input(), { target: { value: '381472' } })
    expect(onComplete).toHaveBeenCalledTimes(1)
    expect(onComplete).toHaveBeenCalledWith('381472')
    fireEvent.change(input(), { target: { value: '3814729' } })
    expect(onComplete).toHaveBeenCalledTimes(1)
    fireEvent.change(input(), { target: { value: '38147' } })
    fireEvent.change(input(), { target: { value: '381475' } })
    expect(onComplete).toHaveBeenCalledTimes(2)
  })

  it('draws the cursor in the next empty box while focused', () => {
    render(<Field initial="3814" />)
    expect(screen.queryByTestId('otp-caret')).toBeNull()
    act(() => input().focus())
    const boxes = screen.getAllByTestId('otp-box')
    expect(boxes[4]).toHaveAttribute('data-cursor', 'true')
    expect(boxes[4]).toHaveStyle({ border: '2px solid #2C7A3E' })
    expect(screen.getByTestId('otp-caret')).toHaveStyle({ width: '2px', height: '26px' })
  })

  it('moves the cursor back with Backspace', () => {
    render(<Field initial="3814" />)
    act(() => input().focus())
    fireEvent.change(input(), { target: { value: '381', selectionStart: 3 } })
    expect(screen.getAllByTestId('otp-box')[3]).toHaveAttribute('data-cursor', 'true')
  })

  it('shows a wrong code on all boxes with no caret, keeps the digits and describes the field', () => {
    render(<Field initial="381472" error errorId="code-error" />)
    act(() => input().focus())
    screen.getAllByTestId('otp-box').forEach((b) => expect(b).toHaveStyle({ border: '2px solid #A52714' }))
    expect(screen.queryByTestId('otp-caret')).toBeNull()
    expect(input()).toHaveAttribute('aria-invalid', 'true')
    expect(input()).toHaveAttribute('aria-describedby', 'code-error')
    expect(input().value).toBe('381472')
  })

  it('counts down once a second and then shows the resend link in a live region', () => {
    vi.useFakeTimers()
    const onResend = vi.fn()
    render(<Field resendIn={2} resendCountdownLabel="Send a new code in {time}" resendLabel="Send a new code" onResend={onResend} />)
    expect(screen.getByText('Send a new code in 0:02')).toBeInTheDocument()
    expect(screen.getByText('Send a new code in 0:02').closest('[aria-live]')).toBeNull()
    act(() => vi.advanceTimersByTime(1000))
    expect(screen.getByText('Send a new code in 0:01')).toBeInTheDocument()
    act(() => vi.advanceTimersByTime(1000))
    const link = screen.getByRole('button', { name: 'Send a new code' })
    expect(link.closest('[aria-live="polite"]')).not.toBeNull()
    fireEvent.click(link)
    expect(onResend).toHaveBeenCalledTimes(1)
  })

  it('formats minutes as m:ss', () => {
    render(<Field resendIn={62} resendCountdownLabel="Send a new code in {time}" resendLabel="Send a new code" onResend={vi.fn()} />)
    expect(screen.getByText('Send a new code in 1:02')).toBeInTheDocument()
  })

  it('shows the resend link at once on a wrong code', () => {
    render(<Field error resendIn={40} resendCountdownLabel="Send a new code in {time}" resendLabel="Send a new code" onResend={vi.fn()} />)
    expect(screen.getByRole('button', { name: 'Send a new code' })).toBeInTheDocument()
    expect(screen.queryByText(/Send a new code in/)).toBeNull()
  })

  it('has a Change number link above the boxes', () => {
    const onChangeNumber = vi.fn()
    render(<Field changeNumberLabel="Change number" onChangeNumber={onChangeNumber} />)
    const link = screen.getByRole('button', { name: 'Change number' })
    const order = Array.from(document.querySelectorAll('button, input'))
    expect(order.indexOf(link)).toBeLessThan(order.indexOf(input()))
    fireEvent.click(link)
    expect(onChangeNumber).toHaveBeenCalledTimes(1)
  })

  it('focuses itself with autoFocus and is disabled while loading', () => {
    const { unmount } = render(<Field autoFocus />)
    expect(input()).toHaveFocus()
    unmount()
    render(<Field loading />)
    expect(input()).toBeDisabled()
  })

  it('leaves the classic look as it was', () => {
    render(
      <MitumbaThemeProvider>
        <OTPInput value="" onChange={vi.fn()} onComplete={vi.fn()} />
      </MitumbaThemeProvider>,
    )
    expect(screen.getAllByRole('textbox')).toHaveLength(6)
  })

  it('has no axe violations', async () => {
    const { container } = render(<Field initial="3814" changeNumberLabel="Change number" onChangeNumber={vi.fn()} resendIn={42} resendCountdownLabel="Send a new code in {time}" resendLabel="Send a new code" onResend={vi.fn()} />)
    expect(await axe(container)).toHaveNoViolations()
  })
})
