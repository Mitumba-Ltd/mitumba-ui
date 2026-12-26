import type { SxProps, Theme } from '@mui/material/styles'

export interface ShareRow {
  /** Stable id of the row. */
  id: string
  /** What the share is of, for example "Blouses". */
  label: string
  /** The share in percent, a whole number from 0 to 100. */
  share: number
}

/** Words for the total line and the add button. Every function receives the total in percent. */
export interface ShareSplitLabels {
  /** Shown when the shares add up to 100. Defaults to "Adds up to 100%". */
  done?: string
  /** Shown when the shares add up to more than 100. Defaults to "Adds up to 120%. Make it 100%." */
  over?: (total: number) => string
  /** Shown when the shares add up to less than 100. Defaults to "Adds up to 90%. Make it 100%." */
  under?: (total: number) => string
  /** The add button. Defaults to "Add a row". */
  add?: string
  /** The remove button, which reads "{remove} {row label}". Defaults to "Remove". */
  remove?: string
  /** The accessible name of a percent input, read after the row label. Defaults to "share in percent". */
  shareInPercent?: string
}

export interface ShareSplitEditorProps {
  /** The rows, in order. The first six are coloured in a fixed order. */
  rows: ShareRow[]
  /** Called with the new share (a whole number, 0 to 100) when a row's input changes. Rows are never rebalanced. */
  onChange: (id: string, share: number) => void
  /** Called by the add button. The button shows only when this is set and there are fewer than `maxRows` rows. */
  onAdd?: () => void
  /** Called by a row's remove button. The button shows only when this is set. */
  onRemove?: (id: string) => void
  /** The most rows. Defaults to 8. */
  maxRows?: number
  /** Words for the total line. */
  labels?: ShareSplitLabels
  /** The accessible name of the group, for example "What's inside". */
  label: string
  /** Optional style overrides. */
  sx?: SxProps<Theme>
}
