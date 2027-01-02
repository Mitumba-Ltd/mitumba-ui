/** Named dimensions in px that the marketplace designs fix and that are not a spacing step. */
export const sizes = {
  /** The smallest touch target. */
  tapTarget: 44,
  /** A shop or category photo beside a line of text, and its larger form. */
  avatarMd: 40,
  avatarLg: 44,
  /** A round photo in a suggestion row. */
  suggestionThumb: 36,
  /** The pill search field of a page: its height. */
  searchField: 52,
  /** The widest a search page body runs on a laptop. */
  searchBodyMax: 760,
  /** `FollowButton size="compact"`: the mockup's 73 px wide Follow, 36 px high. */
  followCompactMinWidth: 73,
  followCompactHeight: 36,
  /** The sign-in card over a dimmed page: its width on a laptop, and the round icon holder in it. */
  signInCardWidth: 420,
  signInCardIcon: 64,
  /** A small tag ("3 new"): its height and side padding. */
  tagHeight: 24,
  tagPadX: 9,
  /** A pill chip: its height, and the taller one of recent searches. */
  chipHeight: 36,
  chipHeightLg: 40,
  /** A category tile with a round photo (cart-empty): its least height. */
  categoryTileMin: 56,
  /** A full-width primary action under a list or in a sheet: its height (pill). */
  actionTall: 48,
  /** The round icon holder of an empty-state block, and its icon. */
  emptyIconHolder: 80,
  emptyBodyMax: 420,
  /** `MegaMenuHeader` featured piece: the photo's side (the chosen shell draws it 160 px square). */
  featuredPieceImage: 160,
  /** A round icon tint beside a row in a phone drawer. */
  drawerIconTile: 36,
} as const
