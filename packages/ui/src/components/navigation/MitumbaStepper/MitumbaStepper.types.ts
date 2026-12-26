import type { SxProps, Theme } from '@mui/material/styles'

export interface MitumbaStepOption {
  /** Primary label for the step. */
  label: string
  /** Optional secondary description. */
  subtitle?: string
}

export interface MitumbaStepperProps {
  /** The current active step (0-indexed). With the 'mini' look the steps before it are the done ones. */
  activeStep: number
  /** Array of step configurations. */
  steps: MitumbaStepOption[]
  /** Optional style overrides. */
  sx?: SxProps<Theme>
  /**
   * 'default' (36 px circles with labels under them), 'compact' (26 px circles with the label beside, short
   * connectors) or 'mini' (16 px icons with live labels, for a request's progress). Defaults to 'default'.
   */
  look?: 'default' | 'compact' | 'mini'
  /** 'compact' and 'mini': called with the index of a done step that is pressed. Done steps are buttons only when this is set. */
  onStepClick?: (index: number) => void
  /** 'compact' and 'mini': the list's accessible name. Defaults to "Steps". */
  label?: string
  /** 'compact' and 'mini': visually hidden words read after each step's name. Default: done, current step, to do. */
  statusLabels?: { done?: string; current?: string; todo?: string }
  /** 'compact' and 'mini': the accessible name of a clickable done step. Defaults to "Go back to <label>". */
  goBackLabel?: (label: string) => string
}