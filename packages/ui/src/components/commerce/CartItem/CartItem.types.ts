import type { SxProps, Theme } from '@mui/material/styles'
import type { HeadingLevel } from '../../../types/semantic'

interface CartItemBaseProps {
  /** Technical ID of the item. */
  id: string
  /** URL of the item's image. */
  imageUrl: string
  /** Primary product title (e.g., ARTICLE 42453). */
  title: string
  /** Secondary detail (e.g., COLOR GREEN). */
  subtitle?: string
  /** Availability status (e.g., IN STOCK). */
  status?: string
  
  /** Selected size metadata. */
  size?: string
  /** Available sizes for the dropdown. If not provided, size shows as text only. */
  availableSizes?: string[]
  /** Current quantity. */
  quantity?: number
  /** Maximum selectable quantity (e.g. from stock_quantity). @default 10 */
  maxQuantity?: number
  
  /** Called when the item should be removed. */
  onRemove?: () => void
  /** Called when the quantity is updated. */
  onQuantityChange?: (newQuantity: number) => void
  /** Called when the size is updated. */
  onSizeChange?: (newSize: string) => void

  /**
   * Whether the item is picked for the order. Shown only when `onSelectedChange` is set.
   * @default true
   */
  selected?: boolean
  /**
   * Called when the buyer picks or unpicks the item. When set, a selection circle shows on the card's
   * left: filled and checked when picked, an empty ring when not. An unpicked card is dimmed.
   */
  onSelectedChange?: (selected: boolean) => void
  
  /** A menu on the card, replacing the close button: for example Save for later and Remove. */
  menu?: Array<{ id: 'save-for-later' | 'remove' | string; label: string }>
  /** Called with the chosen item's id. */
  onMenuSelect?: (id: string) => void
  /** The accessible name of the menu button. The title is added. @default 'More' */
  menuLabel?: string
  /** A delivery estimate line under the title, for example "Arrives Thursday". */
  estimateLabel?: string
  /** `select` keeps today's dropdown. `stepper` is a minus, the number and a plus, capped at `maxQuantity`. @default 'select' */
  quantityControl?: 'select' | 'stepper'
  /** Shown beside the stepper when the quantity is at `maxQuantity`, for example "Only 2 left". */
  atLimitLabel?: string
  /** `removed` and `saved` replace the card with a one-line message and an Undo button. @default 'default' */
  state?: 'default' | 'removed' | 'saved'
  /** The message of the `removed` and `saved` states, for example "Removed from your cart". Announced politely. */
  stateLabel?: string
  onUndo?: () => void
  /** The Undo button's text. @default 'Undo' */
  undoLabel?: string
  /** Muted, for a piece that cannot be ordered. */
  dimmed?: boolean
  /**
   * `marketplace` draws the chosen marketplace cart line: a flat card, a round photo, the price top right (with `unitPriceLabel`
   * under it), the status as a pill, and one row with a quantity pill and the remove button or the menu. The default look is unchanged.
   * @default 'default'
   */
  look?: 'default' | 'marketplace'
  /** `marketplace`: the price of one piece under the line price when the quantity is more than one, for example "KSh 2,200 each". */
  unitPriceLabel?: string
  /** Optional style overrides. */
  sx?: SxProps<Theme>
  /**
   * Emits an h1-h6 element for the item title when provided. When omitted the
   * title keeps its current non-heading paragraph element and unchanged visual
   * size/weight/truncation.
   */
  titleLevel?: HeadingLevel
}

/**
 * Props for CartItem. Pass `price` (whole major units, shown in the `MitumbaFormatProvider`
 * currency). `priceKes` is the deprecated name for the same value; when both are set, `price` wins.
 */
export type CartItemProps = CartItemBaseProps &
  (
    | {
        /** Current price in whole major units of the formatting currency. */
        price: number
        /** @deprecated Use `price`. */
        priceKes?: number
      }
    | {
        price?: number
        /** @deprecated Use `price`. */
        priceKes: number
      }
  )
