import type { ElementType, MouseEvent, ReactNode } from 'react'
import type { SxProps, Theme } from '@mui/material/styles'

export interface MediaTileProps {
  /** Makes the whole tile one link. The menu and the action stay separate controls. */
  href?: string
  /** A router link renderer; it must ultimately emit an anchor. */
  linkComponent?: ElementType<{ href: string; className?: string; children?: ReactNode }>
  /** 'own' is a seller's own stock (radius 18, a menu and views); 'buy' is stock to buy (radius 16, a path, a seller and an action). Derived from `seller`, `path` and `action` when omitted. */
  look?: 'own' | 'buy'
  /** The photo. Without `src` a sunken placeholder with an image icon is drawn. The photo is decorative unless `alt` is given. */
  photo?: { src?: string; alt?: string }
  /** The photo height in px. Defaults to 190 ('own') or 110 ('buy'); 96 on a phone grid and 84 for the newest are also used. */
  photoHeight?: number
  /** Over the photo, top left: a StatusChip. */
  topLeft?: ReactNode
  /** Over the photo, bottom left: a StatusChip with `onImage`, for example "2 left". */
  bottomLeft?: ReactNode
  /** Over the photo, top right: a fit tag. */
  topRight?: ReactNode
  /** The line above the title ('buy'), for example "Women · Tops". */
  path?: string
  /** The title. */
  title: string
  /** The price, already formatted. The tile never formats prices or units. */
  price?: string
  /** A note under the price ('buy'), for example "≈ 210 a kg". */
  priceNote?: string
  /** Shown in place of the price when there is none ('own'), for example "No price". */
  emptyPriceLabel?: string
  /** A quiet stat at the right of the price row ('own'): a Material Symbols icon name and its text. */
  stat?: { icon: string; text: string }
  /** The seller row ('buy'): name, place and a verified tick. */
  seller?: { name: string; place?: string; verified?: boolean }
  /** A menu button at the right of the title ('own'), for example a MediaTileMenuButton. */
  menu?: ReactNode
  /** An action under the tile ('buy'): an outline 34 px full-width button. */
  action?: ReactNode
  /** Optional style overrides. */
  sx?: SxProps<Theme>
}

export interface MediaTileMenuButtonProps {
  /** The accessible name, for example "More for Linen blouse". */
  'aria-label': string
  /** Called on click. */
  onClick?: (event: MouseEvent<HTMLButtonElement>) => void
  /** Whether the menu it opens is open. */
  expanded?: boolean
  /** The id of the menu it opens. */
  controls?: string
}