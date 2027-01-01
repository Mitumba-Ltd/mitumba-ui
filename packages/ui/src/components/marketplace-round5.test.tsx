// @vitest-environment jsdom
/* eslint-disable react/jsx-props-no-spreading */
import '@testing-library/jest-dom/vitest'
import React from 'react'
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { axe, toHaveNoViolations } from 'jest-axe'
import { tokens } from '@mitumba/tokens'
import { MitumbaThemeProvider } from '../theme'
import { FactList } from './data/FactList'
import { StatusChip } from './data/StatusChip'
import { QuoteColumns } from './commerce/QuoteCard'
import { ShareLinkBox } from './layout/ShareLinkBox'
import { ProfileNavList } from './layout/ProfileNavList'
import { DestructiveConfirmDialog } from './feedback/DestructiveConfirmDialog'
import { BaleCard } from './wholesale/Bale'
import { SegmentedTabs } from './navigation/SegmentedTabs'
import { ChatThreadV2 } from './messaging/ChatThreadV2'
import { NotificationItem } from './notifications/NotificationItem'
import { AccountMenuPanel, NotificationsPanel, SavedPanel, SearchPanel } from './shell/HeaderPanels'

expect.extend(toHaveNoViolations)
afterEach(cleanup)
const wrap = (node: React.ReactNode) => render(<MitumbaThemeProvider>{node}</MitumbaThemeProvider>)

describe('ui-request: account-data-verify', () => {
  it('FactList tiles: the value over its label in a two-column list', async () => {
    const { container } = wrap(<FactList look="tiles" aria-label="Shop facts" items={[{ icon: 'location_on', label: 'Based in', value: 'Nairobi' }, { icon: 'schedule', label: 'Replies in', value: 'About an hour' }]} />)
    const list = container.querySelector('dl[aria-label="Shop facts"]') as HTMLElement
    expect(getComputedStyle(list).gridTemplateColumns).toContain('repeat(2')
    expect(screen.getByText('Nairobi').tagName).toBe('DD')
    expect(screen.getByText('Based in').closest('dt')).toBeInTheDocument()
    expect(await axe(container)).toHaveNoViolations()
  })

  it('inline delete page: two lists side by side, a neutral keep button and a confirm that waits for the phrase', () => {
    const onConfirm = vi.fn(async () => {})
    const onClose = vi.fn()
    wrap(
      <DestructiveConfirmDialog look="inline" open onClose={onClose} title="Delete your account" description="This cannot be undone." confirmPhrase="DELETE" confirmLabel="Delete my account" dismissLabel="Keep my account" onConfirm={onConfirm}>
        <FactList look="icons" title="We remove" items={[{ icon: 'delete', label: 'Your profile', tone: 'error' }]} />
        <FactList look="icons" title="We keep" items={[{ icon: 'lock', label: 'Past orders' }]} />
      </DestructiveConfirmDialog>,
    )
    const confirm = screen.getByRole('button', { name: 'Delete my account' })
    expect(confirm).toBeDisabled()
    fireEvent.change(screen.getByLabelText('Type DELETE to confirm'), { target: { value: 'DELETE' } })
    expect(confirm).toBeEnabled()
    fireEvent.click(screen.getByRole('button', { name: 'Keep my account' }))
    expect(onClose).toHaveBeenCalled()
    expect(getComputedStyle(screen.getByRole('button', { name: 'Keep my account' })).backgroundColor).not.toBe('transparent')
  })

  it('ProfileNavList data: action rows and a danger row whose label keeps the text colour', () => {
    const onAction = vi.fn()
    wrap(
      <>
        <ProfileNavList appearance="data" ariaLabel="Your data" items={[{ label: 'Download my data', description: 'Ready in a day.', icon: <span />, action: { label: 'Request', onAction } }]} />
        <ProfileNavList appearance="data" ariaLabel="Delete" items={[{ label: 'Delete my account', icon: <span />, tone: 'danger', href: '/settings/delete-account' }]} />
      </>,
    )
    fireEvent.click(screen.getByRole('button', { name: 'Request: Download my data' }))
    expect(onAction).toHaveBeenCalled()
    expect(screen.getByRole('link', { name: /Delete my account/ })).toHaveAttribute('href', '/settings/delete-account')
  })
})

