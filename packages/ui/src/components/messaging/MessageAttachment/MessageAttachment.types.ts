export type AttachmentState = 'uploading' | 'processing' | 'ready' | 'blocked' | 'expired' | 'failed'

export interface AttachmentLabels {
  attach: string
  remove: string
  cancel: string
  retry: string
  download: string
  openImage: string
  closeViewer: string
  processing: string
  blocked: string
  expired: string
  failed: string
  tooLarge: (maxLabel: string) => string
  wrongType: string
  uploading: (percent: number) => string
}

export const DEFAULT_ATTACHMENT_LABELS: AttachmentLabels = {
  attach: 'Attach a file',
  remove: 'Remove file',
  cancel: 'Cancel',
  retry: 'Try again',
  download: 'Download',
  openImage: 'Open image',
  closeViewer: 'Close',
  processing: 'Checking this file…',
  blocked: "This file couldn't be shared.",
  expired: 'This file is no longer available.',
  failed: "The file didn't upload. Try again.",
  tooLarge: (maxLabel) => `That file is too large. The limit is ${maxLabel}.`,
  wrongType: "That type of file can't be sent.",
  uploading: (percent) => `Uploading ${percent}%`,
}

export interface AttachmentBubbleProps {
  state: AttachmentState
  fileName: string
  /** For example "2.4 MB". */
  sizeLabel?: string
  /** A small image address for an image. Without it the chip shows a file icon. */
  thumbnailUrl?: string
  /** Upload progress from 0 to 100, for `uploading`. Without it the bar is indeterminate. */
  progress?: number
  /** A ticketed download address, for `ready`. Rendered as a link. */
  downloadUrl?: string
  /** `ready` image: opens the viewer. The thumbnail is a button only when this is given. */
  onOpen?: () => void
  onCancel?: () => void
  onRetry?: () => void
  /** Draws the bubble on the sender's side (green) instead of the other person's. @default false */
  mine?: boolean
  labels?: Partial<AttachmentLabels>
}

export interface AttachmentComposerControlProps {
  /** The capability flag. When false nothing is drawn. @default true */
  enabled?: boolean
  /** Accepted content types, for example ['image/jpeg', 'image/png', 'application/pdf']. */
  accept: string[]
  /** The largest file in bytes. */
  maxBytes: number
  /** The limit as the reader sees it, for example "10 MB". Used in the too-large message. */
  maxLabel: string
  /** The file chosen, for the chip. */
  selected?: { name: string; sizeLabel?: string } | null
  /** Called with a file that passed validation. */
  onSelect: (file: File) => void
  onRemove: () => void
  disabled?: boolean
  labels?: Partial<AttachmentLabels>
}

export interface AttachmentViewerProps {
  open: boolean
  imageUrl: string
  alt: string
  onClose: () => void
  downloadUrl?: string
  labels?: Partial<AttachmentLabels>
}
