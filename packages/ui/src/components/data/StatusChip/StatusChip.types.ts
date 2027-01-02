/** The colour pair of a StatusChip. */
export type ChipTone = 'done' | 'info' | 'warn' | 'earth' | 'muted' | 'error' | 'neutral' | 'sold' | 'removed' | 'solid'

export interface StatusChipProps {
  /** The text. A state is never shown by colour alone. */
  label: string
  /** Colour pair. `solid` is white text on the dark brand green (the "Cheapest" tag). `sold` and `removed` use the `chipSold` and `chipRemoved` tokens. Defaults to 'neutral'. */
  tone?: ChipTone
  /** A 6 px dot of the text colour before the label. Defaults to true for size 'md' and false for 'sm' and 'xs'. */
  dot?: boolean
  /** 'md' is 24 px high (states), 'sm' 22 px (tags: roles, kinds), 'xs' 20 px (a quiet "Estimate" tag). Defaults to 'md'. */
  size?: 'md' | 'sm' | 'xs'
  /** 'pill' (fully rounded, the default) or 'tag' (7 px corners, 6 px at 'xs'). */
  shape?: 'pill' | 'tag'
  /** An optional leading Material Symbols icon name, drawn 14 px. */
  icon?: string
  /** Over a photo: 94% white behind the text. */
  onImage?: boolean
}

export type DeadlineTone = 'overdue' | 'urgent' | 'calm' | 'quiet'

export interface DeadlineChipProps {
  /** Already-worded text, for example "3 h left" or "Overdue by 2 h". The chip never works out time. */
  label: string
  /** 'overdue' is solid red, 'urgent' warm, 'calm' a bordered pill, 'quiet' plain text with no box. */
  tone: DeadlineTone
  /** A Material Symbols icon name. Defaults to 'error' for 'overdue' and 'schedule' otherwise. Not drawn for 'quiet'. */
  icon?: string
  /** Draws the quiet text at 12 px instead of 12.5 px. */
  dense?: boolean
}

export interface CountBadgeProps {
  /** The number to show. */
  count: number
  /** 'warn' is solid warning, 'soft' the light warning fill, 'unread' solid dark green. Defaults to 'soft'. */
  tone?: 'warn' | 'soft' | 'unread'
  /** 20 px (default) or 18 px. */
  size?: 20 | 18
  /** Accessible text, for example "3 orders need you". Required when the number stands alone. */
  label?: string
  /** The largest number shown; above it the badge reads "99+". Defaults to 99. */
  max?: number
  /** Draw the badge at 0. Defaults to false: a zero count draws nothing. */
  showZero?: boolean
  /** The look of a badge that sits on an icon in the shell header: a 2 px ring in the surface colour, heading font, 800 weight. @default false */
  onIcon?: boolean
}
