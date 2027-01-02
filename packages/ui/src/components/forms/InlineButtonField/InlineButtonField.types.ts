export interface InlineButtonFieldProps {
  /** The text in the field. */
  value: string
  onChange: (value: string) => void
  /** Accessible name of the field, for example "Email address". */
  label: string
  /** The button inside the field, for example "Notify me". */
  buttonLabel: string
  /** Called when the button is pressed or Enter is pressed in the field. */
  onSubmit: () => void
  /** Placeholder text. Defaults to nothing. */
  placeholder?: string
  /** The input type. @default 'email' */
  type?: 'email' | 'text' | 'tel' | 'url'
  /** Disables the field and the button, and marks the button busy. */
  loading?: boolean
  disabled?: boolean
  /** An error line under the field. It is linked to the field and announced. */
  error?: string
  /** The `autocomplete` value. Defaults to `email` for the email type. */
  autoComplete?: string
}
