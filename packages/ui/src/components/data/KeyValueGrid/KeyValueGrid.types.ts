import type { ReactNode } from 'react'

export interface KeyValueItem {
  /** What the fact is, for example "Quantity". */
  label: string
  /** The fact. Long values are cut with an ellipsis in the 'columns' look and wrap in the 'tiles' look. */
  value: ReactNode
  /** A second, quieter line under the value, for example opening hours. Tiles only. */
  detail?: string
  /** 'code' draws a string value large and spaced for reading out. Defaults to 'default'. */
  emphasis?: 'default' | 'code'
  /** `icon-tiles` look: the icon before the label and value (22 px, secondary colour). */
  icon?: ReactNode
}

export interface KeyValueGridProps {
  items: KeyValueItem[]
  /** 'columns' (a label above its value, no boxes) or 'tiles' (tinted boxes). Defaults to 'columns'. */
  look?: 'columns' | 'tiles' | 'icon-tiles'
  /** The number of columns. Defaults to the number of items for 'columns' and to 2 for 'tiles'. */
  columns?: number
  /** One column below 600 px. Defaults to true. */
  stackOnPhone?: boolean
}
