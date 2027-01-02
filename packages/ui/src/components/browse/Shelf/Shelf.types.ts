import type React from 'react'

export interface ShelfProps {
  title: string
  subtitle?: string
  /** A "See all" link at the end of the heading. */
  seeAll?: { label: string; href: string }
  /** The cards. Each is placed in a fixed-width slot (`cardWidth`). No children and not loading: nothing is rendered. */
  children?: React.ReactNode
  /** The width of a card slot in px. Default 190 on a laptop and 150 on a phone. */
  cardWidth?: number
  /** An element between the heading and the cards, for example the shop line of "a row per shop". */
  header?: React.ReactNode
  /** Draw the previous and next arrows on a laptop. The chosen home rows scroll by swipe, wheel and keys and draw none. @default true */
  showArrows?: boolean
  loading?: boolean
  /** How many placeholder cards while loading. @default 5 */
  skeletonCount?: number
  linkComponent?: React.ElementType
  labels: { previous: string; next: string }
}
