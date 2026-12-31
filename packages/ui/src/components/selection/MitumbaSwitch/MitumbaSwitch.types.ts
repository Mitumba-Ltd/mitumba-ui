import type { SxProps, Theme } from '@mui/material/styles'

export interface MitumbaSwitchProps {
  /** Whether the switch is on. */
  on?: boolean
  /** Called when the switch state changes. */
  onChange?: (on: boolean) => void
  /** Optional label displayed next to the switch. */
  label?: string
  /**
   * Accessible name for a switch shown without a visible `label` (e.g. a cell in a table whose
   * row and column headers say what it is). Ignored when `label` is set.
   */
  ariaLabel?: string
  /** 'md' (the default, 44 x 24 with a 20 px knob), 'sm' (40 x 24 with an 18 px knob) or 'lg' (48 x 28 with a 22 px knob, the marketplace look). */
  size?: 'md' | 'sm' | 'lg'
  /** A line under the label, shown beside the switch and read as its description. */
  description?: string
  /** 'start' puts the switch before the text; 'end' puts it at the right of a full-width row. */
  placement?: 'start' | 'end'
  /**
   * The label's type, for `size="lg"` with a visible label: `row` (the default) is Manrope 15 at weight 700, the title of a settings
   * row; `heading` is Manrope 17 at weight 800, the title of a section switch such as Quiet hours. Other sizes keep their look.
   * @default 'row'
   */
  titleVariant?: 'row' | 'heading'
  /** Prevents user interaction. */
  disabled?: boolean
  /** Optional style overrides. */
  sx?: SxProps<Theme>
}
