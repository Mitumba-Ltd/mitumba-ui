import type { ReactNode } from 'react'

export interface InfoLineProps {
  /** The note. Plain text in a paragraph. */
  children: ReactNode
  /** Material Symbols name. Default `info`. */
  icon?: string
  /** Centre the block (the band card); the text stays left-aligned. Default false. */
  centered?: boolean
}