describe('ui-request: wholesale-quotes-verify', () => {
  it('QuoteColumns table: Choose and Ask under each column, a solid Cheapest tag', async () => {
    const choose = vi.fn(); const ask = vi.fn()
    const { container } = wrap(<QuoteColumns label="Quotes" look="table" table={{ rowLabels: ['A bale'], columns: [{ id: 'g', initial: 'G', name: 'Gikomba', highlight: true, tag: <StatusChip label="Cheapest" tone="solid" dot={false} />, cells: ['KSh 84,000'], choose: { label: 'Choose', onClick: choose }, ask: { label: 'Ask', onClick: ask } }] }} />)
    fireEvent.click(screen.getByRole('button', { name: 'Choose' }))
    fireEvent.click(screen.getByRole('button', { name: 'Ask' }))
    expect(choose).toHaveBeenCalled(); expect(ask).toHaveBeenCalled()
    expect(getComputedStyle(screen.getByText('Cheapest')).color).toBe('rgb(255, 255, 255)')
    expect(await axe(container)).toHaveNoViolations()
  })

  it('ChatThreadV2 marketplace: header with tick and status, quick replies, a round send button', () => {
    const onQuickReply = vi.fn()
    const me = { kind: 'user' as const, id: 'u', displayName: 'Me' }
    const w = { kind: 'store' as const, id: 'w', displayName: 'Kisumu Denim House' }
    wrap(
      <ChatThreadV2 look="marketplace" conversationId="c" threadConversationId="c" threadId="t" subject={{ kind: 'general' }} actingAs={me} counterparty={w} counterpartyVerified counterpartyStatus="Private thread"
        timeline={[{ kind: 'message', message: { id: 'm', threadId: 't', author: me, direction: 'outgoing', body: 'Hi', createdAt: '10:12' } }]}
        draft="" onDraftChange={() => {}} onSend={() => {}} quickReplies={[{ id: 'a', label: 'Is it still available?' }]} onQuickReply={onQuickReply}
      />,
    )
    expect(screen.getByRole('heading', { name: /Kisumu Denim House/ })).toBeInTheDocument()
    expect(screen.getByRole('img', { name: 'Verified' })).toBeInTheDocument()
    expect(screen.getByText('Private thread')).toBeInTheDocument()
    fireEvent.click(within(screen.getByRole('group', { name: 'Quick replies' })).getByRole('button', { name: 'Is it still available?' }))
    expect(onQuickReply).toHaveBeenCalledWith('a')
    expect(screen.getByPlaceholderText('Write to Kisumu Denim House')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Send message' })).toBeDisabled()
  })
})

describe('ui-request: share-link-box (field look)', () => {
  it('Copy sits inside the field; the primary pill and Share sit under it', async () => {
    const writeText = vi.fn(async () => {})
    Object.defineProperty(navigator, 'clipboard', { value: { writeText }, configurable: true })
    const onWhatsApp = vi.fn(); const onShare = vi.fn()
    wrap(<ShareLinkBox look="field" label="Your link" url="app.example/i/amina" copyLabel="Copy" shareLabel="Share" copiedAnnouncement="Link copied" onShare={onShare} primaryAction={{ label: 'Share on WhatsApp', onClick: onWhatsApp }} />)
    fireEvent.click(screen.getByRole('button', { name: 'Copy' }))
    expect(writeText).toHaveBeenCalledWith('app.example/i/amina')
    fireEvent.click(screen.getByRole('button', { name: /Share on WhatsApp/ }))
    fireEvent.click(screen.getByRole('button', { name: /^(ios_share)?Share$/ }))
    expect(onWhatsApp).toHaveBeenCalled(); expect(onShare).toHaveBeenCalled()
    expect(screen.getByText('app.example/i/amina').parentElement).toContainElement(screen.getByRole('button', { name: 'Copy' }))
  })
})

describe('ui-request: bale-card (wholesaler page)', () => {
  it('draws no grade chip and no wholesaler line when they are left out', () => {
    wrap(<BaleCard appearance="marketplace" compact imageHeight={130} title="Shirts, 50 kg" priceLabel="KSh 47,500" priceUnit="a bale" href="/b/1" />)
    expect(screen.getByRole('link', { name: 'Shirts, 50 kg' })).toBeInTheDocument()
    expect(screen.queryByText(/Grade/)).toBeNull()
    expect(screen.queryByRole('img', { name: 'Verified' })).toBeNull()
  })
  it('SegmentedTabs pill: a small sort switch', () => {
    const onChange = vi.fn()
    wrap(<SegmentedTabs label="Sort" appearance="pill" value="newest" onChange={onChange} tabs={[{ value: 'newest', label: 'Newest' }, { value: 'price', label: 'Price' }]} />)
    fireEvent.click(screen.getByRole('radio', { name: 'Price' }))
    expect(onChange).toHaveBeenCalledWith('price')
    expect(screen.getByRole('radio', { name: 'Newest' })).toHaveStyle({ height: '32px' })
  })
})

describe('shell panels compared with the chosen shell', () => {
  const anchor = () => document.body
  it('account menu: a quiet value at the right of a row', () => {
    wrap(<AccountMenuPanel open onClose={() => {}} anchorEl={anchor()} user={{ name: 'Amina' }} groups={[{ id: 'a', rows: [{ id: 'm', label: 'Market', icon: 'public', href: '/m', value: 'Kenya · KSh' }] }]} />)
    expect(screen.getByRole('link', { name: /Market/ })).toHaveTextContent('Kenya · KSh')
  })
  it('notifications: no count badge by default, panel rows with an unread dot', () => {
    wrap(<NotificationsPanel open onClose={() => {}} anchorEl={anchor()} unread={1} seeAllHref="/n" onMarkAllRead={() => {}} labels={{ title: 'Notifications', markAll: 'Mark all as read', seeAll: 'See all', empty: 'None' }} items={[<NotificationItem key="a" look="panel" unread title="Your order is on its way" body="Arrives Thursday." createdAt="2026-11-14T10:00:00Z" timeLabel="12 min ago" link={{ route: '/n' }} />]} />)
    expect(screen.getByRole('heading', { name: 'Notifications' })).toHaveTextContent(/^Notifications$/)
    expect(screen.getByRole('img', { name: 'Unread' })).toBeInTheDocument()
    expect(screen.getByText('12 min ago')).toBeInTheDocument()
  })
  it('saved: a count beside the title, a status line and add to cart', () => {
    const onAdd = vi.fn()
    wrap(<SavedPanel open onClose={() => {}} anchorEl={anchor()} countLabel="12 saved" onAddToCart={onAdd} seeAllHref="/s" labels={{ title: 'Saved items', seeAll: 'See all', empty: 'None', priceDrop: 'Price dropped', sold: 'Sold' }} items={[{ id: '1', title: 'Rust wrap dress', priceLabel: 'KSh 1,400', status: 'In stock', href: '/p/1' }]} />)
    expect(screen.getByText('12 saved')).toBeInTheDocument()
    expect(screen.getByText('In stock')).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Add to cart: Rust wrap dress' }))
    expect(onAdd).toHaveBeenCalledWith('1')
  })
  it('search: a shop without a photo shows its initials and a rating', () => {
    wrap(<SearchPanel open onClose={() => {}} anchorEl={anchor()} query="" labels={{ clear: 'Clear', empty: 'None' }} sections={[{ id: 'shops', title: 'Shops', items: [{ id: 'wv', label: 'Wanjiru Vintage', meta: 'Nairobi · 42 items', rating: '4.9', initials: 'WV', href: '/s/wv' }] }]} />)
    expect(screen.getByText('WV')).toBeInTheDocument()
    expect(screen.getByRole('option', { name: /Wanjiru Vintage/ })).toHaveTextContent('4.9')
  })
})

it('the solid StatusChip tone uses the dark brand green', () => {
  wrap(<StatusChip label="Cheapest" tone="solid" />)
  expect(screen.getByText('Cheapest').closest('span')).toHaveStyle({ backgroundColor: tokens.colors.greenDark })
})
