export interface ParcelEvent {
  id: string
  label: string
  place?: string
  /** The time, formatted by the app. */
  atLabel: string
  done: boolean
  current?: boolean
}

export interface ParcelTrackProps {
  from: string
  to: string
  courierLabel?: string
  parcelNumber?: string
  etaLabel?: string
  /** Newest last. Empty: "no events yet" is shown. */
  events: ParcelEvent[]
  /** Where and with what code to collect, when the parcel is at a pickup point. */
  collect?: { placeName: string; address: string; hoursLabel?: string; code?: string }
  /** The last update is old: shows when it was. */
  stale?: { atLabel: string }
  labels: { history: string; collect: string; code: string; eta: string; noEvents: string; stale: string; from: string; to: string }
}
