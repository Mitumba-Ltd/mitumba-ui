import type React from 'react'

export interface ShopSummaryCardProps {
  name: string
  href: string
  avatarUrl?: string
  ratingLabel?: string
  reviewCountLabel?: string
  verified?: boolean
  verifiedLabel?: string
  replyTimeLabel?: string
  /** Normally a `FollowButton`. */
  followSlot?: React.ReactNode
  /** A strip of the shop's other pieces. */
  pieces?: Array<{ id: string; imageUrl: string; title: string; priceLabel: string; href: string }>
  seeAll?: { label: string; href: string }
  linkComponent?: React.ElementType
}

export interface ShopHeaderProps {
  name: string
  /** The 160 px cover. Without one, a plain green band is drawn. */
  coverUrl?: string
  logoUrl?: string
  verified?: boolean
  verifiedLabel?: string
  tagline?: string
  /** For example items, followers, rating, reply time. */
  numbers: Array<{ label: string; value: string }>
  followSlot?: React.ReactNode
  messageAction?: { label: string; onClick: () => void }
  tabs: Array<{ id: string; label: string; href: string }>
  activeTabId: string
  /** The shop is away: a banner under the header. */
  away?: { label: string; until?: string }
  /** The scrolled header: a single bar with the logo, the name and the tabs. */
  compact?: boolean
  /** The accessible name of the tab navigation. */
  tabsLabel?: string
  linkComponent?: React.ElementType
}
