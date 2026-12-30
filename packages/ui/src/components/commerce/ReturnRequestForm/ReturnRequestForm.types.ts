import type React from 'react'

export interface ReturnRequestValue { itemIds: string[]; reason?: string; note: string; photos: File[] }

export interface ReturnRequestFormProps {
  items: Array<{ id: string; title: string; imageUrl?: string; priceLabel: string; returnable: boolean; notReturnableReason?: string }>
  reasons: Array<{ value: string; label: string }>
  value: ReturnRequestValue
  onChange: (value: ReturnRequestValue) => void
  onSubmit: () => void
  submitting?: boolean
  error?: string
  /** The shop's return policy. When `windowClosed` is set it is shown instead of the form. */
  policy?: React.ReactNode
  /** The return window is closed: the form is replaced by the policy. */
  windowClosed?: boolean
  /** What happens next, one line each. */
  nextSteps: string[]
  /** @default 5 */
  maxPhotos?: number
  labels: { items: string; reason: string; note: string; photos: string; addPhotos: string; removePhoto: (name: string) => string; nextTitle: string; submit: string; chooseOne: string }
}
