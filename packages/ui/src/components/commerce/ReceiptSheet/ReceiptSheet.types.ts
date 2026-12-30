export interface ReceiptSheetProps {
  open: boolean
  onClose: () => void
  title: string
  /** The receipt number. */
  number: string
  dateLabel: string
  shops: Array<{ name: string; items: Array<{ title: string; quantity: number; priceLabel: string }>; deliveryLabel?: string }>
  /** Fees, delivery, a refunded line, and the like: label and value, formatted by the app. */
  rows: Array<{ label: string; value: string }>
  totalLabel: string
  /** For example "M-Pesa ending 0412". */
  paidWith?: string
  actions: Array<{ id: string; label: string; icon: string; onClick: () => void }>
  loading?: boolean
  /** Draw as the printable page body (no sheet, no actions). @default false */
  printable?: boolean
  labels: { close: string; total: string; paidWith: string; loading: string }
}
