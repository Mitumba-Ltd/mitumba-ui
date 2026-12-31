/* eslint-disable react/jsx-props-no-spreading, no-void */
// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest'
import React from 'react'
import { act, cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react'
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest'
import { MitumbaThemeProvider } from '../../../theme'
import { StepUpProvider } from './StepUpProvider'
import type { StepUpClientLike, StepUpHandlerLike, StepUpHelpersLike } from './StepUpProvider'

beforeAll(() => {
  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    value: vi.fn().mockImplementation((query: string) => ({
      matches: false, media: query, onchange: null, addListener: vi.fn(), removeListener: vi.fn(), addEventListener: vi.fn(), removeEventListener: vi.fn(), dispatchEvent: vi.fn(),
    })),
  })
})
afterEach(() => cleanup())

const requirement = { action_id: 'payout.destination.add', summary: 'Add a payout destination', methods: ['totp', 'sms'] as Array<'totp' | 'sms'> }

function setup(overrides: Partial<StepUpHelpersLike> = {}) {
  let handler: StepUpHandlerLike | null = null
  const client: StepUpClientLike = { stepUp: { setHandler: (h) => { handler = h } } }
  const helpers: StepUpHelpersLike = {
    methods: vi.fn(async () => ({ methods: ['totp', 'sms'] as Array<'totp' | 'sms'>, sms: { masked: '+254 ••• 678' }, setup_needed: false, locked_for: 0 })),
    start: vi.fn(async () => ({ challenge_id: 'c1' })),
    verify: vi.fn(async () => ({ grant: 'g.s' })),
    ...overrides,
  }
  const onSetup = vi.fn()
  render(<MitumbaThemeProvider><StepUpProvider client={client} onSetup={onSetup}><p>the page</p></StepUpProvider></MitumbaThemeProvider>)
  const ask = () => (handler as StepUpHandlerLike)(requirement, helpers)
  return { ask, helpers, onSetup, installed: () => handler }
}

describe('StepUpProvider', () => {
  it('installs the handler on the client and removes it on unmount', () => {
    let current: StepUpHandlerLike | null = null
    const client: StepUpClientLike = { stepUp: { setHandler: (h) => { current = h } } }
    const { unmount } = render(<MitumbaThemeProvider><StepUpProvider client={client}>x</StepUpProvider></MitumbaThemeProvider>)
    expect(current).not.toBeNull()
    unmount()
    expect(current).toBeNull()
  })

  it('opens the sheet on the page, takes the code and resolves the handler with the grant', async () => {
    const { ask, helpers } = setup()
    let result: unknown
    await act(async () => { void ask().then((g) => { result = g }) })
    expect(await screen.findByRole('dialog')).toHaveTextContent('Add a payout destination')
    expect(screen.getByText('the page')).toBeInTheDocument()
    await waitFor(() => expect(helpers.start).toHaveBeenCalledWith('totp'))
    fireEvent.change(await screen.findByLabelText(/6-digit code from your authenticator app/i), { target: { value: '123456' } })
    await waitFor(() => expect(result).toEqual({ grant: 'g.s' }))
    expect(helpers.verify).toHaveBeenCalledWith({ challenge_id: 'c1', code: '123456' })
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
  })

  it('resolves null when the person cancels', async () => {
    const { ask } = setup()
    let result: unknown = 'pending'
    await act(async () => { void ask().then((g) => { result = g }) })
    fireEvent.click(await screen.findByRole('button', { name: 'Cancel' }))
    await waitFor(() => expect(result).toBeNull())
  })

  it('shows a wrong code with the tries left and lets the person try again', async () => {
    const verify = vi.fn().mockRejectedValueOnce({ code: 'invalid_code', status: 401, body: { attempts_left: 3 } }).mockResolvedValueOnce({ grant: 'g.s' })
    const { ask } = setup({ verify })
    let result: unknown
    await act(async () => { void ask().then((g) => { result = g }) })
    const field = await screen.findByLabelText(/6-digit code from your authenticator app/i)
    fireEvent.change(field, { target: { value: '000000' } })
    expect(await screen.findByRole('alert')).toHaveTextContent(/3 tries left/i)
    fireEvent.change(await screen.findByLabelText(/6-digit code from your authenticator app/i), { target: { value: '123456' } })
    await waitFor(() => expect(result).toEqual({ grant: 'g.s' }))
  })

  it('shows a lockout when the server says so', async () => {
    const { ask } = setup({ methods: vi.fn(async () => ({ methods: ['totp' as const], sms: { masked: null }, setup_needed: false, locked_for: 125 })) })
    await act(async () => { void ask() })
    expect(await screen.findByRole('alert')).toHaveTextContent('2:05')
  })

  it('sends an account with no way to confirm to Security', async () => {
    const { ask, onSetup } = setup({ methods: vi.fn(async () => ({ methods: [], sms: { masked: null }, setup_needed: true, locked_for: 0 })) })
    let result: unknown = 'pending'
    await act(async () => { void ask().then((g) => { result = g }) })
    fireEvent.click(await screen.findByRole('button', { name: /open security/i }))
    expect(onSetup).toHaveBeenCalled()
    await waitFor(() => expect(result).toBeNull())
  })

  it('says it is offline when the network fails, and starts again from an expired check', async () => {
    const start = vi.fn().mockRejectedValueOnce({ code: 'network_error', status: 0 }).mockResolvedValue({ challenge_id: 'c2' })
    const { ask } = setup({ start })
    await act(async () => { void ask() })
    expect(await screen.findByRole('alert')).toHaveTextContent(/offline/i)
    fireEvent.click(screen.getByRole('button', { name: /try again/i }))
    await waitFor(() => expect(start).toHaveBeenCalledTimes(2))
  })
})
