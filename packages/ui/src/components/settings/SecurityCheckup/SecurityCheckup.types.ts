import type React from 'react'

export interface SecurityRow {
  id: string
  title: string
  /** The state as text under the title, for example "1 passkey" or "Not set up". */
  state: string
  /** `attention` draws the icon tile in the warning colours. */
  tone?: 'good' | 'attention' | 'neutral'
  /** A Material Symbols name for the icon tile, for example `key`, `vpn_key`, `devices`, `lock`. */
  icon?: string
  /** Where the row goes (the row is a link with a chevron). */
  href?: string
  onClick?: () => void
  /** Older contract: used for `href` and `onClick` when those are not set. */
  action?: { label: string; onClick?: () => void; href?: string }
  /** What opens under the row. With it the row is a disclosure button instead of a link. */
  children?: React.ReactNode
}

export interface SecurityCheckupProps {
  /** The summary card: a round shield tile, the title and a line of text. */
  summary: { tone: 'good' | 'attention'; title: string; text: string; icon?: string }
  /** The one next step inside the summary card, with a warning tile and a chevron. */
  nextStep?: { title: string; text?: string; icon?: string; href?: string; onClick?: () => void }
  /** The separate list of rows under the summary card. */
  rows: SecurityRow[]
  defaultOpenId?: string
  linkComponent?: React.ElementType
}
