import type React from 'react'

export interface FoldedRowProps {
  /** For example "Saved for later". */
  title: string
  /** A one-line summary shown while folded, for example "2 pieces". */
  summary?: string
  count?: number
  defaultOpen?: boolean
  children: React.ReactNode
}

export interface SetAsideItem {
  id: string
  /** The line, drawn by the app (a `CartItem` with `dimmed`). */
  node: React.ReactNode
  /** Why it cannot be ordered, for example "Sold out", "Only 1 left", "The shop is away". Text, never colour alone. */
  reason: string
  tone: 'error' | 'warning'
  /** A way on, for example "Find similar" or "Remove". */
  action?: { label: string; onClick: () => void }
}

export interface SetAsideListProps {
  /** For example "Cannot be ordered right now". */
  title: string
  items: SetAsideItem[]
}
