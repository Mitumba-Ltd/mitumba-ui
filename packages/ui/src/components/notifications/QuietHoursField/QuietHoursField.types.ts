import type { SxProps, Theme } from '@mui/material/styles'

/** A daily quiet window. `start` and `end` are 24-hour `HH:MM`. */
export interface QuietHoursValue {
  enabled: boolean
  start: string
  end: string
}

export interface QuietHoursFieldProps {
  /** The current window. */
  value: QuietHoursValue
  /** Called with the whole new value when the switch or a time changes. Incomplete times are not reported. */
  onChange: (value: QuietHoursValue) => void
  /** Switch label. Default "Quiet hours". */
  label?: string
  /** One line under the switch saying what quiet hours do. */
  description?: string
  /** The time zone the times are in, shown under the fields, e.g. "Africa/Nairobi". */
  timeZoneLabel?: string
  /**
   * Preset chips (a radio group) shown under the switch, e.g. Nights, Work day, Weekends, Custom.
   * Choosing one calls `onPreset` with its id; the app then sets `value` to the preset's value.
   * The time fields show only while no preset is chosen or the chosen id is `custom`.
   */
  presets?: Array<{ id: string; label: string; value: QuietHoursValue }>
  /** The chosen preset id. */
  presetId?: string
  /** Called with the id of the chip the person chose. Default: calls `onChange` with the preset's value. */
  onPreset?: (id: string) => void
  /** Disables the switch and both times. */
  disabled?: boolean
  /** Optional style overrides. */
  sx?: SxProps<Theme>
}
