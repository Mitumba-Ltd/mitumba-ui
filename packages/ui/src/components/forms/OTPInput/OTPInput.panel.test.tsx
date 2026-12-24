// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest'
import React, { useState } from 'react'
import { act, cleanup, fireEvent, render, screen, within } from '@testing-library/react'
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

const label = (
  <>
    Enter the code we sent to <b>0700 *** 123</b>
  </>
)

function Panel({ initial = '52', ...p }: Partial<OTPInputProps> & { initial?: string }) {
  const [value, setValue] = useState(initial)
  return (
    <MitumbaThemeProvider>
      <OTPInput
        variant="boxes"
        surface="panel"
        footerLayout="row"
        label={label}
        size={42}
        gap={6}
        resendIn={51}
        resendCountdownLabel="New code in {time}"
        resendLabel="Send a new code"
        onResend={vi.fn()}
        changeNumberLabel="Use my sign-up number"
        onChangeNumber={vi.fn()}
        value={value}
        onChange={setValue}
        onComplete={vi.fn()}
        // eslint-disable-next-line react/jsx-props-no-spreading
        {...p}
      />
    </MitumbaThemeProvider>
  )
}

const field = () => screen.getByRole('textbox', { name: 'Enter the code we sent to 0700 *** 123' }) as HTMLInputElement

describe('OTPInput code panel', () => {
  it('names the field from label, with aria-labelledby', () => {
    render(<Panel aria-label="ignored" />)
    expect(field()).toHaveAttribute('aria-labelledby')
    expect(field()).not.toHaveAttribute('aria-label')
  })

  it('draws the panel: padding 14 16 16, radius 16, background fill, divider border', () => {
    render(<Panel />)
    expect(screen.getByTestId('otp-field')).toHaveStyle({
      padding: '14px 16px 16px',
      borderRadius: '16px',
      backgroundColor: '#F7F7F5',
      border: '1px solid #EAEAE7',
      gap: '12px',
    })
  })

  it('keeps the plain look by default', () => {
    render(<Panel surface={undefined} />)
    expect(screen.getByTestId('otp-field')).toHaveAttribute('data-surface', 'plain')
    expect(screen.getByTestId('otp-field')).not.toHaveStyle({ borderRadius: '16px' })
  })

  it('puts the countdown on the left and the change link on the right of one row, after the boxes', () => {
    render(<Panel />)
    const row = screen.getByTestId('otp-footer-row')
    expect(row).toHaveStyle({ justifyContent: 'space-between', fontSize: '13.5px' })
    expect(within(row).getByText('New code in 0:51')).toBeInTheDocument()
    const link = within(row).getByRole('button', { name: 'Use my sign-up number' })
    expect(row.lastElementChild).toBe(link)
    const order = Array.from(document.querySelectorAll('button, input'))
    expect(order.indexOf(field())).toBeLessThan(order.indexOf(link))
  })

  it('turns the countdown into the resend link in the same slot at 0:00', () => {
    vi.useFakeTimers()
    const onResend = vi.fn()
    render(<Panel resendIn={1} onResend={onResend} />)
    act(() => vi.advanceTimersByTime(1000))
    const row = screen.getByTestId('otp-footer-row')
    const resend = within(row).getByRole('button', { name: 'Send a new code' })
    expect(row.firstElementChild?.contains(resend)).toBe(true)
    expect(resend.closest('[aria-live="polite"]')).not.toBeNull()
    fireEvent.click(resend)
    expect(onResend).toHaveBeenCalledTimes(1)
  })

  it('shows the error text as an alert tied to the field, draws the boxes red and offers resend', () => {
    render(<Panel initial="381472" errorText="That code is not right. Check it and try again." />)
    const alert = screen.getByRole('alert')
    expect(alert).toHaveTextContent('That code is not right. Check it and try again.')
    expect(alert).toHaveStyle({ color: '#A52714', fontSize: '13.5px' })
    expect(field()).toHaveAttribute('aria-invalid', 'true')
    expect(field()).toHaveAttribute('aria-describedby', alert.id)
    screen.getAllByTestId('otp-box').forEach((b) => expect(b).toHaveStyle({ border: '2px solid #A52714' }))
    expect(screen.getByRole('button', { name: 'Send a new code' })).toBeInTheDocument()
  })

  it('uses errorId for the error text when given', () => {
    render(<Panel errorText="Wrong code" errorId="deliver-code-error" />)
    expect(screen.getByRole('alert')).toHaveAttribute('id', 'deliver-code-error')
    expect(field()).toHaveAttribute('aria-describedby', 'deliver-code-error')
  })

  it('reaches the field and both links with Tab, and the change link works from the keyboard', () => {
    const onChangeNumber = vi.fn()
    render(<Panel resendIn={0} onChangeNumber={onChangeNumber} />)
    const tabbable = Array.from(document.querySelectorAll<HTMLElement>('button, input')).filter((el) => !el.hasAttribute('disabled'))
    expect(tabbable.map((el) => el.tagName)).toEqual(['INPUT', 'BUTTON', 'BUTTON'])
    const change = screen.getByRole('button', { name: 'Use my sign-up number' })
    change.focus()
    expect(change).toHaveFocus()
    fireEvent.click(change)
    expect(onChangeNumber).toHaveBeenCalledTimes(1)
  })

  it('is disabled while loading', () => {
    render(<Panel loading />)
    expect(field()).toBeDisabled()
  })

  it('has no axe violations: default, countdown, wrong code', async () => {
    const a = render(<Panel />)
    expect(await axe(a.container)).toHaveNoViolations()
    cleanup()
    const b = render(<Panel initial="381472" errorText="Wrong code" />)
    expect(await axe(b.container)).toHaveNoViolations()
  })
})
