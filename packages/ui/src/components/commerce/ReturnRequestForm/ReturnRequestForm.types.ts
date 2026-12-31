import type React from 'react'

export interface ReturnRequestValue {
  itemIds: string[]
  reason?: string
  note: string
  photos: File[]
  /** How the piece gets back to the shop: one of `methods`. */
  method?: string
}

export interface ReturnRequestItem {
  id: string
  title: string
  imageUrl?: string
  priceLabel: string
  returnable: boolean
  notReturnableReason?: string
  /** Under the title, for example `Received 30 Dec · return by Wed 6 Jan · Wanjiru Vintage`. */
  detail?: string
}

export interface ReturnRequestFormProps {
  /** One piece: drawn as the card at the top. Several: a numbered step to choose them, with checkboxes. */
  items: ReturnRequestItem[]
  /** Radio cards in the "why" step. */
  reasons: Array<{ value: string; label: string }>
  /** Radio cards in the "how will it get back" step; the step is left out without them. */
  methods?: Array<{ value: string; label: string; detail?: string }>
  value: ReturnRequestValue
  onChange: (value: ReturnRequestValue) => void
  onSubmit: () => void
  submitting?: boolean
  error?: string
  /** The shop's return policy. When `windowClosed` is set it is shown instead of the form. */
  policy?: React.ReactNode
  /** The return window is closed: the form is replaced by the policy. */
  windowClosed?: boolean
  /** The refund card above the submit button: rows (a `muted` row is grey), then the bold total. */
  refund?: { rows: Array<{ label: string; value: string; muted?: boolean }>; total: { label: string; value: string } }
  /** What happens next, one line each; shown in the refund card under the total when given. */
  nextSteps?: string[]
  /** Previews for `value.photos`, same order (object URLs from the app). Without them a URL is made from each file. */
  photoPreviews?: string[]
  /** @default 5 */
  maxPhotos?: number
  /** `note` adds a text box to the photos step; `method` names the handover step; `nextTitle` heads the next steps. */
  labels: { items: string; reason: string; photos: string; addPhotos: string; removePhoto: (name: string) => string; submit: string; chooseOne: string; note?: string; method?: string; nextTitle?: string }
}
