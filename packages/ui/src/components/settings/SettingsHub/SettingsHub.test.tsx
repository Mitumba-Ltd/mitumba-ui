// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest'
import React from 'react'
import { cleanup, render, screen, within } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { axe, toHaveNoViolations } from 'jest-axe'
import { MitumbaThemeProvider } from '../../../theme'
import { SettingsHub } from '.'

expect.extend(toHaveNoViolations)
afterEach(cleanup)
const groups = [
  { id: 'buying', title: 'Buying', cards: [{ id: 'addr', title: 'Addresses', summary: '2 addresses', icon: 'home', href: '/settings/addresses' }, { id: 'pay', title: 'Pay with', summary: 'M-Pesa', icon: 'payments', href: '/settings/payments', badge: 'Add a phone' }] },
  { id: 'account', title: 'Your account', cards: [{ id: 'help', title: 'Help centre', icon: 'help', href: 'https://help.example.com', external: true }] },
]
const show = () => render(<MitumbaThemeProvider><SettingsHub groups={groups} externalLabel="Opens in a new tab" /></MitumbaThemeProvider>)

describe('SettingsHub', () => {
  it('has a headed section per group and one link per card with its title, summary and badge in the name', () => {
    show()
    expect(screen.getByRole('region', { name: 'Buying' })).toBeInTheDocument()
    const link = screen.getByRole('link', { name: /Addresses.*2 addresses/ })
    expect(link).toHaveAttribute('href', '/settings/addresses')
    expect(screen.getByRole('link', { name: /Pay with.*M-Pesa.*Add a phone/ })).toBeInTheDocument()
    expect(within(screen.getByRole('region', { name: 'Buying' })).getAllByRole('link')).toHaveLength(2)
  })
  it('marks an external card and opens it safely', () => {
    show()
    const link = screen.getByRole('link', { name: /Help centre/ })
    expect(link).toHaveAttribute('target', '_blank')
    expect(link).toHaveAttribute('rel', 'noopener noreferrer')
    expect(link).toHaveTextContent('Opens in a new tab')
  })
  it('has no axe violations', async () => {
    const { container } = show()
    expect(await axe(container)).toHaveNoViolations()
  })

  it('marketplace look: a group without a title has no heading and its cards are still one link each', () => {
    render(<MitumbaThemeProvider><SettingsHub appearance="marketplace" groups={[{ id: 'all', cards: [{ id: 'p', title: 'Profile', summary: 'Name and photo', icon: 'person', href: '/settings/profile' }] }]} /></MitumbaThemeProvider>)
    expect(screen.queryByRole('heading')).toBeNull()
    expect(screen.getByRole('link', { name: /Profile/ })).toHaveAttribute('href', '/settings/profile')
    expect(screen.getByRole('region', { name: 'Settings' })).toBeInTheDocument()
  })
})
