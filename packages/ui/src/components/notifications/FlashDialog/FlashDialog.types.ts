import type { HeadingLevel } from '../../../types/semantic'

/** Sets the colour, icon and label of the card. */
export type FlashKind = 'security' | 'approval' | 'account_action' | 'service_status' | 'announcement'

export interface FlashDialogAction {
  id: string
  label: string
  /** `primary` filled, `danger` filled red, `secondary` outlined, `quiet` a text button. Defaults to `primary`. */
  tone?: 'primary' | 'danger' | 'secondary' | 'quiet'
}

export interface FlashDialogContent {
  kind: FlashKind
  title: string
  body: string
  /** A short line under the body, such as device, place and time. */
  meta?: string
  /** An image URL shown at the top of the card. */
  image?: string
  /** Up to 2 actions. More are ignored. */
  actions?: FlashDialogAction[]
  /** With `kind: 'approval'`: the numbers to choose from, shown as large buttons. */
  numbers?: number[]
  /** With `numbers`: when the choice expires (ISO 8601). Shows a countdown. */
  expiresAt?: string
  /** Shows a close button, and closes on Esc, a backdrop click or (as a sheet) a swipe down. */
  dismissible: boolean
}

export interface FlashDialogProps {
  open: boolean
  flash: FlashDialogContent | null
  /** `default`: a centred card up to 480px wide, a bottom sheet under 600px. `console`: the console dialog style. */
  variant?: 'default' | 'console'
  /** Position in the waiting queue, shown as "1 of 3" when `total` is above 1. */
  queue?: { position: number; total: number }
  onAction?: (actionId: string) => void
  onPickNumber?: (value: number) => void
  /** Called on the close button, Esc, a backdrop click or a swipe down, only when `dismissible`. */
  onDismiss?: () => void
  /** Disables the buttons while an answer is being sent. */
  busy?: boolean
  titleLevel?: HeadingLevel
  /** Kind labels, for translation. */
  kindLabels?: Partial<Record<FlashKind, string>>
}
