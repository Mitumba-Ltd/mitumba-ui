import type React from 'react'

export interface FoldedRowProps {
  /** For example "Saved for later". */
  title: string
  /** A one-line summary shown while folded, for example "2 pieces". */
  summary?: string
  count?: number
  defaultOpen?: boolean
  children: React.ReactNode
  /**
   * `marketplace` draws the chosen folded row: a white 16 px card, a leading filled icon, the title and count,
   * the pieces' photos as an overlapping stack while folded, and a chevron. A folded row is 64 px tall. Default unchanged.
   * @default 'default'
   */
  look?: 'default' | 'marketplace'
  /** `marketplace`: the Material Symbols name of the leading icon. @default 'bookmark' */
  icon?: string
  /** `marketplace`: the photos of the saved pieces, shown as a stack of up to four while folded. Decorative: the count is in the title. */
  photos?: Array<{ url: string }>
}

export interface SetAsideItem {
  id: string
  /** The line, drawn by the app (a `CartItem` with `dimmed`). */
  node?: React.ReactNode
  /** Why it cannot be ordered, for example "Sold out", "Only 1 left", "The shop is away". Text, never colour alone. */
  reason: string
  tone: 'error' | 'warning'
  /** A way on, for example "Find similar" or "Remove". */
  action?: { label: string; onClick: () => void }
  /**
   * `marketplace` look: draws the whole row from these fields when `node` is not given: the photo (greyed when the tone is `error`),
   * the title (struck through when the tone is `error`), the `reason` as a pill, `message` under it, the `action` as an outlined pill
   * button and the price at the right. A set-aside line has no stepper and no remove icon.
   */
  line?: { imageUrl: string; title: string; priceLabel: string; message?: string }
}

export interface SetAsideListProps {
  /** For example "Cannot be ordered right now". */
  title: string
  items: SetAsideItem[]
  /**
   * `marketplace` draws the chosen group: a dashed container with a block icon, the title and count, "Save all for later" at the
   * right, and the lines divided. Default unchanged.
   * @default 'default'
   */
  look?: 'default' | 'marketplace'
  /** `marketplace`: called by "Save all for later". The control is not drawn without it. */
  onSaveAll?: () => void
  /** `marketplace`: the text of the Save all control. @default 'Save all for later' */
  saveAllLabel?: string
}
