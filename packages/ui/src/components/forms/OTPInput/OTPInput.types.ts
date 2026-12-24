import type { ReactNode } from 'react'

/**
 * Props for the OTPInput component.
 */
export interface OTPInputProps {
  /** The current OTP value (6 digits). */
  value: string
  /** Called when the OTP value changes. */
  onChange: (value: string) => void
  /** Called when all 6 digits are entered. */
  onComplete: (otp: string) => void
  /** Whether the input has an error (triggers shake animation). */
  error?: boolean
  /** Whether the input is in a loading state. */
  loading?: boolean

  /**
   * 'classic' (default) is the existing six inputs. 'boxes' is one real input drawn as six boxes,
   * with the cursor in the next empty box, and the optional "Change number" and resend lines.
   * The props below apply to 'boxes'.
   */
  variant?: 'classic' | 'boxes'
  /** Width of a box in px, 40 to 58. The height is width x 1.15. Defaults to 52. */
  size?: number
  /** Gap between boxes in px. Defaults to 10 (`mdPlus`), and 8 (`md`) under the `md` breakpoint. */
  gap?: number
  /** Accessible name for the field. Example: "6-digit code". */
  'aria-label'?: string
  /** Id of the error text shown under the field; added to `aria-describedby` when `error` is set. */
  errorId?: string
  /** Focus the field when it appears. */
  autoFocus?: boolean
  /** Seconds before a new code can be asked for. 0 or omitted shows the resend link. */
  resendIn?: number
  /** Countdown text containing `{time}`, replaced by m:ss. Example: "Send a new code in {time}". */
  resendCountdownLabel?: string
  /** Text of the resend link. Example: "Send a new code". */
  resendLabel?: string
  /** Called when the resend link is pressed. */
  onResend?: () => void
  /** Text of the link above the boxes. Example: "Change number". */
  changeNumberLabel?: string
  /** Called when the change-number link is pressed. */
  onChangeNumber?: () => void

  /**
   * Text above the boxes, for example "Enter the code we sent to <b>0700 *** 000</b>". It names the
   * field (aria-labelledby) in place of `aria-label`. 'boxes' only.
   */
  label?: ReactNode
  /**
   * Error text under the boxes, with role="alert" and the id `errorId` (generated if omitted). It is
   * tied to the field by aria-describedby and draws the boxes in the error state. 'boxes' only.
   */
  errorText?: string
  /** 'panel' draws a grey panel around the label, boxes, footer and error. Defaults to 'plain' (no panel). */
  surface?: 'plain' | 'panel'
  /**
   * 'row' puts the countdown or resend link on the left and the change-number link on the right, on one
   * row under the boxes. Defaults to 'stacked': the change-number link above the boxes, the resend line under.
   */
  footerLayout?: 'stacked' | 'row'
}
