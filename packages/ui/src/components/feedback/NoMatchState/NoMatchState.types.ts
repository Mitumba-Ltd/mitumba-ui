import type React from 'react'
import type { HeadingLevel } from '../../../types/semantic'

export interface NoMatchStateProps {
  /** The page heading, for example "Wholesale bales". */
  title: string
  /** The element of the page heading. @default 1 */
  titleLevel?: HeadingLevel
  /** A Material Symbol before the page heading, for example `inventory_2`. */
  titleIcon?: string
  /** The filters in force, drawn as solid green chips under the heading. They are not removable here: Clear filters is the action. */
  filters: string[]
  /** The accessible name of the filter list, for example "Active filters". */
  filtersLabel?: string
  /** For example "No bales match all of these". */
  emptyTitle: string
  /** For example "Try removing a filter, or ask wholesalers for exactly what you need." */
  emptyText: string
  /** The icon in the round holder. @default 'search_off' */
  emptyIcon?: string
  /** The outline action ("Clear filters") and the filled one ("Request bales"), in that order. Pass the app's buttons. */
  secondaryAction?: React.ReactNode
  primaryAction?: React.ReactNode
}
