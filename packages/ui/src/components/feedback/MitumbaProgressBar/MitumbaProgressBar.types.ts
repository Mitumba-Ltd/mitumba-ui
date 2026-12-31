import type { SxProps, Theme } from '@mui/material/styles'

export interface MitumbaProgressBarProps {
  /** Progress from 0 to 100. Values outside are clamped. */
  value: number
  /** Text on the left of the row above the bar, for example "Step 2 of 3: Your shop". Names the progress bar. */
  label: string
  /** Show the percentage ("<value>%") on the right. Defaults to true. */
  showValue?: boolean
  /**
   * Draws the bar as this many separate 6 px segments with a 4 px gap (the marketplace checkout and order journey): `value` is then the
   * number of filled segments, and `label` is the accessible name only, not drawn unless `showLabel` is set.
   */
  segments?: number
  /** `segments` only: a short label under each segment (for example the order journey). Needs one entry per segment. */
  segmentLabels?: string[]
  /** `segments` only: draw `label` above the bar. Default false. */
  showLabel?: boolean
  /** Accessible name, if the label is not enough. */
  'aria-label'?: string
  /** Optional style overrides on the outer box. */
  sx?: SxProps<Theme>
}
