import type { ReactNode } from 'react'

export interface OptionalSectionProps {
  /** Material Symbols name. Example: 'add_photo_alternate'. */
  icon: string
  /** What the section adds. Example: "Add a tagline, logo and banner". */
  title: string
  /** One line saying it is optional. Example: "Optional. You can do this later." Part of the button's name. */
  description: string
  /** Controlled open state. */
  open?: boolean
  /** Open state when uncontrolled. Defaults to false. */
  defaultOpen?: boolean
  /** Called with the new state when the row is pressed. */
  onOpenChange?: (open: boolean) => void
  /** The optional fields, shown when open. They stay mounted while closed so their values are kept. */
  children: ReactNode
}
