import type React from 'react'

interface PanelBase {
  open: boolean
  onClose: () => void
  /** The header button the popover hangs from. Without one, or on a phone, the panel is a bottom sheet. */
  anchorEl?: HTMLElement | null
}

export interface AccountMenuRow {
  id: string
  label: string
  /** A Material Symbols name. */
  icon: string
  href: string
  /** Shown as a number in a badge. */
  count?: number
  /** Links out of the app: shows an "opens in a new tab" mark and opens in a new tab. */
  external?: boolean
  /** The row that leads (for example Start selling): a tinted row with bold text. */
  emphasis?: boolean
}

export interface AccountMenuPanelProps extends PanelBase {
  user?: { name: string; subtitle?: string; avatarUrl?: string }
  /** Grouped rows: orders, saved, messages, settings, sell, help. */
  groups: Array<{ id: string; rows: AccountMenuRow[] }>
  /** Signed out: primary Sign in, secondary Create account, and a Sell row. */
  signedOut?: {
    signIn: { label: string; href: string }
    create: { label: string; href: string }
    sell: { label: string; href: string }
    /** A line of text above the buttons that says why to sign in. */
    why?: React.ReactNode
  }
  onSignOut?: () => void
  linkComponent?: React.ElementType
  /** Words the panel needs that the rows do not carry. Defaults are English. */
  labels?: { menu?: string; signOut?: string; externalLink?: string }
}

export interface NotificationsPanelProps extends PanelBase {
  /** The rows: the app passes its NotificationItem list. */
  items: React.ReactNode
  /** The number of unread notifications, shown as text beside the title. */
  unread: number
  seeAllHref: string
  onMarkAllRead?: () => void
  loading?: boolean
  error?: { message: string; onRetry: () => void }
  linkComponent?: React.ElementType
  labels: { title: string; markAll: string; seeAll: string; empty: string; retry?: string; close?: string }
}

export interface SavedPanelItem {
  id: string
  title: string
  imageUrl?: string
  priceLabel: string
  wasPriceLabel?: string
  sold?: boolean
  href: string
}

export interface SavedPanelProps extends PanelBase {
  items: SavedPanelItem[]
  seeAllHref: string
  loading?: boolean
  linkComponent?: React.ElementType
  labels: { title: string; seeAll: string; empty: string; priceDrop: string; sold: string; close?: string }
}

export interface SearchPanelItem {
  id: string
  label: string
  /** A second line: a place, a count. */
  meta?: string
  imageUrl?: string
  href: string
}

export interface SearchPanelSection {
  id: 'queries' | 'categories' | 'shops' | 'recent' | 'popular'
  title: string
  items: SearchPanelItem[]
}

export interface SearchPanelProps extends PanelBase {
  /** What is typed in the field; matches in `queries` labels are shown in bold. */
  query: string
  sections: SearchPanelSection[]
  /** The item the arrow keys are on. The field sets `aria-activedescendant` to `searchPanelOptionId(id, activeItemId)`. */
  activeItemId?: string
  /** The id of the listbox, for the field's `aria-controls`. */
  id?: string
  onClearRecent?: () => void
  loading?: boolean
  linkComponent?: React.ElementType
  labels: { clear: string; empty: string; /** The name of the list. Default: Suggestions. */ list?: string }
}
