import type { SxProps, Theme } from '@mui/material/styles'

/** 'compact' (44 px, radius 12) and 'cell' (36 px, radius 10) are the console sizes; 'form' is the 48 px form field (radius 12, 14 px label). All draw the labelled look. */
export type SelectSize = 'small' | 'medium' | 'large' | 'compact' | 'cell' | 'form'
export type SelectRounding = 'pill' | 'rounded' | 'square'

export interface MitumbaSelectOption {
  /** Technical value for the option. */
  value: string | number
  /** Primary display text. */
  label: string
  /** Secondary supporting text. */
  subtitle?: string
  /** Leading icon, flag, or avatar. */
  icon?: React.ReactElement
  /** Optional grouping label. */
  group?: string
  /** Whether the option is disabled. */
  disabled?: boolean
}

export interface MitumbaSelectProps {
  /** Selected value(s). */
  value: string | number | (string | number)[]
  /** Technical field name. */
  name?: string
  /** Label text displayed above or inside the select. */
  label?: string
  /** Placeholder when no value is selected. */
  placeholder?: string
  /** Array of selectable options. */
  options: MitumbaSelectOption[]
  /** Called when the selection changes. */
  onChange: (value: string | number | (string | number)[]) => void
  
  /** Scale standard matching buttons. Defaults to 'medium'. */
  size?: SelectSize
  /** Corner geometry. Defaults to 'rounded'. */
  rounding?: SelectRounding
  
  /** Whether multiple values can be selected. */
  multiple?: boolean
  /** Shows a loading indicator. */
  loading?: boolean
  /** Shows an error state. */
  error?: string
  /** Prevents user interaction. */
  disabled?: boolean
  /** Support for a search field inside the menu. */
  showSearch?: boolean
  /** Support for a high-contrast dark menu. */
  inverted?: boolean
  
  /** Leading icon for the collapsed state. */
  startIcon?: React.ReactElement
  /** Manual override for the value display (e.g. "3 items selected"). */
  displayValue?: string
  
  /** Optional style overrides. */
  sx?: SxProps<Theme>

  /**
   * 'inside' (default) is the existing select. 'above' is the labelled look: the label above a
   * 52 px field with radius `control`, one searchable combobox (one focus stop) with a single choice.
   * With 'above', `label` defaults to the region label and empty `options` to the region options
   * of the nearest `MitumbaFormatProvider`.
   */
  labelPlacement?: 'inside' | 'above'
  /** Help line under the field ('above'). Replaced by `error`. */
  help?: string
  /** Placeholder in the field while the list is open and being searched ('above'). Example: "Search counties". */
  searchPlaceholder?: string
  /** Text shown in the list when the search finds nothing ('above'). */
  emptyLabel?: string
  /** Native input id ('above'); generated when omitted. */
  id?: string
}