/* eslint-disable react/jsx-props-no-spreading, no-void, consistent-return, react/jsx-no-bind */
import React from 'react'
import { StepUpSheet } from './StepUpSheet'
import type { StepUpSheetLabels, StepUpSheetMethod, StepUpSheetStatus } from './StepUpSheet.types'
import { getAssertion, passkeysSupported } from './webauthn'

/** The parts of the platform SDK's step-up types the provider needs, so this library does not depend on the SDK. */
export interface StepUpRequirementLike { action_id: string; summary: string; methods: StepUpSheetMethod[] }
export interface StepUpGrantLike { grant: string; [key: string]: unknown }
export interface StepUpHelpersLike {
  methods(): Promise<{ methods: StepUpSheetMethod[]; sms: { masked: string | null }; setup_needed: boolean; locked_for: number }>
  start(method: StepUpSheetMethod): Promise<{ challenge_id: string; options?: Record<string, unknown>; sms?: { masked: string; resend_after: number } }>
  verify(input: { challenge_id: string; code?: string; credential?: { id: string; [key: string]: unknown } }): Promise<StepUpGrantLike>
}
export type StepUpHandlerLike = (requirement: StepUpRequirementLike, helpers: StepUpHelpersLike) => Promise<StepUpGrantLike | null>
export interface StepUpClientLike { stepUp: { setHandler(handler: StepUpHandlerLike | null): void } }

export interface StepUpProviderProps {
  /** The platform SDK client (`new MitumbaSDK(...)`). */
  client: StepUpClientLike
  /** Where "Open Security" goes when an account has no way to confirm. */
  onSetup?: () => void
  labels?: StepUpSheetLabels
  children?: React.ReactNode
}

interface ApiErrorLike { code?: string; status?: number; body?: { attempts_left?: number; retry_after?: number } }

interface Run {
  requirement: StepUpRequirementLike
  helpers: StepUpHelpersLike
  resolve(grant: StepUpGrantLike | null): void
}

/**
 * Mount once near the root: it installs the app's step-up handler on the SDK and shows StepUpSheet whenever a request is
 * refused with `step_up_required`. The caller never sees the sheet: its request is retried by the SDK once the sheet passes.
 * No grant is stored anywhere but in the SDK's memory.
 */
