import type { PhoneFormat } from '../../../format'

/**
 * Props for the PhoneInput component.
 */
export interface PhoneInputProps {
  /** The current phone number value (national digits, without the calling code). */
  value: string
  /** Called when the phone number changes, with digits only. */
  onChange: (value: string) => void
  /** Optional error message to display below the input. */
  error?: string
  /** Whether the input is disabled. */
  disabled?: boolean
  /**
   * Numbering plan for this field. Defaults to the nearest `MitumbaFormatProvider` phone format
   * (`+254`, 9 digits when none is set).
   */
  phone?: PhoneFormat

  /**
   * Label above the field. Setting it switches to the labelled look: a 52 px field with radius
   * `control`, the help or error line under it, and the props below.
   */
  label?: string
  /** Help line under the field. Replaced by `error`. */
  help?: string
  /** Show the Verified chip inside the field on the right. Wins over `onVerify`. */
  verified?: boolean
  /** Text of the chip. Example: "Verified". Required with `verified`. */
  verifiedLabel?: string
  /** Show a button inside the field on the right; called when it is pressed. */
  onVerify?: () => void
  /** Text of the button. Example: "Verify". Required with `onVerify`. */
  verifyLabel?: string
  /** The button is busy (a code is being sent): a spinner, disabled, `aria-busy`. */
  verifying?: boolean
  /**
   * `labelled` (the default) is the 52 px field with a divided calling code and a chevron. `form` is the marketplace form field:
   * 48 px, radius 12, the calling code as plain text before the digits and the Verified chip as green text with a tick.
   * Only used with `label`.
   * @default 'labelled'
   */
  appearance?: 'labelled' | 'form'
  /** `form` look only: leave out the calling code when the page already says the market. */
  hideCallingCode?: boolean
  /** Native input id; generated when omitted. */
  id?: string
}
