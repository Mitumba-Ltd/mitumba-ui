import type React from 'react'
import type { HeadingLevel } from '../../../types/semantic'

export interface SearchDiscoverAudience { id: string; label: string }
export interface SearchDiscoverRecent { id: string; label: string; href?: string; onSelect?: () => void }

export interface SearchDiscoverProps {
  /** The page heading, for example "Find your next piece". */
  title: string
  /** The element of the heading. @default 1 */
  titleLevel?: HeadingLevel
  /** Who-for choices, drawn as tabs (Women, Men, Kids, Home, Bales). */
  audiences: SearchDiscoverAudience[]
  audience: string
  onAudienceChange: (id: string) => void
  /** The accessible name of the tab list. */
  audienceLabel: string
  /** The heading of the shelf, for example "Popular right now". */
  shelfTitle: string
  /** The shelf: a `Shelf` or a grid of `ListingCard`s. It is the panel of the selected tab. */
  children: React.ReactNode
  /** Recent searches as chips. Nothing is drawn when the list is empty. */
  recent?: { title: string; clearLabel: string; onClear: () => void; items: SearchDiscoverRecent[] }
  linkComponent?: React.ElementType
}
