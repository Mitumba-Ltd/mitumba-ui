/* eslint-disable react/jsx-props-no-spreading */
// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest'
import { cleanup, render, screen, fireEvent } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import React from 'react'
import { axe, toHaveNoViolations } from 'jest-axe'
import { createTheme, ThemeProvider } from '@mui/material/styles'
import { MitumbaThemeProvider, mitumbaTheme } from '../../../theme'
import { ProfileNavList } from './ProfileNavList'

expect.extend(toHaveNoViolations)

const HOST_FONT = '"Comic Sans MS", cursive'

afterEach(cleanup)

const items = [
  { label: 'My Orders', icon: <span>📦</span>, onClick: vi.fn() },
  { label: 'Settings', icon: <span>⚙️</span>, onClick: vi.fn() },
]

describe('ProfileNavList', () => {
  it('renders all items', () => {
    render(<MitumbaThemeProvider><ProfileNavList items={items} /></MitumbaThemeProvider>)
    expect(screen.getByText('My Orders')).toBeInTheDocument()
    expect(screen.getByText('Settings')).toBeInTheDocument()
  })

  it('wraps items in a labelled nav and a list', () => {
    render(<MitumbaThemeProvider><ProfileNavList items={items} ariaLabel="Account" /></MitumbaThemeProvider>)
    expect(screen.getByRole('navigation', { name: 'Account' })).toBeInTheDocument()
    expect(screen.getByRole('list')).toBeInTheDocument()
    expect(screen.getAllByRole('listitem')).toHaveLength(2)
  })

  it('calls onClick when a button item is clicked', () => {
    render(<MitumbaThemeProvider><ProfileNavList items={items} /></MitumbaThemeProvider>)
    fireEvent.click(screen.getByRole('button', { name: /My Orders/ }))
    expect(items[0].onClick).toHaveBeenCalled()
  })

  it('renders link items with aria-current on the active row', () => {
    render(
      <MitumbaThemeProvider>
        <ProfileNavList
          items={[
            { label: 'Orders', icon: <span>📦</span>, href: '/orders', active: true },
            { label: 'Settings', icon: <span>⚙️</span>, href: '/settings' },
          ]}
        />
      </MitumbaThemeProvider>,
    )
    const orders = screen.getByRole('link', { name: /Orders/ })
    expect(orders).toHaveAttribute('href', '/orders')
    expect(orders).toHaveAttribute('aria-current', 'page')
    expect(screen.getByRole('link', { name: /Settings/ })).not.toHaveAttribute('aria-current')
  })

  it('renders rows as native, keyboard-operable buttons', () => {
    const onClick = vi.fn()
    render(
      <MitumbaThemeProvider>
        <ProfileNavList items={[{ label: 'Orders', icon: <span>📦</span>, onClick }]} />
      </MitumbaThemeProvider>,
    )
    const button = screen.getByRole('button', { name: /Orders/ })
    expect(button.tagName).toBe('BUTTON')
    button.focus()
    expect(button).toHaveFocus()
    fireEvent.click(button)
    expect(onClick).toHaveBeenCalledTimes(1)
  })

  it('renders badge when provided', () => {
    const withBadge = [{ label: 'Orders', icon: <span>📦</span>, onClick: vi.fn(), badge: 3 }]
    render(<MitumbaThemeProvider><ProfileNavList items={withBadge} /></MitumbaThemeProvider>)
    expect(screen.getByText('3')).toBeInTheDocument()
  })

  it('inherits the host theme typography.fontFamily on labels (no inline override)', () => {
    const hostTheme = createTheme(mitumbaTheme, { typography: { fontFamily: HOST_FONT } })
    render(
      <ThemeProvider theme={hostTheme}>
        <ProfileNavList items={items} />
      </ThemeProvider>,
    )
    expect(screen.getByText('My Orders').style.fontFamily).toBe('')
  })

  it('has no axe violations with links, badges, and active state', async () => {
    const { container } = render(
      <MitumbaThemeProvider>
        <ProfileNavList
          items={[
            { label: 'Orders', icon: <span>📦</span>, href: '/orders', active: true, badge: 3 },
            { label: 'Settings', icon: <span>⚙️</span>, onClick: vi.fn() },
          ]}
        />
      </MitumbaThemeProvider>,
    )
    const results = await axe(container)
    expect(results).toHaveNoViolations()
  })
})

