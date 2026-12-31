import type { ReactNode } from 'react'
import type { SxProps, Theme } from '@mui/material/styles'
import type { HeadingLevel } from '../../../types/semantic'

export interface ProfileCardProps {
  /** Display name */
  name: string
  /** Avatar image URL */
  avatarUrl?: string
  /** Role chips (e.g. "Buyer", "Seller") */
  roles?: { label: string; icon?: ReactNode; color?: 'primary' | 'secondary' }[]
  /** Action button label (e.g. "Edit Profile") */
  actionLabel?: string
  /** Called when action button is clicked */
  onAction?: () => void
  /** Optional subtitle below the name (e.g. member since, county) */
  subtitle?: string
  /**
   * `default` is today's centred card. `identity` is the marketplace settings hub card: a 56 px initials avatar, the name, the
   * `subtitle` (the email) and the role chips in a row, with the action as an outlined button at the right that is hidden on a phone.
   * @default 'default'
   */
  appearance?: 'default' | 'identity'
  /** Optional sx override */
  sx?: SxProps<Theme>
  /**
   * Emits an h1-h6 element for the profile name when provided. When omitted the
   * name keeps its current non-heading paragraph element and unchanged visual
   * size/weight.
   */
  titleLevel?: HeadingLevel
}
