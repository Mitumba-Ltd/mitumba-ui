import React from 'react'
import { tokens } from '@mitumba/tokens'
import { NotificationItem } from '../../notifications/NotificationItem'
import type { AccountMenuPanelProps, SavedPanelItem, SearchPanelSection } from './HeaderPanels.types'

const swatch = (fill: string) => `data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64"><rect width="64" height="64" fill="${fill}"/></svg>`)}`
const { colors } = tokens

export const accountGroups: AccountMenuPanelProps['groups'] = [
  { id: 'buy', rows: [
    { id: 'orders', label: 'Orders', icon: 'receipt_long', href: '/orders' },
    { id: 'saved', label: 'Saved items', icon: 'favorite', href: '/saved', value: '12' },
    { id: 'messages', label: 'Messages', icon: 'chat_bubble', href: '/inbox', count: 2 },
    { id: 'addresses', label: 'Addresses and payment', icon: 'location_on', href: '/settings/addresses' },
    { id: 'settings', label: 'Settings', icon: 'settings', href: '/settings' },
  ] },
  { id: 'sell', rows: [{ id: 'sell', label: 'Start selling', icon: 'storefront', href: '/sell', emphasis: true }, { id: 'market', label: 'Market', icon: 'public', href: '/settings/preferences', value: 'Kenya · KSh' }, { id: 'help', label: 'Help centre', icon: 'help', href: 'https://help.example.com', external: true }] },
]
export const signedOutGroups: AccountMenuPanelProps['groups'] = [{ id: 'more', rows: [{ id: 'help', label: 'Help centre', icon: 'help', href: 'https://help.example.com', external: true }] }]

const NOW = new Date('2026-11-14T10:12:00Z')
const row = (id: string, title: string, body: string, when: string, unread: boolean, lead: { imageUrl?: string; icon?: string }) => (
  <NotificationItem key={id} look="panel" now={NOW} createdAt="2026-11-14T10:00:00Z" timeLabel={when} unread={unread} lead={lead} title={title} body={body} link={{ route: '/notifications' }} />
)
export const notificationRows = [
  row('a', 'Your order is on its way', 'Wanjiru Vintage sent the Rust wrap dress. Arrives Thursday.', '12 min ago', true, { imageUrl: swatch(colors.earth) }),
  row('b', 'Price dropped on a saved piece', 'Straight-leg jeans are now KSh 950, down from KSh 1,100.', '2 h ago', true, { imageUrl: swatch(colors.info) }),
  row('c', 'Kilimani Closet replied', '"Yes, the denim jacket is still available in size L."', '5 h ago', true, { icon: 'chat_bubble' }),
  row('d', 'How were the leather sneakers?', 'Your order was delivered. Leave a review for Achieng Thrift House.', 'Yesterday', false, { icon: 'rate_review' }),
]

export const savedItems: SavedPanelItem[] = [
  { id: '1', title: 'Straight-leg jeans', imageUrl: swatch(colors.info), priceLabel: 'KSh 950', wasPriceLabel: 'KSh 1,100', href: '/p/1' },
  { id: '2', title: 'Rust wrap dress', imageUrl: swatch(colors.earth), priceLabel: 'KSh 1,400', status: 'In stock', href: '/p/2' },
  { id: '3', title: 'Denim jacket', imageUrl: swatch(colors.greenDark), priceLabel: 'KSh 2,400', href: '/p/3', sold: true },
]

export const typedSections: SearchPanelSection[] = [
  { id: 'queries', title: 'Suggestions', items: ['denim jacket', 'denim jeans', 'denim shorts'].map((label) => ({ id: label, label, href: `/search?q=${label}` })) },
  { id: 'categories', title: 'Categories', items: [{ id: 'outerwear', label: 'Outerwear', href: '/c/outerwear', imageUrl: swatch(colors.earth) }, { id: 'bottoms', label: 'Bottoms', href: '/c/bottoms', imageUrl: swatch(colors.info) }] },
  { id: 'shops', title: 'Shops', items: [{ id: 'kc', label: 'Kilimani Closet', meta: 'Nairobi · 214 items · 4.8', href: '/shops/kc' }, { id: 'wv', label: 'Wanjiru Vintage', meta: 'Kisumu · 96 items · 4.9', href: '/shops/wv' }] },
]
/** The chosen typed search (`search-suggest`): the same sections as `SearchSuggest / ChosenTyped`. */
export const chosenTypedSections: SearchPanelSection[] = [
  { id: 'queries', title: '', items: ['denim jacket', 'denim jeans', 'denim shorts'].map((label) => ({ id: label, label, href: '#' })) },
  { id: 'categories', title: 'In categories', items: [{ id: 'outer', label: 'Denim in Outerwear', meta: '48 pieces', imageUrl: swatch(colors.earth), href: '#' }, { id: 'bottoms', label: 'Denim in Bottoms', meta: '112 pieces', imageUrl: swatch(colors.info), href: '#' }] },
  { id: 'shops', title: 'Shops', items: [{ id: 'dd', label: 'Denim Depot Nairobi', meta: 'Nairobi · 4.8 · 61 items', initials: 'DD', href: '#' }] },
]
export const chosenEmptySections: SearchPanelSection[] = [
  { id: 'recent', title: 'Recent', items: ['denim jacket', 'kitenge fabric', 'school shoes size 38'].map((label) => ({ id: label, label, href: `/search?q=${label}` })) },
  { id: 'categories', title: 'Categories', items: [['outerwear', 'Outerwear', colors.greenDark], ['bottoms', 'Bottoms', colors.info], ['shoes', 'Shoes', colors.earth], ['bags', 'Bags', colors.earthDark]].map(([id, label, c]) => ({ id, label, href: `/c/${id}`, imageUrl: swatch(c) })) },
  { id: 'shops', title: 'Shops', items: [{ id: 'wv', label: 'Wanjiru Vintage', meta: 'Nairobi · 42 items', rating: '4.9', initials: 'WV', href: '/shops/wv' }, { id: 'kc', label: 'Kilimani Closet', meta: 'Nairobi · 58 items', rating: '4.8', initials: 'KC', href: '/shops/kc' }, { id: 'at', label: 'Achieng Thrift House', meta: 'Kisumu · 31 items', rating: '4.7', initials: 'AT', href: '/shops/at' }] },
]
export const emptySections: SearchPanelSection[] = [
  { id: 'recent', title: 'Recent', items: ['linen shirt', 'school shoes'].map((label) => ({ id: label, label, href: `/search?q=${label}` })) },
  { id: 'popular', title: 'Popular', items: ['kitenge fabric', 'denim jacket'].map((label) => ({ id: label, label, href: `/search?q=${label}` })) },
]
