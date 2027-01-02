import React from 'react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import type { MegaMenuCategory } from './MegaMenuHeader.types'

const swatch = (fill: string) => `data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="160" height="160"><rect width="160" height="160" fill="${fill}"/></svg>`)}`

export const categories: MegaMenuCategory[] = [
  { id: 'clothing', label: 'Clothing', href: '/c/clothing', children: ['Dresses', 'Tops', 'Bottoms', 'Outerwear', 'Kids'].map((label, i) => ({ label, href: `/c/${label.toLowerCase()}`, count: 120 - i * 14 })) },
  { id: 'shoes-bags', label: 'Shoes and bags', href: '/c/shoes-bags', children: ['Shoes', 'Bags', 'Accessories'].map((label, i) => ({ label, href: `/c/${label.toLowerCase()}`, count: 80 - i * 9 })) },
  { id: 'home', label: 'For the home', href: '/c/home', children: ['Curtains', 'Bedding', 'Towels', 'Rugs', 'Fabric'].map((label) => ({ label, href: `/c/${label.toLowerCase()}` })) },
  { id: 'bulk', label: 'Buy in bulk', href: '/c/bulk', children: [{ label: 'Bales', href: '/bales' }, { label: 'Wholesale shops', href: '/wholesale' }] },
  { id: 'jackets', label: 'Denim jackets', href: '/c/jackets', imageUrl: swatch(tokens.colors.earth), count: 42 },
  { id: 'kitenge', label: 'Kitenge', href: '/c/kitenge', imageUrl: swatch(tokens.colors.greenDark), count: 31 },
]

/** Sectioned tree, as the marketplace builds it: two sections, zero counts as production has them. */
export const sectionedCategories: MegaMenuCategory[] = [
  ...['Tops', 'Dresses', 'Shoes', 'Bags', 'Kids', 'Outerwear'].map((label, i) => ({ id: label, label, href: `/c/${label.toLowerCase()}`, section: 'Fashion', children: Array.from({ length: 3 + (i % 3) }, (_, j) => ({ label: `${label} ${j + 1}`, href: `/c/${label.toLowerCase()}-${j + 1}`, count: i === 2 && j === 0 ? 2 : 0 })) })),
  ...['Curtains', 'Bedding', 'Towels'].map((label) => ({ id: label, label, href: `/c/${label.toLowerCase()}`, section: 'For the home', children: [1, 2, 3].map((j) => ({ label: `${label} ${j}`, href: `/c/${label.toLowerCase()}-${j}`, count: 0 })) })),
]

/** The chosen menu: four sections, one link per category. */
export const chosenSections: MegaMenuCategory[] = [
  ...['Dresses', 'Tops', 'Bottoms', 'Outerwear', 'Kids'].map((label) => ({ id: label, label, href: `/c/${label.toLowerCase()}`, section: 'Clothing', count: 40 })),
  ...['Shoes', 'Bags', 'Accessories'].map((label) => ({ id: label, label, href: `/c/${label.toLowerCase()}`, section: 'Shoes and bags', count: 20 })),
  ...['Curtains', 'Bedding', 'Towels', 'Rugs', 'Fabric'].map((label) => ({ id: label, label, href: `/c/${label.toLowerCase()}`, section: 'For the home', children: [{ label: 'Hidden child', href: '/c/hidden' }] })),
  ...[['Bales', '/bales'], ['Wholesale shops', '/wholesale']].map(([label, href]) => ({ id: label, label, href, section: 'Buy in bulk' })),
]

/** Two featured pieces (placeholder photos). */
export const chosenFeatured = [
  { id: 'jacket', label: 'Green wool jacket', href: '/p/jacket', imageUrl: swatch(tokens.colors.green), priceLabel: 'KSh 2,200' },
  { id: 'kitenge', label: 'Kitenge fabric, 6 yards', href: '/p/kitenge', imageUrl: swatch(tokens.colors.earth), priceLabel: 'KSh 1,500' },
  { id: 'third', label: 'Not drawn', href: '/p/third', priceLabel: 'KSh 1' },
]

/** The chosen phone drawer: photo rows, then rows with a subtitle and an icon. */
export const drawerCategories: MegaMenuCategory[] = [
  ...['Tops', 'Dresses', 'Shoes', 'Bags', 'Kids', 'Outerwear', 'Bottoms', 'Accessories'].map((label, i) => ({
    id: label, label, href: `/c/${label.toLowerCase()}`, imageUrl: swatch([tokens.colors.earth, tokens.colors.green, tokens.colors.info][i % 3]),
  })),
  { id: 'textiles', label: 'Home textiles', subtitle: 'Curtains, bedding, towels, rugs, fabric', icon: 'weekend', href: '/c/home-textiles' },
  { id: 'bales', label: 'Bales', subtitle: 'Buy in bulk', icon: 'inventory_2', href: '/bales' },
]

export const phoneCategories: MegaMenuCategory[] = ['Dresses', 'Tops', 'Bottoms', 'Outerwear', 'Shoes', 'Bags', 'Kids', 'Accessories'].map((label, i) => ({
  id: label, label, href: `/c/${label.toLowerCase()}`, imageUrl: swatch([tokens.colors.earth, tokens.colors.green, tokens.colors.info][i % 3]),
}))

export function Logo() {
  return <Box component="a" href="/" aria-label="Mitumba" sx={{ fontFamily: tokens.typography.fontFamilies.heading, fontWeight: 800, fontSize: 24, color: tokens.colors.greenDark, textDecoration: 'none', flex: 'none' }}>
    Mitumba
  </Box>
}

export function SearchStub({ placeholder = 'Search clothes, shoes, bags and shops' }: { placeholder?: string }) {
  return <Box component="input" type="search" aria-label={placeholder} placeholder={placeholder} sx={{ boxSizing: 'border-box', width: '100%', height: 44, px: 2, border: 0, borderRadius: `${tokens.radius.full}px`, bgcolor: tokens.colors.background, font: 'inherit', fontSize: 15 }} />
}

export function IconSlot({ label, count }: { label: string; count?: number }) {
  return <Box component="button" type="button" aria-label={count ? `${label}, ${count}` : label} sx={{ position: 'relative', width: 44, height: 44, border: 0, borderRadius: '50%', bgcolor: 'transparent', cursor: 'pointer' }}>
    {label.slice(0, 1)}
    {count ? <Box component="span" aria-hidden sx={{ position: 'absolute', top: 2, right: 0, minWidth: 20, height: 20, px: '5px', boxSizing: 'border-box', borderRadius: '10px', bgcolor: tokens.colors.greenDark, color: tokens.colors.white, fontSize: 12, fontWeight: 800, display: 'grid', placeItems: 'center', border: `2px solid ${tokens.colors.white}` }}>{count}</Box> : null}
  </Box>
}

export const slots = {
  market: <IconSlot label="Market" />,
  saved: <IconSlot label="Saved" />,
  notifications: <IconSlot label="Notifications" count={3} />,
  cart: <IconSlot label="Cart" count={3} />,
  account: <IconSlot label="Account" />,
}
