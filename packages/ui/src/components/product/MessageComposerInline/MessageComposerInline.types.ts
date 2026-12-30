import type React from "react"

export interface MessageComposerInlineProps {
  /** Quick questions; choosing one puts it in the field. */
  quickQuestions: string[]
  value: string
  onChange: (value: string) => void
  onSend: () => void
  sending?: boolean
  /** After sending: a link to the conversation. The composer is replaced by it. */
  sent?: { href: string; label: string }
  error?: string
  disabled?: boolean
  maxLength?: number
  /** Signed out: sending calls this instead of `onSend` (the app opens sign in). */
  signedOutPrompt?: () => void
  linkComponent?: React.ElementType
  labels: { title: string; placeholder: string; send: string; sent?: string }
}
