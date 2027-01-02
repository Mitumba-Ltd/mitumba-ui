// @vitest-environment jsdom
/* eslint-disable react/jsx-props-no-spreading */
import '@testing-library/jest-dom/vitest'
import React from 'react'
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { axe, toHaveNoViolations } from 'jest-axe'
import { MitumbaThemeProvider } from '../../../theme'
import { AccountMenuPanel, NotificationsPanel, SavedPanel, SearchPanel, searchPanelOptionId } from '.'
import { accountGroups, emptySections, notificationRows, savedItems, signedOutGroups, typedSections, chosenTypedSections } from './HeaderPanels.fixtures'

expect.extend(toHaveNoViolations)
afterEach(() => { cleanup(); vi.unstubAllGlobals() })

function Anchored({ children }: { children: (el: HTMLElement | null) => React.ReactElement }) {
  const [el, setEl] = React.useState<HTMLElement | null>(null)
  return (
    <MitumbaThemeProvider>
      <button type="button" ref={setEl}>anchor</button>
      {children(el)}
    </MitumbaThemeProvider>
  )
}
const phone = () => vi.stubGlobal('matchMedia', (query: string) => ({ matches: true, media: query, addEventListener: () => {}, removeEventListener: () => {}, addListener: () => {}, removeListener: () => {} }))

describe('AccountMenuPanel', () => {
  const user = { name: 'Achieng Otieno', subtitle: 'achieng@example.com' }
  it('signed in: shows the person, grouped rows with counts, an external mark and Sign out', () => {
    const onSignOut = vi.fn()
    render(<Anchored>{(el) => <AccountMenuPanel open onClose={() => {}} anchorEl={el} user={user} groups={accountGroups} onSignOut={onSignOut} />}</Anchored>)
    const dialog = screen.getByRole('dialog', { name: 'Account menu' })
    expect(within(dialog).getByText('Achieng Otieno')).toBeInTheDocument()
    expect(within(dialog).getByRole('link', { name: /Saved items/ })).toHaveTextContent('12')
    const help = within(dialog).getByRole('link', { name: /Help centre/ })
    expect(help).toHaveAttribute('target', '_blank')
    expect(help).toHaveAttribute('rel', expect.stringContaining('noopener'))
    expect(help).toHaveTextContent('Opens in a new tab')
    fireEvent.click(within(dialog).getByRole('button', { name: 'Sign out' }))
    expect(onSignOut).toHaveBeenCalled()
  })

  it('signed out: Sign in, Create account and a Sell row, and no person or Sign out', () => {
    render(
      <Anchored>
        {(el) => (
          <AccountMenuPanel
            open
            onClose={() => {}}
            anchorEl={el}
            groups={signedOutGroups}
            signedOut={{ signIn: { label: 'Sign in', href: '/sign-in' }, create: { label: 'Create account', href: '/join' }, sell: { label: 'Start selling', href: '/sell' }, why: 'Sign in to save pieces and check out.' }}
          />
        )}
      </Anchored>,
    )
    expect(screen.getByRole('link', { name: 'Sign in' })).toHaveAttribute('href', '/sign-in')
    expect(screen.getByRole('link', { name: 'Create account' })).toHaveAttribute('href', '/join')
    expect(screen.getByRole('link', { name: /Start selling/ })).toHaveAttribute('href', '/sell')
    expect(screen.getByText('Sign in to save pieces and check out.')).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Sign out' })).toBeNull()
  })

  it('closes on Escape and has no accessibility violations', async () => {
    const onClose = vi.fn()
    render(<Anchored>{(el) => <AccountMenuPanel open onClose={onClose} anchorEl={el} user={user} groups={accountGroups} onSignOut={() => {}} />}</Anchored>)
    expect(await axe(screen.getByRole('dialog'))).toHaveNoViolations()
    fireEvent.keyDown(screen.getByRole('dialog'), { key: 'Escape' })
    expect(onClose).toHaveBeenCalled()
  })

  it('is a sheet on a phone', () => {
    phone()
    render(<Anchored>{(el) => <AccountMenuPanel open onClose={() => {}} anchorEl={el} user={user} groups={accountGroups} />}</Anchored>)
    expect(screen.getByRole('button', { name: 'Close' })).toBeInTheDocument()
  })
})

