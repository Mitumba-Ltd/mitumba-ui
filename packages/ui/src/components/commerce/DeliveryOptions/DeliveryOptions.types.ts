import type React from 'react'
import type { PickupPoint } from '../../browse/PickupPointList'

export interface DeliveryOption {
  id: string
  /** For example "Collect from a pickup point". */
  title: string
  /** For example "Ready Thursday, 2 January". */
  detail: string
  /** The fee, formatted by the app, for example "KSh 150". */
  feeLabel: string
  /** The places to collect from, when this option is chosen. */
  places?: PickupPoint[]
}

export interface DeliveryShop {
  id: string
  name: string
  /** For example "2 pieces". */
  itemsLabel: string
  options: DeliveryOption[]
  selectedId?: string
  selectedPlaceId?: string
}

export interface DeliveryOptionListProps {
  shops: DeliveryShop[]
  /** Reports the choice only. */
  onSelect: (shopId: string, optionId: string, placeId?: string) => void
  loading?: boolean
  /** No option could be offered, or the options did not load. */
  error?: { message: string; onRetry: () => void }
  labels: { retry: string; places: string }
}

export interface SummaryRailProps {
  title: string
  rows: Array<{ label: string; value: string; emphasis?: boolean }>
  total: { label: string; value: string }
  /** The pay button, drawn by the app. */
  action: React.ReactNode
  note?: React.ReactNode
  /** On a phone the rail is a total bar with a sheet. Default: by width. */
  phoneBar?: boolean
  labels?: { showDetails: string; hideDetails: string }
}
