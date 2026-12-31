import type { ReactNode } from 'react'
import type { SxProps, Theme } from '@mui/material/styles'

export interface MitumbaTabOption {
  /** Display label for the tab. */
  label: string
  /** Technical value for the tab. */
  value: string | number
  /** Optional leading icon. */
  icon?: ReactNode
  /** Whether the tab is disabled. */
  disabled?: boolean
  /** A number after the label, part of the accessible name ("Drafts, 3"). 0 is shown; undefined shows nothing. */
  count?: number
}

export interface MitumbaTabsProps {
  /** The value of the currently selected tab. */
  value: string | number
  /** Callback fired when the value changes. */
  onChange: (value: string | number) => void
  /** Array of tab configurations. */
  tabs: MitumbaTabOption[]
  /**
   * Visual variant. Defaults to 'primary'.
   * 'console': underline tabs over a list or a form, with optional counts, a full-width rule and an inset indicator.
   */
  variant?: 'primary' | 'secondary' | 'console'
  /**
   * Label font of the `console` variant. `body` (default) is 14 px Open Sans. `heading` is 15 px Manrope, as the marketplace shop and route tabs set it.
   */
  font?: 'body' | 'heading'
  /** Optional style overrides. */
  sx?: SxProps<Theme>
}
