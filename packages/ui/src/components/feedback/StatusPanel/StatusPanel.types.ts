import type { ReactNode } from 'react'
import type { HeadingLevel } from '../../../types/semantic'

export type StatusTone = 'done' | 'info' | 'warn' | 'error' | 'earth'

export interface StatusPanelProps {
  /** Material Symbols name, or 'spinner'. */
  icon?: string
  /** Icon colours: done, info, warn, error or earth. Defaults to 'info'. */
  tone?: StatusTone
  /** 'circle' (default), 'rounded' (a 64 px square with radius `cardLg`) or 'none' (the spinner or glyph alone, 44 px, with no shape behind it). */
  shape?: 'circle' | 'rounded' | 'none'
  /** Icon container size in px. Defaults to 68 on a laptop and 60 on a phone; 64 for 'rounded'; 44 for 'none'. */
  iconSize?: number
  /** The result or wait, in a few words. Focus moves to it when the panel appears. */
  title: string
  /** One line under the title. */
  description?: ReactNode
  /** Extra content between the description and the actions, for example a list of facts or steps. */
  children?: ReactNode
  /** Buttons and links, stacked full width with gap `base`. */
  actions?: ReactNode
  /** How the actions sit. `stack` (default) is the full-width column. `inline` puts them in a centred row from 600 px: the first (primary) at its own width, the rest as links beside it, gap `lgPlus`. Under 600 px `inline` is the full-width button with the link centred under it. */
  actionsLayout?: 'stack' | 'inline'
  /** Heading level of the title. Defaults to 2. */
  titleLevel?: HeadingLevel
  /** 'status' (polite, default) or 'alert' for a failure. */
  role?: 'status' | 'alert'
}
