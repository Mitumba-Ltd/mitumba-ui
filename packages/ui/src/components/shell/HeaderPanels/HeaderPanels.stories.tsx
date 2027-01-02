/* eslint-disable react/jsx-props-no-spreading */
import React, { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import { AccountMenuPanel } from './AccountMenuPanel'
import { NotificationsPanel } from './NotificationsPanel'
import { SavedPanel } from './SavedPanel'
import { SearchPanel } from './SearchPanel'
import { accountGroups, chosenEmptySections, emptySections, notificationRows, savedItems, signedOutGroups, typedSections, chosenTypedSections } from './HeaderPanels.fixtures'

const meta: Meta = { title: 'Shell/HeaderPanels', tags: ['autodocs'], parameters: { layout: 'padded' } }
export default meta
type Story = StoryObj

/** A laptop-sized stage with the anchor button at the top right (or the left, for search). */
function Stage({ side = 'right', children }: { side?: 'left' | 'right'; children: (el: HTMLElement | null) => React.ReactElement }) {
  const [el, setEl] = useState<HTMLElement | null>(null)
  return (
    <Box sx={{ width: 1280, height: 640, p: 2, display: 'flex', justifyContent: side === 'right' ? 'flex-end' : 'flex-start', bgcolor: tokens.colors.background }}>
      <Box component="button" type="button" ref={setEl} sx={{ width: side === 'right' ? 44 : 600, height: 44, borderRadius: `${tokens.radius.full}px`, border: 0 }}>{side === 'right' ? '•' : 'Search'}</Box>
      {children(el)}
    </Box>
  )
}
const phone = { parameters: { viewport: { defaultViewport: 'mobile1' } } }
const none = () => {}

export const AccountSignedIn: Story = {
  render: () => <Stage>{(el) => <AccountMenuPanel open onClose={none} anchorEl={el} user={{ name: 'Achieng Otieno', subtitle: 'achieng@example.com' }} groups={accountGroups} onSignOut={none} />}</Stage>,
}
/** Sign in, Create account and Start selling; the Help row links out. */
export const AccountSignedOut: Story = {
  render: () => (
    <Stage>
      {(el) => (
        <AccountMenuPanel open onClose={none} anchorEl={el} groups={signedOutGroups}
          signedOut={{ signIn: { label: 'Sign in', href: '/sign-in' }, create: { label: 'Create account', href: '/join' }, sell: { label: 'Start selling', href: '/sell' }, why: 'Sign in to save pieces, follow shops and check out.' }} />
      )}
    </Stage>
  ),
}
export const AccountSheetOnPhone: Story = { ...phone, render: () => <Stage>{(el) => <AccountMenuPanel open onClose={none} anchorEl={el} user={{ name: 'Achieng Otieno', subtitle: 'achieng@example.com' }} groups={accountGroups} onSignOut={none} />}</Stage> }

const nLabels = { title: 'Notifications', markAll: 'Mark all as read', seeAll: 'See all notifications', empty: 'Nothing new yet. Order updates and replies from shops appear here.', retry: 'Try again' }
const nBase = { open: true, onClose: none, items: notificationRows, unread: 3, seeAllHref: '/notifications', onMarkAllRead: none, labels: nLabels }
export const Notifications: Story = { render: () => <Stage>{(el) => <NotificationsPanel {...nBase} anchorEl={el} />}</Stage> }
export const NotificationsLoading: Story = { render: () => <Stage>{(el) => <NotificationsPanel {...nBase} anchorEl={el} loading />}</Stage> }
export const NotificationsError: Story = { render: () => <Stage>{(el) => <NotificationsPanel {...nBase} anchorEl={el} error={{ message: 'We could not load your notifications.', onRetry: none }} />}</Stage> }
export const NotificationsEmpty: Story = { render: () => <Stage>{(el) => <NotificationsPanel {...nBase} anchorEl={el} items={null} unread={0} />}</Stage> }
export const NotificationsSheetOnPhone: Story = { ...phone, render: Notifications.render }

const sLabels = { title: 'Saved items', seeAll: 'See all saved items', empty: 'Nothing saved yet. Tap the heart on a piece to keep it here.', priceDrop: 'Price dropped to KSh 950', sold: 'Sold' }
export const Saved: Story = { render: () => <Stage>{(el) => <SavedPanel open onClose={none} anchorEl={el} items={savedItems} countLabel="12 saved" onAddToCart={none} seeAllHref="/saved" labels={sLabels} />}</Stage> }
export const SavedLoading: Story = { render: () => <Stage>{(el) => <SavedPanel open onClose={none} anchorEl={el} items={[]} loading seeAllHref="/saved" labels={sLabels} />}</Stage> }
export const SavedEmpty: Story = { render: () => <Stage>{(el) => <SavedPanel open onClose={none} anchorEl={el} items={[]} seeAllHref="/saved" labels={sLabels} />}</Stage> }
export const SavedSheetOnPhone: Story = { ...phone, render: Saved.render }

const qLabels = { clear: 'Clear', empty: 'No matches. Try a shorter word or check the spelling.' }
/** Typed "den": queries with the typed part bold, categories, shops. */
export const SearchTyped: Story = { render: () => <Stage side="left">{(el) => <SearchPanel open onClose={none} anchorEl={el} query="den" sections={typedSections} activeItemId="denim jeans" id="search-typed" labels={qLabels} />}</Stage> }
/** `typedLook="rows"`: the same rows as `SearchSuggest / ChosenTyped` (queries with the typed part bold, categories with a photo and count, shops with initials), under the "In categories" and "Shops" headings. */
export const SearchTypedRows: Story = { name: 'Search typed rows', render: () => <Stage side="left">{(el) => <SearchPanel open onClose={none} anchorEl={el} query="den" typedLook="rows" sections={chosenTypedSections} id="search-rows" labels={qLabels} />}</Stage> }
/** Nothing typed: recent and popular. */
/** The chosen shell search (shell-search C): focused and empty, recent searches, category pills and shops. */
export const SearchChosenFocused: Story = { render: () => <Stage side="left">{(el) => <SearchPanel open onClose={none} anchorEl={el} query="" sections={chosenEmptySections} onClearRecent={none} id="search-chosen" labels={qLabels} />}</Stage> }
export const SearchEmpty: Story = { render: () => <Stage side="left">{(el) => <SearchPanel open onClose={none} anchorEl={el} query="" sections={emptySections} onClearRecent={none} id="search-empty" labels={qLabels} />}</Stage> }
export const SearchLoading: Story = { render: () => <Stage side="left">{(el) => <SearchPanel open onClose={none} anchorEl={el} query="den" sections={[]} loading labels={qLabels} />}</Stage> }
export const SearchNoMatches: Story = { render: () => <Stage side="left">{(el) => <SearchPanel open onClose={none} anchorEl={el} query="zzz" sections={[]} labels={qLabels} />}</Stage> }
