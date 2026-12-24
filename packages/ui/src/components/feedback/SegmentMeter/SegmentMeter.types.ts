import type { ReactNode } from 'react'

export interface SegmentMeterPart {
  value: number
  tone: 'green' | 'warn' | 'muted'
  label: string
}

export interface SegmentMeterProps {
  /** Equal mode: the number of segments. */
  total?: number
  /** Equal mode: how many segments are filled. Clamped to 0..total. */
  filled?: number
  /** Equal mode: the segment after the filled ones is "current" in this tone. Default 'none'. */
  current?: 'none' | 'warn' | 'error'
  /** Proportional mode: values and tones; widths follow the values. */
  parts?: SegmentMeterPart[]
  /** A fixed segment size (16 x 6, 22 x 8) or 'fill' (segments share the width). Default { width: 'fill', height: 5 }. */
  segment?: { width: number | 'fill'; height: 5 | 6 | 8 | 14 }
  /** The gap between equal segments in px. Default 4. */
  gap?: 3 | 4
  /** The colour of unfilled segments: 'divider' (default, steps) or 'sunken' (usage such as open requests). */
  empty?: 'divider' | 'sunken'
  /** Text beside or under: "2 of 5 open requests", "Step 2 of 5 · Details". */
  caption?: ReactNode
  /** Default 'below'. */
  captionPlacement?: 'before' | 'after' | 'below'
  /** Proportional mode: show the legend under the bar. Default true. */
  showLegend?: boolean
  /** Equal mode: 'progress' (role progressbar, the default) or 'usage' (role meter, for amounts used of a limit). */
  kind?: 'progress' | 'usage'
  /** The accessible value text. Defaults to the caption when it is a string, else "filled of total". */
  valueText?: string
  /** The accessible name. */
  label: string
}
