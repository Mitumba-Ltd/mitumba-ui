import type React from 'react'

/** One category in the Categories menu. A count of zero or less is never drawn. */
export interface MegaMenuCategory {
  id: string
  label: string
  href: string
  /** A round photo beside the label in the phone drawer, and a 160 px tile in the laptop menu when the category has no `children`. */
  imageUrl?: string
  /** The section this category belongs to (for example Fashion, For the home). The laptop menu groups categories under their section's label. */
  section?: string
  /** Items in the category, shown beside its label. */
  count?: number
  /** A second line (13 px, secondary) under the label in the phone drawer only. */
  subtitle?: string
  /** A Material Symbols name, drawn in a 36 px round tint in the phone drawer when there is no `imageUrl`. */
  icon?: string
  /** Sub-categories, listed under the category label as a column of the laptop menu. */
  children?: Array<{ label: string; href: string; count?: number }>
}

/** The right-hand slots of the header, in order. Any may be omitted. */
export interface ShellHeaderSlots {
  market?: React.ReactNode
  saved?: React.ReactNode
  messages?: React.ReactNode
  notifications?: React.ReactNode
  cart?: React.ReactNode
  account?: React.ReactNode
}

/** The visitor's Sign in control. */
export interface SignInAction {
  label: string
  href: string
  /** Opens a panel. A plain left click calls it and does not navigate; the control is still a link to `href`. */
  onClick?: (event: React.MouseEvent<HTMLElement>) => void
  /** Set to the kind of panel `onClick` opens, usually `dialog` or `menu`. */
  'aria-haspopup'?: 'dialog' | 'menu' | 'listbox' | boolean
  /** Whether that panel is open. */
  'aria-expanded'?: boolean
  /** Receives the control so the app can anchor the panel to it. */
  anchorRef?: React.Ref<HTMLElement>
}

/** A piece shown as a photo card at the right end of the laptop menu (`featured`). */
export interface MegaMenuFeatured {
  id: string
  label: string
  href: string
  imageUrl?: string
  /** The price as the app formats it, for example "KSh 2,200". The library never formats money. */
  priceLabel?: string
}

export interface MegaMenuHeaderProps {
  /** The logo, already a link to home. */
  logo: React.ReactNode
  categories: MegaMenuCategory[]
  /** The search field (the app passes SearchField or its own); the header only lays it out. */
  search: React.ReactNode
  /** Right-hand slots, in order: market pill, saved, messages, notifications, cart, account. Any may be omitted. */
  slots: ShellHeaderSlots
  /**
   * Signed-out header: replaces the account slot with these two actions. `signIn` may also open a panel: with `onClick` set it
   * stays a link to `href` (no-script, middle click, modified clicks) and a plain click calls `onClick` instead of navigating.
   */
  signedOut?: { signIn: SignInAction; sell: { label: string; href: string } }
  /**
   * The laptop menu. `'categories'` (default) is today's menu. `'sections'` draws one column per distinct `section` in first-seen order,
   * the section label as a heading and one link per category under it; `children`, `count` and photo tiles are not drawn.
   */
  menuLayout?: 'categories' | 'sections'
  /** Up to two pieces drawn as photo cards at the right end of the laptop menu. Omitted or empty: the columns take the full width. */
  featured?: MegaMenuFeatured[]
  /** Where the "all categories" link goes. The link is shown only when this is set. */
  allCategoriesHref?: string
  /** Controlled open state of the mega menu (laptop) or drawer (phone). */
  menuOpen?: boolean
  onMenuOpenChange?: (open: boolean) => void
  /** Compact 56 px bar for phones. Default: chosen by the header's own width, below 768 px. */
  compact?: boolean
  /** Link component, so Next.js routing can be used. Default `a`. */
  linkComponent?: React.ElementType
  labels: { categories: string; allCategories: string; closeMenu: string }
}
