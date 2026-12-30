import type React from 'react'

export interface RequestCardProps {
  title: string
  subtitle?: string
  /** The steps, for example Sent, Answered, Chosen; `step` is the one reached (1-based). */
  progress: { step: number; steps: string[] }
  quoteCountLabel: string
  lowestPriceLabel?: string
  statusLabel: string
  tone: 'open' | 'answered' | 'chosen' | 'ended'
  /** The one primary link, for example "Compare" or "Open". */
  action: { label: string; href: string }
  lastLine?: string
  linkComponent?: React.ElementType
}

export interface WholesalerHeaderProps {
  name: string
  logoUrl?: string
  /** The trust score as the app words it, for example "Trust score" and "92". */
  trust?: { label: string; score?: string }
  /** Omitted: "no rating yet" is the app's text in `ratingLabel`. */
  ratingLabel?: string
  replyTimeLabel?: string
  facts?: Array<{ label: string; value: string }>
  primary?: { label: string; onClick: () => void }
  verified?: boolean
  verifiedLabel?: string
}

export interface SavedAlertCardProps {
  title: string
  /** What it matches, one phrase each. */
  criteria: string[]
  newCountLabel?: string
  on: boolean
  onToggle: (on: boolean) => void
  seeMatching: { label: string; href: string }
  onEdit: () => void
  onDelete?: () => void
  busy?: boolean
  labels: { alerts: string; edit: string; delete: string }
  linkComponent?: React.ElementType
}
