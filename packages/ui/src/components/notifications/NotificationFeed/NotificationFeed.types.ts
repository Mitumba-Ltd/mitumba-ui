import type React from 'react'

export interface NotificationGroupProps {
  /** For example "Needs you" or "Earlier". */
  title: string
  count?: number
  /**
   * `plain` is the original heading and stack. `needs-you` is the tinted block with a bolt and "Title (count)" for rows waiting on the person (use `look="feed"` rows). `list` is the white card with an uppercase heading for `look="compact"` rows.
   * @default 'plain'
   */
  tone?: 'plain' | 'needs-you' | 'list'
  children: React.ReactNode
}

export interface NotificationQuickTogglesProps {
  toggles: Array<{ id: string; label: string; checked: boolean }>
  onChange: (id: string, checked: boolean) => void
  settingsHref: string
  linkComponent?: React.ElementType
  labels: { title: string; allSettings: string }
}
