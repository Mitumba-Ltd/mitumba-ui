export interface LegalLink {
  /** Visible link text. */
  label: string
  /** Where the link goes. The component links to no page by itself. */
  href: string
}

export interface LegalLinksProps {
  /** The links, in order. The app passes them; the component never adds or hides one. */
  links: LegalLink[]
  /** Accessible name of the nav, for example "Legal". */
  'aria-label': string
  /** Centre the row. Defaults to true. */
  center?: boolean
  /** Link colour: 'default' is `textSecondary`; 'onGreen' is white, for a green band. Defaults to 'default'. */
  tone?: 'default' | 'onGreen'
}

/** A run of plain text, or a link. */
export type AgreeSegment = string | LegalLink

export interface AgreeLineProps {
  /** The sentence as text and links, in order. */
  segments: AgreeSegment[]
  /** Centre the sentence. Defaults to true. */
  center?: boolean
}
