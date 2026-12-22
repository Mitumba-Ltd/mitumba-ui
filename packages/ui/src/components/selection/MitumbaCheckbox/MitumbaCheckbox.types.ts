import type { ReactNode } from 'react'
import type { SxProps, Theme } from '@mui/material/styles'

export interface MitumbaCheckboxProps {
  /** Whether the checkbox is checked. */
  checked?: boolean
  /** Called when the checked state changes. */
  onChange?: (checked: boolean) => void
  /** Optional label displayed next to the checkbox. A node, so a paragraph with a link can be passed; a string still works. */
  label?: ReactNode
  /** Prevents user interaction. */
  disabled?: boolean
  /** Shows the indeterminate state (dash). */
  indeterminate?: boolean
  /** Optional style overrides. */
  sx?: SxProps<Theme>
  /** `plain` (default) is the checkbox as it was. `card` is a bordered card holding the checkbox and a paragraph, for a separate, explicit consent. */
  appearance?: 'plain' | 'card'
  /** `card`: error text under the card; also draws the 2px `errorDark` border. */
  error?: string
  /** `card`: the id of the native input (generated when omitted). */
  id?: string
}