describe('ProfileNavList grouped look', () => {
  const groups = [
    { label: 'Your shop', items: [{ label: 'Reviews', icon: <span />, href: '/reviews', badge: 2, badgeLabel: '2 to answer' }, { label: 'Team', icon: <span />, href: '/team' }] },
    { label: 'Settings', items: [{ label: 'Close the shop', icon: <span />, href: '/close', tone: 'danger' as const, badge: 3 }] },
  ]
  const view = (props: Partial<React.ComponentProps<typeof ProfileNavList>> = {}) => render(
    <MitumbaThemeProvider>
      <ProfileNavList items={[]} groups={groups} {...props} />
    </MitumbaThemeProvider>,
  )

  it('draws each group as a nav named by its eyebrow', () => {
    view()
    expect(screen.getByRole('navigation', { name: 'Your shop' })).toBeInTheDocument()
    expect(screen.getByRole('navigation', { name: 'Settings' })).toBeInTheDocument()
  })

  it('puts the badge words in the row name', () => {
    view()
    expect(screen.getByRole('link', { name: 'Reviews 2 to answer' })).toHaveAttribute('href', '/reviews')
  })

  it('draws no badge on a danger row and names it by its label', () => {
    view()
    expect(screen.getByRole('link', { name: 'Close the shop' })).toBeInTheDocument()
  })

  it('ignores items when groups are given', () => {
    view({ items: [{ label: 'Ignored', icon: <span />, href: '/x' }] })
    expect(screen.queryByText('Ignored')).toBeNull()
  })

  it('keeps the ungrouped list unchanged without groups', () => {
    render(<MitumbaThemeProvider><ProfileNavList items={[{ label: 'Orders', icon: <span />, href: '/o', badge: 2 }]} /></MitumbaThemeProvider>)
    expect(screen.getByRole('navigation', { name: 'Account' })).toBeInTheDocument()
    expect(screen.getByLabelText('2 unread')).toBeInTheDocument()
  })

  it('has no axe violations', async () => {
    const { container } = view()
    expect(await axe(container)).toHaveNoViolations()
  })

  it('settings look: grouped rows show the description, a badge and a chevron, in a named nav per group', async () => {
    const navGroups = [
      { label: 'Buying', items: [{ label: 'Orders', description: '1 on its way', icon: <span>o</span>, href: '/orders', badge: 1 }] },
      { label: 'Your account', items: [{ label: 'Profile', description: 'Name, photo, phone and region', icon: <span>p</span>, href: '/profile' }] },
    ]
    const { container } = render(<MitumbaThemeProvider><ProfileNavList items={[]} groups={navGroups} appearance="settings" /></MitumbaThemeProvider>)
    expect(screen.getByRole('navigation', { name: 'Buying' })).toBeInTheDocument()
    expect(screen.getByText('1 on its way')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /Profile/ })).toHaveAttribute('href', '/profile')
    expect(container.querySelectorAll('li')).toHaveLength(2)
    expect(await axe(container)).toHaveNoViolations()
  })

  it('settings look without groups is one card of rows', () => {
    render(<MitumbaThemeProvider><ProfileNavList items={[{ label: 'Orders', description: 'Track', icon: <span>o</span>, href: '/orders' }]} appearance="settings" ariaLabel="Settings" /></MitumbaThemeProvider>)
    expect(screen.getByRole('navigation', { name: 'Settings' })).toBeInTheDocument()
    expect(screen.getByText('Track')).toBeInTheDocument()
  })

  it('settings look: an item with an action is a row with one button, not a link', () => {
    const onAction = vi.fn()
    const { container } = render(<MitumbaThemeProvider><ProfileNavList appearance="settings" ariaLabel="Your data" items={[{ label: 'Download my data', description: 'Ready in a day.', icon: <span>d</span>, href: '/ignored', action: { label: 'Request', onAction } }]} /></MitumbaThemeProvider>)
    expect(container.querySelector('a')).toBeNull()
    fireEvent.click(screen.getByRole('button', { name: 'Request: Download my data' }))
    expect(onAction).toHaveBeenCalledTimes(1)
  })
})
