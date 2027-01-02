import type React from 'react'
import type { SxProps, Theme } from '@mui/material/styles'
import type { HeadingLevel, SemanticDestinationProps } from '../../../types/semantic'

export interface StoreCardProps extends SemanticDestinationProps {
  /** Store display name */
  name: string
  /** Store avatar/logo URL */
  avatarUrl?: string
  /** Subtitle line (e.g. "12 listings · Fashion") */
  subtitle?: string
  /** Called when card is clicked */
  onClick?: () => void
  /** Optional sx override */
  sx?: SxProps<Theme>
  /**
   * Emits an h1-h6 element for the store name when provided. When omitted the
   * name keeps its current non-heading paragraph element and unchanged visual
   * size/weight/truncation.
   */
  titleLevel?: HeadingLevel
  /** Up to three recent pieces, shown as a strip over the card. Setting any of the next props gives the shop card of the redesigned browse pages. */
  coverImages?: string[]
  cityLabel?: string
  ratingLabel?: string
  followerCountLabel?: string
  /** A verified tick after the name. Needs `verifiedLabel` for assistive technology. */
  verified?: boolean
  verifiedLabel?: string
  /** Beside the name, normally a `FollowButton`. It sits outside the link, so the card has no nested controls. */
  followSlot?: React.ReactNode
  /** `marketplace` draws the chosen home shop card: a joined 120 px photo strip, a soft green initials avatar, a 16 px bold name and the `footerLabel` line under the row. Default keeps the current rich card.
   * `inset` is the chosen shop directory card (`route-shops`): up to three square rounded photos inset on a padded card, then the shop line (40 px avatar, name, city and rating) with `followSlot`, then `footerLabel`.
   * `latest` is the chosen Following card (`following-page`): the shop line (44 px avatar) with `badge` and `menuSlot` on the right, then the newest pieces as up to six square photos (three on a phone). */
  look?: 'marketplace' | 'inset' | 'latest'
  /** A quiet line under the row, for example the piece count and reply time. Used with `look="marketplace"`. */
  footerLabel?: string
  /** `look="latest"`: a small green tag beside the menu, for example "3 new". */
  badge?: string
  /** `look="latest"`: the shop's menu button (unfollow), beside the `badge`. It sits outside the link. */
  menuSlot?: React.ReactNode
}
