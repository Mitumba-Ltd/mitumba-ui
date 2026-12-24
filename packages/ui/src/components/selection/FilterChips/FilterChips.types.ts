export interface FilterChipOption {
  value: string
  label: string
  /** A number after the label ("To answer 3"). 0 is shown. */
  count?: number
  /** A leading Material Symbols icon name, drawn 16 px. */
  icon?: string
  disabled?: boolean
}

export interface FilterChipsProps {
  options: FilterChipOption[]
  /** The chosen value (single) or values (multiple). */
  value: string | string[]
  /** Called with a string when single and with the full list, in option order, when multiple. */
  onChange: (value: string | string[]) => void
  /** Several chips can be on. Defaults to false: one is always chosen. */
  multiple?: boolean
  /** The accessible name of the group, for example "Filter by state". */
  label: string
  /** The chip height in px: 30, 32 (default) or 34. */
  size?: 30 | 32 | 34
  /** 'pill' (fully round, the default) or 'rounded' (10 px corners). */
  shape?: 'pill' | 'rounded'
  /** Draw a 16 px check on chosen chips (lists such as counties). */
  checkOnSelected?: boolean
  /** Show only the first N chips, then a "+M more" text button that expands the row. */
  collapseAfter?: number
  /** The text of the expand button. Receives the number of hidden chips. Defaults to "+M more". */
  moreLabel?: (hidden: number) => string
  /** Adds a "Select all" text button after the chips (multiple only). It becomes "Clear" once every chip is on. */
  onSelectAll?: () => void
  selectAllLabel?: string
  clearLabel?: string
  /** 'wrap' (default) or 'scroll': one line that scrolls sideways. */
  overflow?: 'wrap' | 'scroll'
  /** Negative side margins for the scroll row so it runs to the screen edge, in px (the page padding). Defaults to 0. */
  bleed?: number
  /** Disables every chip. */
  disabled?: boolean
}