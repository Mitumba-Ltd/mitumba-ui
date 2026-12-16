import type { ReactNode } from 'react'

export interface SummaryRow {
  /** Stable key for the row. */
  id: string
  /**
   * The mark on the left. A Material Symbols name (a string) draws a 20 px icon in `textSecondary`
   * and a one-line row; any other node (initials from `SummaryMark`, an uploaded logo) is drawn as
   * given, with the title and `line` beside it.
   */
  leading: ReactNode
  /** The row's main text. */
  title: string
  /** A second line (one line, ellipsis). Omit for a single-line row. */
  line?: string
  /** Shows the edit link when set. Fires on click. */
  onEdit?: () => void
}

export interface SummaryCardProps {
  rows: SummaryRow[]
  /** Text of the edit link. Example: "Edit". Required when any row has `onEdit`. */
  editLabel?: string
  /** Accessible name for the list of rows. */
  'aria-label'?: string
}

export interface SummaryMarkProps {
  /** One or two letters. */
  initials: string
}
