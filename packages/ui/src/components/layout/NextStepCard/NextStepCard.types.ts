import type { ReactNode } from 'react'

export type NextStepTone = 'warn' | 'info' | 'earth' | 'done' | 'muted' | 'error'

export interface NextStepInfo {
  /** A Material Symbols icon name, drawn 20 px. */
  icon: string
  /** The text, for example "Delivered to the Nyeri point". */
  text: ReactNode
  /** A link or button at the right, for example "Track". */
  action?: ReactNode
}

export interface NextStepCardProps {
  /** A Material Symbols icon name for the tile at the left of the title. Decorative. */
  icon: string
  /** The tile's colours. Defaults to 'warn'. */
  tone?: NextStepTone
  /** The step's name, for example "Confirm it's available". It is the card's heading and its accessible name. */
  title: string
  /** The deadline, for example a `DeadlineChip`. It is read after the title. */
  deadline?: ReactNode
  /** One or two lines that explain the step. */
  description?: ReactNode
  /** The body: choices, fields, an info row, or other content. */
  children?: ReactNode
  /** An info row under the body: an icon, a line of text and an optional link. */
  info?: NextStepInfo
  /**
   * The buttons. Draw them here, or leave this out and put them in an `ActionBar` (a phone sheet): the card draws
   * its actions row only when this is passed, so the buttons are never doubled.
   */
  actions?: ReactNode
  /** 'raised' adds the shadow of the current step (the laptop journey). Defaults to 'flat'. */
  elevation?: 'flat' | 'raised'
  /** 'laptop' (20 px 22 px padding, 19 px title) or 'phone' (16 px padding, 17 px title, full-width actions). Defaults to 'laptop'. */
  density?: 'laptop' | 'phone'
  /** The title's heading level. Defaults to 2. */
  titleLevel?: 2 | 3
  /**
   * `panel` draws the chosen buyer journey block (`or-transit` A): a tinted panel (the tone's colour fills it) with a 24 px icon, the title
   * at 15 px, the description at 14 px, the body, the actions and a small `foot` line. `elevation`, `density`, `deadline` and `info` are
   * ignored. Default `card` unchanged.
   * @default 'card'
   */
  look?: 'card' | 'panel'
  /** `panel`: a small line under the actions, for example "We tell you the moment it is ready to collect." */
  foot?: ReactNode
}
