import type React from 'react'
import type { SxProps, Theme } from '@mui/material/styles'
import type { HeadingLevel, SemanticDestinationProps } from '../../../types/semantic'

export type OrderCardStatus =
  | 'pending'
  | 'paid'
  | 'confirmed'
  | 'shipped'
  | 'delivered'
  | 'completed'
  | 'cancelled'
  | 'disputed'

export interface OrderCardBaseProps extends SemanticDestinationProps {
  /** Order short ID (e.g. first 8 chars) */
  orderShortId: string
  /** Listing/item title */
  title: string
  /** Item image URL. Used when `images` is not given. */
  imageUrl?: string
  /**
   * Photos of the order's items, first item first. Up to four are drawn as a stack, the first on
   * top. When given, it replaces `imageUrl`.
   */
  images?: readonly string[]
  /**
   * Units in the order. When more than one, the card says how many ("3 items") and the stack shows
   * how many are not pictured.
   */
  itemCount?: number
  /** Delivery fee in whole major units of the formatting currency. */
  deliveryFee?: number
  /** @deprecated Use `deliveryFee`. */
  deliveryFeeKes?: number
  /** Current order status */
  status: OrderCardStatus
  /** Order creation date string */
  createdAt: string
  /** Called when the card surface is activated (open the order). */
  onClick?: () => void
  /**
   * Called when the Track action is activated. Fires independently of the card
   * surface (activation is isolated via stopPropagation). The Track action renders
   * only when this is set, the card is interactive (href or onClick present), and
   * the order is `shipped`: there is no package to track before that.
   */
  onTrack?: () => void
  /** Optional sx override */
  sx?: SxProps<Theme>
  /**
   * Emits an h1-h6 element for the order title when provided. When omitted the
   * title keeps its current non-heading paragraph element and unchanged visual
   * size/weight/truncation.
   */
  titleLevel?: HeadingLevel
  /**
   * `marketplace` draws the chosen buyer orders row (`or-list` B, the phone of D): a flat 16 px card with a 60 px photo, the title with a
   * status chip, "shop · #order · date", a seven-step progress track and one line for what happens next. It reads `shopName`,
   * `dateLabel`, `statusChip`, `progress` and `nextLabel`; the money and delivery fee are not drawn. Default unchanged.
   * @default 'default'
   */
  look?: 'default' | 'marketplace'
  /** `marketplace`: the shop's name. */
  shopName?: string
  /** `marketplace`: the order date as the app words it, for example "Mon 28 Dec". Defaults to `createdAt`. */
  dateLabel?: string
  /** `marketplace`: a `StatusChip` drawn after the title. */
  statusChip?: React.ReactNode
  /** `marketplace`: where the order is on the seven steps: the number of finished steps (0 to 7). The step after them is the current one. Omitted: no track. */
  progress?: number
  /** `marketplace`: what happens next, for example "Collect it. Code 4827". */
  nextLabel?: string
  /** `marketplace`: `action` draws the next line bold in green (the buyer must act), `quiet` in grey. @default 'quiet' */
  nextTone?: 'action' | 'quiet'
}

/**
 * Props for OrderCard. Pass `total` (whole major units, shown in the `MitumbaFormatProvider`
 * currency). `totalKes` is the deprecated name; when both are set, `total` wins.
 */
export type OrderCardProps = OrderCardBaseProps &
  (
    | {
        /** Total order amount in whole major units. */
        total: number
        /** @deprecated Use `total`. */
        totalKes?: number
      }
    | {
        total?: number
        /** @deprecated Use `total`. */
        totalKes: number
      }
  )
