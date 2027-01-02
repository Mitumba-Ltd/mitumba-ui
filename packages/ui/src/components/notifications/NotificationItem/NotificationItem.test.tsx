/* eslint-disable react/jsx-props-no-spreading, react/jsx-curly-brace-presence */
// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest'
import React from 'react'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { axe, toHaveNoViolations } from 'jest-axe'
import { MitumbaThemeProvider } from '../../../theme'
import { NotificationItem, relativeTime } from './NotificationItem'
import type { NotificationItemProps } from './NotificationItem.types'

expect.extend(toHaveNoViolations)

const NOW = new Date('2026-11-15T10:00:00Z')

function renderItem(props: Partial<NotificationItemProps> = {}) {
  const onNavigate = vi.fn()
  const merged: NotificationItemProps = { title: 'Your order is on its way', body: 'Shipped today.', createdAt: '2026-11-15T09:55:00Z', unread: true, now: NOW, onNavigate, ...props }
  const utils = render(
    <MitumbaThemeProvider>
      <NotificationItem title={merged.title} body={merged.body} createdAt={merged.createdAt} unread={merged.unread} category={merged.category} actions={merged.actions} link={merged.link} count={merged.count} onNavigate={merged.onNavigate} now={merged.now} />
    </MitumbaThemeProvider>,
  )
  return { ...utils, onNavigate, article: utils.container.querySelector<HTMLElement>('[data-unread]')! }
}

afterEach(cleanup)

describe('NotificationItem', () => {
  it('shows the title, body, relative time and an unread marker', () => {
    const { article } = renderItem()
    expect(screen.getByText('Your order is on its way')).toBeInTheDocument()
    expect(screen.getByText('Shipped today.')).toBeInTheDocument()
    expect(screen.getByText('5 min ago')).toHaveAttribute('datetime', '2026-11-15T09:55:00Z')
    expect(screen.getByRole('status', { name: 'Unread' })).toBeInTheDocument()
    expect(article).toHaveAttribute('data-unread', 'true')
  })

  it('has no unread marker once read, and is not a link without one', () => {
    const { article } = renderItem({ unread: false })
    expect(screen.queryByRole('status')).toBeNull()
    expect(article).toHaveAttribute('data-unread', 'false')
    expect(article).not.toHaveAttribute('role')
    expect(article).not.toHaveAttribute('tabindex')
    fireEvent.click(article)
  })

  it('navigates from the row on click and Enter', () => {
    const link = { route: '/orders/A1' }
    const { article, onNavigate } = renderItem({ link })
    expect(article).toHaveAttribute('role', 'link')
    expect(article).toHaveAttribute('tabindex', '0')
    fireEvent.click(article)
    fireEvent.keyDown(article, { key: 'Enter' })
    fireEvent.keyDown(article, { key: 'Space' })
    expect(onNavigate.mock.calls).toEqual([[link], [link]])
  })

  it('shows at most two actions, and an action does not also trigger the row', () => {
    const { article, onNavigate } = renderItem({
      link: { route: '/orders/A1' },
      actions: [
        { label: 'Track order', link: { route: '/orders/A1/track' } },
        { label: 'Get help', link: { url: 'https://help.mitumba.africa' } },
        { label: 'Ignored', link: { route: '/x' } },
      ],
    })
    expect(screen.queryByText('Ignored')).toBeNull()
    fireEvent.click(screen.getByRole('button', { name: 'Get help' }))
    fireEvent.keyDown(screen.getByRole('button', { name: 'Track order' }), { key: 'Enter' })
    expect(onNavigate.mock.calls).toEqual([[{ url: 'https://help.mitumba.africa' }]])
    expect(article).toBeInTheDocument()
  })

  it('shows a collapse count only above one', () => {
    renderItem({ count: 3 })
    expect(screen.getByText('×3')).toBeInTheDocument()
    cleanup()
    renderItem({ count: 1 })
    expect(screen.queryByText('×1')).toBeNull()
  })

  it('falls back to a bell for an unknown category, and works without onNavigate or now', () => {
    render(<MitumbaThemeProvider><NotificationItem title="T" body="B" createdAt={new Date().toISOString()} unread={false} category="mystery" link={{ route: '/x' }} actions={[{ label: 'Go', link: { route: '/y' } }]} /></MitumbaThemeProvider>)
    expect(screen.getByText('just now')).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Go' }))
    fireEvent.click(screen.getByRole('link', { name: 'T' }))
  })

  it('has no axe violations, as a link with actions and as a plain row', async () => {
    const linked = renderItem({ link: { route: '/orders/A1' }, count: 2, actions: [{ label: 'Track order', link: { route: '/t' } }] })
    expect(await axe(linked.container)).toHaveNoViolations()
    cleanup()
    const plain = renderItem({ unread: false })
    expect(await axe(plain.container)).toHaveNoViolations()
  })

  it.each(['account', 'orders', 'payments', 'messages', 'store', 'deals', 'announcements', 'operations'])('renders the %s category', (category) => {
    const { article } = renderItem({ category })
    expect(article.querySelector('svg')).not.toBeNull()
  })
})

