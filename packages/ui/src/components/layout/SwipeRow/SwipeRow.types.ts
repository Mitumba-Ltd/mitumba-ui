import type { ReactNode } from 'react'
import type { SxProps, Theme } from '@mui/material/styles'

export interface SwipeRowProps {
  /** One element per card. Each is wrapped in a group named "2 of 3". */
  children: ReactNode
  /** Card width in px, or any CSS width such as a share of the viewport. Defaults to 300. */
  itemWidth?: number | string
  /** The space between cards in px: 8 for metric cards, 12 for quote cards. Defaults to 12. */
  gap?: number
  /** How far the row bleeds to the screen edge: the page padding in px. It is also the space before the first card. Defaults to 14. */
  bleed?: number
  /** Show the dots. Defaults to true when there is more than one card. */
  showDots?: boolean
  /** The accessible name of the carousel, for example "Quotes". */
  label: string
  /** The position (a zero-based card index) when you control it. */
  index?: number
  /** Called when the swipe or a dot changes the position. */
  onIndexChange?: (index: number) => void
  /** Optional style overrides. */
  sx?: SxProps<Theme>
}