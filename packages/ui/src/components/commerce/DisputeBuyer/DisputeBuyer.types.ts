export interface DisputeChoice { value: string; label: string }

export interface RaiseDisputeInlineProps {
  reasons: DisputeChoice[]
  outcomes: DisputeChoice[]
  onSubmit: (input: { reason: string; message: string; outcome: string; photos: File[] }) => void | Promise<void>
  submitting?: boolean
  error?: string
  /** @default 5 */
  maxPhotos?: number
  onCancel: () => void
  labels: {
    title: string; reason: string; message: string; outcome: string; photos: string; addPhotos: string; removePhoto: (name: string) => string
    submit: string; cancel: string; reasonRequired: string; messageRequired: string; outcomeRequired: string; photosPrivate: string
  }
}

export interface DisputeAnswerCardProps {
  shopName: string
  answeredAtLabel: string
  message: string
  /** What the shop offers, for example "Refund of KSh 2,400". */
  proposal?: { label: string; amountLabel?: string }
  photos?: Array<{ url: string }>
  onAccept?: () => void
  onEscalate?: () => void
  /**
   * Declines the proposal. Shows a Decline button beside Accept; it opens a confirm step with the reason chips and an
   * optional note, and calls this with the chosen reason (if any) and the note (if any, trimmed) only on confirm.
   * Needs `labels.decline`.
   */
  onDecline?: (input: { reason?: string; note?: string }) => void
  /** The reasons offered as chips in the confirm step. Without them the step asks only for confirmation. */
  declineReasons?: Array<{ value: string; label: string }>
  /** The decline is being sent: the confirm button reports it is busy. */
  declining?: boolean
  /** The buyer declined and the shop may still revise: shown in place of Accept and Decline; Escalate stays. */
  declinedLabel?: string
  /** The shop revised its offer: shown above the proposal, for example "The shop made a new offer". */
  revisedLabel?: string
  /** When to answer by, as text, for example "Answer by Friday 3 January". */
  deadlineLabel?: string
  busy?: boolean
  /** The dispute went to the platform: the actions are replaced by this text. */
  escalatedLabel?: string
  labels: {
    title: string; accept: string; escalate: string; photo: (index: number) => string
    /** The decline button and its confirm step. Required for `onDecline` to show. */
    decline?: { button: string; title: string; reasons: string; note: string; confirm: string; keep: string }
  }
}
