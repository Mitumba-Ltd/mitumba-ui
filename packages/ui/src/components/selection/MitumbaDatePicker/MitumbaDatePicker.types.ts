import type { SxProps, Theme } from '@mui/material/styles'

export interface MitumbaDatePickerProps {
  /** Selected date value. */
  value: Date | null
  /** Called when a date is selected. */
  onChange: (date: Date | null) => void
  /** Optional label text. */
  label?: string
  /** Placeholder hint. */
  hint?: string
  /** Prevents user interaction. */
  disabled?: boolean
  /** Scale standard matching TextField/Button. */
  size?: 'small' | 'medium' | 'large'
  /** Optional style overrides. */
  sx?: SxProps<Theme>
  /**
   * 'inside' (default) is the field as it was. 'above' is the labelled field: the label above a 52 px field,
   * a typeable date in the order and with the separator of the locale ("dd / mm / yyyy"), a calendar button
   * and a calendar dialog.
   */
  labelPlacement?: 'inside' | 'above'
  /** Help line under the field ('above'). Replaced by `error`. */
  help?: string
  /** Error text under the field ('above'); also draws the 2px `errorDark` border. */
  error?: string
  /** Earliest date allowed ('above'), by calendar day. */
  minDate?: Date
  /** Latest date allowed ('above'), by calendar day. */
  maxDate?: Date
  /** Id of the input ('above'); generated when omitted. */
  id?: string
  /** Placeholder of the input ('above'). Defaults to the locale's order, for example "dd / mm / yyyy". */
  placeholder?: string
  /** Accessible name of the calendar button and the calendar dialog ('above'). Default "Choose date". */
  chooseLabel?: string
  /** Name of the previous-month button ('above'). Default "Previous month". */
  previousMonthLabel?: string
  /** Name of the next-month button ('above'). Default "Next month". */
  nextMonthLabel?: string
  /** Name of the previous-year button ('above'). Default "Previous year". */
  previousYearLabel?: string
  /** Name of the next-year button ('above'). Default "Next year". */
  nextYearLabel?: string
}
