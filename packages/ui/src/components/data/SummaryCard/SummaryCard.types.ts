import type { ReactNode } from 'react'

export interface SummaryPhoto {
  src?: string | null
  /** Width and height in px. 44 in the strip, 56 in the card. */
  size: number
  /** Material Symbols name drawn when there is no photo. Default "image". */
  fallbackIcon?: string
}

export interface SummaryRow {
  /** Stable key for the row. */
  id: string
  /**
   * The mark on the left. A Material Symbols name (a string) draws a 20 px icon in `textSecondary`
   * and a one-line row; any other node (initials from `SummaryMark`, an uploaded logo) is drawn as
   * given, with the title and `line` beside it. Ignored when `photo` is set.
   */
  leading?: ReactNode
  /**
   * A photo mark in place of `leading`: a rounded square, `object-fit: cover`, decorative (`alt=""`).
   * When `src` is missing or fails to load, `fallbackIcon` (a Material Symbols name, default "image") is
   * drawn in `earthDark` on `earthLight` in the same box.
   */
  photo?: SummaryPhoto
  /** The row's main text. */
  title: string
  /** A second line (one line, ellipsis). Omit for a single-line row. */
  line?: string
  /** Shows the edit link when set. Fires on click. */
  onEdit?: () => void
}

export interface SummaryCardProps {
  rows: SummaryRow[]
  /**
   * 'default' is the grey summary box. 'strip' is a grey strip (padding 10 12, radius 14, photo radius 10,
   * title 14 px). 'card' is a white card (padding 12, radius 16, photo radius 12, title 15 px). Default 'default'.
   */
  appearance?: 'default' | 'strip' | 'card'
  /** Text of the edit link. Example: "Edit". Required when any row has `onEdit`. */
  editLabel?: string
  /** Accessible name for the list of rows. */
  'aria-label'?: string
}

export interface SummaryMarkProps {
  /** One or two letters. */
  initials: string
}
