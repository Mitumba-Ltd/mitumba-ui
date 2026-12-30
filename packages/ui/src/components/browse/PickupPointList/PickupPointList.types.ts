import type React from 'react'

export interface PickupPoint {
  id: string
  name: string
  address: string
  /** For example "Mon to Sat, 8:00 to 20:00". */
  hoursLabel?: string
  /** For example "1.2 km". The app writes it. */
  distanceLabel?: string
  partnerLabel?: string
  feeLabel?: string
  /** Open now. Omitted: no open or closed mark. */
  open?: boolean
}

export interface PickupPointListProps {
  points: PickupPoint[]
  selectedId?: string
  /** Makes the list a `radiogroup`. Omitted: a read-only list. */
  onSelect?: (id: string) => void
  /** A link to the place on a map; the link names the place. */
  mapHref?: (point: PickupPoint) => string
  emptyState?: React.ReactNode
  loading?: boolean
  /** The accessible name of the list. */
  label?: string
  labels: { select: string; selected: string; openNow: string; closed: string; map: string }
}
