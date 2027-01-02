import type { ReactNode } from 'react'
import type { SxProps, Theme } from '@mui/material/styles'

export type TextFieldSize = 'small' | 'medium' | 'large' | 'compact' | 'cell' | 'form'
export type TextFieldStatus = 'success' | 'warning' | 'error'
export type TextFieldRounding = 'pill' | 'rounded'
export type TextFieldLabelPlacement = 'inside' | 'above'

export interface MitumbaTextFieldProps {
  /** Optional label text displayed above the field. */
  label?: string
  /** Placeholder text shown when the field is empty. */
  hint: string
  /** Controlled value of the input. */
  value: string
  /** Callback fired when the value changes. */
  onChange: (value: string) => void
  /** Supporting text or error message displayed below the field. */
  helperText?: string
  /** Error message displayed below the field. If provided, sets status to 'error'. */
  error?: string
  
  /**
   * Scale standard matching buttons/select. Defaults to 'medium'.
   * 'compact' is the console field: the label above a 44 px field at radius 12 (it implies labelPlacement="above").
   * 'form' is the 48 px form field at radius 12 with a 14 px label and a 13 px help line (it implies labelPlacement="above").
   * 'cell' is 36 px at radius 10, for a table cell.
   */
  size?: TextFieldSize
  /** Corner geometry. Defaults to 'rounded'. */
  rounding?: TextFieldRounding
  /** Validation status treatment. */
  status?: TextFieldStatus
  
  /** Leading icon or content. */
  prefix?: ReactNode
  /** Trailing icon or content. */
  suffix?: ReactNode
  /** Integrated button at the end of the input. */
  endButton?: ReactNode
  
  /** Input type (e.g. "text", "email", "password"). Defaults to "text". */
  type?: string
  /** Whether the field is disabled. */
  disabled?: boolean
  /** Renders a multi-line textarea instead of a single-line input. */
  multiline?: boolean
  /** Number of visible rows for a multi-line textarea. Defaults to 4 for multiline. */
  rows?: number
  
  /** Whether the field is read-only. */
  readOnly?: boolean
  /** Optional style overrides. */
  sx?: SxProps<Theme>

  /**
   * Where the label sits. 'inside' (default) is the existing look. 'above' is the labelled look:
   * the label above a 52 px field with radius `control`, and a help or error line with an icon under it.
   */
  labelPlacement?: TextFieldLabelPlacement
  /** Native input id; generated when omitted. The label, help and error lines are wired to it. */
  id?: string
  /** The `autocomplete` token, for example 'email', 'name' or 'new-password'. */
  autoComplete?: string
  /** The `inputmode` hint for on-screen keyboards. */
  inputMode?: 'text' | 'numeric' | 'tel' | 'email'

  /** The accessible name when there is no visible label, for example a field inside a table cell. */
  'aria-label'?: string
  /** A minimum height in px for a multiline 'compact' or 'cell' field (56, 64, 72, 76, 88 or 96 in the console). */
  minHeight?: number
  /** A minimum number of rows for a multiline field. `rows` wins when both are set. */
  minRows?: number
  /** A character counter, in the suffix or under the field. */
  counter?: TextFieldCounter
}

export interface TextFieldCounter {
  /** The number of characters. Defaults to the grapheme clusters in the field's own value, so an emoji counts as one. */
  value?: number
  /** The most characters. It only colours the counter red past it; it never blocks typing. */
  max?: number
  /** The fewest characters. The counter turns green once it is met. */
  min?: number
  /** 'suffix' (default) shows "34/80" at the end of the field; 'below' shows "112 characters, at least 30" under it. */
  placement?: 'suffix' | 'below'
  /** The text under the field for 'below', for a language other than English. */
  text?: string
  /** Announced politely once when min is reached. Default Minimum reached. */
  minReachedLabel?: string
  /** Announced politely once when max is passed. Default Limit passed. */
  maxPassedLabel?: string
}
