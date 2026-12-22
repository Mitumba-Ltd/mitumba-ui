export interface FactListItem {
  /** Material Symbols name, drawn 21 px in `textSecondary`. */
  icon: string
  /** What the fact is about. */
  label: string
  /** The fact. Text only; mask anything sensitive before passing it. */
  value: string
}

export interface FactListProps {
  /** The rows, in order. */
  items: FactListItem[]
  /** Accessible name of the description list. */
  'aria-label'?: string
}
