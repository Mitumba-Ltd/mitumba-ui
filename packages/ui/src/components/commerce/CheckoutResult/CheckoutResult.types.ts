import type React from 'react'

export interface CheckoutResultAction { label: string; onClick?: () => void; href?: string }

export interface CheckoutResultProps {
  /** `paid`: the green page. `invoice`: the invoice in the checkout shell, with Pay. `expired` and `cancelled`: the card that says so. */
  kind: 'paid' | 'invoice' | 'expired' | 'cancelled'
  title: string
  text?: string
  /** The amount, formatted by the app. */
  amountLabel?: string
  /** One order per shop. */
  orders?: Array<{ shopName: string; orderNumber: string; href: string }>
  /** What happens next, drawn by the app. */
  nextStep?: React.ReactNode
  primary?: CheckoutResultAction
  secondary?: CheckoutResultAction
  /** For `expired`: when it expired, for example "Expired at 14:20". */
  expiredAtLabel?: string
  /** The heading of the orders list, for example "Your orders". */
  ordersLabel?: string
  linkComponent?: React.ElementType
}
