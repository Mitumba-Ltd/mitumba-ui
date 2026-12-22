import type { ReactNode } from 'react'

export interface PayoutMethod {
  /** Stable id of the way. Passed to `onChange`. */
  id: string
  /** The provider's logo or a short text mark. Passed in; the picker holds no brand. */
  mark: ReactNode
  /** Tint of the mark's 44 px square. */
  markTone?: { background: string; foreground: string }
  /** The provider's name. */
  title: string
  /** The line under the title, for example a masked number or a hint. */
  description: string
  /** Shown under the row, as a separate field, while this way is chosen. For example a phone field. */
  children?: ReactNode
}

export interface PayoutMethodPickerProps {
  /** The ways to choose from, in order. */
  methods: PayoutMethod[]
  /** The id of the chosen way, or `null` when none is chosen. */
  value: string | null
  /** Called with the id when a way is chosen. */
  onChange: (id: string) => void
  /** The "more ways" row. Omit to hide it. */
  more?: { label: string; onClick: () => void }
  /** The rule under the list, drawn as an info notice with a `badge` icon. */
  note?: ReactNode
  /** Accessible name of the list. */
  'aria-label': string
}
