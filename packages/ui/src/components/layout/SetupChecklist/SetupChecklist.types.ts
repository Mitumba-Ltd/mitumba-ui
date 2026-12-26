export type ChecklistStatus = 'todo' | 'waiting' | 'done' | 'locked'

export type SetupChecklistVariant = 'tiles' | 'list' | 'next' | 'folded' | 'accordion' | 'numbered'

export type SetupChecklistState = 'ready' | 'loading' | 'error' | 'allDone'

export interface SetupChecklistItem {
  id: string
  /** Material Symbols name. */
  icon: string
  title: string
  /** Line shown when the item is not done. */
  description: string
  /** Line shown when done, for example "Verified · 0712 ••• 678". */
  doneSummary?: string
  status: ChecklistStatus
  /** Required items count in "n of m". Optional items are drawn quieter and can be hidden. */
  required: boolean
  /** Text of the action button. Example: "Add". */
  actionLabel?: string
  /** Draw this item's action as the main (filled) one. */
  primary?: boolean
  /** `numbered` variant, status `locked`: why the step is closed. Example: "Opens once you're verified". */
  lockedReason?: string
  /** `numbered` variant: the step to do next. Its row is tinted and its action is solid. */
  main?: boolean
}

export interface SetupChecklistLabels {
  /** Heading of the list. Example: "Get ready to sell". */
  title: string
  /** Progress line with `{done}` and `{total}`. Example: "{done} of {total} done". */
  progress: string
  /** Chip on a waiting item. Example: "Checking". */
  waitingChip: string
  /** Marks an optional item. Example: "optional". */
  optional: string
  /** Link that hides an optional item. Example: "Hide". */
  hide: string
  /** Note shown in read-only mode. Example: "The owner is finishing setup. You can't change these." */
  readOnlyNote: string
  /** "See all" link of the `next` variant. */
  seeAll?: string
  /** Title of the `next` variant, with `{item}` (the item title in lower case). Example: "Next: {item}". */
  next?: string
  /** Title of the `folded` variant. */
  foldedTitle?: string
  /** Line under the title of the `folded` variant. */
  foldedDescription?: string
  /** Short progress in the tiles heading, with `{done}` and `{total}`. Default "{done} of {total}". */
  progressShort?: string
  /** Line under the heading of the `list` variant, with `{done}` and `{total}`. */
  listSummary?: string
  /** Link at the right of the tiles heading on a phone. Example: "Business details". */
  businessDetails?: string
  /** Right side of the tiles heading in read-only mode. Example: "The owner is finishing setup". */
  readOnlyShort?: string
  /** Spoken status of a done item. Default "done". */
  statusDone?: string
  /** Spoken status of an item still to do. Default "to do". */
  statusTodo?: string
  /** Name of the loading region. Default "Loading". */
  loading?: string
  /** `numbered` variant: spoken prefix of each step, with `{n}`. Default "Step {n}". */
  step?: string
  /** `numbered` variant: spoken status of a locked step. Default "locked". */
  statusLocked?: string
  /** `numbered` variant: the word shown on a done step. Default "Done". */
  doneLabel?: string
  /** Name of the close button of the all-done card. Default "Dismiss". */
  dismiss?: string
}

export interface SetupChecklistProps {
  items: SetupChecklistItem[]
  /** Which layout: tiles, list, next, folded or accordion. The app chooses; the component does not. */
  variant: SetupChecklistVariant
  /** Phone layout (2 tile columns, stacked list rows). Default follows the `md` breakpoint (900 px). */
  compact?: boolean
  /** Read-only: no actions are drawn and a lock note is shown. Used for a team member. */
  readOnly?: boolean
  /** Called with the item id from an item's action. The component never navigates. */
  onAction: (id: string) => void
  /** Hide an optional item. */
  onHide?: (id: string) => void
  /** "See all" in the `next` variant and "Business details" in phone tiles. */
  onSeeAll?: () => void
  /** All texts are props so the app translates them. */
  labels: SetupChecklistLabels
  /** Default 'ready'. */
  state?: SetupChecklistState
  /** Text of the error notice in the `error` state. */
  errorMessage?: string
  onRetry?: () => void
  retryLabel?: string
  /** Title of the `allDone` card. */
  allDoneTitle?: string
  /** Line of the `allDone` card. */
  allDoneDescription?: string
  /** `numbered` variant: the meter and text in the head, for example `{ done: 1, total: 5, text: "1 of 5 done" }`. Default is built from the required items and `labels.progress`. */
  progress?: { done: number; total: number; text: string }
  /** Called from the close icon of the `allDone` card. */
  onDismissAllDone?: () => void
}
