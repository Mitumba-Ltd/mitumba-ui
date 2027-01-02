export interface TimelineUpdate {
  /** An ISO time. */
  at: string
  /** The status word, already translated, for example "Investigating". */
  status: string
  body: string
}

export interface IncidentTimelineProps {
  /** In any order: the component sorts them newest first. */
  updates: TimelineUpdate[]
  /** Formats an ISO time for the reader. The page picks the time zone and the language. */
  formatTime: (iso: string) => string
  /** The accessible name of the list. */
  label?: string
}
