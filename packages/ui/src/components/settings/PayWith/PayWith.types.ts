import type React from 'react'

export interface PayWithItem {
  id: string
  /** For example "M-Pesa". Comes from the market registry through the app. */
  label: string
  /** The masked detail, for example "+254 7** *** 412". */
  detail: string
  networkLogoUrl?: string
  isDefault?: boolean
  /** `radio` look: two letters in the tile when there is no logo, for example "MP". */
  mark?: string
  /** `radio` look: an icon in the tile instead of a mark (a card). */
  icon?: React.ReactNode
  /** `radio` look: show the options menu (Make default, Remove) for this row. Default false. */
  removable?: boolean
}

export interface PayWithListProps {
  items: PayWithItem[]
  onMakeDefault: (id: string) => void
  /** The app confirms before removing. */
  onRemove: (id: string) => void
  onAdd: () => void
  emptyState?: React.ReactNode
  /**
   * `default` is today's list of cards with an options menu and an outlined Add button. `radio` is the chosen Pay with page:
   * a radio before each method that makes it the default, a 40 px mark tile, and Add as a text link.
   * @default 'default'
   */
  appearance?: 'default' | 'radio'
  loading?: boolean
  labels: { add: string; makeDefault: string; remove: string; defaultChip: string; menu: string; list: string }
}

export interface NetworkTilePickerProps {
  tiles: Array<{ id: string; label: string; logoUrl?: string; hint?: string; mark?: string; icon?: React.ReactNode }>
  selectedId?: string
  onSelect: (id: string) => void
  /** The accessible name of the group, for example "Choose how you pay". */
  label: string
  /**
   * `default` is the centred tile with a logo and a hint. `marketplace` is the chosen add flow: left-aligned tiles, a 36 px mark
   * tile (the `mark` letters or an `icon`) over the label, two to a row on a phone and three on a laptop. The hint is not drawn.
   * @default 'default'
   */
  appearance?: 'default' | 'marketplace'
}
