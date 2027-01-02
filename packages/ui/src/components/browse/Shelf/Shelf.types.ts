import type React from 'react'

export interface ShelfProps {
  title: string
  subtitle?: string
  /** A "See all" link at the end of the heading. */
  seeAll?: { label: string; href: string }
  /** A quiet action at the end of the heading, for example "Clear" on Recently viewed. A `href` makes it a link; otherwise it is a button. Sits after `seeAll`. */
  action?: { label: string; onClick?: () => void; href?: string }
  /** The chosen "row per shop" heading: a soft green initials tile and the shop line replace the title block. `title` is the shop name (it names the region); `subtitle` is the line under it. */
  shop?: { initials: string; avatarUrl?: string }
  /** The cards. Each is placed in a fixed-width slot (`cardWidth`). No children and not loading: nothing is rendered. */
  children?: React.ReactNode
  /** The width of a card slot: px, a CSS length (for example `calc((100% - 60px) / 6)` for six to a row) or `{ xs, md }` for a phone and a laptop. Default 190 on a laptop and 150 on a phone. */
  cardWidth?: number | string | { xs: number | string; md: number | string }
  /** The space between cards in px. @default 16 */
  gap?: number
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
