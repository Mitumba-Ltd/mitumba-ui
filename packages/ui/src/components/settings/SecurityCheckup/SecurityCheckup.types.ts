import type React from 'react'

export interface SecurityRow {
  id: string
  title: string
  /** The state as text, for example "Not set up". */
  state: string
  tone?: 'good' | 'attention' | 'neutral'
  action: { label: string; onClick?: () => void; href?: string }
  /** What opens under the row (the app's own content). */
  children?: React.ReactNode
}

export interface SecurityCheckupProps {
  summary: { tone: 'good' | 'attention'; title: string; text: string }
  rows: SecurityRow[]
  defaultOpenId?: string
  linkComponent?: React.ElementType
}
