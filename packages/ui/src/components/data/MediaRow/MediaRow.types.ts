import type { ElementType, MouseEvent, ReactNode } from 'react'

/** The leading picture of a row. */
export type MediaLead =
  | {
      kind: 'photo'
      /** Image URL. Without it the box is drawn empty on the sunken fill. */
      src?: string
      /** Alt text. The photo is decorative (empty alt) unless this is given. */
      alt?: string
      /** Side in px. Radius is 9 for 30 to 38 and 12 for 46 to 56. Defaults to 56. */
      size?: 30 | 36 | 38 | 46 | 52 | 56
      /** Corner radius in px when the design differs from the size's default (the marketplace order rows draw 56 px photos at 10). */
      radius?: number
    }
  | {
      /** Any node: an AvatarMark, a shop mark. The caller sizes it. */
      kind: 'mark'
      node: ReactNode
    }
  | {
      kind: 'avatar'
      /** One or two letters. */
      initials: string
      size?: 32 | 36
      /** 'sunken' (default) or 'brand' (dark green fill, white letters: the signed-in member). */
      tone?: 'sunken' | 'brand'
    }
  | {
      kind: 'icon'
      /** A Material Symbols name. */
      icon: string
      size?: 36 | 38 | 46
      tone?: 'neutral' | 'done' | 'brand'
      /** 'tile' (default, rounded square) or 'round' (a circle, for an invitation). */
      shape?: 'tile' | 'round'
    }
  | {
      /** The dashed 46 px "add" box. */
      kind: 'add'
    }

/** The look of the title. */
export type MediaTitleStyle = 'row' | 'row-sm' | 'shop' | 'activity'

export interface MediaSelect {
  checked: boolean
  /** The checkbox name, for example "Select Wax print fabric". */
  label: string
  onChange: (checked: boolean) => void
}

export interface MediaRowProps {
  /** The leading picture. */
  lead?: MediaLead
  /** The first line. Ellipsis on one line. */
  title: ReactNode
  /** A StatusChip of size 'sm' drawn after the title. */
  titleTag?: ReactNode
  /** Lets the `titleTag` drop under the title when the row is too narrow, instead of shortening the title with an ellipsis, and lets the meta line wrap (the marketplace returns rows on a phone). Default false. */
  titleTagWrap?: boolean
  /** One line under the title, ellipsis. Bold parts are allowed. */
  meta?: ReactNode
  /** A row of StatusChip and DeadlineChip under the meta. */
  chips?: ReactNode
  /** Columns, an amount, a select or a menu button on the right. Buttons and selects in it are their own tab stops. */
  trailing?: ReactNode
  /** A 22 px chevron_right in textTertiary after the trailing content. */
  chevron?: boolean
  /** Makes the whole row one link. */
  href?: string
  /** The link component, for example Next's Link. Defaults to 'a'. */
  linkComponent?: ElementType
  /** Makes the whole row one button (when there is no href). */
  onClick?: () => void
  /** Greenlight fill with a 3 px green bar at the left. A link or button row gets aria-current="true". */
  selected?: boolean
  /** 'regular' (12 px 18 px) or 'compact' (12 px 14 px, gap 12). Defaults to 'regular'. */
  density?: 'regular' | 'compact'
  /** Its own white card with a 16 px radius and a border instead of a divider line. */
  separated?: boolean
  /** The look of the title: 'row' 700 14 px (default), 'row-sm' 700 13.5 px, 'shop' 800 15 px in the heading font (14.5 px compact), 'activity' 500 13.5 px. */
  titleStyle?: MediaTitleStyle
  /** Meta size in px: 12.5 (default) or 12. */
  metaSize?: 12 | 12.5 | 13
  /** A checkbox before the lead. */
  select?: MediaSelect
  /** The accessible name of the link or button. Defaults to the title, meta and chips text. */
  accessibleName?: string
  /** 'div' (default) or 'li' inside a list. */
  component?: 'div' | 'li'
}

export interface MediaTableColumn {
  key: string
  /** The head label. */
  label: string
  /** Width in px or any CSS width. The first column takes the rest. */
  width?: number | string
  align?: 'start' | 'end'
  /** Keep this column's cell in the stacked phone row (it goes into the trailing slot). */
  keepOnPhone?: boolean
}

export type MediaTableRow = { id: string } & Omit<MediaRowProps, 'select' | 'component'> & {
  /** Cell content by column key (every column but the first). */
  cells?: Record<string, ReactNode>
}

export interface MediaTableProps {
  /** Head labels. The first column is the row body (lead, title, meta, chips); the others read from each row's `cells`. */
  columns: MediaTableColumn[]
  rows: MediaTableRow[]
  /** A checkbox in every row and in the head. */
  selectable?: boolean
  selectedIds?: string[]
  onSelectionChange?: (ids: string[]) => void
  /** A visually hidden table caption (also the list name on a phone). */
  caption?: string
  /** The label of the head checkbox. Defaults to "Select all". */
  selectAllLabel?: string
  /** The hidden head label of the trailing column (menus). Defaults to "Actions". */
  actionsLabel?: string
  /** Builds the checkbox name from a row's title text. Defaults to "Select {title}". */
  selectLabel?: (row: MediaTableRow) => string
}

export interface MediaRowMenuButtonProps {
  /** The accessible name, for example "More for Wax print fabric". */
  label: string
  onClick?: (event: MouseEvent<HTMLButtonElement>) => void
  /** Sets aria-expanded. */
  expanded?: boolean
  /** The glyph. Defaults to 'more_horiz'. */
  icon?: string
}

