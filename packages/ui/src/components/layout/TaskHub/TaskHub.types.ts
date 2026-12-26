export type TaskHubTaskStatus = 'todo' | 'now' | 'done'

export type TaskHubChipTone = 'error' | 'warning' | 'success' | 'neutral'

export interface TaskHubChip {
  /** The chip text, for example "Needs adding". Short: it sits beside the title and is read as part of the row name. */
  label: string
  /** The colour family. Default `error` (red). The label carries the meaning, so colour is never the only signal. */
  tone?: TaskHubChipTone
}

export interface TaskHubTask {
  /** Stable id, passed back to `onOpenTask`. */
  id: string
  title: string
  /** Material Symbols name, shown while the task is not done. */
  icon: string
  /** `done` shows a check; `now` and `todo` look the same. */
  status: TaskHubTaskStatus
  /** Shown under the title: the saved value when done, or for example "Not finished" or "To do". One line, ellipsis. */
  summary: string
  /** An optional status chip drawn after the title, for example a red "Needs adding" on a row with missing parts. Any status can carry one. */
  chip?: TaskHubChip
}

export interface TaskHubAction {
  label: string
  onClick: () => void
  /** Disabled until every task is done. The button stays focusable and carries `aria-disabled`. */
  disabled?: boolean
  /** Material Symbols name drawn before the label, for example `storefront`. */
  icon?: string
}

export interface TaskHubProps {
  /** The heading in the band, for example "Open your shop". */
  title: string
  /** One line under the title, for example "Three tasks, in any order. Saved as you go." */
  description: string
  /** The tasks, in order. The progress ring counts the ones that are `done`. */
  tasks: TaskHubTask[]
  /** Called with the task id when a row is pressed. The app shows the task's form in a sheet. */
  onOpenTask: (id: string) => void
  /** The main action under the list. */
  action: TaskHubAction
  /** Why the action is disabled, read by assistive tech. Default "Finish all tasks". */
  disabledReason?: string
}
