import type { ReactNode } from 'react'

export type AvatarSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl'
export type AvatarOverlap = 'tight' | 'standard' | 'relaxed'

export interface MitumbaAvatarProps {
  /** Display name for initials fallback and meta text. Isaac Stanley -> IS. */
  name?: string
  /** URL of the profile image. */
  imageUrl?: string
  /** Size of the avatar. xs(24), sm(32), md(44), lg(64), xl(80). Defaults to 'md'. With `shape="square"` any size in px (40, 42, 44, 46, 48, 60, 72 in the designs). */
  size?: AvatarSize | number
  /** `circle` is the existing avatar. `square` is a shop's mark: a rounded square with the initials or the logo. @default 'circle' */
  shape?: 'circle' | 'square'
  /** `circle` only: `soft` is the shell's account avatar (light green fill, dark green initials in the heading font, no ring or shadow). @default 'solid' */
  appearance?: 'solid' | 'soft'
  /** `square` only: the colour pair of the mark. @default 'green' */
  tone?: 'earth' | 'green' | 'info' | 'ink'
  /** `square` only: a 3 px white ring, for a mark that overlaps a banner. */
  ring?: boolean
  /** `square` only: draws the mark as an image with this name. Without it the mark is decorative (`aria-hidden`). */
  alt?: string
  /** Optional element rendered as a badge on the bottom-right corner. */
  badge?: ReactNode
  
  /** Requirement 4: Presence status dot (bottom-right). */
  status?: 'online' | 'offline'
  /** Requirement 2: Action icon overlay (bottom-right). Overrides status if both provided. */
  actionIcon?: ReactNode
  /** Requirement 3: Numeric/text notification badge (top-right). */
  notificationCount?: number | string
  /** Custom color for notification badge. Defaults to error red. */
  notificationColor?: string
  
  /** Requirement 5 & 6: Alignment of name/subtitle text. */
  textAlignment?: 'side' | 'bottom'
  /** Supporting text for side-alignment metadata. */
  subtitle?: string
  
  /** Requirement 7: Trigger the "new event" spinning border animation (dots-to-solid). */
  hasNewEvent?: boolean
  /** Requirement 8: Value 0-100 for concentric progress stroke (e.g. profile completeness). */
  progress?: number
  /** Requirement 9: Show selected state with tick icon at bottom-right. */
  selected?: boolean
  
  /** Requirement 10: internal prop for stacked styling. */
  isStacked?: boolean
  /** Requirement 11: internal prop for stacked CTA button. */
  isCTA?: boolean
  /** Requirement 12: internal prop for numeric overflow circle. */
  overflowCount?: number

  /** Called when the avatar/content is clicked. */
  onClick?: () => void
}

export interface MitumbaAvatarGroupProps {
  /** Collection of MitumbaAvatar components. */
  children: ReactNode
  /** Maximum number of avatars to display before adding overflow. Defaults to 5. */
  max?: number
  /** Manual total count if different from children.length. */
  total?: number
  /** Size for all avatars in the group. */
  size?: AvatarSize
  /** How much the avatars should overlap. Defaults to 'relaxed' (least overlap). */
  overlap?: AvatarOverlap
  /** Requirement 11: Adds a CTA '+' button at the end of the stack. */
  onAdd?: () => void
}
