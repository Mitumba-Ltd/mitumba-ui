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
  /** Preview only: the shop row, with an initials tile and an optional verified tick. */
  shop?: { name: string; initials: string; verified?: boolean };
  /** Preview only: the visually hidden caption of the figure. @default 'Preview: how buyers see it' */
  previewLabel?: string;
}

/** The props the read-only preview card reads. */
export type ListingCardPreviewProps = Pick<
  ListingCardProps,
  'title' | 'price' | 'media' | 'width' | 'missingPriceLabel' | 'meta' | 'shop' | 'storeName' | 'previewLabel'
>;
