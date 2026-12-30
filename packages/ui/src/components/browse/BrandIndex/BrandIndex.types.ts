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
  labels: { title: string; all: string; jump: string }
  linkComponent?: React.ElementType
}
