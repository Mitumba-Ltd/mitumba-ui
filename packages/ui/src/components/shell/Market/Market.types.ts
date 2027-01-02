import type React from 'react'

export interface MarketOption {
  /** The market's code, shown in the tile (for example `KE`). */
  code: string
  name: string
  /** An emoji or short mark shown instead of the code in the tile. */
  flag?: string
  /** A line under the name, for example "KSh · +254 · Mobile money, card". The app writes it. */
  servedLabel?: string
  /** `false`: browse only, marked not orderable. */
  orderable: boolean
}

export interface MarketPillProps {
  market: MarketOption
  onClick: () => void
  /** The text in the pill, for example "Kenya · KSh". The app writes it. Default: the name, or the code when `compact`. */
  label?: string
  /** A phone bar: shows the code instead of the name when no `label` is given. */
  compact?: boolean
  /** The chooser is open: draws the 2 px ring and sets `aria-expanded`. */
  open?: boolean
  /** Accessible name of the button. Default: the market's name. */
  ariaLabel?: string
}

export interface MarketChooserProps {
  open: boolean
  onClose: () => void
  /** The pill the popover hangs from. Without one, or on a phone, it is a bottom sheet. */
  anchorEl?: HTMLElement | null
  markets: MarketOption[]
  currentCode?: string
  onSelect: (code: string) => void
  /** Show a search field above the list when there are many. */
  searchable?: boolean
  /** Footer note, for example why prices differ by market. */
  note?: React.ReactNode
  /**
   * Where the note is drawn. `'footer'` (default) is after the list. `'header'` puts it directly under the title, before the search
   * field and the list, and on the bottom sheet moves the close control into the title row.
   */
  notePlacement?: 'header' | 'footer'
  labels: { title: string; search: string; notOrderable: string; current: string; none: string; close?: string }
}

export interface TravellingBannerProps {
  detected: MarketOption
  current: MarketOption
  onSwitch: () => void
  onKeep: () => void
  /** `message` is the whole sentence the app writes, naming both markets; the two others are the button labels. */
  labels: { message: string; switch: string; keep: string }
}

export interface MarketSettingsCardProps {
  market: MarketOption
  /** Other markets the person can browse. */
  secondary?: MarketOption[]
  /** Why this is the person's market. */
  whyText: React.ReactNode
  onChange: () => void
  labels: { title: string; change: string }
}
