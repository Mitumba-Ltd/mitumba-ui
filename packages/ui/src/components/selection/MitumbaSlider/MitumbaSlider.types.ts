import type { SxProps, Theme } from '@mui/material/styles'

export interface MitumbaSliderProps {
  /** The value of the slider. Can be a number or an array of numbers for range sliders. */
  value: number | number[]
  /** Called when the value changes. */
  onChange: (value: number | number[]) => void
  /** The minimum value. Defaults to 0. */
  min?: number
  /** The maximum value. Defaults to 100. */
  max?: number
  /** The step between values. Defaults to 1. */
  step?: number
  /** Optional label displayed above the slider. */
  label?: string
  /** Prevents user interaction. */
  disabled?: boolean
  /** Shows a numeric tooltip when hovering/dragging. Defaults to true. */
  showTooltip?: boolean
  /** A reference value drawn as a marker with a text label, for example `{ value: 18000, label: 'Listed 18,000' }`. */
  reference?: { value: number; label: string }
  /** `meter` look: colour the track below and above the reference. */
  zones?: boolean
  /** `default` is today's look. `meter` is a thick track with a reference marker, a ring thumb and no tooltip. `filter` is the filter rail's price range: a 4 px track in dark green, a 24 px ring thumb, no tooltip, no motion. @default 'default' */
  look?: 'default' | 'meter' | 'filter'
  /** Words for the current value for assistive technology, for example "18,500, above the listing". */
  valueText?: (value: number) => string
  /** The slider's accessible name when there is no visible `label`, normally the paired field's label. */
  'aria-label'?: string
  /** Optional style overrides. */
  sx?: SxProps<Theme>
}
