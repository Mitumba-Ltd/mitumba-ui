export interface ChipMultiSelectOption {
  /** The value in the list passed to `onChange`. Not `other` (reserved for the Other chip). */
  value: string
  label: string
}

export interface ChipMultiSelectOther {
  /** The text of the Other chip. */
  label: string
  /** The label of the field that appears when Other is on. */
  fieldLabel: string
  /** The text typed in the field. */
  value: string
  onChange: (value: string) => void
}

export interface ChipMultiSelectProps {
  /** Names the group and is drawn above the chips. */
  label: string
  options: ChipMultiSelectOption[]
  /** The values that are on, in any order. Includes `other` (see `CHIP_MULTI_SELECT_OTHER`) when the Other chip is on. */
  value: string[]
  /** Called with the new list in option order, `other` last. */
  onChange: (value: string[]) => void
  /** Adds an Other chip; when it is on, a labelled text field appears below the chips. */
  other?: ChipMultiSelectOther
  /** A help line under the chips. Replaced by `error`. */
  helperText?: string
  /** The error line under the chips. */
  error?: string
  /** At most this many chips can be on; the chips that are off are then disabled. */
  max?: number
}
