import type { HeadingLevel } from '../../../types/semantic'

/** The ways to confirm, strongest first. Same words the platform's step-up answer uses. */
export type StepUpSheetMethod = 'passkey' | 'totp' | 'sms' | 'backup_code'

/**
 * What the sheet is showing.
 * `idle` waits for the person. `working` is a check in flight. `wrong` is a refused code or passkey.
 * `locked` is too many wrong answers (counts down `lockedFor`). `expired` is a check that ran out: start again.
 * `offline` is no connection. `setup` is an account with no usable way to confirm: it is sent to add one.
 */
export type StepUpSheetStatus = 'idle' | 'working' | 'wrong' | 'locked' | 'expired' | 'offline' | 'setup'

export interface StepUpSheetLabels {
  title?: string
  passkeyButton?: string
  /** `{masked}` is replaced with the phone hint. */
  smsPrompt?: string
  totpPrompt?: string
  backupPrompt?: string
  confirm?: string
  cancel?: string
  /** The name of the close (X) button. */
  close?: string
  useAnother?: string
  resend?: string
  /** `{time}` is replaced with m:ss. */
  resendCountdown?: string
  /** `{time}` is replaced with m:ss. */
  lockedMessage?: string
  expiredMessage?: string
  offlineMessage?: string
  wrongCode?: string
  wrongPasskey?: string
  setupMessage?: string
  setupAction?: string
  restart?: string
  retry?: string
  /** Names of the methods in the "use another way" list. */
  methodNames?: Partial<Record<StepUpSheetMethod, string>>
}

/**
 * Props for StepUpSheet: the sheet that asks a signed-in person to confirm it is them, without leaving the page.
 * It shows state and reports taps; it makes no network call and holds no secret.
 */
export interface StepUpSheetProps {
  open: boolean
  /** What is being confirmed, in plain words: "Add a payout destination". */
  summary: string
  /** The methods this account can use, strongest first. */
  methods: StepUpSheetMethod[]
  /** The method on show. Defaults to the first of `methods`. */
  method?: StepUpSheetMethod
  onMethodChange?: (method: StepUpSheetMethod) => void
  status: StepUpSheetStatus
  /** Text for `wrong`, from the server. Falls back to the label. */
  message?: string
  /** Wrong answers left on this check. */
  attemptsLeft?: number
  /** Seconds until a lockout ends. */
  lockedFor?: number
  /** The masked phone for the SMS code: "+254 ••• 678". */
  phoneHint?: string
  /** Seconds before another SMS code can be asked for. */
  resendIn?: number
  onResend?: () => void
  /** The passkey button, or the automatic prompt, was used. */
  onPasskey?: () => void
  /** A complete code was entered (six digits for totp and sms, the typed text for a backup code). */
  onSubmitCode: (code: string, method: StepUpSheetMethod) => void
  /** From `expired`: open a new check. */
  onRestart?: () => void
  /** From `offline`: try again. */
  onRetry?: () => void
  /** From `setup`: go and add a way to confirm. */
  onSetup?: () => void
  onCancel: () => void
  labels?: StepUpSheetLabels
  titleLevel?: HeadingLevel
  /** `auto` is a bottom sheet on a phone and a dialog on a laptop. @default 'auto' */
  presentation?: 'auto' | 'dialog' | 'sheet'
}
