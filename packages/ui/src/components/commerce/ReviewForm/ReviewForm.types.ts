export interface ReviewFormValue {
  /** One answer per question id. */
  answers: Record<string, 'yes' | 'no'>
  /** The overall stars, 0 (not set) to 5. */
  overall: number
  comment: string
  photos: File[]
}

export interface ReviewUpload {
  name: string
  /** 0 to 100 while it is being sent: drawn as a tile with the percent and a bar. */
  progress?: number
  /** For example "One photo is too big (8.4 MB). Choose a smaller one or let us shrink it." */
  error?: string
  /** Ways to fix an error, drawn as links under it; the first is green, the rest grey. */
  actions?: Array<{ label: string; onClick: () => void }>
}

export interface ReviewFormProps {
  /** The piece card: a photo, the title, `subtitle` (for example `Size M · Good · from Wanjiru Vintage`) and `meta` (for example `Received Wed 30 Dec · Order #A41F7C02`). */
  piece: { title: string; imageUrl?: string; subtitle?: string; meta?: string }
  /** The yes or no questions, in order (for example "Was it as described?"). */
  questions: Array<{ id: string; label: string }>
  value: ReviewFormValue
  onChange: (value: ReviewFormValue) => void
  onSubmit: () => void
  submitting?: boolean
  error?: string
  /** One entry per photo being sent or refused. */
  uploads?: ReviewUpload[]
  /** Previews for `value.photos`, same order. Without them an object URL is made from each file. */
  photoPreviews?: string[]
  /** @default 5 */
  maxPhotos?: number
  /** Open the comment and photos part at first. It also opens when there is a comment, a photo or an upload. @default false */
  defaultExpanded?: boolean
  /** For example "You can edit your review for 24 hours." */
  editNote?: string
  labels: {
    yes: string; no: string; overall: string; star: (n: number) => string
    /** The link that opens the comment and photos, for example "Add a comment or photos". */
    more: string
    comment: string; commentPlaceholder?: string
    /** Over the photos, for example "Show the piece as you got it. Up to 5 photos, 5 MB each." */
    photosHint?: string
    addPhotos: string; removePhoto: (name: string) => string; uploading: (name: string, percent: number) => string
    submit: string; rateOverall: string
  }
}
