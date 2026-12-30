import React from 'react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import type { AccountMenuPanelProps, SavedPanelItem, SearchPanelSection } from './HeaderPanels.types'

const swatch = (fill: string) => `data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64"><rect width="64" height="64" fill="${fill}"/></svg>`)}`
const { colors } = tokens

export const accountGroups: AccountMenuPanelProps['groups'] = [
  { id: 'buy', rows: [
    { id: 'orders', label: 'Orders', icon: 'receipt_long', href: '/orders' },
    { id: 'saved', label: 'Saved items', icon: 'favorite', href: '/saved', count: 12 },
    { id: 'messages', label: 'Messages', icon: 'chat_bubble', href: '/inbox', count: 2 },
    { id: 'settings', label: 'Settings', icon: 'settings', href: '/settings' },
  ] },
  { id: 'sell', rows: [{ id: 'sell', label: 'Start selling', icon: 'storefront', href: '/sell', emphasis: true }, { id: 'help', label: 'Help centre', icon: 'help', href: 'https://help.example.com', external: true }] },
]
export const signedOutGroups: AccountMenuPanelProps['groups'] = [{ id: 'more', rows: [{ id: 'help', label: 'Help centre', icon: 'help', href: 'https://help.example.com', external: true }] }]

export function NotifRow({ title, unread }: { title: string; unread?: boolean }) {
  return <Box component="a" href="/notifications" sx={{ display: 'block', p: 1.5, borderRadius: `${tokens.radius.lg}px`, color: colors.textPrimary, textDecoration: 'none', bgcolor: unread ? colors.greenLight : 'transparent', fontWeight: unread ? 800 : 700 }}>{title}</Box>
}
export const notificationRows = [<NotifRow key="a" title="Your order is on its way" unread />, <NotifRow key="b" title="Price dropped on a saved piece" unread />, <NotifRow key="c" title="How were the leather sneakers?" />]

export const savedItems: SavedPanelItem[] = [
  { id: '1', title: 'Straight-leg jeans', imageUrl: swatch(colors.info), priceLabel: 'KSh 950', wasPriceLabel: 'KSh 1,100', href: '/p/1' },
  { id: '2', title: 'Rust wrap dress', imageUrl: swatch(colors.earth), priceLabel: 'KSh 1,800', href: '/p/2' },
  { id: '3', title: 'Denim jacket', imageUrl: swatch(colors.greenDark), priceLabel: 'KSh 2,400', href: '/p/3', sold: true },
]

export const typedSections: SearchPanelSection[] = [
  { id: 'queries', title: 'Suggestions', items: ['denim jacket', 'denim jeans', 'denim shorts'].map((label) => ({ id: label, label, href: `/search?q=${label}` })) },
  { id: 'categories', title: 'Categories', items: [{ id: 'outerwear', label: 'Outerwear', href: '/c/outerwear', imageUrl: swatch(colors.earth) }, { id: 'bottoms', label: 'Bottoms', href: '/c/bottoms', imageUrl: swatch(colors.info) }] },
  { id: 'shops', title: 'Shops', items: [{ id: 'kc', label: 'Kilimani Closet', meta: 'Nairobi · 214 items · 4.8', href: '/shops/kc' }, { id: 'wv', label: 'Wanjiru Vintage', meta: 'Kisumu · 96 items · 4.9', href: '/shops/wv' }] },
]
export const emptySections: SearchPanelSection[] = [
  { id: 'recent', title: 'Recent', items: ['linen shirt', 'school shoes'].map((label) => ({ id: label, label, href: `/search?q=${label}` })) },
  { id: 'popular', title: 'Popular', items: ['kitenge fabric', 'denim jacket'].map((label) => ({ id: label, label, href: `/search?q=${label}` })) },
]
