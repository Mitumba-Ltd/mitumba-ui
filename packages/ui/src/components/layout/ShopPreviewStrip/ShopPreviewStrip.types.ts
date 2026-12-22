import type { ReactNode } from 'react'

export interface ShopPreviewStripProps {
  /** The mark: initials in text, or a logo. Drawn in a 44 px rounded square; initials are decorative. */
  mark: ReactNode
  /** The shop name. Empty shows `placeholderName`. */
  name?: string
  /** Shown when `name` is empty. Example: "Your shop". */
  placeholderName: string
  /** Second line, one line with an ellipsis. Example: "/s/<slug> · <category>". Empty shows `placeholderLine`. */
  line?: string
  /** Shown when `line` is empty. */
  placeholderLine: string
  /** The small label at the right, also the accessible name of the group. Example: "Preview". */
  label: string
}