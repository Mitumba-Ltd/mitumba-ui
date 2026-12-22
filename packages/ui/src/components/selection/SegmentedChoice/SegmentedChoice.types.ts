export interface SegmentedChoiceOption {
  /** The value passed to `onChange` when this option is chosen. */
  value: string
  /** The option's title, for example "Registered business". */
  title: string
  /** One line under the title. */
  description?: string
}

export interface SegmentedChoiceProps {
  /** The group's accessible name; shown as a label above when `showLabel`. */
  label: string
  /** Draw `label` above the options. Default false (the group is still named by it). */
  showLabel?: boolean
  /** Two or three options, side by side at every width. */
  options: SegmentedChoiceOption[]
  /** The chosen value, or null when none is chosen. */
  value: string | null
  onChange: (value: string) => void
  disabled?: boolean
}
