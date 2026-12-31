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
  /**
   * `marketplace` draws the chosen request card: the status as a pill with an icon under the title, the three-step meter with its labels,
   * and a footer with the price (or last line) on the left and a green text link on the right. @default 'card'
   */
  look?: 'card' | 'marketplace'
  /** `marketplace`: the Material Symbols name in the status pill. */
  statusIcon?: string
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
  /**
   * `marketplace` draws the chosen header: a solid green mark, the name with the verified tick, one line of place, trust, rating and reply time,
   * an outline action, and `chips` under them. @default 'card'
   */
  look?: 'card' | 'marketplace'
  /** `marketplace`: the place shown first in the line, for example "Nairobi". */
  place?: string
  /** `marketplace`: small pills under the header. `tone: 'quiet'` is grey, the default is green. */
  chips?: Array<{ icon?: string; label: string; tone?: 'quiet' | 'green' }>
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
  /** `marketplace`: white card, one grey line of criteria, a pill for what is new (grey `noNewLabel` when nothing is), links without padding. @default 'card' */
  look?: 'card' | 'marketplace'
  /** `marketplace`: the grey pill when `newCountLabel` is absent, for example "No new bales". */
  noNewLabel?: string
  labels: { alerts: string; edit: string; delete: string }
  linkComponent?: React.ElementType
}
