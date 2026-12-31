import type { ReactNode } from 'react'
import type { SxProps, Theme } from '@mui/material/styles'

export interface FormCardProps {
  /** Optional icon displayed before the title */
  icon?: ReactNode
  /** Form title */
  title: string
  /** Optional subtitle below the title */
  subtitle?: string
  /** Form content (fields, buttons, etc.) */
  children: ReactNode
  /** Error message shown above the form */
  error?: string
  /**
   * `default` shows the title above a raised card. `plain` is the marketplace settings card: the title and subtitle inside a flat
   * 16 px card, the children below them, full width.
   * @default 'default'
   */
  appearance?: 'default' | 'plain'
  /** Optional sx override */
  sx?: SxProps<Theme>
}
