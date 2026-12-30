import type { HeadingLevel } from '../../../types/semantic';

export interface VAZIShowcaseItem {
  /** Listing ID */
  id: string;
  /** Item title */
  title: string;
  /** Price, whole major units of the `MitumbaFormatProvider` currency */
  price: number;
  /** Listing thumbnail URL */
  imageUrl: string;
  /** Tap-photo: where the piece sits on the look photo, in percent of the photo (0 to 100). Omitted: no hotspot, the piece shows in the list only. */
  hotspot?: { x: number; y: number };
  /** Tap-photo: one line under the title, e.g. "Size M · Good · in sage". */
  detail?: string;
  /** Tap-photo: the shop that sells the piece. */
  shopName?: string;
  /** Tap-photo: `sold` when the piece went while being added: it is struck out and cannot be added. Default `available`. */
  status?: 'available' | 'sold';
}

export interface VAZIShowcaseOutfit {
  /** Unique outfit ID */
  id: string;
  /** Tap-photo: the look's name, e.g. "Weekend Casual". */
  title?: string;
  /** Tap-photo: one line under the name. */
  description?: string;
  /** Model media URL — .webm (alpha) for video, .png for image */
  modelMediaUrl: string;
  /** Media type */
  modelMediaType: 'video' | 'image';
  /** Model description for accessibility */
  modelAlt: string;
  /** Items that make up this outfit */
  items: VAZIShowcaseItem[];
  /** Total outfit price, whole major units of the `MitumbaFormatProvider` currency */
  totalPrice: number;
}

export interface VAZIShowcaseProps {
  /** Array of outfits to display in the showcase */
  outfits: VAZIShowcaseOutfit[];
  /** Currently focused outfit index */
  activeIndex?: number;
  /** Called when the active outfit changes (scroll/click) */
  onIndexChange?: (index: number) => void;
  /** Called when a listing item is tapped */
  onItemClick?: (listingId: string) => void;
  /** Called when "Shop this look" is tapped */
  onShopAll?: (outfitId: string) => void;
  /** Called when user saves/likes a look */
  onSaveLook?: (outfitId: string) => void;
  /** Called when "Share" is tapped — copies link to clipboard, not video export */
  onShare?: (outfitId: string) => void;
  /** `list` (default): the runway feed. `tap-photo`: one look photo with a tappable hotspot per piece and a list beside it. */
  interaction?: 'list' | 'tap-photo';
  /** Tap-photo: the piece whose card is open. Controlled; omit for none. */
  activeItemId?: string | null;
  /** Tap-photo: called with a piece id when its hotspot or row is tapped, or null when the card is closed. */
  onActiveItem?: (id: string | null) => void;
  /** Tap-photo: called when "Swap" is tapped on a piece's card. */
  onSwap?: (itemId: string) => void;
  /** Tap-photo: called when "Add" is tapped on a piece's card. */
  onAddItem?: (itemId: string) => void;
  /** Tap-photo: label of the add-everything button. Default "Add complete look to cart". */
  addAllLabel?: string;
  /** Whether the showcase is loading (shows skeleton silhouettes) */
  loading?: boolean;
  /** Auto-advance to next outfit every N ms. Set to 0 or undefined to disable. */
  autoAdvanceMs?: number;
  /** Background audio URL — royalty-free fashion/lifestyle ambient track */
  audioUrl?: string;
  /** Whether audio is muted — defaults to true (user must opt-in) */
  muted?: boolean;
  /**
   * Emits the primary showcase title ("LOOK NN") as an h1-h6 heading when
   * provided; omission preserves the existing non-heading markup.
   */
  titleLevel?: HeadingLevel;
  /**
   * Emits the per-panel section titles ("This look") as an h1-h6 heading when
   * provided; omission preserves the existing non-heading markup.
   */
  sectionTitleLevel?: HeadingLevel;
}
