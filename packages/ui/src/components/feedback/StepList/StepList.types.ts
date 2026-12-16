export type StepStatus = 'done' | 'current' | 'todo'

export interface StepListItem {
  /** Stable key. */
  id: string
  /** Step text. */
  label: string
  /** Where the step is. */
  status: StepStatus
  /** Right-hand text, for example a value that was entered. */
  detail?: string
  /** Shows a spinner instead of the mark (status 'current'). */
  busy?: boolean
}

export interface StepListProps {
  /** The steps, in order. The component never adds one. */
  items: StepListItem[]
  /** 'icons' (check, dot, ring) or 'numbers' (28 px numbered circles). Defaults to 'icons'. */
  marks?: 'icons' | 'numbers'
  /** Draw it inside a grey box (padding `lg` x `lgPlus`, radius `card`, `background`, 1px `divider`); rows are then `base` apart. Defaults to false. */
  framed?: boolean
  /** Accessible name of the list. */
  'aria-label': string
}
