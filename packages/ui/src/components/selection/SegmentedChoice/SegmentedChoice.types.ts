import type { ReactNode } from 'react'

export interface SegmentedChoiceOption {
  /** The value passed to `onChange` when this option is chosen. */
  value: string
  /** The option's title, for example "Registered business". */
  title: string
  /** One line under the title. */
  description?: string
  /** Right-hand text, for example a fee: "- 150". Read as part of the option's description. */
  aside?: ReactNode
  /** The leading Material Symbols icon name when `marker` is 'icon'. */
  icon?: string
  /** The option cannot be chosen: it is drawn on `background` in quiet text and arrow keys skip it. */
  disabled?: boolean
}

export interface SegmentedChoiceProps {
  /** The group's accessible name; shown as a label above when `showLabel`. */
  label: string
  /** Draw `label` above the options. Default false (the group is still named by it). */
  showLabel?: boolean
  /** Two or three options, side by side at every width (the 'row' layout). */
  options: SegmentedChoiceOption[]
  /** The chosen value, or null when none is chosen. */
  value: string | null
  onChange: (value: string) => void
  disabled?: boolean
  /** 'row' (side by side, the default), 'stack' (full-width cards one under another) or 'grid' (`columns` columns). */
  layout?: 'row' | 'stack' | 'grid'
  /** The number of columns of the 'grid' layout. Defaults to 2. A grid with the 'radio' marker is one column below 600 px. */
  columns?: 2 | 3 | 4
  /** 'none' (the default), 'radio' (a 20 px dot) or 'icon' (a 22 px icon from each option's `icon`). */
  marker?: 'none' | 'radio' | 'icon'
  /** The chosen card's fill: 'tint' (`greenTint`, the default) or 'light' (`greenLight`). */
  selectedFill?: 'tint' | 'light'
  /** Card padding: 'regular' (14 px; 12 px 14 px in a radio grid) or 'compact' (12 px). */
  density?: 'regular' | 'compact'
}