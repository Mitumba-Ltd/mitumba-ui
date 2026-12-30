import type React from 'react'

export interface SizeGuideTableProps {
  /** The size columns, for example XS, S, M, L. */
  columns: string[]
  /** One row per measurement, with one value per column. */
  rows: Array<{ label: string; values: string[] }>
  /** Reports the unit choice; the app converts the values. */
  unit?: { value: string; options: Array<{ value: string; label: string }>; onChange: (value: string) => void }
  /** The table's caption, for example "Dresses and tops". Always present for assistive technology. */
  caption: string
  /** The measurement column stays in view while a wide table scrolls. @default true */
  stickyFirstColumn?: boolean
  /** The accessible name of the unit toggle. */
  unitLabel?: string
}

export interface HowToMeasureProps {
  steps: Array<{ title: string; text: string; illustration?: React.ReactNode }>
  /** The heading above the steps. */
  title?: string
}
