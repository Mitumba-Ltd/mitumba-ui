// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest'
import React from 'react'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { axe, toHaveNoViolations } from 'jest-axe'
import { MitumbaThemeProvider } from '../../../theme'
import { DeviceCard, LinkedAccountRow } from '.'

expect.extend(toHaveNoViolations)
afterEach(cleanup)
const wrap = (node: React.ReactElement) => render(<MitumbaThemeProvider>{node}</MitumbaThemeProvider>)
const dl = { thisDevice: 'This device', signOut: 'Sign out' }

describe('DeviceCard', () => {
  it('marks the current device in text and offers no Sign out for it', () => {
    wrap(<DeviceCard name="Pixel 7" placeLabel="Nairobi" lastActiveLabel="Active now" current onSignOut={() => {}} labels={dl} />)
    expect(screen.getByText('This device')).toBeInTheDocument()
    expect(screen.queryByRole('button')).toBeNull()
    expect(screen.getByText('Nairobi · Active now')).toBeInTheDocument()
  })
  it('signs out another device with a button that carries the device name', () => {
    const onSignOut = vi.fn()
    wrap(<DeviceCard name="Old laptop" lastActiveLabel="3 days ago" onSignOut={onSignOut} labels={dl} />)
    fireEvent.click(screen.getByRole('button', { name: 'Sign out: Old laptop' }))
    expect(onSignOut).toHaveBeenCalled()
  })
  it('disables Sign out and says it is busy while signing out', () => {
    wrap(<DeviceCard name="Old laptop" lastActiveLabel="x" onSignOut={() => {}} busy labels={dl} />)
    expect(screen.getByRole('button', { name: 'Sign out: Old laptop' })).toBeDisabled()
    expect(screen.getByRole('button', { name: 'Sign out: Old laptop' })).toHaveAttribute('aria-busy', 'true')
  })
  it('has no axe violations', async () => {
    const { container } = wrap(<DeviceCard name="Old laptop" lastActiveLabel="x" onSignOut={() => {}} labels={dl} />)
    expect(await axe(container)).toHaveNoViolations()
  })
})

describe('LinkedAccountRow', () => {
  const labels = { connect: 'Connect', disconnect: 'Disconnect', soon: 'Soon', connected: 'Connected' }
  const row = (node: React.ReactElement) => wrap(<ul>{node}</ul>)
  it('connects an available provider', () => {
    const onConnect = vi.fn()
    row(<LinkedAccountRow provider="Google" state="available" onConnect={onConnect} labels={labels} />)
    fireEvent.click(screen.getByRole('button', { name: 'Connect: Google' }))
    expect(onConnect).toHaveBeenCalled()
  })
  it('shows a connected provider with Disconnect', () => {
    const onDisconnect = vi.fn()
    row(<LinkedAccountRow provider="Google" state="connected" detail="a@example.com" onDisconnect={onDisconnect} labels={labels} />)
    expect(screen.getByText('Connected · a@example.com')).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Disconnect: Google' }))
    expect(onDisconnect).toHaveBeenCalled()
  })
  it('blocks Disconnect on the last way in and says why', () => {
    row(<LinkedAccountRow provider="Google" state="connected" blockedReason="This is your only way to sign in." labels={labels} />)
    expect(screen.queryByRole('button')).toBeNull()
    expect(screen.getByText('This is your only way to sign in.')).toBeInTheDocument()
  })
  it('shows Soon as text on a dimmed row with no action', () => {
    row(<LinkedAccountRow provider="Apple" state="soon" labels={labels} />)
    expect(screen.getByText('Soon')).toBeInTheDocument()
    expect(screen.queryByRole('button')).toBeNull()
  })
  it('has no axe violations', async () => {
    const { container } = row(<LinkedAccountRow provider="Google" state="connected" onDisconnect={() => {}} labels={labels} />)
    expect(await axe(container)).toHaveNoViolations()
  })

  it('marketplace look: a white card, a light chip for this device, and Sign out on the others', () => {
    wrap(<><DeviceCard appearance="marketplace" name="Chrome on Windows" lastActiveLabel="Now" current labels={dl} /><DeviceCard appearance="marketplace" name="Safari on iPad" lastActiveLabel="5 days ago" onSignOut={() => {}} labels={dl} /></>)
    expect(screen.getByText('This device')).toBeInTheDocument()
    expect(screen.getAllByRole('button', { name: /Sign out/ })).toHaveLength(1)
  })

  it('marketplace linked row: letter tile, red Disconnect, a Coming soon chip', () => {
    const linkLabels = { connect: 'Connect', disconnect: 'Disconnect', soon: 'Coming soon', connected: 'Connected' }
    wrap(<ul><LinkedAccountRow appearance="marketplace" mark="G" provider="Google" state="connected" detail="a@example.com" onDisconnect={() => {}} labels={linkLabels} /><LinkedAccountRow appearance="marketplace" mark="A" provider="Apple" state="soon" labels={linkLabels} /></ul>)
    expect(screen.getByText('G')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Disconnect: Google' })).toBeInTheDocument()
    expect(screen.getByText('Coming soon')).toBeInTheDocument()
  })
})
