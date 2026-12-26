import type { HeadingLevel } from '../../../types/semantic'

/** The buyer's claim, shown above the form in the `inline` layout. */
export interface DisputeClaim {
  /** The reason the buyer gave, for example "Not as described". */
  reason: string
  /** When the dispute was opened, already formatted. */
  date: string
  /** The buyer's message. */
  message?: string
  /** The buyer's photos. A click opens a larger view. */
  photos?: { src: string; alt: string }[]
}

/** A photo the seller has added to their side. The caller uploads it. */
export interface DisputeSellerPhoto {
  id: string
  src: string
  /** The photo's name; it names the remove button. */
  name: string
}

export interface SellerDisputeResponseLabels {
  /** The text box's label. Defaults to "Your side". */
  yourSide?: string
  /** The solid button. Defaults to "Send my side". */
  send?: string
  /** The outline button. Defaults to "Accept and refund". */
  accept?: string
  /** The text box's placeholder. */
  placeholder?: string
  /** The add-photo tile's name. Defaults to "Add photos". */
  addPhotos?: string
}

export interface SellerDisputeResponseCardProps {
  /** The dispute reason filed by the buyer */
  reason: string
  /** The buyer's description of the issue */
  description: string
  /** Called when seller accepts and agrees to refund */
  onAccept: () => Promise<void>
  /**
   * Called when seller contests with a message and evidence files. In the `inline` layout the caller holds the
   * photos (`sellerPhotos`), so the files argument is an empty list there.
   */
  onContest: (message: string, files: File[]) => Promise<void>
  /** Whether an action is in progress */
  submitting?: boolean
  /**
   * Emits h1-h6 for the "Dispute Filed" card title when provided; omitting it
   * preserves the current non-heading title element. Visual size/weight are
   * unaffected.
   */
  titleLevel?: HeadingLevel
  /** 'card' (today's card with its own title and border) or 'inline' (no card chrome; sits in a `NextStepCard`). Defaults to 'card'. */
  layout?: 'card' | 'inline'
  /** Inline only: the buyer's reason, date, message and photos above the form. Without it `reason` and `description` are shown. */
  claim?: DisputeClaim
  /** Inline only: the photos the seller has added. */
  sellerPhotos?: DisputeSellerPhoto[]
  /** Inline only: called with the files the seller picks. The component never uploads. */
  onAddPhotos?: (files: File[]) => void
  /** Inline only: called with a photo's id when its remove button is pressed. */
  onRemovePhoto?: (id: string) => void
  /** Inline only: the most photos the seller can add. Defaults to 5. */
  maxPhotos?: number
  /** Inline only: the texts of the form. */
  labels?: SellerDisputeResponseLabels
}