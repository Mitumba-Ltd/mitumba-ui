export interface ReviewFormValue {
  pieceRating: number
  shopRating: number
  matchedPhotos?: 'yes' | 'mostly' | 'no'
  onTime?: 'yes' | 'late'
  comment: string
  photos: File[]
}

export interface ReviewFormProps {
  piece: { title: string; imageUrl?: string; subtitle?: string }
  shopName: string
  value: ReviewFormValue
  onChange: (value: ReviewFormValue) => void
  onSubmit: () => void
  submitting?: boolean
  error?: string
  /** One entry per photo being sent. `progress` is 0 to 100; `error` is for example "Too big: the limit is 5 MB". */
  uploads?: Array<{ name: string; progress?: number; error?: string }>
  /** @default 5 */
  maxPhotos?: number
  /** For example "You can edit your review for 24 hours." */
  editNote?: string
  labels: {
    piece: string; shop: string; star: (n: number) => string; ratingValue: (n: number) => string
    matched: string; matchedYes: string; matchedMostly: string; matchedNo: string
    onTime: string; onTimeYes: string; onTimeLate: string
    comment: string; photos: string; addPhotos: string; removePhoto: (name: string) => string; uploading: (name: string, percent: number) => string
    submit: string; rateBoth: string
  }
}
