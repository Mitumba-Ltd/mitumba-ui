import type { HeadingLevel, SemanticDestinationProps } from '../../../types/semantic';

export interface ListingCardProps extends SemanticDestinationProps {
  /** Unique listing identifier */
  id: string;
  /** Listing title — truncated to 2 lines */
  title: string;
  /** Price in whole major units, shown in the `MitumbaFormatProvider` currency. */
  price: number;
  /** Media URLs — first is shown by default, swipeable. Supports images and video (mp4) */
  media: string[];
  /** Seller/store name shown as caption */
  storeName?: string;
  /** Item condition */
  condition?: 'new' | 'like_new' | 'good' | 'fair';
  /** Whether the buyer has saved/wishlisted this item */
  isSaved?: boolean;
  /** Called when the heart icon is toggled */
  onSaveToggle?: (id: string) => void;
  /** Called when the card is tapped/clicked */
  onClick?: (id: string) => void;
  /** Called when "Add to cart" is tapped */
  onAddToCart?: (id: string) => void;
  /** Aspect ratio for the image area while loading (CSS value). @default '4/5' */
  aspectRatio?: string;
  /**
   * Emits an h1-h6 element for the listing title when provided. When omitted the
   * title keeps its current non-heading paragraph element and unchanged visual
   * size/weight/truncation.
   */
  titleLevel?: HeadingLevel;
  /** Read-only preview of how a piece looks to buyers: no swipe, no save toggle, no cart and no link. The card is not focusable. */
  preview?: boolean;
  /** Preview only: the card width in px. The photo is 1.15 times as tall. @default 240 */
  width?: number;
  /** Preview only: shown in place of the price when it is missing (a price of 0), for example "Add a price". */
  missingPriceLabel?: string;
  /** Preview only: the line under the title, for example "S · Like new". */
  meta?: string;
  /**
   * The shop row. The preview draws an initials tile (or the first letters of the name) and an optional verified tick.
   * The interactive card draws the avatar (or the tile), the name and the rating label, and links when `href` is set.
   * `null` or omitted: no row (the plain `storeName` caption stays).
   */
  shop?: { name: string; initials?: string; verified?: boolean; avatarUrl?: string; ratingLabel?: string; href?: string } | null;
  /** A flag over the photo, top left, for example "New today". Never smaller than 12 px. */
  flagText?: string;
  /** The earlier price, already formatted by the app, struck through beside the price. With `dropPercentLabel` it also shows a green drop tag. */
  wasPriceLabel?: string;
  /** The drop, already formatted, for example "-21%". */
  dropPercentLabel?: string;
  /** A line under the title, for example "M · Good condition". Interactive card; the preview keeps `meta`. */
  metaLine?: string;
  /**
   * `sold`: the photo is dimmed and a Sold chip sits on it. `not-orderable`: the price is muted and `statusLabel` says why.
   * @default 'available'
   */
  status?: 'available' | 'sold' | 'not-orderable';
  /** The text of the status chip or reason. Default for `sold`: "Sold". */
  statusLabel?: string;
  /** `saved` or `unsaved` draws the heart as a toggle (`aria-pressed`); `hidden` removes it (Recently viewed). Overrides `isSaved`. */
  saveState?: 'saved' | 'unsaved' | 'hidden';
  /**
   * `plain` is the chosen Home row card (Recently viewed, a row per followed shop): no border or fill, a square photo with a 12 px corner, the price first, then the title on one line and the `metaLine` (or the shop line). No cart button and no condition badge; the heart shows only when `onSaveToggle` is set and `saveState` is not `hidden`. Default keeps the bordered card.
   * @default 'card'
   */
  look?: 'card' | 'plain';
  /** Preview only: the visually hidden caption of the figure. @default 'Preview: how buyers see it' */
  previewLabel?: string;
}

/** The props the read-only preview card reads. */
export type ListingCardPreviewProps = Pick<
  ListingCardProps,
  'title' | 'price' | 'media' | 'width' | 'missingPriceLabel' | 'meta' | 'shop' | 'storeName' | 'previewLabel'
>;
