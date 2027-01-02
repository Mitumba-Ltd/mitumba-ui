import type { ReactNode } from 'react'
import type { HeadingLevel } from '../../../types/semantic'

export interface StepLayoutAside {
  eyebrow: string
  headline: string
  points?: readonly string[]
  /** A mark drawn above the eyebrow, for example a Material Symbol. */
  icon: ReactNode
}

export interface StepLayoutProps {
  /** Changes on each screen: the content cross-fades and focus moves to the heading. */
  stepKey: string
  /** The brand panel. Hidden below 900 px (the page is full-bleed there). */
  aside: StepLayoutAside
  /** The signed-in account, shown top right with a "Sign out" menu. */
  account: { name: string; email: string; role?: string }
  onSignOut: () => void
  /** Labels of the account menu. @default { account: 'Account menu', signOut: 'Sign out' } */
  labels?: { account?: string; signOut?: string; step?: (step: number, total: number) => string }
  /** An optional "Step n of N" line. */
  stage?: { step: number; total: number } | null
  title: string
  subtitle?: ReactNode
  children?: ReactNode
  /** The footer button at the right. */
  primary?: { label: string; onClick: () => void; loading?: boolean; disabled?: boolean }
  /** The footer button at the left. */
  secondary?: { label: string; onClick: () => void }
  /** @default 'Mitumba' */
  productName?: string
  /** @default 1 */
  titleLevel?: HeadingLevel
}

export interface StepOptionProps {
  selected: boolean
  onSelect: () => void
  icon: ReactNode
  title: string
  detail: string
  badge?: string
  disabled?: boolean
  /** Why the option is unavailable. Read after the detail when `disabled`. */
  disabledReason?: string
}

export interface StepStatusRowProps {
  icon: ReactNode
  label: string
  detail?: string
  /** @default 'neutral' */
  tone?: 'neutral' | 'locked' | 'done'
  /** For example a button or a chip at the end of the row. */
  trailing?: ReactNode
}
