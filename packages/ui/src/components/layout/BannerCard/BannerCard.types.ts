import type { ReactNode } from 'react';

export interface BannerCardTile {
  label: string;
  /** Already formatted. */
  value: string;
  /** `warn` draws the tile on the warning fill. @default 'default' */
  tone?: 'default' | 'warn';
}

export interface BannerCardProps {
  /** The banner image. Absent: a plain `backgroundSunken` area. */
  bannerSrc?: string;
  /** The shop's mark: an `MitumbaAvatar` with `shape="square"`, `size={48}` and `ring`. */
  mark: ReactNode;
  /** The shop's name. Empty shows `placeholderName`. */
  name?: string;
  /** Shown when `name` is empty. Example: "Your shop’s name". */
  placeholderName?: string;
  /** The line under the name. Example: "0 listings · Central". */
  line?: string;
  /** Tags at the top right over the banner. */
  tags?: ReactNode;
  /** Two small figures side by side. */
  tiles?: BannerCardTile[];
  /** The action at the foot, for example an "Open shop" button. */
  action?: ReactNode;
  /** A preview frame: an eyebrow and a caption around the card, and the card is inert (nothing in it is focusable). */
  preview?: { eyebrow: string; caption?: string };
  /** Width of the card in px. Fills its container when absent. */
  width?: number;
}
