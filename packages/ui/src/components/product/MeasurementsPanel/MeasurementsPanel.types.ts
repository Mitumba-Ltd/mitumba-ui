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
  labels: { show: string; hide: string; sizeGuide: string; title: string; unit?: string }
  linkComponent?: React.ElementType
}
