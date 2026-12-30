import type { ReactNode } from 'react'
import type { SxProps, Theme } from '@mui/material/styles'

export type ButtonVariant =
  | 'primary'
  | 'secondary'
  | 'earth'
  | 'success'
  | 'error'
  | 'outline'
  | 'ghost'
  | 'greenDark'
  | 'destructive'
  | 'dangerOutline'
  | 'greenOutline'
  | 'onDark'
  | 'onDarkSubtle'
export type ButtonSize = 'small' | 'medium' | 'large'
export type IconPosition = 'left' | 'right'
/** Exact pill heights, in px. */
export type ButtonHeight = 34 | 36 | 38 | 40 | 42 | 44 | 48 | 52
/** The type and spacing of the pill look: `default` is the 16 px onboarding pill, `console` the 14 px pill with tighter padding. */
export type ButtonDensity = 'default' | 'console'

export interface MitumbaPrimaryButtonProps {
  /** Button text label. If not provided and icon is present, becomes an Icon-Only button. */
  label?: string
  /** Called when the button is clicked. */
  onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void
  /** Shows a spinner and prevents clicks while work is in progress. */
  loading?: boolean
  /** Prevents user interaction. On the pill look (`variant="greenDark"`, or `height` set) the button stays focusable with `aria-disabled`. */
  disabled?: boolean
  /** Optional leading or trailing icon. */
  icon?: ReactNode
  /** Placement of the icon relative to the label. Defaults to 'left'. */
  iconPosition?: IconPosition
  /** Whether the button spans the full available width. Defaults to false. */
  fullWidth?: boolean
  /** Button height/scale. small(32px), medium(42px), large(52px). Defaults to 'medium'. */
  size?: ButtonSize
  /**
   * Visual treatment. Defaults to 'primary'.
   * 'greenDark' is the pill look: `greenDark` fill, white text in `textStyles.button`, height 52 unless `height` is set.
   */
  variant?: ButtonVariant
  /**
   * Exact height in px (34, 36, 38, 40, 42, 44, 48 or 52). Overrides `size` and switches to the pill look:
   * radius height / 2, padding 0 `xxl`, `textStyles.button`, a 20 px icon `mdPlus` from the text,
   * the spinner beside the text while `loading`. With `variant="outline"` it is the second (white) pill.
   *
   * The console kinds `ghost` (with a `height`), `destructive`, `dangerOutline`, `onDark` and `onDarkSubtle` always draw the pill look.
   * `ghost` has no fill or border, `destructive` is solid `error`, `dangerOutline` is white with an `errorBorder` outline and `error` text, `greenOutline` has no fill, a `greenDark` outline and `greenDark` text (the quiet action beside a deep-green one),
   * `onDark` is white with `greenDark` text and `onDarkSubtle` a translucent white fill, both for a dark bar.
   */
  height?: ButtonHeight
  /**
   * The type and spacing of the pill look. `default` keeps 16 px text, a 10 px gap and 24 px side padding.
   * `console` draws 14 px text (13 px at 34 to 38 px high), a 7 px gap and 18 px side padding
   * (`0 16px 0 13px` with a `startIcon`). It is automatic at 34 to 40 px, for the console kinds and with a `startIcon`.
   */
  density?: ButtonDensity
  /** A leading Material Symbols icon name, drawn 19 px (17 px at 34 to 38 px high). Switches to the pill look. */
  startIcon?: string
  /** Native button type. Defaults to 'button'; use 'submit' for a form's main action. */
  type?: 'button' | 'submit'
  /** Link target. When set the component renders an anchor styled the same. */
  href?: string
  /** Id of the element that describes the button (for example why it is disabled). */
  'aria-describedby'?: string
  /** Optional style overrides using MUI sx prop. */
  sx?: SxProps<Theme>
}
