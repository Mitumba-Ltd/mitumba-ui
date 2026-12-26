import type { ElementType, ReactNode } from 'react';

export interface ActionTileProps {
  /** A Material Symbols name, drawn 24 px. */
  icon: string;
  /** The tile's text and accessible name. */
  label: string;
  /** Makes the tile a link. */
  href?: string;
  /** Makes the tile a button when there is no `href`; also called when a link is pressed. */
  onClick?: () => void;
  /** A host-router link renderer; it must ultimately emit an anchor. Used with `href`. */
  linkComponent?: ElementType<{ href: string; children?: ReactNode }>;
  /** The main tile: a `greenDark` fill with white icon and text. */
  main?: boolean;
}

export interface ActionTileGroupProps {
  /** `ActionTile`s. */
  children: ReactNode;
  /** The number of columns on a laptop. Under the phone breakpoint the tiles stack in one column. @default 3 */
  columns?: number;
  /** Accessible name of the list, for example "Next steps". */
  label?: string;
}
