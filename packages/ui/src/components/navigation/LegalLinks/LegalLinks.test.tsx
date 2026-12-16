// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest'
import React from 'react'
import { cleanup, render, screen, within } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { axe, toHaveNoViolations } from 'jest-axe'
import { MitumbaThemeProvider } from '../../../theme'
import { LegalLinks, AgreeLine } from './LegalLinks'

expect.extend(toHaveNoViolations)
afterEach(() => cleanup())

const LINKS = [
  { label: 'Terms', href: '/terms' },
  { label: 'Privacy', href: '/privacy' },
  { label: 'Help', href: '/help' },
]

const wrap = (ui: React.ReactElement) => render(<MitumbaThemeProvider>{ui}</MitumbaThemeProvider>)

describe('LegalLinks', () => {
  it('renders a nav named by aria-label', () => {
    wrap(<LegalLinks links={LINKS} aria-label="Legal" />)
    expect(screen.getByRole('navigation', { name: 'Legal' })).toBeInTheDocument()
  })

  it('renders exactly the links given, in order, as plain anchors', () => {
    wrap(<LegalLinks links={LINKS} aria-label="Legal" />)
    const links = within(screen.getByRole('navigation')).getAllByRole('link')
    expect(links.map((l) => l.textContent)).toEqual(['Terms', 'Privacy', 'Help'])
    expect(links.map((l) => l.getAttribute('href'))).toEqual(['/terms', '/privacy', '/help'])
    links.forEach((l) => expect(l).not.toHaveAttribute('target'))
    expect(screen.queryByRole('link', { name: /cookies/i })).not.toBeInTheDocument()
  })

  it('reaches every link with Tab', () => {
    wrap(<LegalLinks links={LINKS} aria-label="Legal" />)
    screen.getAllByRole('link').forEach((link) => {
      link.focus()
      expect(link).toHaveFocus()
    })
  })

  it('uses textSecondary by default and white on green', () => {
    const { unmount } = wrap(<LegalLinks links={LINKS} aria-label="Legal" />)
    expect(getComputedStyle(screen.getByRole('link', { name: 'Terms' })).color).toBe('rgb(107, 107, 101)')
    unmount()
    wrap(<LegalLinks links={LINKS} aria-label="Legal" tone="onGreen" />)
    expect(getComputedStyle(screen.getByRole('link', { name: 'Terms' })).color).toBe('rgb(255, 255, 255)')
  })

  it('has no axe violations', async () => {
    const { container } = wrap(<LegalLinks links={LINKS} aria-label="Legal" />)
    expect(await axe(container)).toHaveNoViolations()
  })
})

describe('AgreeLine', () => {
  const segments = ['By creating an account you agree to the ', { label: 'Terms', href: '/terms' }, ' and the ', { label: 'Privacy Policy', href: '/privacy' }, '.']

  it('renders the sentence as one paragraph with inline links and no checkbox', () => {
    const { container } = wrap(<AgreeLine segments={segments} />)
    const p = container.querySelector('p')
    expect(p).toHaveTextContent('By creating an account you agree to the Terms and the Privacy Policy.')
    expect(screen.getByRole('link', { name: 'Terms' })).toHaveAttribute('href', '/terms')
    expect(screen.getByRole('link', { name: 'Privacy Policy' })).toHaveAttribute('href', '/privacy')
    expect(screen.queryByRole('checkbox')).not.toBeInTheDocument()
  })

  it('draws links in textPrimary at weight 700', () => {
    wrap(<AgreeLine segments={segments} />)
    const style = getComputedStyle(screen.getByRole('link', { name: 'Terms' }))
    expect(style.color).toBe('rgb(26, 26, 24)')
    expect(style.fontWeight).toBe('700')
  })

  it('has no axe violations', async () => {
    const { container } = wrap(<AgreeLine segments={segments} />)
    expect(await axe(container)).toHaveNoViolations()
  })
})
