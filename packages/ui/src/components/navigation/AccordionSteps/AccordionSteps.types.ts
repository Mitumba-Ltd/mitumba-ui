import type { ReactNode } from 'react'

export type AccordionStepStatus = 'done' | 'open' | 'todo'

export interface AccordionStep {
  /** Stable id, passed to `onEdit`. */
  id: string
  /** The part's name, for example "Proof of stock". */
  title: string
  /** `done` folds to a summary row, `open` shows `children`, `todo` waits as a grey row. Only one part should be `open`. */
  status: AccordionStepStatus
  /** The one-line summary of a done part. One line with an ellipsis. */
  summary?: string
  /** A done part with a problem: the row shows the error mark and this text in place of the summary, and the link reads Add. */
  problem?: string
}

export interface AccordionStepsStatusLabels {
  /** Hidden text of a done row. Default "Done". */
  done?: string
  /** Hidden text of a done row with a problem. Default "Needs attention". */
  needsAttention?: string
  /** Hidden text of a to-do row. Default "To do". */
  todo?: string
}

export interface AccordionStepsProps {
  /** A small heading above the parts, for example "Apply to sell bales". */
  eyebrow?: string
  /** The parts, in order. The number shown is the position in this list. */
  steps: AccordionStep[]
  /** The open part's content: its fields and its actions. */
  children: ReactNode
  /** Fold this many or more done parts into one "N more done" line above the last done one. Default 3. A done part with a `problem` is never folded. */
  collapseDoneAt?: number
  /** Text of the folded line, for example `(n) => `${n} more done``. Required when parts can fold. */
  moreDoneLabel?: (count: number) => string
  /** The link on a done row, for example "Edit". Its accessible name adds the part's title. */
  editLabel: string
  /** The link on a done row that has a `problem`, for example "Add". Defaults to `editLabel`. */
  addLabel?: string
  /** Called with the part's id from Edit or Add. The screen then makes that part `open`. */
  onEdit: (id: string) => void
  /** Heading level of the open part's title (the page decides). Default 2. */
  headingLevel?: 2 | 3 | 4 | 5 | 6
  /** Hidden status texts of the rows. */
  statusLabels?: AccordionStepsStatusLabels
  /**
   * `cards` draws the chosen checkout steps: each done step a white card with a solid check, a 16 px title and a plain green link; the open step a card with
   * a 2 px green border holding its number, title and content. @default 'rows'
   */
  look?: 'rows' | 'cards'
}
