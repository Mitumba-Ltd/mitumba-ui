/* eslint-disable react/jsx-props-no-spreading, no-void, consistent-return, react/jsx-no-bind */
import React from 'react'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'
import { tokens } from '@mitumba/tokens'
import { MitumbaModal } from '../MitumbaModal/MitumbaModal'
import { MitumbaPrimaryButton } from '../../foundation/MitumbaPrimaryButton'
import { MitumbaTextField } from '../../foundation/MitumbaTextField'
import { OTPInput } from '../../forms/OTPInput'
import type { StepUpSheetLabels, StepUpSheetMethod, StepUpSheetProps } from './StepUpSheet.types'

const DEFAULT_LABELS: Required<Omit<StepUpSheetLabels, 'methodNames'>> & { methodNames: Record<StepUpSheetMethod, string> } = {
  title: 'Confirm it’s you',
  passkeyButton: 'Use your passkey',
  smsPrompt: 'Enter the code we sent to {masked}',
  totpPrompt: 'Enter the 6-digit code from your authenticator app',
  backupPrompt: 'Enter one of your backup codes',
  confirm: 'Confirm',
  cancel: 'Cancel',
  close: 'Close',
  useAnother: 'Use another way',
  resend: 'Send a new code',
  resendCountdown: 'Send a new code in {time}',
  lockedMessage: 'Too many wrong answers. Try again in {time}.',
  expiredMessage: 'This check ran out of time.',
  offlineMessage: 'You are offline. Connect and try again.',
  wrongCode: 'That code is not right.',
  wrongPasskey: 'That passkey could not be verified.',
  setupMessage: 'Add a passkey or an authenticator app in Security to confirm changes like this.',
  setupAction: 'Open Security',
  restart: 'Start again',
  retry: 'Try again',
  methodNames: { passkey: 'Passkey', totp: 'Authenticator app', sms: 'Text message', backup_code: 'Backup code' },
}

const clock = (seconds: number): string => `${Math.floor(seconds / 60)}:${String(Math.max(0, Math.floor(seconds % 60))).padStart(2, '0')}`

/**
 * StepUpSheet: "Confirm it's you" without leaving the page. The page and its form stay under it; when the check passes
 * the caller retries the action itself. Passkey is one tap, a code is six boxes, and the other ways sit behind
 * "Use another way". Shows loading, wrong code, locked, expired and offline. A bottom sheet on a phone, a dialog on a laptop.
 */
