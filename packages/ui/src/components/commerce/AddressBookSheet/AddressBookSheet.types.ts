export interface AddressBookEntry {
  id: string
  /** For example "Home". */
  label: string
  /** The address lines, as the app formats them for the market. */
  lines: string[]
  phone?: string
  isDefault?: boolean
  /** The market the address belongs to, for grouping. */
  marketLabel?: string
}

export interface AddressBookSheetProps {
  open: boolean
  onClose: () => void
  addresses: AddressBookEntry[]
  /** Selecting for checkout: the rows become a `radiogroup`. */
  selectedId?: string
  onSelect?: (id: string) => void
  onEdit: (id: string) => void
  /** The app confirms before deleting. */
  onDelete: (id: string) => void
  onMakeDefault: (id: string) => void
  onAdd: () => void
  loading?: boolean
  error?: { message: string; onRetry: () => void }
  /** Settings: a heading per market. */
  groupByMarket?: boolean
  /** Draw as a page section instead of a modal sheet (at /settings/addresses). @default false */
  inline?: boolean
  labels: { title: string; add: string; edit: string; remove: string; makeDefault: string; defaultChip: string; close: string; empty: string; retry: string }
}