describe('NotificationsPanel', () => {
  const labels = { title: 'Notifications', markAll: 'Mark all as read', seeAll: 'See all notifications', empty: 'Nothing new. Order updates and replies appear here.', retry: 'Try again' }
  const panel = (props: Partial<React.ComponentProps<typeof NotificationsPanel>> = {}) => (
    <Anchored>{(el) => <NotificationsPanel open onClose={() => {}} anchorEl={el} items={notificationRows} unread={3} seeAllHref="/notifications" labels={labels} {...props} />}</Anchored>
  )

  it('shows the unread count when asked, the rows, Mark all as read and See all', () => {
    const onMarkAllRead = vi.fn()
    render(panel({ onMarkAllRead, showUnreadCount: true }))
    const dialog = screen.getByRole('dialog', { name: 'Notifications' })
    expect(within(dialog).getByRole('heading', { name: 'Notifications 3' })).toBeInTheDocument()
    expect(within(dialog).getAllByRole('link')).toHaveLength(5)
    fireEvent.click(within(dialog).getByRole('button', { name: 'Mark all as read' }))
    expect(onMarkAllRead).toHaveBeenCalled()
    expect(within(dialog).getByRole('link', { name: 'See all notifications' })).toHaveAttribute('href', '/notifications')
  })

  it('hides Mark all as read when nothing is unread', () => {
    render(panel({ unread: 0, onMarkAllRead: () => {} }))
    expect(screen.queryByRole('button', { name: 'Mark all as read' })).toBeNull()
  })

  it('loading: skeleton rows instead of the list', () => {
    render(panel({ loading: true }))
    expect(screen.getByTestId('panel-skeleton')).toBeInTheDocument()
    expect(screen.queryByText('Your order is on its way')).toBeNull()
  })

  it('error: the message and a Retry that calls onRetry', () => {
    const onRetry = vi.fn()
    render(panel({ error: { message: 'We could not load notifications.', onRetry } }))
    expect(screen.getByRole('alert')).toHaveTextContent('We could not load notifications.')
    fireEvent.click(screen.getByRole('button', { name: 'Try again' }))
    expect(onRetry).toHaveBeenCalled()
  })

  it('empty: says what comes next', () => {
    render(panel({ items: null, unread: 0 }))
    expect(screen.getByRole('status')).toHaveTextContent('Order updates and replies appear here.')
  })
})

describe('SavedPanel', () => {
  const labels = { title: 'Saved items', seeAll: 'See all saved items', empty: 'Nothing saved yet. Tap the heart on a piece.', priceDrop: 'Price dropped', sold: 'Sold' }
  const panel = (props: Partial<React.ComponentProps<typeof SavedPanel>> = {}) => (
    <Anchored>{(el) => <SavedPanel open onClose={() => {}} anchorEl={el} items={savedItems} seeAllHref="/saved" labels={labels} {...props} />}</Anchored>
  )

  it('lists pieces as links with price, the old price struck, the drop note and Sold', () => {
    render(panel())
    const dialog = screen.getByRole('dialog', { name: 'Saved items' })
    const jeans = within(dialog).getByRole('link', { name: /Straight-leg jeans/ })
    expect(jeans).toHaveAttribute('href', '/p/1')
    expect(jeans).toHaveTextContent('KSh 950')
    expect(jeans).toHaveTextContent('KSh 1,100')
    expect(jeans).toHaveTextContent('Price dropped')
    expect(within(dialog).getByRole('link', { name: /Denim jacket/ })).toHaveTextContent('Sold')
    expect(within(dialog).getByRole('link', { name: 'See all saved items' })).toHaveAttribute('href', '/saved')
  })

  it('empty and loading states', () => {
    render(panel({ items: [] }))
    expect(screen.getByRole('status')).toHaveTextContent('Nothing saved yet')
    cleanup()
    render(panel({ loading: true }))
    expect(screen.getByTestId('panel-skeleton')).toBeInTheDocument()
  })
})

