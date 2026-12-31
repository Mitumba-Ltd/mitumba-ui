// @vitest-environment jsdom
/* eslint-disable react/jsx-props-no-spreading */
import '@testing-library/jest-dom/vitest'
import React from 'react'
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { axe, toHaveNoViolations } from 'jest-axe'
import { MitumbaThemeProvider } from '../../../theme'
import { ShopHeader, ShopSummaryCard } from '.'
import type { ShopHeaderProps, ShopSummaryCardProps } from '.'

expect.extend(toHaveNoViolations)
afterEach(cleanup)
const wrap = (node: React.ReactElement) => render(<MitumbaThemeProvider>{node}</MitumbaThemeProvider>)
const piece = (n: number) => ({ id: `p${n}`, imageUrl: `/p${n}.jpg`, title: `Piece ${n}`, priceLabel: `KSh ${n}00`, href: `/p/${n}` })

describe('ShopSummaryCard', () => {
  const props: ShopSummaryCardProps = { name: 'Wanjiru Vintage', href: '/shop/wv', ratingLabel: '4.9', reviewCountLabel: '212 reviews', replyTimeLabel: 'Replies in an hour', verified: true, verifiedLabel: 'Verified shop', followSlot: <button type="button">Follow</button>, pieces: [1, 2, 3, 4, 5].map(piece), seeAll: { label: 'See all pieces', href: '/shop/wv/items' } }
  it('links to the shop and shows the facts, the verified tick and the follow slot', () => {
    wrap(<ShopSummaryCard {...props} />)
    expect(screen.getByRole('link', { name: /Wanjiru Vintage/ })).toHaveAttribute('href', '/shop/wv')
    expect(screen.getByText('4.9 · 212 reviews · Replies in an hour')).toBeInTheDocument()
    expect(screen.getByRole('img', { name: 'Verified shop' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Follow' })).toBeInTheDocument()
  })
  it('keeps the follow button outside the link', () => {
    wrap(<ShopSummaryCard {...props} />)
    expect(screen.getByRole('link', { name: /Wanjiru Vintage/ })).not.toContainElement(screen.getByRole('button', { name: 'Follow' }))
  })
  it('shows at most four pieces, each a link, and the see all link', () => {
    wrap(<ShopSummaryCard {...props} />)
    const list = screen.getByRole('list')
    expect(within(list).getAllByRole('link')).toHaveLength(4)
    expect(screen.getByRole('link', { name: 'See all pieces' })).toHaveAttribute('href', '/shop/wv/items')
  })
  it('draws no strip without pieces', () => {
    wrap(<ShopSummaryCard name="Kilimani Closet" href="/s" />)
    expect(screen.queryByRole('list')).toBeNull()
  })
  it('has no axe violations', async () => {
    const { container } = wrap(<ShopSummaryCard {...props} />)
    expect(await axe(container)).toHaveNoViolations()
  })
})

describe('ShopHeader', () => {
  const props: ShopHeaderProps = {
    name: 'Wanjiru Vintage', coverUrl: '/c.jpg', verified: true, verifiedLabel: 'Verified shop', tagline: 'Curated vintage from Nairobi',
    numbers: [{ label: 'Items', value: '128' }, { label: 'Followers', value: '1.2k' }, { label: 'Rating', value: '4.9' }, { label: 'Replies', value: 'in an hour' }],
    followSlot: <button type="button">Follow</button>, messageAction: { label: 'Message', onClick: () => {} },
    tabs: [{ id: 'items', label: 'Items', href: '/s' }, { id: 'info', label: 'Info', href: '/s/about' }, { id: 'reviews', label: 'Reviews', href: '/s/reviews' }], activeTabId: 'items', tabsLabel: 'Shop sections',
  }
  it('shows the name as the h1, the numbers, the tagline and the verified chip', () => {
    wrap(<ShopHeader {...props} />)
    expect(screen.getByRole('heading', { level: 1, name: /Wanjiru Vintage/ })).toBeInTheDocument()
    expect(screen.getByText('128')).toBeInTheDocument()
    expect(screen.getByText('Items', { selector: 'dt' })).toBeInTheDocument()
    expect(screen.getByText('Curated vintage from Nairobi')).toBeInTheDocument()
    expect(screen.getByRole('img', { name: 'Verified shop' })).toBeInTheDocument()
  })
  it('has a 160 px cover, or a plain band without one', () => {
    wrap(<ShopHeader {...props} />)
    expect(getComputedStyle(screen.getByTestId('shop-cover')).height).toBe('160px')
    cleanup()
    wrap(<ShopHeader {...props} coverUrl={undefined} />)
    expect(getComputedStyle(screen.getByTestId('shop-cover')).backgroundImage).toBe('')
  })
  it('marks the active tab with aria-current', () => {
    wrap(<ShopHeader {...props} activeTabId="reviews" />)
    const nav = screen.getByRole('navigation', { name: 'Shop sections' })
    expect(within(nav).getByRole('link', { name: 'Reviews' })).toHaveAttribute('aria-current', 'page')
    expect(within(nav).getByRole('link', { name: 'Items' })).not.toHaveAttribute('aria-current')
  })
  it('calls the message action', () => {
    const onClick = vi.fn()
    wrap(<ShopHeader {...props} messageAction={{ label: 'Message', onClick }} />)
    fireEvent.click(screen.getByRole('button', { name: 'Message' }))
    expect(onClick).toHaveBeenCalled()
  })
  it('shows an away banner', () => {
    wrap(<ShopHeader {...props} away={{ label: 'The shop is away', until: 'until 14 January' }} />)
    expect(screen.getByRole('status')).toHaveTextContent('The shop is away until 14 January')
  })
  it('collapses to one bar with the tabs when scrolled', () => {
    wrap(<ShopHeader {...props} compact />)
    expect(screen.getByTestId('shop-header-compact')).toBeInTheDocument()
    expect(screen.queryByTestId('shop-cover')).toBeNull()
    expect(screen.getByRole('link', { name: 'Info' })).toBeInTheDocument()
  })
  it('has no axe violations', async () => {
    const { container } = wrap(<ShopHeader {...props} away={{ label: 'Away' }} />)
    expect(await axe(container)).toHaveNoViolations()
  })
})

describe('ShopHeader look="bar"', () => {
  const tabs = [{ id: 'items', label: 'Items', href: '/s/items' }, { id: 'about', label: 'About', href: '/s/about' }, { id: 'reviews', label: 'Reviews', href: '/s/reviews' }]
  const bar = <ShopHeader name="Wanjiru Vintage" numbers={[]} tabs={tabs} activeTabId="items" look="bar" followSlot={<button type="button">Follow</button>} />
  it('draws one thin bar: the name, the tabs with aria-current, and the follow slot; no cover', () => {
    wrap(bar)
    expect(screen.getByTestId('shop-header-bar')).toBeInTheDocument()
    expect(screen.queryByTestId('shop-cover')).toBeNull()
    expect(screen.getByRole('heading', { name: 'Wanjiru Vintage' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Items' })).toHaveAttribute('aria-current', 'page')
    expect(screen.getByRole('link', { name: 'About' })).toHaveAttribute('href', '/s/about')
    expect(screen.getByRole('button', { name: 'Follow' })).toBeInTheDocument()
  })
  it('has no axe violations', async () => {
    const { container } = wrap(bar)
    expect(await axe(container)).toHaveNoViolations()
  })
})
