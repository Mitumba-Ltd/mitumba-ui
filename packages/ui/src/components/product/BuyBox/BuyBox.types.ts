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
  labels: { save: string; saved: string; price: string }
}
