import type { ElementType } from 'react'

export interface Blocker {
  /** A stable key for the blocker. */
  id: string
  /** What stops the action, for example "5 orders in progress". */
  title: string
  /** What to do about it, for example "Finish or cancel them first.". */
  hint?: string
  /** Where to resolve it. A blocker with a link is a real link; without one it is plain text. */
  href?: string
  /** A Material Symbols icon name. Defaults to 'error'. */
  icon?: string
}

export interface BlockerListProps {
  blockers: Blocker[]
  /** A small heading above the list, for example "Before you can close it". */
  heading?: string
  /** The element used for linked blockers, for example a router link. Defaults to 'a'. */
  linkComponent?: ElementType
}