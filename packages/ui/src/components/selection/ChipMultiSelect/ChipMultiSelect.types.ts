export interface ChipMultiSelectOption {
  /** The value in the list passed to `onChange`. Not `other` (reserved for the Other chip). */
  value: string
  label: string
  /** Not choosable. In a single choice it draws quietly (`background` fill, `textTertiary`), for a value that is locked out. */
  disabled?: boolean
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
  /**
   * The values that are on, in any order. Includes `other` (see `CHIP_MULTI_SELECT_OTHER`) when the Other chip is on.
   * With `selection="single"` it is the one chosen value, as a one-item array or a string.
   */
  value: string[] | string
  /** Called with the new list in option order, `other` last. With `selection="single"` it is always a one-item array. */
  onChange: (value: string[]) => void
  /** Adds an Other chip; when it is on, a labelled text field appears below the chips. */
  other?: ChipMultiSelectOther
  /** A help line under the chips. Replaced by `error`. */
  helperText?: string
  /** The error line under the chips. */
  error?: string
  /** At most this many chips can be on; the chips that are off are then disabled. */
  max?: number
  /**
   * `multiple` (default): each chip toggles, `aria-pressed`. `single`: one choice as a radio group; choosing a chip clears the
   * other, choosing the chosen chip does nothing, arrow keys move and choose, and `other` and `max` are ignored.
   */
  selection?: 'multiple' | 'single'
  /** `pill` (default) or `rounded` (a 12 px radius). */
  rounding?: 'pill' | 'rounded'
  /** `md` (default): 14 px. `sm`: the listings look: 13.5 px, weight 700 when on, a 16 px check. */
  textSize?: 'md' | 'sm'
  /**
   * `default` is the listings chip (light green with a check). `solid` is the marketplace chip: a 36 px pill that is deep green with
   * white text when on and white with a border when off, with an uppercase group label.
   * @default 'default'
   */
  appearance?: 'default' | 'solid'
}
