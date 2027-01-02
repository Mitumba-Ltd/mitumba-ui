// @vitest-environment jsdom
/* eslint-disable react/jsx-props-no-spreading */
import '@testing-library/jest-dom/vitest'
import React from 'react'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { axe, toHaveNoViolations } from 'jest-axe'
import { MitumbaThemeProvider } from '../../../theme'
import { SignInOverPage } from './SignInOverPage'

expect.extend(toHaveNoViolations)
afterEach(cleanup)

const show = (props: Partial<React.ComponentProps<typeof SignInOverPage>> = {}) => render(
  <MitumbaThemeProvider>
    <SignInOverPage title="Sign in to continue" subtitle="Settings are private to your account." action={{ label: 'Sign in', onClick: () => {} }} {...props}>
      <h1>Profile</h1><button type="button">Save profile</button>
    </SignInOverPage>
  </MitumbaThemeProvider>,
)

describe('SignInOverPage', () => {
  it('is a modal dialog named by its title with the sign-in action', () => {
    show()
    const dialog = screen.getByRole('dialog', { name: 'Sign in to continue' })
    expect(dialog).toHaveAttribute('aria-modal', 'true')
    expect(screen.getByRole('heading', { level: 2, name: 'Sign in to continue' })).toBeInTheDocument()
    expect(screen.getByText('Settings are private to your account.')).toBeInTheDocument()
  })

  it('fires the action, or links when it has a href', () => {
    const onClick = vi.fn()
    const { unmount } = show({ action: { label: 'Sign in', onClick } })
    fireEvent.click(screen.getByRole('button', { name: 'Sign in' }))
    expect(onClick).toHaveBeenCalled()
    unmount()
    show({ action: { label: 'Sign in', href: '/sign-in' } })
    expect(screen.getByRole('link', { name: 'Sign in' })).toHaveAttribute('href', '/sign-in')
  })

  it('keeps the page behind inert and hidden from assistive technology', () => {
    const { container } = show()
    const page = container.querySelector('[inert]')
    expect(page).not.toBeNull()
    expect(page).toHaveAttribute('aria-hidden', 'true')
    expect(page).toHaveTextContent('Profile')
    expect(screen.queryByRole('button', { name: 'Save profile' })).not.toBeInTheDocument()
  })

  it('sets inert on the wrapper of the page, keeps it through a re-render, and logs no React error', () => {
    const error = vi.spyOn(console, 'error').mockImplementation(() => {})
    const { container, rerender } = show()
    const inert = () => container.querySelector('[aria-hidden="true"][inert]')
    expect(inert()).not.toBeNull()
    expect(inert()).toContainElement(container.querySelector('h1'))
    rerender(
      <MitumbaThemeProvider>
        <SignInOverPage title="Sign in to continue" subtitle="Changed." action={{ label: 'Sign in', onClick: () => {} }}><h1>Profile</h1><button type="button">Save profile</button></SignInOverPage>
      </MitumbaThemeProvider>,
    )
    expect(inert()).not.toBeNull()
    expect(error).not.toHaveBeenCalled()
    error.mockRestore()
  })

  it('shows a close button only when it can be closed', () => {
    const onClose = vi.fn()
    const { unmount } = show()
    expect(screen.queryByRole('button', { name: 'Close' })).not.toBeInTheDocument()
    unmount()
    show({ onClose, closeLabel: 'Close' })
    fireEvent.click(screen.getByRole('button', { name: 'Close' }))
    expect(onClose).toHaveBeenCalled()
  })

  it('has no axe violations', async () => {
    const { container } = show({ onClose: () => {}, closeLabel: 'Close' })
    expect(await axe(container)).toHaveNoViolations()
  })
})
