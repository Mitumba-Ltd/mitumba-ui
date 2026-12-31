/* eslint-disable react/jsx-props-no-spreading, no-void, no-restricted-syntax, no-await-in-loop */
// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest'
import React from 'react'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest'
import { axe, toHaveNoViolations } from 'jest-axe'
import { MitumbaThemeProvider } from '../../../theme'
import { StepUpSheet } from './StepUpSheet'
import type { StepUpSheetProps } from './StepUpSheet.types'

expect.extend(toHaveNoViolations)

beforeAll(() => {
  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    value: vi.fn().mockImplementation((query: string) => ({
      matches: false, media: query, onchange: null, addListener: vi.fn(), removeListener: vi.fn(), addEventListener: vi.fn(), removeEventListener: vi.fn(), dispatchEvent: vi.fn(),
    })),
  })
})
afterEach(() => cleanup())

const base = (over: Partial<StepUpSheetProps> = {}): StepUpSheetProps => ({
  open: true, summary: 'Add a payout destination', methods: ['totp', 'sms', 'backup_code'], status: 'idle', onSubmitCode: vi.fn(), onCancel: vi.fn(), ...over,
})
const show = (over: Partial<StepUpSheetProps> = {}) => {
  const props = base(over)
  render(<MitumbaThemeProvider><StepUpSheet {...props} /></MitumbaThemeProvider>)
  return props
}

describe('StepUpSheet', () => {
  it('names what is being confirmed and traps focus in a labelled dialog', () => {
    show()
    const dialog = screen.getByRole('dialog')
    expect(dialog).toHaveAccessibleName(/confirm it’s you/i)
    expect(dialog).toHaveTextContent('Add a payout destination')
    expect(dialog.contains(document.activeElement)).toBe(true)
  })

  it('takes a six-digit code and reports it with the method', () => {
    const props = show()
    const field = screen.getByLabelText(/6-digit code from your authenticator app/i)
    fireEvent.change(field, { target: { value: '123456' } })
    expect(props.onSubmitCode).toHaveBeenCalledWith('123456', 'totp')
  })

  it('offers the passkey first, opens it by itself once, and has a button for another try', () => {
    const onPasskey = vi.fn()
    show({ methods: ['passkey', 'totp'], onPasskey })
    expect(onPasskey).toHaveBeenCalledTimes(1)
    fireEvent.click(screen.getByRole('button', { name: /use your passkey/i }))
    expect(onPasskey).toHaveBeenCalledTimes(2)
  })

  it('keeps the other ways behind "Use another way" and switches', () => {
    const onMethodChange = vi.fn()
    show({ methods: ['passkey', 'totp', 'sms'], onMethodChange, onPasskey: vi.fn() })
    expect(screen.queryByRole('button', { name: 'Authenticator app' })).toBeNull()
    fireEvent.click(screen.getByRole('button', { name: /use another way/i }))
    fireEvent.click(screen.getByRole('button', { name: 'Authenticator app' }))
    expect(onMethodChange).toHaveBeenCalledWith('totp')
  })

  it('shows the masked phone for an SMS code and counts down the resend', () => {
    show({ method: 'sms', phoneHint: '+254 ••• 678', resendIn: 42 })
    expect(screen.getByText(/code we sent to \+254 ••• 678/i)).toBeInTheDocument()
    expect(screen.getByText(/send a new code in 0:42/i)).toBeInTheDocument()
  })

  it('announces a wrong code as an alert with the tries left', () => {
    show({ status: 'wrong', attemptsLeft: 2 })
    expect(screen.getByRole('alert')).toHaveTextContent(/that code is not right\. 2 tries left\./i)
  })

  it('says it is working and blocks a second answer', () => {
    show({ status: 'working', method: 'backup_code', methods: ['backup_code'] })
    expect(screen.getByRole('status')).toHaveTextContent(/checking/i)
    expect(screen.getByRole('button', { name: /confirm/i })).toBeDisabled()
  })

  it('shows a lockout with the time left and offers no way around it', () => {
    show({ status: 'locked', lockedFor: 125 })
    expect(screen.getByRole('alert')).toHaveTextContent('Try again in 2:05')
    expect(screen.queryByRole('button', { name: /use another way/i })).toBeNull()
  })

  it('starts again from an expired check', () => {
    const onRestart = vi.fn()
    show({ status: 'expired', onRestart })
    expect(screen.getByText(/ran out of time/i)).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: /start again/i }))
    expect(onRestart).toHaveBeenCalled()
  })

  it('says when offline and retries', () => {
    const onRetry = vi.fn()
    show({ status: 'offline', onRetry })
    expect(screen.getByRole('alert')).toHaveTextContent(/offline/i)
    fireEvent.click(screen.getByRole('button', { name: /try again/i }))
    expect(onRetry).toHaveBeenCalled()
  })

  it('sends an account with no way to confirm to set one up', () => {
    const onSetup = vi.fn()
    show({ status: 'setup', methods: [], onSetup })
    fireEvent.click(screen.getByRole('button', { name: /open security/i }))
    expect(onSetup).toHaveBeenCalled()
  })

  it('cancels with the button and with Escape', () => {
    const props = show()
    fireEvent.click(screen.getByRole('button', { name: 'Cancel' }))
    expect(props.onCancel).toHaveBeenCalledTimes(1)
    fireEvent.keyDown(screen.getByRole('dialog'), { key: 'Escape' })
    expect(props.onCancel).toHaveBeenCalledTimes(2)
  })

  it('has no accessibility violations in its main states', async () => {
    for (const status of ['idle', 'wrong', 'locked', 'expired', 'offline'] as const) {
      const { container, unmount } = render(<MitumbaThemeProvider><StepUpSheet {...base({ status, lockedFor: 30, onRestart: vi.fn(), onRetry: vi.fn() })} /></MitumbaThemeProvider>)
      // eslint-disable-next-line no-await-in-loop
      expect(await axe(document.body)).toHaveNoViolations()
      void container
      unmount()
    }
  })

  it('takes a typed backup code', () => {
    const props = show({ method: 'backup_code', methods: ['backup_code'] })
    fireEvent.change(screen.getByLabelText(/backup codes?/i), { target: { value: 'ABCD-EFGH' } })
    fireEvent.click(screen.getByRole('button', { name: /confirm/i }))
    expect(props.onSubmitCode).toHaveBeenCalledWith('ABCD-EFGH', 'backup_code')
  })
})
