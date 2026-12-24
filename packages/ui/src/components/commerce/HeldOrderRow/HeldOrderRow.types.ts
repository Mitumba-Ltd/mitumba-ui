export interface HeldOrderRowProps {
  /** The item's title. One line, ellipsis. */
  title: string
  /** Photo of the item. Missing or failing to load shows `fallbackIcon` on `earthLight`. */
  photoSrc?: string | null
  /** Material Symbols name for the fallback. Default "image". */
  fallbackIcon?: string
  /** Second line, left part. Example: "Mercy W." The component writes no text of its own. */
  buyer: string
  /** Second line, right part. Example: "Delivered Monday 14 December". Shown after `buyer`, joined by " · ". */
  deliveredText: string
  /** Whole major units, formatted with the money format of the nearest `MitumbaFormatProvider`. */
  amount: number
  /** Text of the chip. Example: "Held". */
  heldLabel: string
  /** Phone layout: 16 px side padding instead of 20. Default follows the `md` breakpoint. */
  compact?: boolean
  /** Makes the whole row a button. Omit for a static row. */
  onPress?: () => void
}
