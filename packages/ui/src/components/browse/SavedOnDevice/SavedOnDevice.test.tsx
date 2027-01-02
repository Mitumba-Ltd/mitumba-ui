// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest'
import React from 'react'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { axe, toHaveNoViolations } from 'jest-axe'
import { MitumbaThemeProvider } from '../../../theme'
import { SavedOnDevice } from './SavedOnDevice'

expect.extend(toHaveNoViolations)
afterEach(cleanup)

const show = (action: React.ComponentProps<typeof SavedOnDevice>['action'] = { label: 'Sign in to keep them', onClick: () => {} }) => render(
  <MitumbaThemeProvider>
    <SavedOnDevice title="Saved on this device" note="These 3 pieces are saved on this device only." action={action}><ul><li>Straight-leg jeans</li></ul></SavedOnDevice>
  </MitumbaThemeProvider>,
)

describe('SavedOnDevice', () => {
  it('has the page heading, the note, the saved pieces and the action in that order', () => {
    const { container } = show()
    expect(screen.getByRole('heading', { level: 1, name: 'Saved on this device' })).toBeInTheDocument()
    expect(screen.getByText('These 3 pieces are saved on this device only.')).toBeInTheDocument()
    const text = container.textContent ?? ''
    expect(text.indexOf('Saved on this device')).toBeLessThan(text.indexOf('Straight-leg jeans'))
    expect(text.indexOf('Straight-leg jeans')).toBeLessThan(text.indexOf('Sign in to keep them'))
  })

  it('fires the action or links', () => {
    const onClick = vi.fn()
    const { unmount } = show({ label: 'Sign in to keep them', onClick })
    fireEvent.click(screen.getByRole('button', { name: 'Sign in to keep them' }))
    expect(onClick).toHaveBeenCalled()
    unmount()
    show({ label: 'Sign in to keep them', href: '/sign-in' })
    expect(screen.getByRole('link', { name: 'Sign in to keep them' })).toHaveAttribute('href', '/sign-in')
  })

  it('has no axe violations', async () => {
    const { container } = show()
    expect(await axe(container)).toHaveNoViolations()
  })
})
