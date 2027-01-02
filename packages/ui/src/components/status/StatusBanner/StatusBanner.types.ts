export type StatusBannerState = 'operational' | 'degraded' | 'outage' | 'maintenance' | 'stale' | 'loading' | 'failed'

export interface StatusBannerProps {
  /** The overall state. It sets the tone, the icon and the colours. */
  state: StatusBannerState
  /** The headline. It never says "All systems operational" for `degraded`, `outage` or `stale`: that is the caller's text. */
  title: string
  /** A line of detail under the headline. */
  description?: string
  /** The time of the last update, for example "Updated 2 Jan 2027, 13:49 EAT". */
  meta?: string
  /** The heading element of the headline. The headline is focusable (`tabIndex={-1}`) so a page can move focus to it. @default 1 */
  headingLevel?: 1 | 2 | 3
  /** An action under the text, for example "Try again" on `failed`. */
  action?: { label: string; onClick: () => void }
}
