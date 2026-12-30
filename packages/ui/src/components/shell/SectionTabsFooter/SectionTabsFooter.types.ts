import type React from 'react'

export interface FooterLink { label: string; href: string }

export interface FooterSection {
  id: string
  /** The column heading on a laptop and the accordion row on a phone. */
  label: string
  links: FooterLink[]
}

export interface SectionTabsFooterProps {
  /** The Mitumba mark or wordmark, at the start of the first row. */
  brand: React.ReactNode
  /** Four sections on the chosen page: Shop, Sell, Help, Mitumba. */
  sections: FooterSection[]
  /** The market pill (the app passes its `MarketPill`). */
  market: React.ReactNode
  /** The legal row: copyright, Privacy, Terms. */
  legal: React.ReactNode
  /** Sections open on a phone to begin with. Default: none. */
  defaultOpenIds?: string[]
  linkComponent?: React.ElementType
  /** The accessible name of the footer navigation, for example "Footer". */
  label: string
}
