import type { ReactNode } from 'react'

export type ChoiceLayout = 'tile' | 'row'

export interface ChoiceCardProps {
  /** Radio value. */
  value: string
  /** Card title. Names the radio. */
  title: string
  /** Material Symbols name, or an element. Drawn in the icon square. */
  icon: ReactNode
  /** The facts, each with a check mark. They describe the radio. */
  facts: string[]
  /** Icon square colours: `greenLight` + `greenDark`, or `earthLight` + `earthDark`. Defaults to 'green'. */
  tone?: 'green' | 'earth'
  /** 'tile' (column, laptop) or 'row' (compact, phone). Defaults to the group's layout. */
  layout?: ChoiceLayout
  /** Not focusable, not choosable, drawn at 50% opacity. */
  disabled?: boolean
}

export interface ChoiceGroupProps {
  /** Accessible name of the group, for example "How will you sell?". */
  'aria-label': string
  /** The chosen value, or null when nothing is chosen. */
  value: string | null
  /** Called once when the chosen card changes. It never navigates or confirms. */
  onChange: (value: string) => void
  /** 'tile' from the `md` breakpoint up and 'row' below, unless set. */
  layout?: ChoiceLayout
  /** ChoiceCard elements. */
  children: ReactNode
}
