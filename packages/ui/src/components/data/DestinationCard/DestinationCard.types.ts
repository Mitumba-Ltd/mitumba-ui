import type { ElementType, ReactNode } from 'react'
import type { SxProps, Theme } from '@mui/material/styles'

export interface DestinationHold {
  /** Hours left of the hold. The component never counts down by itself: the caller passes this. */
  left: number
  /** The length of the hold in hours. */
  total: number
  /** The words for the hold, for example "47 h to go of 48". It is the progress bar's value text. */
  text: string
}

export interface DestinationCardProps {
  /** Shown big: the method and the last digits, for example "Mobile money · 0712 ••• 678". Never the full number. */
  label: string
  /** The account holder's name. */
  holder?: string
  /** A Material Symbols icon name, for example `smartphone` or `account_balance`. */
  icon: string
  /** 'default' is the deep green card; 'pending' is a new destination waiting out its hold; 'other' is a white card. */
  state: 'default' | 'pending' | 'other'
  /** The tag at the top right. For 'default' it is drawn as a pill on the green; for the others it is drawn as given (a StatusChip). */
  tag?: ReactNode
  /** pending: the hold, drawn as a progress bar and its words. */
  hold?: DestinationHold
  /** Actions at the bottom, for example text links such as "Cancel change", "Make default" and "Remove". */
  actions?: ReactNode
  /** Optional style overrides. */
  sx?: SxProps<Theme>
}

export interface AddTileProps {
  /** The title, for example "Add a payout destination". */
  title: string
  /** A line under the title, for example "Up to 5". When disabled it says why. */
  hint?: string
  /** Called on click (a button). */
  onClick?: () => void
  /** A destination (a link). Ignored when disabled. */
  href?: string
  /** A router link renderer; it must ultimately emit an anchor. */
  linkComponent?: ElementType<{ href: string; className?: string; children?: ReactNode }>
  /** Disabled, for example when the limit is reached. It stays focusable and reads as disabled, and the hint says why. */
  disabled?: boolean
  /** The minimum height in px. Defaults to 170. */
  minHeight?: number
}