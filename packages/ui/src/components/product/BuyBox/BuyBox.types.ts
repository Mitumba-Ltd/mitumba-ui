import type React from 'react'

export interface BuyBoxProps {
  /** The price, already formatted by the app. */
  priceLabel: string
  /** The earlier price, struck through. */
  wasPriceLabel?: string
  /** Delivery to the buyer's market: where, by when, what it costs. */
  delivery?: { title: string; detail: string; costLabel?: string }
  /** The options picked (size, colour), as a node the app builds. */
  options?: React.ReactNode
  primary: { label: string; onClick: () => void; loading?: boolean; disabled?: boolean }
  secondary?: { label: string; onClick: () => void }
  saved?: boolean
  onToggleSaved?: () => void
  trust?: Array<{ icon: string; text: string }>
  /** Sticky on a laptop; on a phone the actions are a bottom bar whatever this says. */
  sticky?: boolean
  /** Replaces the actions: sold, or not orderable here. */
  unavailable?: React.ReactNode
  /**
   * `marketplace` draws the chosen marketplace buy box: dark price with a note beside it, a row per delivery option
   * (each with an optional action link), the two buttons, an "ask" button and a trust line, in a flat card. On a phone
   * the card stays in the page and the bar below it carries the heart and the primary action with the price in its label.
   */
  look?: 'default' | 'marketplace'
  /** `marketplace`: small text beside the price, for example "+ delivery from KSh 250". */
  priceNote?: string
  /** `marketplace`: one row per way to receive the piece. Replaces `delivery`. */
  deliveryRows?: Array<{ icon: string; title: string; detail: string; actionLabel?: string; onAction?: () => void }>
  /** `marketplace`: the quiet full-width button under the two actions ("Ask about this item"). */
  ask?: { label: string; onClick: () => void; icon?: string }
  /** `marketplace`, phone: the label of the bar button, for example "Add to cart · KSh 1,400". Defaults to the primary label. */
  barLabel?: string
  labels: { save: string; saved: string; price: string }
}
