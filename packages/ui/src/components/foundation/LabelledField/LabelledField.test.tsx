// @vitest-environment jsdom
/* eslint-disable react/jsx-props-no-spreading */
import '@testing-library/jest-dom/vitest'
import React from 'react'
import { act, cleanup, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { axe, toHaveNoViolations } from 'jest-axe'
import { MitumbaThemeProvider } from '../../../theme'
import { LabelledField } from './LabelledField'

expect.extend(toHaveNoViolations)
afterEach(() => cleanup())

function Field({ error, help }: { error?: string; help?: string }) {
  let describedBy: string | undefined
  if (error) describedBy = 'code-error'
  else if (help) describedBy = 'code-help'
  return (
    <MitumbaThemeProvider>
      <LabelledField label="Code" htmlFor="code" help={help} error={error}>
        <input id="code" aria-describedby={describedBy} />
      </LabelledField>
    </MitumbaThemeProvider>
  )
}

describe('LabelledField', () => {
  it('binds the label to the control', () => {
    render(<Field />)
    expect(screen.getByLabelText('Code')).toBe(document.getElementById('code'))
  })

  it('shows the help line, reachable from aria-describedby, while there is no error', () => {
    render(<Field help="Six digits" />)
    expect(screen.getByLabelText('Code')).toHaveAccessibleDescription('Six digits')
  })

  it('shows the error instead of the help, reachable from aria-describedby', () => {
    render(<Field help="Six digits" error="That code is wrong" />)
    expect(screen.queryByText('Six digits')).toBeNull()
    expect(screen.getByLabelText('Code')).toHaveAccessibleDescription('That code is wrong')
  })

  it('always renders the error region as a polite live region, so a new error is announced', () => {
    const { container } = render(<Field />)
    const region = container.querySelector('#code-error')
    expect(region).toHaveAttribute('aria-live', 'polite')
    expect(region).toBeEmptyDOMElement()
  })

  it('uses given ids and generates ids when there is no htmlFor', () => {
    render(
      <MitumbaThemeProvider>
        <LabelledField label="Group" labelId="g" errorId="custom-error" error="Pick one">
          <div role="group" aria-labelledby="g" />
        </LabelledField>
      </MitumbaThemeProvider>,
    )
    expect(document.getElementById('custom-error')).toHaveTextContent('Pick one')
    expect(screen.getByRole('group', { name: 'Group' })).toBeInTheDocument()
  })

  it('has no axe violations, with help or with an error', async () => {
    const a = render(<Field help="Six digits" />)
    expect(await axe(a.container)).toHaveNoViolations()
    cleanup()
    const b = render(<Field error="That code is wrong" />)
    expect(await axe(b.container)).toHaveNoViolations()
  })
})
describe('LabelledField, save state beside the field', () => {
  const show = (props = {}) => render(<MitumbaThemeProvider><LabelledField htmlFor="f" label="Phone" {...props}><input id="f" /></LabelledField></MitumbaThemeProvider>)
  afterEach(() => { vi.useRealTimers() })

  it('shows Saving beside the field in a polite status, and gives the id for aria-describedby', () => {
    show({ status: 'saving', statusLabel: 'Saving' })
    const status = screen.getByRole('status')
    expect(status).toHaveTextContent('Saving')
    expect(status).toHaveAttribute('aria-live', 'polite')
    expect(status).toHaveAttribute('id', 'f-status')
  })

  it('shows Saved and fades it after three seconds', () => {
    vi.useFakeTimers()
    show({ status: 'saved', statusLabel: 'Saved' })
    expect(screen.getByRole('status')).toHaveTextContent('Saved')
    act(() => { vi.advanceTimersByTime(3100) })
    expect(screen.getByRole('status')).toHaveTextContent('')
  })

  it('shows the error status with the error line tied to the field', () => {
    show({ status: 'error', statusLabel: 'Could not save', error: 'That number is in use.' })
    expect(screen.getByText('Could not save')).toBeInTheDocument()
    expect(screen.getByText('That number is in use.')).toBeInTheDocument()
  })

  it('draws a known value quietly, and nothing extra when idle', () => {
    const { container } = show({ knownValue: true })
    expect(container.querySelector('[data-known="true"]')).not.toBeNull()
    cleanup()
    const idle = show()
    expect(idle.container.querySelector('[data-status]')).toBeNull()
  })

  it('has no axe violations with a status', async () => {
    const { container } = show({ status: 'saving', statusLabel: 'Saving' })
    expect(await axe(container)).toHaveNoViolations()
  })
})
