import type React from 'react'

export interface BrandIndexProps {
  /** The brand whose page this is. */
  current?: { name: string; countLabel?: string; logoUrl?: string }
  /** Brands grouped by their first letter. A letter with no brands is shown disabled in the jump bar and has no section. */
  letters: Array<{ letter: string; brands: Array<{ name: string; href: string; countLabel?: string }> }>
  activeLetter?: string
  /** Called when a letter in the jump bar is chosen; the section scrolls into view. */
  onLetter?: (letter: string) => void
  loading?: boolean
  /**
   * `letters` draws a section with a heading and a grid of tiles for each letter, under a sticky letter bar. `grid` draws one alphabetical grid of tiles
   * with a quiet letter divider before each letter, under the same sticky letter bar; a letter scrolls to its first tile. When absent the choice is the
   * reader's: the last one saved on this device, else `grid` on a phone and `letters` on a laptop.
   */
  layout?: 'letters' | 'grid'
  /** Called when the reader uses the view toggle (and with the saved choice being read is not reported). */
  onLayoutChange?: (layout: 'letters' | 'grid') => void
  /** Draws the small A to Z | Grid toggle beside the letter bar. @default true */
  showViewToggle?: boolean
  /** The `localStorage` key that remembers the reader's choice. @default 'mitumba:brand-index-layout' */
  layoutStorageKey?: string
  labels: { title: string; all: string; jump: string; /** Name of the view toggle. @default 'View' */ view?: string; /** @default 'A to Z' */ viewLetters?: string; /** @default 'Grid' */ viewGrid?: string }
  linkComponent?: React.ElementType
}
