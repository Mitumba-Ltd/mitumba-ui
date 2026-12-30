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
  /** When to answer by, as text, for example "Answer by Friday 3 January". */
  deadlineLabel?: string
  busy?: boolean
  /** The dispute went to the platform: the actions are replaced by this text. */
  escalatedLabel?: string
  labels: { title: string; accept: string; escalate: string; photo: (index: number) => string }
}
