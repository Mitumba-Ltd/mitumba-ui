import React from 'react'
import Box from '@mui/material/Box'
import { MarketPill } from '../Market'
import { kenya } from '../Market/Market.fixtures'
import type { FooterSection } from './SectionTabsFooter.types'

export const footerSections: FooterSection[] = [
  { id: 'shop', label: 'Shop', links: ['Dresses', 'Tops', 'Bottoms', 'Outerwear', 'Shoes'].map((label) => ({ label, href: `/c/${label.toLowerCase()}` })) },
  { id: 'sell', label: 'Sell', links: [{ label: 'Start selling', href: '/sell' }, { label: 'Seller guide', href: '/sell/guide' }, { label: 'Fees', href: '/sell/fees' }] },
  { id: 'help', label: 'Help', links: [{ label: 'Help centre', href: '/help' }, { label: 'Delivery', href: '/help/delivery' }, { label: 'Returns', href: '/help/returns' }, { label: 'Contact us', href: '/help/contact' }] },
  { id: 'mitumba', label: 'Mitumba', links: [{ label: 'About', href: '/about' }, { label: 'Careers', href: '/careers' }, { label: 'Press', href: '/press' }] },
]

export const footerBrand = <Box component="span" sx={{ fontWeight: 800, fontSize: 26 }}>Mitumba</Box>
export const footerMarket = <MarketPill market={kenya} label="Kenya · KSh" onClick={() => {}} />
export const footerLegal = <span>© Mitumba Ltd · Privacy · Terms</span>
export const footerLabel = 'Footer'
