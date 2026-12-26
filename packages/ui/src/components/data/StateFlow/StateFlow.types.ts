import type { ElementType, ReactNode } from 'react'
import type { SxProps, Theme } from '@mui/material/styles'

export interface FlowState {
  /** Stable key. */
  key: string
  /** The state's name, for example "In escrow". */
  label: string
  /** The amount, already formatted. The component never formats money. */
  amount: string
  /** The count, for example "3 orders". */
  count: string
  /** 'info', 'warn', 'done' and 'error' colour the dot, bar and amount; 'muted' is a state with nothing in it. */
  tone: 'info' | 'warn' | 'done' | 'error' | 'muted'
  /** On the phone list the row links here, for example to a filtered list. */
  href?: string
}

export interface StateFlowProps {
  /** The states, in the order money moves through them. */
  states: FlowState[]
  /** 'flow' puts the states side by side joined by chevrons; 'list' is one row per state with a colour bar. Defaults to 'flow' from 600 px up and 'list' below. */
  layout?: 'flow' | 'list'
  /** 'compact' tightens the cells (padding 12 px, amount 15 px). Defaults to 'regular'. */
  density?: 'regular' | 'compact'
  /** The accessible name of the list, for example "Where your money is". */
  label: string
  /** A router link renderer for the phone rows; it must ultimately emit an anchor. */
  linkComponent?: ElementType<{ href: string; className?: string; children?: ReactNode }>
  /** Optional style overrides. */
  sx?: SxProps<Theme>
}