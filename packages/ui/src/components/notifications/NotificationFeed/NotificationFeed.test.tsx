// @vitest-environment jsdom
/* eslint-disable react/jsx-props-no-spreading */
import '@testing-library/jest-dom/vitest'
import React from 'react'
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { axe, toHaveNoViolations } from 'jest-axe'
import { MitumbaThemeProvider } from '../../../theme'
import { NotificationItem } from '../NotificationItem'
import { NotificationGroup, NotificationQuickToggles } from '.'

expect.extend(toHaveNoViolations)
afterEach(cleanup)
const wrap = (node: React.ReactElement) => render(<MitumbaThemeProvider>{node}</MitumbaThemeProvider>)
const row = (extra = {}) => <NotificationItem title="Your order shipped" body="Wanjiru Vintage sent it." createdAt="2027-01-02T08:00:00Z" now={new Date('2027-01-02T08:30:00Z')} unread {...extra} />

describe('NotificationItem, feed rows', () => {
  it('marks a needs-you row in text and not by colour alone', () => {
    wrap(row({ emphasis: 'needs-you', needsYouLabel: 'Needs you' }))
    expect(screen.getByTestId('needs-you')).toHaveTextContent('Needs you')
    expect(screen.getByRole('status', { name: 'Unread' })).toBeInTheDocument()
  })
  it('has no needs-you mark on a normal row', () => {
    wrap(row({ needsYouLabel: 'Needs you' }))
    expect(screen.queryByTestId('needs-you')).toBeNull()
  })
  it('opens a menu and reports the chosen item, without following the row link', () => {
    const onMenuSelect = vi.fn(); const onNavigate = vi.fn()
    wrap(row({ menu: [{ id: 'read', label: 'Mark as read' }, { id: 'delete', label: 'Delete' }], onMenuSelect, link: { route: '/orders/1' }, onNavigate }))
    const button = screen.getByRole('button', { name: 'More: Your order shipped' })
    expect(button).toHaveAttribute('aria-haspopup', 'menu')
    fireEvent.click(button)
    fireEvent.click(screen.getByRole('menuitem', { name: 'Delete' }))
    expect(onMenuSelect).toHaveBeenCalledWith('delete')
    expect(onNavigate).not.toHaveBeenCalled()
  })
  it('keeps today\'s row without the new props', () => {
    wrap(row())
    expect(screen.queryByRole('button', { name: /More/ })).toBeNull()
  })
  it('has no axe violations with a menu and needs-you', async () => {
    const { container } = wrap(row({ emphasis: 'needs-you', needsYouLabel: 'Needs you', menu: [{ id: 'read', label: 'Mark as read' }], actions: [{ label: 'Open', link: { route: '/o' } }] }))
    expect(await axe(container)).toHaveNoViolations()
  })
})

describe('NotificationGroup', () => {
  it('is a section with a heading and a count', () => {
    wrap(<NotificationGroup title="Needs you" count={2}>{row()}{row({ title: 'Another' })}</NotificationGroup>)
    const group = screen.getByRole('region', { name: /Needs you/ })
    expect(within(group).getByRole('heading', { level: 2 })).toHaveTextContent('Needs you2')
    expect(within(group).getAllByRole('article')).toHaveLength(2)
  })
  it('renders nothing without children', () => {
    const { container } = wrap(<NotificationGroup title="Earlier">{[]}</NotificationGroup>)
    expect(container).toBeEmptyDOMElement()
  })
})

describe('NotificationQuickToggles', () => {
  const labels = { title: 'Quick settings', allSettings: 'All notification settings' }
  const toggles = [{ id: 'orders', label: 'Order updates', checked: true }, { id: 'deals', label: 'Deals', checked: false }]
  it('opens a dialog of switches that report changes, with a link to every setting', () => {
    const onChange = vi.fn()
    wrap(<NotificationQuickToggles toggles={toggles} onChange={onChange} settingsHref="/settings/notifications" labels={labels} />)
    fireEvent.click(screen.getByRole('button', { name: 'Quick settings' }))
    const dialog = screen.getByRole('dialog', { name: 'Quick settings' })
    expect(within(dialog).getByRole('switch', { name: 'Order updates' })).toBeChecked()
    fireEvent.click(within(dialog).getByRole('switch', { name: 'Deals' }))
    expect(onChange).toHaveBeenCalledWith('deals', true)
    expect(within(dialog).getByRole('link', { name: 'All notification settings' })).toHaveAttribute('href', '/settings/notifications')
  })
  it('has no axe violations open', async () => {
    wrap(<NotificationQuickToggles toggles={toggles} onChange={() => {}} settingsHref="/s" labels={labels} />)
    fireEvent.click(screen.getByRole('button', { name: 'Quick settings' }))
    expect(await axe(screen.getByRole('dialog'))).toHaveNoViolations()
  })
})
