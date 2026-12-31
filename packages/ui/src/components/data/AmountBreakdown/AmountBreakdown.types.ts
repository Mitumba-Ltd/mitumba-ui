import type { ReactNode } from 'react'

export interface AmountLine {
  /** What the line is, for example "Item" or "Commission (8%)". */
  label: string
  /** Already formatted, without the sign, for example "1,400". The component never formats or adds up amounts. */
  amount: string
  /** Shows a minus before the amount (read as "minus") and draws the card look's row in `textSecondary`. */
  deduction?: boolean
}

export interface AmountBreakdownProps {
  lines: AmountLine[]
  /** The total's label, for example "You'll receive" or "You received". */
  totalLabel: string
  /** The total, already formatted. */
  total: string
  /** 'card' (a title and the total in the head), 'bare' (rows, then a ruled total) or 'statement' (the chosen buyer money card: a title, rows, a rule, the bold total, a plain note and `links`; `title` is required). Defaults to 'card'. */
  look?: 'card' | 'bare' | 'statement'
  /** The card head's title. Defaults to `totalLabel`. */
  title?: string
  /** A short note under the rows, for example when the money is paid. */
  note?: ReactNode
  /** The note's Material Symbols icon name. Defaults to 'lock_clock'. */
  noteIcon?: string
  /** Marks the total as an estimate with a small "Estimate" tag. */
  estimate?: boolean
  /** The estimate tag's text. Defaults to "Estimate". */
  estimateLabel?: string
  /** `statement`: links under the note, for example Receipt and Invoice. */
  links?: ReactNode
}
