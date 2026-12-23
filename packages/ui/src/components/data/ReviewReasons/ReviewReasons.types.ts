export interface ReviewReason {
  /** Stable id, passed to `onFix`. */
  id: string
  /** The part the reason is about, for example "Proof of stock". */
  title: string
  /** The reviewer's words, shown as plain text (no markup). */
  reason: string
}

export interface ReviewReasonsProps {
  reasons: ReviewReason[]
  /** The link text on each card, for example "Fix". Its accessible name adds the part's title. */
  fixLabel: string
  /** Called with the reason's id from the link. */
  onFix: (id: string) => void
  /** Reasons marked as fixed: their card shows a check and `fixedLabel` instead of the link. */
  fixedIds?: string[]
  /** The text shown on a fixed card, for example "Fixed". Defaults to "Fixed". */
  fixedLabel?: string
  /** Heading level of each card's title (the page decides). Default 3. */
  headingLevel?: 2 | 3 | 4 | 5 | 6
}