export function StepUpProvider({ client, onSetup, labels, children }: StepUpProviderProps): React.ReactElement {
  const [run, setRun] = React.useState<Run | null>(null)
  const [methods, setMethods] = React.useState<StepUpSheetMethod[]>([])
  const [method, setMethod] = React.useState<StepUpSheetMethod>('totp')
  const [status, setStatus] = React.useState<StepUpSheetStatus>('working')
  const [message, setMessage] = React.useState<string | undefined>()
  const [attemptsLeft, setAttemptsLeft] = React.useState<number | undefined>()
  const [lockedFor, setLockedFor] = React.useState(0)
  const [phoneHint, setPhoneHint] = React.useState<string | undefined>()
  const [resendIn, setResendIn] = React.useState(0)
  const challenge = React.useRef<string | null>(null)
  const runRef = React.useRef<Run | null>(null)
  runRef.current = run

  React.useEffect(() => {
    client.stepUp.setHandler((requirement, helpers) => new Promise((resolve) => {
      // A second request while a sheet is open waits for the first answer instead of stacking sheets.
      setRun({ requirement, helpers, resolve })
    }))
    return () => client.stepUp.setHandler(null)
  }, [client])

  const finish = React.useCallback((grant: StepUpGrantLike | null) => {
    runRef.current?.resolve(grant)
    challenge.current = null
    setRun(null)
  }, [])

  const fail = React.useCallback((error: unknown, forMethod: StepUpSheetMethod) => {
    const e = error as ApiErrorLike
    if (e?.code === 'step_up_locked') { setLockedFor(e.body?.retry_after ?? 900); setStatus('locked'); return }
    if (e?.code === 'expired' || e?.code === 'code_expired') { challenge.current = null; setStatus('expired'); return }
    if (e?.code === 'invalid_code' || e?.code === 'passkey_unverified' || e?.code === 'too_many_attempts') {
      setAttemptsLeft(e.body?.attempts_left); setMessage(undefined); setStatus('wrong')
      if (forMethod === 'passkey') challenge.current = null
      return
    }
    if (e?.code === 'network_error' || e?.status === 0 || error instanceof TypeError) { setStatus('offline'); return }
    if ((error as { name?: string })?.name === 'NotAllowedError' || (error as { name?: string })?.name === 'AbortError') { setStatus('idle'); return }
    setMessage((error as Error)?.message); setStatus('wrong')
  }, [])

  const begin = React.useCallback(async (chosen: StepUpSheetMethod, r: Run) => {
    setStatus('working'); setMessage(undefined); setAttemptsLeft(undefined)
    try {
      const started = await r.helpers.start(chosen)
      challenge.current = started.challenge_id
      if (started.sms) { setPhoneHint(started.sms.masked); setResendIn(started.sms.resend_after) }
      if (chosen === 'passkey') {
        const assertion = await getAssertion(started.options ?? {})
        const grant = await r.helpers.verify({ challenge_id: started.challenge_id, credential: assertion })
        finish(grant)
        return
      }
      setStatus('idle')
    } catch (error) {
      fail(error, chosen)
    }
  }, [fail, finish])

  // Open: ask which methods the account has, then start the best one.
  React.useEffect(() => {
    if (!run) return
    let live = true
    setStatus('working'); setLockedFor(0); setResendIn(0)
    run.helpers.methods().then((answer) => {
      if (!live) return
      const usable = answer.methods.filter((m) => m !== 'passkey' || passkeysSupported())
      setMethods(usable)
      setPhoneHint(answer.sms.masked ?? undefined)
      if (answer.locked_for > 0) { setLockedFor(answer.locked_for); setStatus('locked'); return }
      if (answer.setup_needed || usable.length === 0) { setStatus('setup'); return }
      const first = usable[0]!
      setMethod(first)
      if (first !== 'passkey') void begin(first, run)
      else setStatus('idle')
    }).catch((error) => { if (live) fail(error, 'totp') })
    return () => { live = false }
  }, [run, begin, fail])

  // The countdowns.
  React.useEffect(() => {
    if (status !== 'locked' && resendIn <= 0) return undefined
    const id = setInterval(() => {
      setResendIn((n) => Math.max(0, n - 1))
      setLockedFor((n) => {
        if (n <= 1 && status === 'locked') { setStatus('expired'); return 0 }
        return Math.max(0, n - 1)
      })
    }, 1000)
    return () => clearInterval(id)
  }, [status, resendIn])

  const submit = (code: string, m: StepUpSheetMethod): void => {
    const r = runRef.current
    const id = challenge.current
    if (!r || !id) { setStatus('expired'); return }
    setStatus('working')
    r.helpers.verify({ challenge_id: id, code }).then(finish).catch((error) => fail(error, m))
  }

  return (
    <>
      {children}
      <StepUpSheet
        open={run !== null}
        summary={run?.requirement.summary ?? ''}
        methods={methods}
        method={method}
        onMethodChange={(next) => { setMethod(next); challenge.current = null; if (runRef.current && next !== 'passkey') void begin(next, runRef.current); else setStatus('idle') }}
        status={status}
        {...(message ? { message } : {})}
        {...(attemptsLeft !== undefined ? { attemptsLeft } : {})}
        lockedFor={lockedFor}
        {...(phoneHint ? { phoneHint } : {})}
        resendIn={resendIn}
        onResend={() => { if (runRef.current) void begin('sms', runRef.current) }}
        onPasskey={() => { if (runRef.current) void begin('passkey', runRef.current) }}
        onSubmitCode={submit}
        onRestart={() => { if (runRef.current) void begin(method, runRef.current) }}
        onRetry={() => { if (runRef.current) void begin(method, runRef.current) }}
        {...(onSetup ? { onSetup: () => { finish(null); onSetup() } } : {})}
        onCancel={() => finish(null)}
        {...(labels ? { labels } : {})}
      />
    </>
  )
}

export default StepUpProvider
