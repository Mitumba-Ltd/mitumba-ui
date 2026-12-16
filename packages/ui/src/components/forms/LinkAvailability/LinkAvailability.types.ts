export interface LinkAvailabilityProps {
  /** The result of the last check: 'free' or 'taken'. */
  status: 'free' | 'taken'
  /** Text before the slug, shown in full unless `short`. Example: "go.example.com/s/". */
  base: string
  /** The slug that was checked. */
  slug: string
  /** Show only "/s/<slug>" (for a phone). Defaults to false. */
  short?: boolean
  /** Sentence ending after the link when free. Example: "is yours". */
  freeLabel: string
  /** Sentence ending after the link when taken. Example: "is taken. Pick one of these:". */
  takenLabel: string
  /** The suggested slugs, normally two. Shown as chips when taken. */
  suggestions?: string[]
  /** The suggestion currently chosen (drawn ticked, `aria-pressed`). */
  selected?: string
  /** Called with the slug when a chip is pressed. */
  onSelect?: (slug: string) => void
  /** A newer check is running: the last result stays and `aria-busy` is set. */
  pending?: boolean
}
