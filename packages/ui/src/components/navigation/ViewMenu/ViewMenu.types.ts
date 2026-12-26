import type { ReactNode } from 'react'
import type { SxProps, Theme } from '@mui/material/styles'

/** One layout the page can show. */
export interface ViewOption {
  /** The value passed to `onChange`. */
  value: string
  /** The name under the picture, and the accessible name of the choice. */
  label: string
  /**
   * A wireframe of the layout, drawn on a 196 × 104 canvas (blocks in `backgroundSunken`, `successBorder` and
   * `green`). The picker draws the frame around it and scales it down on the sheet.
   */
  thumbnail: ReactNode
}

export interface ViewMenuButtonProps {
  /** The view the page shows now. `icon` is a Material Symbols name. */
  current: { value: string; label: string; icon: string }
  /** The page is picking the view itself: shows the Auto tag. */
  auto: boolean
  /** Called when the button is pressed. */
  onOpen: () => void
  /** Shown as a "Back to auto" link beside the button while `auto` is false. */
  onBackToAuto?: () => void
  /** Whether the picker this button opens is open. */
  expanded: boolean
  /** `laptop` is 38 px high, `phone` is a full-width 44 px row. */
  density?: 'laptop' | 'phone'
  /** Text overrides: the word before the view in the accessible name, the tag and the link. */
  labels?: { view?: string; auto?: string; backToAuto?: string }
  /** Style overrides for the outer element. */
  sx?: SxProps<Theme>
}

export interface LayoutPickerProps {
  /** Whether the picker is open. */
  open: boolean
  /** Called on Escape, a press outside and the scrim. Focus returns to the element that opened it. */
  onClose: () => void
  /** The element a popover sits under, right-aligned. Without it the popover is centred. */
  anchor?: HTMLElement | null
  /** The page is picking the view itself. */
  auto: boolean
  /** Called when the switch changes, and with `false` when a layout is picked. */
  onAutoChange: (auto: boolean) => void
  /** The title, also the accessible name of the dialog and of the switch. */
  autoTitle: string
  /** A line under the title that says the rule. */
  autoRule: string
  /** The layouts, in reading order. */
  options: ViewOption[]
  /** The value of the layout shown now. */
  value: string
  /** Called with the picked layout. */
  onChange: (value: string) => void
  /** A line under the layouts, such as where the choice is saved. */
  footer?: string
  /** `popover` is 460 px wide under the anchor; `sheet` is a bottom sheet for a phone. */
  presentation?: 'popover' | 'sheet'
}