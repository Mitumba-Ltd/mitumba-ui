import type React from 'react'
import type { HeadingLevel } from '../../../types/semantic'

export interface SavedOnDeviceProps {
  /** For example "Saved on this device". */
  title: string
  /** The element of the title. @default 1 */
  titleLevel?: HeadingLevel
  /** The note under the title, for example "These 3 pieces are saved on this device only. Sign in to keep them and get price drop alerts." */
  note: string
  /** The saved pieces: a grid of `ListingCard`s (`look="plain"`, saved). */
  children: React.ReactNode
  /** The sign-in action under the grid ("Sign in to keep them"). A `href` makes it a link. */
  action: { label: string; onClick?: () => void; href?: string }
  linkComponent?: React.ElementType
}
