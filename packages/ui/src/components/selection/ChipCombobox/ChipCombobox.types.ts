export interface ChipComboboxOption {
  /** The value in the list passed to `onChange`. */
  value: string
  /** What the person reads: in the list, on the chip and in the field. */
  label: string
  /** Extra words the search matches (other names of the same thing). */
  keywords?: string[]
}

export interface ChipComboboxProps {
  /** Names the field and is drawn above it. */
  label: string
  options: ChipComboboxOption[]
  /** The chosen values, in the order the chips show. */
  value: string[]
  /** Called with the new list: a chosen option is appended, a removed one is dropped. */
  onChange: (value: string[]) => void
  /** Shown in the field while nothing is typed and nothing is chosen. */
  placeholder?: string
  /** A help line under the field. Replaced by `error`. */
  helperText?: string
  /** The error line under the field. */
  error?: string
  /** The line the list shows when the search matches no option. Defaults to `No match`. */
  noOptionsText?: string
  /** The accessible name of a chip's remove button, from the chip's label. Defaults to `Remove {label}`. */
  removeLabel?: (label: string) => string
  /** Not editable: chips draw without a remove button. */
  disabled?: boolean
  /** `default`: 52 px field. `compact`: the 44 px console field. */
  size?: 'default' | 'compact'
  /** The input's `name`. */
  name?: string
}