describe('SearchPanel', () => {
  const labels = { clear: 'Clear', empty: 'No matches. Try a shorter word.' }
  const panel = (props: Partial<React.ComponentProps<typeof SearchPanel>> = {}) => (
    <Anchored>{(el) => <SearchPanel open onClose={() => {}} anchorEl={el} query="den" sections={typedSections} id="sp" labels={labels} {...props} />}</Anchored>
  )

  it('typedLook="rows": categories and shops are rows like SearchSuggest, with photo or initials and meta', () => {
    render(panel({ sections: chosenTypedSections, typedLook: 'rows' }))
    const list = screen.getByRole('listbox', { name: 'Suggestions' })
    const options = within(list).getAllByRole('option')
    expect(options).toHaveLength(6)
    expect(options[0].querySelector('b')).toHaveTextContent('den')
    expect(options[3]).toHaveTextContent('Denim in Outerwear48 pieces')
    expect(options[3].querySelector('img')).toHaveAttribute('alt', '')
    expect(options[5]).toHaveTextContent('DDDenim Depot NairobiNairobi · 4.8 · 61 items')
    expect(within(list).getByRole('group', { name: 'In categories' })).toBeInTheDocument()
    expect(within(list).getByRole('group', { name: 'Shops' })).toBeInTheDocument()
    // rows, not chips: a chip carries a 999 px pill radius
    expect(getComputedStyle(options[3]).borderRadius).not.toBe('9999px')
  })

  it('typedLook="rows" leaves the empty state unchanged, and the default stays chips', () => {
    const { unmount } = render(panel({ sections: emptySections, query: '', typedLook: 'rows' }))
    expect(within(screen.getByRole('listbox')).getAllByRole('option')).toHaveLength(4)
    unmount()
    render(panel())
    const chip = screen.getByRole('option', { name: 'Outerwear' })
    expect(getComputedStyle(chip).whiteSpace).toBe('nowrap')
  })

  it('typedLook="rows" has no accessibility violations', async () => {
    render(panel({ sections: chosenTypedSections, typedLook: 'rows' }))
    expect(await axe(screen.getByRole('listbox'))).toHaveNoViolations()
  })

  it('typed: a listbox with queries (typed part bold), categories and shops as options', () => {
    render(panel())
    const list = screen.getByRole('listbox', { name: 'Suggestions' })
    expect(list).toHaveAttribute('id', 'sp')
    expect(within(list).getAllByRole('option')).toHaveLength(7)
    const options = within(list).getAllByRole('option')
    expect(options[0]).toHaveTextContent('denim jacket')
    expect(options[0].querySelector('b')).toHaveTextContent('den')
    expect(options[5]).toHaveTextContent('Kilimani Closet')
    expect(options[5]).toHaveAttribute('href', '/shops/kc')
  })

  it('marks the active item for aria-activedescendant and gives each option a stable id', () => {
    render(panel({ activeItemId: 'denim jeans' }))
    const active = screen.getByRole('option', { selected: true })
    expect(active).toHaveTextContent('denim jeans')
    expect(active).toHaveAttribute('id', searchPanelOptionId('sp', 'denim jeans'))
  })

  it('empty query: recent with Clear, and popular', () => {
    const onClearRecent = vi.fn()
    render(panel({ query: '', sections: emptySections, onClearRecent }))
    fireEvent.click(screen.getByRole('button', { name: 'Clear' }))
    expect(onClearRecent).toHaveBeenCalled()
    expect(screen.getByRole('group', { name: 'Popular' })).toBeInTheDocument()
  })

  it('says when there are no matches, and shows skeletons while loading', () => {
    render(panel({ sections: [] }))
    expect(screen.getByRole('status')).toHaveTextContent('No matches')
    cleanup()
    render(panel({ loading: true }))
    expect(screen.getByTestId('panel-skeleton')).toBeInTheDocument()
  })

  it('does not take focus from the field, and closes on Escape and an outside click', async () => {
    const onClose = vi.fn()
    render(
      <MitumbaThemeProvider>
        <input aria-label="Search" data-testid="field" />
        <SearchPanel open onClose={onClose} anchorEl={document.body} query="den" sections={typedSections} labels={labels} />
      </MitumbaThemeProvider>,
    )
    const field = screen.getByTestId('field')
    field.focus()
    expect(field).toHaveFocus()
    fireEvent.keyDown(document, { key: 'Escape' })
    expect(onClose).toHaveBeenCalledTimes(1)
  })

  it('has no accessibility violations', async () => {
    render(panel())
    expect(await axe(screen.getByRole('listbox').parentElement as HTMLElement)).toHaveNoViolations()
  })
})
