export interface FilterRailOption {
  value: string
  label: string
  /** How many results have it. An option with a count of 0 that is not chosen is disabled. */
  count?: number
  /** A colour for a `swatch` group, as a CSS colour from the app's data. Also used for the grade dot of bales. */
  swatch?: string
}

export interface FilterRailGroup {
  id: string
  label: string
  /** `checkbox`: a list. `size`: toggle chips. `swatch`: colour dots. `range`: two sliders (price, weight). */
  type: 'checkbox' | 'range' | 'size' | 'swatch'
  options?: FilterRailOption[]
  range?: { min: number; max: number; step?: number; format: (value: number) => string }
  /** Show this many options, then a "Show more" button. */
  collapsedAfter?: number
}

export type FilterRailValue = Record<string, string[] | [number, number]>

export interface FilterRailProps {
  groups: FilterRailGroup[]
  value: FilterRailValue
  onChange: (next: FilterRailValue) => void
  /** The number of results for the current choice; shown on the Apply button of the sheet. */
  resultCount?: number
  onClearAll: () => void
  loading?: boolean
  /** `rail`: a column on a laptop, every change calls `onChange` at once. `sheet`: a bottom sheet, changes wait for Apply. Default: by width. */
  presentation?: 'rail' | 'sheet'
  /** Sheet only. */
  open?: boolean
  /** Sheet only. */
  onClose?: () => void
  labels: {
    title: string
    clearAll: string
    showMore: string
    showLess: string
    apply: (count: number) => string
    /** The accessible name of the sheet. */
    filters: string
    min: string
    max: string
    close?: string
  }
}

export interface ActiveFilterChipsProps {
  chips: Array<{ id: string; label: string }>
  onRemove: (id: string) => void
  onClearAll: () => void
  labels: { remove: (label: string) => string; clearAll: string; region?: string }
}
