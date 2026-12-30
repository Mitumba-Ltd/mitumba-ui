import type React from 'react'

export interface PayWithItem {
  id: string
  /** For example "M-Pesa". Comes from the market registry through the app. */
  label: string
  /** The masked detail, for example "+254 7** *** 412". */
  detail: string
  networkLogoUrl?: string
  isDefault?: boolean
}

export interface PayWithListProps {
  items: PayWithItem[]
  onMakeDefault: (id: string) => void
  /** The app confirms before removing. */
  onRemove: (id: string) => void
  onAdd: () => void
  emptyState?: React.ReactNode
  loading?: boolean
  labels: { add: string; makeDefault: string; remove: string; defaultChip: string; menu: string; list: string }
}

export interface NetworkTilePickerProps {
  tiles: Array<{ id: string; label: string; logoUrl?: string; hint?: string }>
  selectedId?: string
  onSelect: (id: string) => void
  /** The accessible name of the group, for example "Choose how you pay". */
  label: string
}
