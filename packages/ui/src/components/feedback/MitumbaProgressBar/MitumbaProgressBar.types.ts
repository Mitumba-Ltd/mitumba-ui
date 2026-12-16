import type { SxProps, Theme } from '@mui/material/styles'

export interface MitumbaProgressBarProps {
  /** Progress from 0 to 100. Values outside are clamped. */
  value: number
  /** Text on the left of the row above the bar, for example "Step 2 of 3: Your shop". Names the progress bar. */
  label: string
  /** Show the percentage ("<value>%") on the right. Defaults to true. */
  showValue?: boolean
  /** Accessible name, if the label is not enough. */
  'aria-label'?: string
  /** Optional style overrides on the outer box. */
  sx?: SxProps<Theme>
}
