import type React from 'react'

export interface BaleCardProps {
  title: string
  imageUrl?: string
  /** The grade as text, with its colour from the app's palette. Never colour alone. */
  grade: { label: string; color: string }
  originLabel?: string
  weightLabel: string
  priceLabel: string
  pricePerKgLabel?: string
  piecesLabel?: string
  wholesaler: { name: string; trustLabel?: string; href?: string }
  /** For example "3 left" or "Sold out". */
  stockLabel?: string
  soldOut?: boolean
  saved?: boolean
  onToggleSaved?: () => void
  /** The card is one link to the bale. */
  href: string
  linkComponent?: React.ElementType
  /** Draws a placeholder instead of the card. */
  skeleton?: boolean
  labels?: { save: string; saved: string }
}

export interface BaleBuyBoxProps {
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
