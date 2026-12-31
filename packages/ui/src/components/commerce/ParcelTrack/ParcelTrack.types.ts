export interface ParcelEvent {
  id: string
  label: string
  place?: string
  /** The time, formatted by the app. */
  atLabel: string
  /** A shorter time for a phone (for example `07:40`); defaults to `atLabel`. */
  atShortLabel?: string
  done: boolean
  current?: boolean
  /** A Material Symbols name for the tile before the row, for example `directions_bus`. Default `check`. */
  icon?: string
  /** A second line under the label (the courier's note). Shown beside or instead of `place`. */
  detail?: string
}

/** A named stop along the route line, with its time under it. */
export interface ParcelStop {
  id: string
  label: string
  /** Under the label, for example `Left Tue 13:05`. */
  timeLabel?: string
  /** `done` is a filled dot, `current` a filled dot on the line, `upcoming` a ring. */
  state: 'done' | 'current' | 'upcoming'
}

export interface ParcelAction { label: string; href?: string; onClick?: () => void }

export interface ParcelTrackProps {
  from: string
  to: string
  /** The piece in the parcel: a photo, a title and, under it, `courierLabel · parcelNumber` when no `subtitle` is given. */
  item?: { title: string; imageUrl?: string; subtitle?: string }
  /** A status tag at the right of the item row, for example `Ready to collect`. */
  statusTag?: { label: string; tone?: 'success' | 'info' | 'warning' | 'neutral' }
  /** Named stops along the route line. Without it the line shows `from`, the position and `to`. */
  stops?: ParcelStop[]
  courierLabel?: string
  parcelNumber?: string
  etaLabel?: string
  /** Newest last. Empty: "no events yet" is shown. */
  events: ParcelEvent[]
  /** Where and with what code to collect, when the parcel is at a pickup point. */
  collect?: { placeName: string; address: string; hoursLabel?: string; code?: string; /** Above the code, for example `Give the desk your waybill and your ID`. */ codeHint?: string; directions?: ParcelAction; call?: ParcelAction }
  /** The `Something wrong with the parcel?` panel under the collect card. */
  help?: { text: string; action: ParcelAction }
  /** The last update is old: shows when it was. */
  stale?: { atLabel: string }
  /** Wide screens put the collect and help panels in a column at the right of the route and history. */
  labels: { history: string; collect: string; code: string; eta: string; noEvents: string; stale: string; from: string; to: string }
}
