import type { ReactNode } from 'react'

export interface TextLinkProps {
  /** The link text. */
  children: ReactNode
  /** Where the link goes. With `href` the component renders an anchor. */
  href?: string
  /** Called when pressed. Without `href` the component renders a button. */
  onClick?: () => void
  /** `sm` is for small print, `md` (default) for an action. */
  size?: 'sm' | 'md'
  /** `onGreen`: white text, for the band. */
  tone?: 'default' | 'onGreen'
  /** Greys the link out and takes it out of the tab order. */
  disabled?: boolean
}
