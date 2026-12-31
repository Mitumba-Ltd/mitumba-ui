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
  /** On a laptop: a link from the Receipt column. On a phone: the whole row links to it. */
  receiptHref?: string
  /** The phone list's second line, for example `2 orders · Wanjiru Vintage, Achieng Thrift House`. Default: `shops`. */
  detail?: string
  /** The icon in the phone list's round tile, for example `smartphone` or `credit_card`. @default 'smartphone' */
  methodIcon?: string
}

export type PaymentColumn = 'date' | 'number' | 'shops' | 'method' | 'amount' | 'status' | 'receipt'

export interface PaymentsTableProps {
  months: Array<{ value: string; label: string }>
  month: string
  onMonth: (value: string) => void
  /** The summary line under the page heading, for example `Spent in December:` `KSh 8,680` · `refunded` `KSh 855`. One total per currency, formatted by the app; the component never adds across currencies. */
  totals: Array<{ label: string; value: string }>
  /** The table's columns, in order. @default ['date', 'number', 'method', 'amount'] */
  columns?: PaymentColumn[]
  /** Also draw the summary line and the month chips above the phone list (the chosen phone list has neither). @default false */
  filterInList?: boolean
  rows: PaymentRow[]
  loading?: boolean
  emptyState?: React.ReactNode
  /** The table on a laptop and a list on a phone. Default: by width. */
  presentation?: 'table' | 'list'
  linkComponent?: React.ElementType
  labels: { month: string; number: string; date: string; shops: string; method: string; amount: string; status: string; receipt: string; caption: string }
}