describe('relativeTime', () => {
  it.each([
    ['2026-11-15T09:59:30Z', 'just now'],
    ['2026-11-15T09:15:00Z', '45 min ago'],
    ['2026-11-15T07:00:00Z', '3 h ago'],
    ['2026-11-13T10:00:00Z', '2 d ago'],
    ['not a date', ''],
  ])('labels %s as "%s"', (iso, label) => {
    expect(relativeTime(iso, NOW)).toBe(label)
  })

  it('shows the date for anything older than a week', () => {
    expect(relativeTime('2026-10-01T10:00:00Z', NOW)).toMatch(/1 Oct|Oct 1/)
  })
})

describe('NotificationItem feed and compact looks', () => {
  const show = (props: Partial<NotificationItemProps>) => {
    const onNavigate = vi.fn()
    const utils = render(<MitumbaThemeProvider><NotificationItem title="Your Rust wrap dress is ready to collect" body="Show code 4827." createdAt="2026-11-15T08:00:00Z" unread now={NOW} onNavigate={onNavigate} {...props} /></MitumbaThemeProvider>)
    return { ...utils, onNavigate }
  }
  afterEach(cleanup)
  it('draws pill actions, the first filled while unread, with the time label and an unread mark', async () => {
    const { container, onNavigate } = show({ look: 'feed', timeLabel: '2 h ago', lead: { initials: 'KC' }, actions: [{ label: 'Show the code', link: { route: '/orders/1' } }, { label: 'Confirm received', link: { route: '/orders/1/received' } }] })
    expect(screen.getAllByText('2 h ago').length).toBeGreaterThan(0)
    expect(screen.getAllByRole('img', { name: 'Unread' }).length).toBeGreaterThan(0)
    expect(screen.getByText('KC')).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Confirm received' }))
    expect(onNavigate).toHaveBeenCalledWith({ route: '/orders/1/received' })
    expect(await axe(container)).toHaveNoViolations()
  })
  it('the compact row shows the first action as a link-style button and the row link', () => {
    const { onNavigate } = show({ look: 'compact', unread: false, timeLabel: 'Yesterday', link: { route: '/saved' }, actions: [{ label: 'View', link: { route: '/p/1' } }] })
    fireEvent.click(screen.getByRole('button', { name: 'View' }))
    expect(onNavigate).toHaveBeenLastCalledWith({ route: '/p/1' })
    fireEvent.click(screen.getByRole('link', { name: 'Your Rust wrap dress is ready to collect' }))
    expect(onNavigate).toHaveBeenLastCalledWith({ route: '/saved' })
    expect(screen.queryByText('Show code 4827.')).toBeNull()
  })

  describe('look="panel" leads', () => {
    const panel = (props: Partial<NotificationItemProps> = {}) => render(
      <MitumbaThemeProvider>
        <NotificationItem look="panel" title="Your order is on its way" body="Shipped today." createdAt="2026-11-15T09:55:00Z" unread now={NOW} {...props} />
      </MitumbaThemeProvider>,
    )

    it('draws a round photo with empty alt and no category icon when lead.imageUrl is set', () => {
      const { container } = panel({ category: 'orders', lead: { imageUrl: 'https://example.com/a.png' } })
      const img = container.querySelector('img')
      expect(img).toHaveAttribute('alt', '')
      expect(img).toHaveAttribute('src', 'https://example.com/a.png')
      expect(container.textContent).not.toContain('receipt_long')
    })

    it('draws initials (14 px, 700) or a named icon, and the category icon without a lead', () => {
      const { container, unmount } = panel({ lead: { initials: 'AT' } })
      const initials = screen.getByText('AT')
      expect(getComputedStyle(initials).fontSize).toBe('14px')
      expect(getComputedStyle(initials).fontWeight).toBe('700')
      unmount()
      const named = panel({ lead: { icon: 'rate_review' } })
      expect(named.container.textContent).toContain('rate_review')
      named.unmount()
      const plain = panel({ category: 'orders' })
      expect(plain.container.textContent).toContain('receipt_long')
      expect(container).toBeTruthy()
    })

    it('shows timeLabel in place of the relative time, and has no axe violations', async () => {
      const { container } = panel({ timeLabel: 'Yesterday', lead: { imageUrl: 'https://example.com/a.png' } })
      expect(screen.getByText('Yesterday')).toBeInTheDocument()
      expect(screen.queryByText('5 min ago')).toBeNull()
      expect(await axe(container)).toHaveNoViolations()
    })
  })
})
