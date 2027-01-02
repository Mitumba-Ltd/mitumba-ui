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
  /** Settings look: the line under the label, for example "Name, photo, phone and region". */
  description?: string
  /**
   * Settings look: a small outlined button at the right of the row instead of a chevron ("Request", "Clear", "Change"). A row with
   * an action is not a link: the action is the only control, and `href` and `onClick` of the item are ignored.
   */
  action?: { label: string; onAction: () => void }
}

export interface ProfileNavGroup {
  /** The group's eyebrow, also its accessible name. */
  label: string
  items: ProfileNavItem[]
}

export interface ProfileNavListProps {
  /** Navigation items */
  items: ProfileNavItem[]
  /**
   * `default` is today's look. `settings` is the marketplace settings list: each row has a 44 px tinted icon tile, a bold label,
   * a `description` line and a chevron, in cards with an eyebrow over each group (or none when `items` is used). `data` is the chosen "Your data" list:
   * the `settings` rows in a card with no side padding, 8 px above and below a row with an action (4 px without), a 1 px action button, and a danger row that
   * keeps its label in the text colour (only its icon tile is red).
   * @default 'default'
   */
  appearance?: 'default' | 'settings' | 'data'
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
