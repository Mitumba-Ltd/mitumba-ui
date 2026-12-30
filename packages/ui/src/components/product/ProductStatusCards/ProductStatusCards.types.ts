import type React from 'react'

export interface NotInMarketCardProps {
  title: string
  text: string
  /** The market the buyer is in, for example "Kenya · KSh". Shown as a small line. */
  marketLabel: string
  /** For example "Notify me". */
  primary?: { label: string; onClick: () => void }
  /** For example "Change market". */
  secondary?: { label: string; onClick: () => void }
}

export interface SoldCardProps {
  title: string
  /** For example "Sold 2 days ago". */
  soldAtLabel?: string
  text?: string
  primary?: { label: string; href: string }
  secondary?: { label: string; href: string }
  linkComponent?: React.ElementType
}
