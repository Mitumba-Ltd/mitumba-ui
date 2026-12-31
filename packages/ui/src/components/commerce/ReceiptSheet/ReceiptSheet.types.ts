import type React from 'react'

export interface ReceiptSheetProps {
  open: boolean
  onClose: () => void
  title: string
  /** The receipt number. */
  number: string
  dateLabel: string
  /** The heading inside the receipt body (for example `Receipt`), under the sheet's title bar. Default: `title`. */
  docTitle?: string
  /** Under the body heading, for example `Order #A41F7C02 · Invoice INV-48217`. Default: `number · dateLabel`. */
  subtitle?: string
  /** At the right of the body heading, one per line: for example `Paid Mon 28 Dec, 15:21` and `M-Pesa SLK4X9Q2R1`. */
  paidLines?: string[]
  /** Shop names are drawn as headings only when there is more than one shop. */
  shops: Array<{ name: string; items: Array<{ title: string; quantity: number; priceLabel: string; /** A square photo at the left. */ imageUrl?: string; /** Under the title, for example `Size M · Good · sold by …`. When set, ` × quantity` is not added to the title. */ detail?: string }>; deliveryLabel?: string }>
  /** Fees, delivery, a refunded line, and the like: label and value, formatted by the app. */
  rows: Array<{ label: string; value: string }>
  totalLabel: string
  /** For example "M-Pesa ending 0412". Drawn as a row under the total when `paidLines` is not given. */
  paidWith?: string
  /** The small print under the total (who it was sold to, who collects payment). */
  note?: React.ReactNode
  /** In order. A `primary` action is filled and takes the remaining width. */
  actions: Array<{ id: string; label: string; icon: string; onClick: () => void; primary?: boolean }>
  loading?: boolean
  /** Draw as the printable page body (no sheet, no actions). @default false */
  printable?: boolean
  labels: { close: string; total: string; paidWith: string; loading: string }
}
