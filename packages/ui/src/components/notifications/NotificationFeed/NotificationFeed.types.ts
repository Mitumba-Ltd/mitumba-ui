import type React from 'react'

export interface NotificationGroupProps {
  /** For example "Needs you" or "Earlier". */
  title: string
  count?: number
  children: React.ReactNode
}

export interface NotificationQuickTogglesProps {
  toggles: Array<{ id: string; label: string; checked: boolean }>
  onChange: (id: string, checked: boolean) => void
  settingsHref: string
  linkComponent?: React.ElementType
  labels: { title: string; allSettings: string }
}
