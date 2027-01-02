// @vitest-environment jsdom
/* eslint-disable react/jsx-props-no-spreading */
import '@testing-library/jest-dom/vitest'
import React from 'react'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { axe, toHaveNoViolations } from 'jest-axe'
import { MitumbaThemeProvider } from '../../../theme'
import { StepLayout, StepOption, StepStatusRow } from '.'
import type { StepLayoutProps } from '.'

expect.extend(toHaveNoViolations)
afterEach(cleanup)

const base: StepLayoutProps = {
  stepKey: 'a',
  aside: { eyebrow: 'Security', headline: 'Almost there', points: ['One minute'], icon: <span>i</span> },
  account: { name: 'Amina', email: 'a@example.com', role: 'Owner' },
  onSignOut: () => {},
  title: 'Pick a method',
  subtitle: 'Choose one',
}
const show = (extra: Partial<StepLayoutProps> = {}) => render(<MitumbaThemeProvider><StepLayout {...base} {...extra}>body</StepLayout></MitumbaThemeProvider>)

describe('StepLayout', () => {
  it('draws the title as an h1 by default and as the given level', () => {
    const { unmount } = show()
    expect(screen.getByRole('heading', { level: 1, name: 'Pick a method' })).toBeInTheDocument()
    unmount()
    show({ titleLevel: 2 })
    expect(screen.getByRole('heading', { level: 2, name: 'Pick a method' })).toBeInTheDocument()
  })

  it('shows Step n of N only with a stage', () => {
    const { unmount } = show()
    expect(screen.queryByText(/Step \d of/)).not.toBeInTheDocument()
    unmount()
    show({ stage: { step: 2, total: 3 } })
    expect(screen.getByText('Step 2 of 3')).toBeInTheDocument()
  })

  it('moves focus to the heading when stepKey changes, not on the first render', () => {
    const { rerender } = render(<MitumbaThemeProvider><StepLayout {...base}>body</StepLayout></MitumbaThemeProvider>)
    const heading = screen.getByRole('heading', { level: 1 })
    expect(heading.parentElement).not.toHaveFocus()
    rerender(<MitumbaThemeProvider><StepLayout {...base} stepKey="b" title="Next">body</StepLayout></MitumbaThemeProvider>)
    expect(screen.getByRole('heading', { level: 1, name: 'Next' }).parentElement).toHaveFocus()
  })

  it('signs out from the account menu', () => {
    const onSignOut = vi.fn()
    show({ onSignOut })
    fireEvent.click(screen.getByRole('button', { name: 'Account menu' }))
    fireEvent.click(screen.getByRole('menuitem', { name: 'Sign out' }))
    expect(onSignOut).toHaveBeenCalledTimes(1)
  })

  it('draws the footer buttons and calls them', () => {
    const primary = vi.fn()
    const secondary = vi.fn()
    show({ primary: { label: 'Continue', onClick: primary }, secondary: { label: 'Back', onClick: secondary } })
    fireEvent.click(screen.getByRole('button', { name: 'Continue' }))
    fireEvent.click(screen.getByRole('button', { name: 'Back' }))
    expect(primary).toHaveBeenCalledTimes(1)
    expect(secondary).toHaveBeenCalledTimes(1)
  })

  it('has no axe violations', async () => {
    const { container } = show({ primary: { label: 'Continue', onClick: () => {} } })
    expect(await axe(container)).toHaveNoViolations()
  })
})

describe('StepOption', () => {
  it('has radio semantics and selects on click', () => {
    const onSelect = vi.fn()
    render(<MitumbaThemeProvider><div role="radiogroup" aria-label="Method"><StepOption selected onSelect={onSelect} icon={<i />} title="App" detail="Codes" badge="Best" /><StepOption selected={false} onSelect={onSelect} icon={<i />} title="Text" detail="SMS" /></div></MitumbaThemeProvider>)
    const [app, text] = screen.getAllByRole('radio')
    expect(app).toHaveAttribute('aria-checked', 'true')
    expect(text).toHaveAttribute('aria-checked', 'false')
    fireEvent.click(text)
    expect(onSelect).toHaveBeenCalledTimes(1)
    expect(screen.getByText('Best')).toBeInTheDocument()
  })

  it('does not select when disabled and gives the reason', () => {
    const onSelect = vi.fn()
    render(<MitumbaThemeProvider><StepOption selected={false} onSelect={onSelect} icon={<i />} title="Key" detail="USB" disabled disabledReason="Not on this device" /></MitumbaThemeProvider>)
    const radio = screen.getByRole('radio')
    fireEvent.click(radio)
    expect(onSelect).not.toHaveBeenCalled()
    expect(radio).toHaveAttribute('aria-disabled', 'true')
    expect(radio).toHaveAccessibleDescription('Not on this device')
  })
})

describe('StepStatusRow', () => {
  it('draws the label, detail, tone and trailing element', () => {
    render(<MitumbaThemeProvider><StepStatusRow tone="done" icon={<i />} label="Email" detail="a@example.com" trailing={<button type="button">Edit</button>} /></MitumbaThemeProvider>)
    expect(screen.getByText('Email')).toBeInTheDocument()
    expect(screen.getByText('a@example.com')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Edit' })).toBeInTheDocument()
    expect(screen.getByText('Email').closest('[data-tone]')).toHaveAttribute('data-tone', 'done')
  })
})
