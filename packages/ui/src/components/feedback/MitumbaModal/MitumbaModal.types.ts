import type { ReactNode } from 'react'
import type { HeadingLevel } from '../../../types/semantic'

/**
 * Props for the MitumbaModal universal base component.
 */
export interface MitumbaModalProps {
  /** Whether the modal is open. */
  open: boolean
  /** Called when the modal should close. */
  onClose: () => void
  /** Modal title shown in header. */
  title: string
  /** Optional subtitle below title. */
  subtitle?: string
  /** Modal content. */
  children: ReactNode
  /** Footer actions (buttons) — rendered at bottom with proper spacing. */
  actions?: ReactNode
  /** Max width in pixels. @default 500 */
  maxWidth?: number
  /** Whether to show the close X button. @default true */
  showClose?: boolean
  /** Whether clicking backdrop closes the modal. @default true */
  closeOnBackdrop?: boolean
  /** Loading state — disables actions and shows overlay spinner. @default false */
  loading?: boolean
  /** Emits h1-h6 for the modal title when provided; omitted preserves current styled title element. */
  titleLevel?: HeadingLevel
  /**
   * `dialog` is the centred dialog. `sheet` is a bottom sheet at every width. `auto` is `sheet` below the `md`
   * breakpoint (900 px) and `dialog` from there up, decided when the modal opens and never changed while open.
   * @default 'dialog'
   */
  presentation?: 'dialog' | 'sheet' | 'auto'
  /** Accessible name of the close button. @default 'Close modal' */
  closeLabel?: string
  /** Sheet only: 20 px of space under the content instead of 18 px (the payout and identity sheets). @default false */
  roomy?: boolean
  /** Sheet only: opacity of the scrim over the page, 0 to 1. 0.4 by default; 0.42 over the console Home. @default 0.4 */
  scrimOpacity?: number
}
