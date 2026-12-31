export interface ConditionScaleProps {
  /** The steps, from best to worst or the other way round, as the app names them. The library names none. */
  steps: Array<{ id: string; label: string }>
  /** The id of the piece's step. */
  value: string
  /** One line on what the step means, for example "Worn a few times, no marks." */
  description?: string
  labels?: { title: string }
  /** `marketplace`: thin bars all dark up to the piece's step (taller there), 12 px heading-font labels. @default 'default' */
  look?: 'default' | 'marketplace'
}

export interface FlawNoteProps {
  /** The shop's own words. Empty: the "no flaws" text is shown. */
  text: string
  photoUrl?: string
  /** Opens the flaw photo in the gallery. */
  onOpenPhoto?: () => void
  labels: { title: string; viewPhoto: string; none?: string }
  /** `marketplace`: an amber card with the photo (72 px) on the left and the words beside it, no title or icon. @default 'default' */
  look?: 'default' | 'marketplace'
  /** `marketplace`: a bold lead before the text, for example "1 flaw." */
  summary?: string
}
