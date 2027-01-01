export interface FactListItem {
  /** Material Symbols name, drawn 21 px in `textSecondary`. */
  icon: string
  /** What the fact is about. */
  label: string
  /** The fact. Text only; mask anything sensitive before passing it. Not drawn by `look="icons"`. */
  value?: string
  /** `look="icons"`: the icon colour. @default 'neutral' */
  tone?: 'neutral' | 'error' | 'success'
}

export interface FactListProps {
  /** The rows, in order. */
  items: FactListItem[]
  /**
   * `icons` draws the chosen settings lists: a card with a small heading and one row per item, an icon and the label in 15 px text,
   * the icon in `tone`. `tiles` is the shop facts grid: two columns, each an icon, the value in bold 14 px and the label under it in 12 px secondary text
   * (no card: the page draws it). `rows` is today's label and value box.
   * @default 'rows'
   */
  look?: 'rows' | 'icons' | 'tiles'
  /** `icons`: the small upper-case heading of the card, for example "We remove". */
  title?: string
  /** Accessible name of the description list. */
  'aria-label'?: string
}
