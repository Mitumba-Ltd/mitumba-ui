import type React from 'react'

export interface CollectionCoverProps {
  title: string
  imageUrl?: string
  description?: string
  /** For example "42 pieces". */
  countLabel?: string
  /** The card is one link to this. */
  href?: string
  /** `card`: a card for the collections index. `page-cover`: the cover at the top of a collection page, with the chips. */
  variant: 'card' | 'page-cover'
  /** Filter chips under the cover (`page-cover`). */
  chips?: React.ReactNode
  /** The heading level of the title, set by the app. @default 2 */
  headingLevel?: 1 | 2 | 3
  linkComponent?: React.ElementType
}