export function StepUpSheet(props: StepUpSheetProps): React.ReactElement {
  const {
    open, summary, methods, status, message, attemptsLeft, lockedFor = 0, phoneHint, resendIn, onResend, onPasskey, onSubmitCode,
    onRestart, onRetry, onSetup, onCancel, onMethodChange, titleLevel, presentation = 'auto', labels: labelOverrides, method: requested,
  } = props
  const labels = { ...DEFAULT_LABELS, ...labelOverrides, methodNames: { ...DEFAULT_LABELS.methodNames, ...labelOverrides?.methodNames } }
  const method: StepUpSheetMethod = requested && methods.includes(requested) ? requested : (methods[0] ?? 'totp')
  const [code, setCode] = React.useState('')
  const [open2, setOpen2] = React.useState(false)
  const messageId = React.useId()
  const working = status === 'working'
  const blocked = working || status === 'locked' || status === 'expired' || status === 'offline' || status === 'setup'

  // A new method or a refused answer starts the code field over.
  const wrongNow = status === 'wrong'
  React.useEffect(() => { setCode('') }, [method, wrongNow])
  React.useEffect(() => { if (!open) { setCode(''); setOpen2(false) } }, [open])

  // The passkey prompt opens by itself the first time the sheet shows it: one tap on the device.
  const prompted = React.useRef(false)
  React.useEffect(() => {
    if (!open) { prompted.current = false; return }
    if (method === 'passkey' && status === 'idle' && !prompted.current && onPasskey) { prompted.current = true; onPasskey() }
  }, [open, method, status, onPasskey])

  const others = methods.filter((m) => m !== method)
  const announce = ((): string => {
    if (status === 'working') return 'Checking.'
    if (status === 'wrong') return message ?? (method === 'passkey' ? labels.wrongPasskey : labels.wrongCode)
    if (status === 'locked') return labels.lockedMessage.replace('{time}', clock(lockedFor))
    if (status === 'offline') return labels.offlineMessage
    if (status === 'setup') return labels.setupMessage
    return ''
  })()

  const prompt = ((): string => {
    if (method === 'sms') return labels.smsPrompt.replace('{masked}', phoneHint ?? 'your phone')
    if (method === 'totp') return labels.totpPrompt
    if (method === 'backup_code') return labels.backupPrompt
    return ''
  })()

  const submitBackup = (): void => { if (code.trim().length >= 6) onSubmitCode(code.trim(), 'backup_code') }

  const body = ((): React.ReactNode => {
    if (status === 'setup') {
      return (
        <Box>
          <Typography sx={{ fontSize: tokens.typography.fontSizes.base, color: tokens.colors.textSecondary, mb: `${tokens.spacing.xl}px` }}>{labels.setupMessage}</Typography>
          {onSetup ? <MitumbaPrimaryButton label={labels.setupAction} fullWidth onClick={onSetup} /> : null}
        </Box>
      )
    }
    if (status === 'expired') {
      return <MitumbaPrimaryButton label={labels.restart} fullWidth onClick={onRestart ?? onCancel} />
    }
    if (status === 'offline') {
      return <MitumbaPrimaryButton label={labels.retry} fullWidth onClick={onRetry ?? onCancel} />
    }
    if (method === 'passkey') {
      return (
        <MitumbaPrimaryButton
          label={labels.passkeyButton}
          fullWidth
          loading={working}
          disabled={blocked}
          onClick={() => onPasskey?.()}
        />
      )
    }
    if (method === 'backup_code') {
      return (
        <Box>
          <MitumbaTextField
            label={labels.backupPrompt}
            hint="XXXX-XXXX"
            value={code}
            onChange={setCode}
            disabled={blocked}
          />
          <Box sx={{ mt: `${tokens.spacing.lg}px` }}>
            <MitumbaPrimaryButton label={labels.confirm} fullWidth loading={working} disabled={blocked || code.trim().length < 6} onClick={submitBackup} />
          </Box>
        </Box>
      )
    }
    return (
      <OTPInput
        variant="boxes"
        value={code}
        onChange={setCode}
        onComplete={(value) => onSubmitCode(value, method)}
        loading={working}
        autoFocus
        label={prompt}
        error={status === 'wrong'}
        {...(method === 'sms' ? {
          resendIn: resendIn ?? 0,
          resendCountdownLabel: labels.resendCountdown,
          resendLabel: labels.resend,
          ...(onResend ? { onResend } : {}),
        } : {})}
      />
    )
  })()

  return (
    <MitumbaModal
      open={open}
      onClose={onCancel}
      title={labels.title}
      subtitle={summary}
      presentation={presentation}
      closeLabel={labels.close}
      titleLevel={titleLevel}
      maxWidth={440}
      loading={false}
    >
      <Box sx={{ display: 'grid', gap: `${tokens.spacing.lg}px` }}>
        {/* One live region: it says what changed, once. */}
        <Typography
          id={messageId}
          role={status === 'wrong' || status === 'locked' || status === 'offline' ? 'alert' : 'status'}
          aria-live={status === 'wrong' || status === 'locked' || status === 'offline' ? 'assertive' : 'polite'}
          sx={status === 'idle' || status === 'working' || status === 'setup' || status === 'expired'
            ? { position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0 0 0 0)', whiteSpace: 'nowrap' }
            : { fontSize: tokens.typography.fontSizes.sm, color: tokens.colors.errorDark, fontWeight: 600 }}
        >
          {announce}
          {status === 'wrong' && attemptsLeft !== undefined ? ` ${attemptsLeft} ${attemptsLeft === 1 ? 'try' : 'tries'} left.` : ''}
        </Typography>

        {status === 'expired' ? (
          <Typography role="status" sx={{ fontSize: tokens.typography.fontSizes.base, color: tokens.colors.textSecondary }}>{labels.expiredMessage}</Typography>
        ) : null}

        {body}

        {others.length > 0 && !blocked ? (
          <Box>
            <Button
              size="small"
              onClick={() => setOpen2((v) => !v)}
              aria-expanded={open2}
              sx={{ color: tokens.colors.green, fontWeight: 600, textTransform: 'none', minHeight: 44 }}
            >
              {labels.useAnother}
            </Button>
            {open2 ? (
              <Box component="ul" sx={{ listStyle: 'none', m: 0, p: 0, display: 'grid', gap: `${tokens.spacing.sm}px` }}>
                {others.map((other) => (
                  <Box component="li" key={other}>
                    <Button
                      fullWidth
                      variant="outlined"
                      onClick={() => { setOpen2(false); onMethodChange?.(other) }}
                      sx={{ minHeight: 48, justifyContent: 'flex-start', textTransform: 'none', fontWeight: 600 }}
                    >
                      {labels.methodNames[other]}
                    </Button>
                  </Box>
                ))}
              </Box>
            ) : null}
          </Box>
        ) : null}

        <Button onClick={onCancel} sx={{ color: tokens.colors.textSecondary, textTransform: 'none', fontWeight: 600, minHeight: 44 }}>{labels.cancel}</Button>
      </Box>
    </MitumbaModal>
  )
}

export default StepUpSheet
