import type { ElementType, ReactNode } from 'react'
import type { SxProps, Theme } from '@mui/material/styles'

export interface AgendaItem {
  /** Stable key. */
  id: string
  /** The time, already worded: "Since 12", "By 4 pm", "2-4 pm". The list never works out time. */
  when: string
  /** 'overdue' and 'task' are for the seller; 'event' is something that happens without them (a pickup, a delivery, a payout). */
  kind: 'overdue' | 'task' | 'event'
  /** The title. */
  title: string
  /** A line under the title. */
  detail?: string
  /** A photo (a 38 px rounded square) or an icon in a 38 px circle. */
  lead?: { kind: 'photo'; src?: string } | { kind: 'icon'; icon: string; tone?: 'money' | 'neutral' }
  /** A 32 px button for the row, hidden on a phone where the row is the link. */
  action?: ReactNode
  /** Makes the row a link. The action stays a separate control. */
  href?: string
}

export interface AgendaGroup {
  /** Stable key. */
  id: string
  /** The group's label, for example "Today". It is the group's heading. */
  label: string
  /** 'overdue' draws the label in the error colour. */
  tone?: 'overdue' | 'default'
  /** The rows, in time order. */
  items: AgendaItem[]
  /** Draw the Now line before the item with this id. Omit it for no line. */
  nowBeforeItemId?: string
  /** The Now line's text, for example "Now 2:58 pm". It is also the separator's name. Defaults to "Now". */
  nowLabel?: string
}

export interface AgendaListProps {
  /** The groups, for example Overdue, Today, Tomorrow. */
  groups: AgendaGroup[]
  /** A line under the list, for example "Thursday, Friday · 3 more" and a link. */
  footer?: ReactNode
  /** 'laptop' (default) or 'phone': tighter rows, a narrower time column and no row actions. */
  density?: 'laptop' | 'phone'
  /** The accessible name of the agenda. */
  label: string
  /** A router link renderer; it must ultimately emit an anchor. */
  linkComponent?: ElementType<{ href: string; className?: string; children?: ReactNode }>
  /** Optional style overrides. */
  sx?: SxProps<Theme>
}