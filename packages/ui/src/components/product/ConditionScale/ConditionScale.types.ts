export interface ConditionScaleProps {
  /** The steps, from best to worst or the other way round, as the app names them. The library names none. */
  steps: Array<{ id: string; label: string }>
  /** The id of the piece's step. */
  value: string
  /** One line on what the step means, for example "Worn a few times, no marks." */
  description?: string
  labels?: { title: string }
}

export interface FlawNoteProps {
  /** The shop's own words. Empty: the "no flaws" text is shown. */
  text: string
  photoUrl?: string
  /** Opens the flaw photo in the gallery. */
  onOpenPhoto?: () => void
  labels: { title: string; viewPhoto: string; none?: string }
}
