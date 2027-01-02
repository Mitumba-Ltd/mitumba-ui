export interface ResponsePoint {
  /** An ISO time. */
  t: string
  /** Milliseconds. */
  value: number
}

export interface ResponseSeries {
  /** The legend text, for example "Median" or "Slowest 5%". */
  label: string
  /** `primary` is the green line, `warning` the orange one. */
  tone: 'primary' | 'warning'
  /** Oldest first. */
  points: ResponsePoint[]
}

export interface ResponseGraphProps {
  /** One or two series. */
  series: ResponseSeries[]
  /** The text alternative. Omitted, the component builds "Median: 330 ms; 120 ms to 900 ms" from the series. */
  ariaLabel?: string
  /** Formats an ISO time (the first and last time under the chart). */
  formatTime: (iso: string) => string
  /** Formats a value in milliseconds, for example "330 ms". */
  formatValue: (ms: number) => string
  /** The height of the plot in px. @default 150 */
  height?: number
  /** Shown instead of the chart when no series has 2 points. */
  emptyText: string
}
