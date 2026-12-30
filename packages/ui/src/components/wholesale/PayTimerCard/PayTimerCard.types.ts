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
  labels: { remaining: string; expired: string; announce: (minutes: number) => string }
}
