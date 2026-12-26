import type { ReactNode } from 'react'
import type { SxProps, Theme } from '@mui/material/styles'

/** The row label cell: a string or a node (for example a StatusChip). */
export interface EditableLabelColumn {
  key: string
  /** The column head text. */
  label: string
  kind: 'label'
  /** A CSS grid track: `1fr`, `1.3fr`, `60px`. */
  width: string
}

/** A number field. It accepts digits only. */
export interface EditableNumberColumn {
  key: string
  label: string
  kind: 'number'
  width: string
  /** Text before the value, for example a currency code. */
  prefix?: string
  /** Text after the value, for example `kg`. */
  suffix?: string
  /** The smallest value the arrow keys reach. Defaults to 0. */
  min?: number
  /** How much ArrowUp and ArrowDown change the value. Defaults to 1. */
  step?: number
}

/** An on-sale switch for the row. */
export interface EditableSwitchColumn {
  key: string
  label: string
  kind: 'switch'
  width: string
}

export type EditableColumn = EditableLabelColumn | EditableNumberColumn | EditableSwitchColumn

export interface EditableRow {
  /** Stable id of the row. */
  id: string
  /** The cell values by column key: a string, number or boolean, or a node for a label cell. */
  values: Record<string, string | number | boolean | ReactNode>
  /** Error messages by column key. The cell gets an error border and the message shows under the row. */
  error?: Record<string, string>
  /**
   * The row's name for assistive technology, used in the name of every cell ("Price, 4 yards").
   * Defaults to the label cell's text, then the row id.
   */
  name?: string
}

export interface EditableTableProps {
  /** The columns in order. Widths are grid tracks such as `1fr 1.3fr 1fr 60px`. */
  columns: EditableColumn[]
  /** The rows. */
  rows: EditableRow[]
  /** Called for every edit. Number cells pass the digits as a string; switch cells pass a boolean. */
  onChange: (rowId: string, key: string, value: string | number | boolean) => void
  /** Rows with a zero in this key are shown off and their switches are off and disabled. */
  zeroOffKey?: string
  /** Actions under the table, for example "Add a length" (outline) and "Add colours" (ghost). */
  addActions?: ReactNode
  /** `regular`: padding 10px 14px, gap 12. `compact`: padding 9px 14px, gap 10 (the bale grid). Defaults to `regular`. */
  density?: 'regular' | 'compact'
  /** The table's accessible name, read as its caption (visually hidden). */
  caption: string
  /** Optional style overrides for the outer wrapper. */
  sx?: SxProps<Theme>
}
