import type { ReactNode } from 'react'

export type MetricTone = 'neutral' | 'up' | 'down' | 'warn'

export interface MetricTileProps {
  label: string
  /** Already formatted: "14,957", "86", "3.2%". The tile never formats numbers or money. */
  value: string
  /** A short note under the value: "13% on last week", "Starts with your first sale". */
  note?: string
  /** Colours the note and the sparkline; 'up' and 'down' add an arrow before the note. Default 'neutral'. */
  tone?: MetricTone
  /** A Material Symbols name, drawn 18 px right of the label (card look). */
  icon?: string
  /** The numbers the sparkline is drawn from (card look only). */
  sparkline?: number[]
  /** 'card' (default), 'compact', 'flat', 'strip', 'tab' or 'swipe'. */
  look?: 'card' | 'compact' | 'flat' | 'strip' | 'tab' | 'swipe'
  /** Value colour for held or failed figures. */
  valueTone?: 'default' | 'warn' | 'error'
  /** 'centre' for the small centred tiles (value above label). Default 'start'. */
  align?: 'start' | 'centre'
  /** The value size in px when a screen draws it larger or smaller than the look's default (24 in a zero state, 28 for a lead figure). */
  valueSize?: number
  /** tab and swipe looks: the key the group's `value` and `onChange` use. */
  tabKey?: string
  /** tab and swipe looks outside a group: the selected state. Inside a tabs group the group decides. */
  selected?: boolean
}

export interface MetricTileGroupProps {
  children: ReactNode
  /** 'grid' (columns, the default), 'strip' (one card, cells divided) or 'tabs' (a strip that acts as a tablist). */
  layout?: 'grid' | 'strip' | 'tabs'
  /** grid and strip: the number of columns. Defaults to the number of children. */
  columns?: number
  /** grid: the gap in px (6, 8, 10, 16). Default 16. */
  gap?: number
  /** strip: the padding of each cell. Default '14px 18px'. */
  cellPadding?: string
  /** tabs: the selected tile's `tabKey`. */
  value?: string
  onChange?: (key: string) => void
  /** tabs: the accessible name, for example "Metric". */
  label?: string
  /** tabs: the id of the chart panel the tabs control. */
  tabPanelId?: string
}
