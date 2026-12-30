import type React from 'react'
import type { ShellHeaderSlots } from '../MegaMenuHeader/MegaMenuHeader.types'

export interface CategoryTab {
  id: string
  label: string
  href: string
}

export interface CategoryTabsHeaderProps {
  /** The logo mark, already a link to home. */
  logo: React.ReactNode
  tabs: CategoryTab[]
  /** The tab with `aria-current="page"`. */
  activeTabId?: string
  /** The search field; the header only lays it out. */
  search: React.ReactNode
  /** The same right-hand slots as `MegaMenuHeader`. A phone shows notifications and cart only. */
  slots: ShellHeaderSlots
  /** Link component, so Next.js routing can be used. Default `a`. */
  linkComponent?: React.ElementType
  /** Called when a tab is chosen (the link still navigates). */
  onTabSelect?: (id: string) => void
  /** Compact phone layout (chips under a 56 px bar). Default: chosen by the header's own width, below 768 px. */
  compact?: boolean
  /** `tabsLabel` names the tab row; `more` names the button that scrolls an overflowing row. */
  labels: { tabsLabel: string; more: string }
}
