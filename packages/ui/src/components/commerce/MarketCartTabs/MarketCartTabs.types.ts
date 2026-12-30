import type React from 'react'

export interface MarketCartTab {
  code: string
  /** For example "From Kenya". */
  label: string
  /** The number of pieces in this market's cart. */
  count: number
  /** This market's subtotal, formatted by the app. The component never adds across markets. */
  subtotalLabel: string
  /** A small mark on the tab when this market's lines need attention (a piece sold out). */
  issueLabel?: string
}

export interface MarketCartTabsProps {
  markets: MarketCartTab[]
  activeCode: string
  onChange: (code: string) => void
  /** A note under the tabs, for example "Kenya and Testland are paid separately." */
  note?: React.ReactNode
  /** The lines of the market in view. */
  children: React.ReactNode
  /** The summary and the one checkout button of the market in view. */
  summary: React.ReactNode
  /** The accessible name of the tabs, for example "Markets in your cart". */
  label: string
}
