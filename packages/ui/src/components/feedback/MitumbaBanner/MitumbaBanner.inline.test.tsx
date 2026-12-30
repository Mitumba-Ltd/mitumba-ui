// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest'
import { cleanup, render, screen, fireEvent } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { axe, toHaveNoViolations } from 'jest-axe'
import { MitumbaThemeProvider } from '../../../theme'
import { MitumbaBanner } from './MitumbaBanner'

expect.extend(toHaveNoViolations)
afterEach(() => { cleanup() })

describe('MitumbaBanner appearance="inline"', () => {
  it('shows the text and an alert role for an error', () => {
    render(<MitumbaThemeProvider><MitumbaBanner appearance="inline" severity="error">We couldn’t load your settings.</MitumbaBanner></MitumbaThemeProvider>)
    expect(screen.getByRole('alert')).toHaveTextContent('We couldn’t load your settings.')
  })

  it('calls onAction from the action button', () => {
    const onAction = vi.fn()
    render(<MitumbaThemeProvider><MitumbaBanner appearance="inline" severity="error" actionLabel="Try again" onAction={onAction}>Failed</MitumbaBanner></MitumbaThemeProvider>)
    fireEvent.click(screen.getByRole('button', { name: 'Try again' }))
    expect(onAction).toHaveBeenCalledTimes(1)
  })

  it('has no close button and no heading', () => {
    render(<MitumbaThemeProvider><MitumbaBanner appearance="inline" severity="info" title="ignored" onClose={() => undefined}>Note</MitumbaBanner></MitumbaThemeProvider>)
    expect(screen.queryByRole('button')).toBeNull()
    expect(screen.queryByText('ignored')).toBeNull()
  })

  it('has no axe violations', async () => {
    const { container } = render(<MitumbaThemeProvider><MitumbaBanner appearance="inline" severity="warning" actionLabel="Retry" onAction={() => undefined}>Offline</MitumbaBanner></MitumbaThemeProvider>)
    expect(await axe(container)).toHaveNoViolations()
  })
  it('draws the action as an underlined link for actionVariant="link"', () => {
    render(<MitumbaThemeProvider><MitumbaBanner appearance="inline" severity="error" actionVariant="link" actionLabel="Retry" onAction={() => undefined}>Could not refresh.</MitumbaBanner></MitumbaThemeProvider>)
    expect(screen.getByRole('button', { name: 'Retry' })).toHaveStyle({ textDecoration: 'underline' })
  })
})
