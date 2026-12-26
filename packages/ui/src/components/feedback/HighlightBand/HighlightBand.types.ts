import type { ElementType, ReactNode } from 'react'
import type { SxProps, Theme } from '@mui/material/styles'

export interface HighlightBandProps {
  /** 'positive' is the green band that leads a money page; 'failed' is the light red band. */
  tone: 'positive' | 'failed'
  /** positive: the small line above the amount, for example "Next payout · Thursday". */
  label?: string
  /** positive: the amount, already formatted. The band never formats money. */
  amount?: string
  /** positive: a line under the amount. */
  note?: string
  /** positive: a chip naming where the money goes, with a Material Symbols icon name. Pass only the last digits. */
  chip?: { icon: string; text: string }
  /** failed: the title, which states the failure in words. */
  title?: string
  /** failed: a line under the title. */
  description?: string
  /** failed: the action, for example a HighlightBandAction. */
  action?: ReactNode
  /** Optional style overrides. */
  sx?: SxProps<Theme>
}

export interface HighlightBandActionProps {
  /** The action text. */
  children: ReactNode
  /** Called on click (a button). */
  onClick?: () => void
  /** A destination (a link). */
  href?: string
  /** A router link renderer; it must ultimately emit an anchor. */
  linkComponent?: ElementType<{ href: string; children?: ReactNode }>
}