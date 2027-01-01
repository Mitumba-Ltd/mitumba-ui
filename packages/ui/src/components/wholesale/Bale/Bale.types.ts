import type React from 'react'

export interface BaleCardProps {
  title: string
  imageUrl?: string
  /** The grade as text, with its colour from the app's palette. Never colour alone. */
  /** Leave it out to draw no grade: no chip on the photo (`marketplace`) and no dot (`default`). */
  grade?: { label: string; color: string }
  originLabel?: string
  weightLabel?: string
  priceLabel: string
  pricePerKgLabel?: string
  piecesLabel?: string
  /** Leave it out to draw no wholesaler line (a card on that wholesaler's own page). */
  wholesaler?: { name: string; trustLabel?: string; href?: string; verified?: boolean }
  /** For example "3 left" or "Sold out". */
  stockLabel?: string
  soldOut?: boolean
  /** `marketplace` look: the unit after the price, for example "a bale". */
  priceUnit?: string
  /** `marketplace` look: the smallest order, added to the per-kg line, for example "at least 2". */
  minOrderLabel?: string
  /**
   * `default` is today's card: the grade dot at the bottom of the photo, the price in the text colour. `marketplace` is the chosen
   * bale card: a solid grade chip (in `grade.color`, white text) at the top left of a 168 px photo, a deep green price with its unit,
   * a per-kg line with the smallest order, and a tick after a verified wholesaler.
   * @default 'default'
   */
  appearance?: 'default' | 'marketplace'
  /** `marketplace` look: the photo height in px. @default 168 */
  imageHeight?: number
  /** `marketplace` look: the card of a wholesaler's own page: 12 px padding, a 14 px title and a 16 px price. Use with `imageHeight` 130, no `grade` and no `wholesaler`. */
  compact?: boolean
  saved?: boolean
  onToggleSaved?: () => void
  /** The card is one link to the bale. */
  href: string
  linkComponent?: React.ElementType
  /** Draws a placeholder instead of the card. */
  skeleton?: boolean
  labels?: { save: string; saved: string }
}

/** The stacked box (quantity, handover, totals, three buttons). The default `layout`. */
export interface BaleBuyBoxStackedProps {
  layout?: 'stacked'
  priceLabel: string
  pricePerKgLabel?: string
  options?: React.ReactNode
  /** For example "3 bales left". */
  leftLabel?: string
  soldOut?: boolean
  quantity: { value: number; max: number; onChange: (value: number) => void }
  handover: { value: string; options: Array<{ value: string; label: string; detail?: string; costLabel?: string }>; onChange: (value: string) => void }
  /** The subtotal, freight and total for this bale, formatted by the app. */
  totalRows?: Array<{ label: string; value: string }>
  buyNow: { label: string; onClick: () => void; disabled?: boolean; loading?: boolean }
  addToCart?: { label: string; onClick: () => void }
  ask: { label: string; onClick: () => void }
  escrowNote?: React.ReactNode
  labels: { quantity: string; decrease: string; increase: string; handover: string }
}

export interface BaleBuyAction { label: string; onClick?: () => void; href?: string; disabled?: boolean; loading?: boolean }

/** The bale page's buy panel ("Buy now or ask", `wb-detail` C): one card with two ways to buy, side by side on a laptop and stacked on a phone. */
export interface BaleBuyBoxTwoWaysProps {
  layout: 'two-ways'
  /** The card heading, for example `Two ways to buy`. Shown on a laptop. */
  title: string
  buyNow: { title: string; priceLabel: string; /** Under the price, for example `a bale, 2 bales or more`. */ detail?: string; /** On a phone the price is drawn beside the title with this unit, for example `a bale`. */ unitLabel?: string; action: BaleBuyAction }
  ask: { title: string; /** For example `Buying 10 bales or more? … usually answers within a day.` Shown on a laptop. */ text?: string; action: BaleBuyAction }
  soldOut?: boolean
  /** Shown instead of the Order button when `soldOut`. */
  soldOutLabel?: string
}

/** The bale checkout ("Review in one card", `wb-order` B): the bale with its photo, line and total, chips to change a part, and one pay button. */
export interface BaleBuyBoxCheckoutProps {
  layout: 'checkout'
  item: { title: string; imageUrl?: string; detail?: string; totalLabel: string }
  /** Each chip opens the app's editor for that part, for example `Delivery: Pickup`. */
  chips: Array<{ id: string; label: string; onClick: () => void }>
  pay: BaleBuyAction
  /** Under the card, for example `Tap a chip to change it. Held until you confirm the bales arrived.` */
  note?: React.ReactNode
}

export type BaleBuyBoxProps = BaleBuyBoxStackedProps | BaleBuyBoxTwoWaysProps | BaleBuyBoxCheckoutProps
