import type { VAZIShowcaseItem } from '../VAZIShowcase/VAZIShowcase.types';
import type { HeadingLevel } from '../../../types/semantic';

export interface VAZIHeroOutfit {
  /** Unique outfit ID */
  id: string;
  /** Model media URL — .webm (alpha) or image */
  modelMediaUrl: string;
  /** Media type */
  modelMediaType: 'video' | 'image';
  /** Accessibility description */
  modelAlt: string;
  /** Outfit name */
  name: string;
  /** Items in this outfit */
  items: VAZIShowcaseItem[];
  /** Total price, whole major units of the `MitumbaFormatProvider` currency */
  totalPrice: number;
  /** `look="stage"`: the model photos of the stage, left to right. The middle one is the look's own and is drawn largest; fewer than five photos are centred. Omitted: `modelMediaUrl` alone. */
  photos?: { url: string; alt: string }[];
}

export type VAZIHeroLook = 'default' | 'stage';

export interface VAZIHeroSpotlightProps {
  /** Outfits to display as standing models */
  outfits: VAZIHeroOutfit[];
  /** Section title — defaults to "VAZI Featured" */
  title?: string;
  /** Called when "Shop" is tapped in the popover */
  onShopLook?: (outfitId: string) => void;
  /** Called when an item in the popover is tapped */
  onItemClick?: (listingId: string) => void;
  /** Called when "See all" is tapped */
  onSeeAll?: () => void;
  /**
   * Emits the section title as an h1-h6 heading when provided; omission
   * preserves the existing non-heading markup (backward compatible).
   */
  titleLevel?: HeadingLevel;
  /**
   * When supplied, the "See all" control renders as an anchor to this
   * destination (in addition to firing `onSeeAll`); omission keeps it a
   * native button.
   */
  seeAllHref?: string;
  /**
   * `stage` draws one look at a time as the chosen marketplace feed: a header with the VAZI flag and
   * "Look 01 of 20 · name", a staggered row of model photos and a floating "This look" panel on a laptop,
   * and a full-bleed photo with a bottom sheet and "swipe for next" on a phone. Default `default` keeps the row of models.
   */
  look?: VAZIHeroLook;
  /** `stage`: the look shown, controlled. */
  activeIndex?: number;
  /** `stage`: the look shown at first when uncontrolled. Default 0. */
  defaultIndex?: number;
  /** `stage`: called when a swipe, an arrow key or a dot changes the look. */
  onIndexChange?: (index: number) => void;
  /** `stage`: how many looks exist in all, when `outfits` is only the loaded page. Default `outfits.length`. */
  lookCount?: number;
  /** `stage`: copy, in the order shown. Defaults are English. */
  labels?: { flag?: string; look?: (n: string, count: string, name: string) => string; thisLook?: (count: number) => string; total?: string; shop?: string; pieces?: (count: number) => string; swipe?: string };
}
