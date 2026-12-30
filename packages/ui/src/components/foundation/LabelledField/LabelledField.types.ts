import type { ReactNode } from 'react'

export type LabelledFieldDensity = 'default' | 'compact' | 'cell'

export interface LabelledFieldProps {
  /** The label above the control. Omit it for a control named another way. */
  label?: ReactNode
  /** Id of the control the label is for; the label is a `<label for>` of it. */
  htmlFor?: string
  /** Id of the label element, for controls named with `aria-labelledby` (a code input, a group). */
  labelId?: string
  /** A help line under the control. Hidden while there is an error. */
  help?: ReactNode
  /** An error line under the control, with an error icon, in an `aria-live="polite"` region that is always rendered so a new error is announced. */
  error?: ReactNode
  /** Id of the help line. Defaults to `${htmlFor}-help`, or a generated id when `htmlFor` is not set. */
  helpId?: string
  /** Id of the error line. Defaults to `${htmlFor}-error`, or a generated id when `htmlFor` is not set. */
  errorId?: string
  /** `default` is the 52 px onboarding look; `compact` (44 px) and `cell` (36 px) are the console sizes. Defaults to `default`. */
  density?: LabelledFieldDensity
  /**
   * Save feedback beside the field, not a toast: `saving`, `saved` (fades after 3 seconds) or `error` (the error line shows `error`).
   * The status is announced politely and never moves the field.
   * @default 'idle'
   */
  status?: 'idle' | 'saving' | 'saved' | 'error'
  /** The status in words, for example "Saving", "Saved", "Could not save". */
  statusLabel?: string
  /** Id of the status text, for the control's `aria-describedby`. Defaults to `${htmlFor}-status`. */
  statusId?: string
  /** The value came from the account: drawn quietly (a soft fill) until the person edits it. */
  knownValue?: boolean
  /** The control. */
  children: ReactNode
}