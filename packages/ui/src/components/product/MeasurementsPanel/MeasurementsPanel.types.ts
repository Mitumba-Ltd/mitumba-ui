import type React from 'react'

export interface MeasurementsPanelProps {
  /** The size, for example "M". */
  sizeLabel: string
  /** The fit in a few words, for example "Fits true to size". */
  fitLabel?: string
  /** The measurements. Empty or omitted: only the size line is drawn, with no disclosure. */
  rows?: Array<{ label: string; value: string }>
  /** Reports the unit choice; the app converts the values. */
  unitToggle?: { value: string; options: Array<{ value: string; label: string }>; onChange: (value: string) => void }
  sizeGuideHref?: string
  defaultOpen?: boolean
  labels: { show: string; hide: string; sizeGuide: string; title: string; unit?: string; measurements?: string }
  linkComponent?: React.ElementType
  /**
   * `marketplace` draws the chosen folded-away block: one card of disclosure rows (icon, title, chevron) that open one at a
   * time, the open one showing a two-column list. Without `sections` it draws Size, Measurements and Size guide rows from the props.
   * @default 'default'
   */
  look?: 'default' | 'marketplace'
  /** `marketplace`: the rows. `rows` draws a two-column list, `content` replaces it, `href` makes the row a link instead of a disclosure. */
  sections?: Array<{ id: string; icon: string; title: string; rows?: Array<{ label: string; value: string }>; content?: React.ReactNode; href?: string; defaultOpen?: boolean }>
}
