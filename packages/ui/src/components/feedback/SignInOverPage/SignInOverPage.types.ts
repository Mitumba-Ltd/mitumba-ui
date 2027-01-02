import type React from 'react'
import type { HeadingLevel } from '../../../types/semantic'

export interface SignInOverPageProps {
  /** The page the visitor asked for, drawn dimmed and inert behind the card. */
  children: React.ReactNode
  /** For example "Sign in to continue". */
  title: string
  /** For example "Settings are private to your account." */
  subtitle: string
  /** The one action. A `href` makes it a link. */
  action: { label: string; onClick?: () => void; href?: string }
  /** Replaces the lock. */
  icon?: React.ReactNode
  /** The element of the title. @default 2 */
  titleLevel?: HeadingLevel
  /** A close button in the phone sheet. Leave it out when the page cannot be used signed out. */
  onClose?: () => void
  closeLabel?: string
  linkComponent?: React.ElementType
  /** The height the page and the dim take. @default 'auto' (the page's own) */
  minHeight?: number | string
}
