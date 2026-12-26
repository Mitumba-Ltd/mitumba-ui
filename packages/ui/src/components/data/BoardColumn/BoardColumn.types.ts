import type { ElementType, ReactNode } from 'react'

export interface BoardProps {
  /** The board's accessible name, for example "Orders by holder". */
  label: string
  /** The lanes (`BoardColumn`). */
  children: ReactNode
}

export interface BoardColumnProps {
  /** The lane's heading, for example "Needs you". */
  title: string
  /** How many cards the lane holds. Read as part of the heading ("Needs you, 5"). */
  count: number
  /** 'warn' for the lane that needs the viewer (solid warning count), 'soft' otherwise. Defaults to 'soft'. */
  countTone?: 'warn' | 'soft'
  /** The lane's width in px: 228 (default) or 260. */
  width?: number
  /** Hide the lane when it has no cards. Defaults to true; pass false to keep one lane and show `emptyText`. */
  hideWhenEmpty?: boolean
  /** The text of an empty lane that is kept. */
  emptyText?: string
  /** The cards (`BoardCard`). */
  children?: ReactNode
  /** The heading level of the title. Defaults to 2. */
  headingLevel?: 2 | 3
}

export interface BoardCardProps {
  /** Where the card goes. The whole card is the link. */
  href: string
  /** The link element, for a router link. Defaults to 'a'. */
  linkComponent?: ElementType
  /** The 44 px photo. Without `alt` it is decorative. */
  photo?: { src?: string; alt?: string }
  /** For example "Linen wrap dress" or "2 × Men's jeans · Grade A". */
  title: string
  /** For example "Achieng O. · 1,400", already formatted. */
  line?: string
  /** A `StatusChip`. */
  status?: ReactNode
  /** A `DeadlineChip`, or quiet text. */
  deadline?: ReactNode
  /** Draws the card's border in the overdue colour. */
  overdue?: boolean
}
