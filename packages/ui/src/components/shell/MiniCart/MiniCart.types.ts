import type React from 'react'

export interface MiniCartLine {
  id: string
  title: string
  imageUrl?: string
  shopName: string
  /** For example "Size M · Good". */
  optionsLabel?: string
  quantity: number
  /** The line price, already formatted by the app. */
  priceLabel: string
  /** The seller's own price when it differs from the buyer's, the whole phrase (for example "seller price XT$ 38.4"). */
  sellerPriceLabel?: string
}

export interface MiniCartGroup {
  marketCode: string
  /** The group's name, for example "From Kenya". */
  marketLabel: string
  /** A line next to the name, for example "Pay in KSh". */
  noteLabel?: string
  /** `home`: the buyer's own market (green tag). `other`: another market (blue tag). Default `home`. */
  tone?: 'home' | 'other'
  /** The tag's Material Symbol name. Default `public`. */
  icon?: string
  lines: MiniCartLine[]
  /** The text of this group's checkout button, for example "Checkout Kenya items · KSh 3,800". The app writes it. */
  checkoutLabel: string
  checkoutHref: string
}

export interface MiniCartLabels {
  /** The dialog name and the drawer heading, for example "Your cart". */
  title: string
  /** For example "3 pieces". */
  count: string
  close: string
  viewCart: string
  /** The empty message. */
  empty: string
  /** Announced when a piece was just added, for example "Added to your cart". */
  added: string
  /** The mark on the new line, for example "Just added". */
  justAdded?: string
  keepBrowsing: string
  /** For example "Qty 2". */
  quantity: (count: number) => string
  /** The accessible name of a line's remove button, for example "Remove Rust wrap dress". */
  remove: (title: string) => string
  /** Shown above the retry button on an error. */
  retry: string
  /** Accessible name of the loading state. */
  loading: string
}

export interface MiniCartProps {
  open: boolean
  onClose: () => void
  /** One group per seller market. The component never adds across groups and never formats money. */
  groups: MiniCartGroup[]
  viewCartHref: string
  /** The id of the line just added: it is marked, announced, and "Keep browsing" appears. */
  justAddedId?: string
  loading?: boolean
  error?: { message: string; onRetry: () => void }
  /** Where the empty state sends the buyer. */
  browseHref?: string
  browseLabel?: string
  onRemove?: (lineId: string) => void
  labels: MiniCartLabels
  linkComponent?: React.ElementType
}
