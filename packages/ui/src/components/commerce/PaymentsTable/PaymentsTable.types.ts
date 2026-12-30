import type React from 'react'

export interface PaymentRow {
  id: string
  numberLabel: string
  dateLabel: string
  /** The shops paid, for example "Wanjiru Vintage, Kilimani Closet". */
  shops: string
  methodLabel: string
  amountLabel: string
  status: 'paid' | 'refunded' | 'failed' | 'pending'
  /** The status in words, for example "Refunded". Always shown. */
  statusLabel: string
  receiptHref?: string
}

export interface PaymentsTableProps {
  months: Array<{ value: string; label: string }>
  month: string
  onMonth: (value: string) => void
  /** One total per currency, formatted by the app. The component never adds across currencies. */
  totals: Array<{ label: string; value: string }>
  rows: PaymentRow[]
  loading?: boolean
  emptyState?: React.ReactNode
  /** The table on a laptop and a list on a phone. Default: by width. */
  presentation?: 'table' | 'list'
  linkComponent?: React.ElementType
  labels: { month: string; number: string; date: string; shops: string; method: string; amount: string; status: string; receipt: string; caption: string }
}
