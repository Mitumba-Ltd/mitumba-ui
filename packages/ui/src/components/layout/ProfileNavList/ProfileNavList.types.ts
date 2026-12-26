import type { ReactNode } from 'react'
import type { SxProps, Theme } from '@mui/material/styles'
import type { SemanticDestinationProps } from '../../../types/semantic'

export interface ProfileNavItem extends SemanticDestinationProps {
  /** Display label */
  label: string
  /** Leading icon */
  icon: ReactNode
  /** Called when tapped */
  onClick?: () => void
  /** Badge count (e.g. unread, pending) */
  badge?: number
  /** Whether this item represents the current page (sets aria-current="page"). */
  active?: boolean
  /** Grouped look: the words the badge adds to the row's name, for example "2 to answer". Defaults to the number. */
  badgeLabel?: string
  /** Grouped look: `danger` draws the label and icon in the error colour and no badge. @default 'default' */
  tone?: 'default' | 'danger'
}

export interface ProfileNavGroup {
  /** The group's eyebrow, also its accessible name. */
  label: string
  items: ProfileNavItem[]
}

export interface ProfileNavListProps {
  /** Navigation items */
  items: ProfileNavItem[]
  /** Grouped rows: an eyebrow over a card of rows for each group. When given, `items` is ignored. */
  groups?: ProfileNavGroup[]
  /**
   * Accessible label for the surrounding <nav> landmark.
   * @default 'Account'
   */
  ariaLabel?: string
  /** Optional sx override */
  sx?: SxProps<Theme>
}
