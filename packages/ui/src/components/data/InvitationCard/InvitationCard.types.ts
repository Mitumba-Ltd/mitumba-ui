import type { ReactNode } from 'react'

export interface InvitationCardProps {
  /** The team's mark: an `MitumbaAvatar` with `shape="square"`. */
  mark: ReactNode
  /** The team's name. Names the card. */
  name: string
  /** A small tag next to the name, such as a `StatusChip` with the kind. */
  tag?: ReactNode
  /** Who invited you, the role and when it expires. Example: "Hassan Abdi invited you as Manager · expires in 3 days". */
  line: string
  /** The role strip text, with the role in bold. Absent: no strip. */
  allows?: ReactNode
  /** Called from Accept. */
  onAccept: () => void
  /** Called from Decline. */
  onDecline: () => void
  /** The button that is working: it shows a spinner and both buttons are disabled. */
  busy?: 'accept' | 'decline'
  /** Shown when accepting needs a second factor first. Accept is disabled while it shows. */
  stepUp?: { text: string; actionLabel: string; onAction: () => void }
  /** An error under the buttons. */
  error?: string
  /** `regular` puts the buttons at the right of the head; `compact` puts them under it, one half each. @default 'regular' */
  density?: 'regular' | 'compact'
  /** Button texts. */
  labels?: { accept?: string; decline?: string }
  /** The button names, with `{name}`. Defaults "Accept the invitation to {name}" and "Decline the invitation to {name}". */
  acceptAriaLabel?: string
  declineAriaLabel?: string
}
