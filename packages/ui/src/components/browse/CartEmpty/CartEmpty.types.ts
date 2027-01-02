import type React from 'react'
import type { HeadingLevel } from '../../../types/semantic'

export interface CartEmptyRecent { id: string; label: string; href?: string; onSelect?: () => void }
export interface CartEmptyCategory { id: string; label: string; imageUrl?: string; href: string }

export interface CartEmptyProps {
  /** For example "Nothing in your cart yet". */
  title: string
  /** The element of the title. @default 1 */
  titleLevel?: HeadingLevel
  /** For example "Start with what you were looking for." */
  subtitle: string
  /** Recent searches as chips with a history icon. Nothing is drawn when the list is empty. */
  recent?: CartEmptyRecent[]
  /** The accessible name of the recent searches list. */
  recentLabel?: string
  /** Categories as photo tiles: up to eight on a laptop, the first six on a phone. */
  categories: CartEmptyCategory[]
  /** The accessible name of the categories list. */
  categoriesLabel?: string
  linkComponent?: React.ElementType
}
