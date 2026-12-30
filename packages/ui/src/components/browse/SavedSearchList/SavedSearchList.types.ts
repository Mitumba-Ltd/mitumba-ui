import type React from 'react'

export interface SavedSearchRow {
  id: string
  /** The query, for example "Denim jacket". */
  title: string
  /** The filters as text, for example "M · Good · under KSh 3,000". */
  filtersLabel?: string
  /** New matches since the last visit. 0 or omitted: no count. */
  newCount?: number
  alertsOn: boolean
  href: string
}

export interface SavedSearchListProps {
  rows: SavedSearchRow[]
  /** Reports intent only. */
  onToggleAlerts: (id: string, on: boolean) => void
  /** The app confirms before deleting. */
  onDelete: (id: string) => void
  /** Omitted: the menu has no Rename. */
  onRename?: (id: string, title: string) => void
  emptyState?: React.ReactNode
  loading?: boolean
  labels: {
    newMatches: (count: number) => string
    /** The switch label; the search title is added to the accessible name. */
    alerts: string
    delete: string
    rename: string
    /** The accessible name of a row's menu button, for example "More". The title is added. */
    menu: string
    /** The prompt of the rename field. */
    renamePrompt?: string
  }
  linkComponent?: React.ElementType
}
