import type React from 'react'

export interface PayTimerCardProps {
  /** ISO time the invoice expires. */
  expiresAt: string
  /** The clock, in milliseconds. Default `Date.now`. For stable tests and stories. */
  now?: () => number
  invoice: React.ReactNode
  /** The pay action, drawn by the app. */
  action: React.ReactNode
  /** Called once when the time runs out. */
  onExpire: () => void
  /** The expired state, set by the app after `onExpire`. Also set when the deadline has already passed on load. */
  expired?: boolean
  expiredContent?: React.ReactNode
  /**
   * `marketplace` draws the chosen pay page: an orange-outlined card with a minutes ring and "N minutes to pay" (`labels.title`), then a separate
   * invoice card holding the invoice and the action. The ring is drawn in the error colour under ten minutes. @default 'clock'
   */
  look?: 'clock' | 'marketplace'
  /** `marketplace`: the line under the title, for example "Then the bales go back on sale. Invoice MB-20418." */
  hint?: string
  labels: { remaining: string; expired: string; announce: (minutes: number) => string; /** `marketplace`: the title with the whole minutes left. */ title?: (minutes: number) => string }
}
