import type { ReactNode } from 'react'
import type { HeadingLevel } from '../../../types/semantic'
import type { Blocker } from '../BlockerList/BlockerList.types'

export interface DestructiveConfirmDialogProps {
  /** Whether the dialog is open */
  open: boolean
  /** Close handler */
  onClose: () => void
  /** Dialog title (e.g. "Delete this store") */
  title: string
  /** Description of what will happen: the irreversible warning */
  description: string
  /**
   * Blockers: when non-empty, confirm is disabled and these are listed. Strings are listed as today; objects
   * are drawn as a `BlockerList` (a title, a hint and a link each).
   */
  blockers?: (string | Blocker)[]
  /** Require user to type this exact phrase to enable confirm (e.g. "DELETE" or store name) */
  confirmPhrase?: string
  /** Show a 6-digit TOTP field; the value is passed to onConfirm */
  requireTotp?: boolean
  /** Called when user confirms. Receives the TOTP code if requireTotp is set and the typed phrase if confirmPhrase is set. */
  onConfirm: (input: { code?: string; phrase?: string }) => Promise<void>
  /** Whether submission is in progress */
  submitting?: boolean
  /** Confirm button label. @default "Delete" */
  confirmLabel?: string
  /**
   * Emits h1-h6 for the dialog title (via MitumbaModal) when provided; omitting
   * it preserves the current styled, non-heading title element. Visual size and
   * weight are unaffected.
   */
  titleLevel?: HeadingLevel
  /** 'classic' (today's dialog, the default) or 'console' (the console's confirmation: a 22 px card on a laptop, a sheet on a phone). */
  look?: 'classic' | 'console' | 'inline'
  /**
   * `inline` is a page, not a dialog: the title and description, then `children` (for example two `FactList look="icons"` cards), then a card with the
   * confirm phrase field, a quiet dismiss button and a confirm pill that stays grey until the phrase (and code) are right. It renders while `open` is not false.
   */
  /** `inline`: the label above the phrase field. @default "Type {confirmPhrase} to confirm" */
  phraseLabel?: string
  /** Content between the description and the buttons, for example choices or a tip. Its state is the caller's. */
  children?: ReactNode
  /** The dismiss button's label. @default "Cancel" */
  dismissLabel?: string
  /** Keeps confirm disabled until the caller says it can go, for example until a reason is chosen. */
  confirmDisabled?: boolean
  /** An error shown inside the dialog, above the buttons. */
  error?: string
  /** The dialog's width in px on a laptop. @default 480 */
  width?: number
}