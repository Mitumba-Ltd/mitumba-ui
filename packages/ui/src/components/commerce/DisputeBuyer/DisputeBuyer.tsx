import React, { useId, useRef, useState } from 'react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import { MaterialSymbol } from '../../../internal/MaterialSymbol'
import type { DisputeAnswerCardProps, RaiseDisputeInlineProps } from './DisputeBuyer.types'

const { colors, radius, spacing, typography } = tokens
const { heading } = typography.fontFamilies
const ring = { outline: `2px solid ${colors.greenDark}`, outlineOffset: '2px' } as const
const field = { boxSizing: 'border-box', width: '100%', minHeight: 48, px: `${spacing.base}px`, borderRadius: `${radius.lg}px`, border: `1px solid ${colors.border}`, bgcolor: colors.surface, font: 'inherit', fontSize: typography.fontSizes.base, color: colors.textPrimary, '&:focus-visible': ring, '&[aria-invalid="true"]': { borderColor: colors.error } } as const
const err = { mt: `${spacing.xs}px`, fontSize: typography.fontSizes.smPlus, color: colors.error } as const
const pill = (filled: boolean) => ({ minHeight: 48, px: `${spacing.xl}px`, borderRadius: `${radius.full}px`, cursor: 'pointer', fontFamily: heading, fontWeight: 700, fontSize: typography.fontSizes.base, '&:disabled': { opacity: 0.5, cursor: 'default' }, '&:focus-visible': ring, ...(filled ? { border: 0, bgcolor: colors.greenDark, color: colors.surface } : { border: `1.5px solid ${colors.greenDark}`, bgcolor: colors.surface, color: colors.greenDark }) }) as const

/** The form that raises a problem in the page: reason, message, up to five private photos and the outcome wanted. It reports files and never uploads. */
export function RaiseDisputeInline({ reasons, outcomes, onSubmit, submitting, error, maxPhotos = 5, onCancel, labels }: RaiseDisputeInlineProps) {
  const [reason, setReason] = useState('')
  const [outcome, setOutcome] = useState('')
  const [message, setMessage] = useState('')
  const [photos, setPhotos] = useState<File[]>([])
  const [tried, setTried] = useState(false)
  const id = useId()
  const input = useRef<HTMLInputElement>(null)
  const missing = { reason: !reason, message: !message.trim(), outcome: !outcome }
  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    setTried(true)
    if (missing.reason || missing.message || missing.outcome || submitting) return
    onSubmit({ reason, message: message.trim(), outcome, photos })
  }
  return (
    <Box component="form" noValidate onSubmit={submit} aria-labelledby={`${id}-t`} sx={{ display: 'grid', gap: `${spacing.lg}px`, p: `${spacing.lg}px`, borderRadius: `${radius.lg}px`, border: `1px solid ${colors.divider}`, bgcolor: colors.surface, fontFamily: typography.fontFamilies.body, color: colors.textPrimary }}>
      <Box id={`${id}-t`} component="h3" sx={{ m: 0, fontFamily: heading, fontWeight: 800, fontSize: typography.fontSizes.lg }}>{labels.title}</Box>
      <Box>
        <Box component="label" htmlFor={`${id}-r`} sx={{ display: 'block', mb: `${spacing.xs}px`, fontWeight: 700, fontSize: typography.fontSizes.base }}>{labels.reason}</Box>
        <Box component="select" id={`${id}-r`} value={reason} aria-invalid={tried && missing.reason ? true : undefined} aria-describedby={tried && missing.reason ? `${id}-re` : undefined} onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setReason(e.target.value)} sx={field}>
          <option value="" />
          {reasons.map((r) => <option key={r.value} value={r.value}>{r.label}</option>)}
        </Box>
        {tried && missing.reason ? <Box id={`${id}-re`} role="alert" sx={err}>{labels.reasonRequired}</Box> : null}
      </Box>
      <Box>
        <Box component="label" htmlFor={`${id}-m`} sx={{ display: 'block', mb: `${spacing.xs}px`, fontWeight: 700, fontSize: typography.fontSizes.base }}>{labels.message}</Box>
        <Box component="textarea" id={`${id}-m`} rows={4} value={message} aria-invalid={tried && missing.message ? true : undefined} aria-describedby={tried && missing.message ? `${id}-me` : undefined} onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setMessage(e.target.value)} sx={{ ...field, py: `${spacing.base}px`, resize: 'vertical' }} />
        {tried && missing.message ? <Box id={`${id}-me`} role="alert" sx={err}>{labels.messageRequired}</Box> : null}
      </Box>
      <Box>
        <Box sx={{ mb: `${spacing.xs}px`, fontWeight: 700, fontSize: typography.fontSizes.base }}>{labels.photos} ({photos.length}/{maxPhotos})</Box>
        <Box sx={{ fontSize: typography.fontSizes.smPlus, color: colors.textSecondary, mb: `${spacing.md}px` }}>{labels.photosPrivate}</Box>
        <Box component="ul" sx={{ m: 0, mb: photos.length ? `${spacing.md}px` : 0, p: 0, listStyle: 'none', display: 'flex', flexWrap: 'wrap', gap: `${spacing.md}px` }}>
          {photos.map((f) => (
            <Box component="li" key={`${f.name}-${f.size}-${f.lastModified}`} sx={{ display: 'inline-flex', alignItems: 'center', gap: `${spacing.xs}px`, pl: `${spacing.base}px`, borderRadius: `${radius.full}px`, bgcolor: colors.background, fontSize: typography.fontSizes.base }}>
              {f.name}
              <Box component="button" type="button" aria-label={labels.removePhoto(f.name)} onClick={() => setPhotos(photos.filter((x) => x !== f))} sx={{ width: 44, height: 44, display: 'grid', placeItems: 'center', p: 0, border: 0, bgcolor: 'transparent', cursor: 'pointer', '&:focus-visible': ring }}><MaterialSymbol name="close" size={16} /></Box>
            </Box>
          ))}
        </Box>
        <Box component="input" ref={input} type="file" accept="image/*" multiple hidden aria-label={labels.addPhotos} onChange={(e: React.ChangeEvent<HTMLInputElement>) => { setPhotos([...photos, ...Array.from(e.target.files ?? [])].slice(0, maxPhotos)); e.target.value = '' }} />
        <Box component="button" type="button" disabled={photos.length >= maxPhotos} onClick={() => input.current?.click()} sx={pill(false)}>{labels.addPhotos}</Box>
      </Box>
      <Box component="fieldset" sx={{ m: 0, p: 0, border: 0 }} aria-invalid={tried && missing.outcome ? true : undefined}>
        <Box component="legend" sx={{ p: 0, mb: `${spacing.xs}px`, fontWeight: 700, fontSize: typography.fontSizes.base }}>{labels.outcome}</Box>
        {outcomes.map((o) => (
          <Box key={o.value} component="label" sx={{ display: 'flex', alignItems: 'center', gap: `${spacing.base}px`, minHeight: 44, cursor: 'pointer', fontSize: typography.fontSizes.base }}>
            <Box component="input" type="radio" name={`${id}-o`} value={o.value} checked={outcome === o.value} onChange={() => setOutcome(o.value)} sx={{ width: 20, height: 20, m: 0, accentColor: colors.greenDark }} />{o.label}
          </Box>
        ))}
        {tried && missing.outcome ? <Box role="alert" sx={err}>{labels.outcomeRequired}</Box> : null}
      </Box>
      {error ? <Box role="alert" sx={{ p: `${spacing.base}px`, borderRadius: `${radius.lg}px`, bgcolor: colors.errorLight, color: colors.errorDark, fontSize: typography.fontSizes.base }}>{error}</Box> : null}
      <Box sx={{ display: 'flex', gap: `${spacing.md}px`, flexWrap: 'wrap' }}>
        <Box component="button" type="submit" disabled={submitting} aria-busy={submitting || undefined} sx={pill(true)}>{labels.submit}</Box>
        <Box component="button" type="button" onClick={onCancel} sx={pill(false)}>{labels.cancel}</Box>
      </Box>
    </Box>
  )
}

const chip = (on: boolean) => ({ minHeight: 44, px: `${spacing.lg}px`, borderRadius: `${radius.full}px`, cursor: 'pointer', fontFamily: 'inherit', fontWeight: 600, fontSize: typography.fontSizes.base, border: `1.5px solid ${on ? colors.greenDark : colors.border}`, bgcolor: on ? colors.greenDark : colors.surface, color: on ? colors.surface : colors.textPrimary, '&:focus-visible': ring }) as const

/** The shop's answer to a dispute as the buyer sees it, with its proposal, Accept or Escalate, and the deadline in text. */
export function DisputeAnswerCard({ shopName, answeredAtLabel, message, proposal, photos, onAccept, onEscalate, onDecline, declineReasons, declining, declinedLabel, revisedLabel, deadlineLabel, busy, escalatedLabel, labels }: DisputeAnswerCardProps) {
  const id = useId()
  const [confirming, setConfirming] = useState(false)
  const [reason, setReason] = useState<string | undefined>()
  const [note, setNote] = useState('')
  const { decline } = labels
  const canDecline = Boolean(onDecline && decline && proposal && !declinedLabel)
  const confirm = () => {
    const trimmed = note.trim()
    onDecline?.({ ...(reason ? { reason } : {}), ...(trimmed ? { note: trimmed } : {}) })
  }
  return (
    <Box component="section" aria-labelledby={id} sx={{ display: 'grid', gap: `${spacing.base}px`, p: `${spacing.lg}px`, borderRadius: `${radius.lg}px`, border: `1px solid ${colors.divider}`, bgcolor: colors.warningLight, fontFamily: typography.fontFamilies.body, color: colors.textPrimary }}>
      <Box>
        <Box id={id} component="h3" sx={{ m: 0, fontFamily: heading, fontWeight: 800, fontSize: typography.fontSizes.md }}>{labels.title}: {shopName}</Box>
        <Box sx={{ fontSize: typography.fontSizes.smPlus, color: colors.textSecondary }}>{answeredAtLabel}</Box>
      </Box>
      <Box component="blockquote" sx={{ m: 0, fontSize: typography.fontSizes.base, lineHeight: 1.5 }}>{message}</Box>
      {photos && photos.length > 0 ? <Box component="ul" sx={{ m: 0, p: 0, listStyle: 'none', display: 'flex', gap: `${spacing.md}px`, flexWrap: 'wrap' }}>{photos.map((p, i) => <Box component="li" key={p.url}><Box component="img" src={p.url} alt={labels.photo(i + 1)} sx={{ width: 72, height: 72, objectFit: 'cover', borderRadius: `${radius.lg}px`, display: 'block' }} /></Box>)}</Box> : null}
      {revisedLabel ? <Box role="status" sx={{ fontWeight: 700, fontSize: typography.fontSizes.base }}>{revisedLabel}</Box> : null}
      {proposal ? <Box sx={{ p: `${spacing.base}px`, borderRadius: `${radius.lg}px`, bgcolor: colors.surface, fontWeight: 700 }}>{proposal.label}{proposal.amountLabel ? <Box component="span" sx={{ ml: `${spacing.md}px`, color: colors.greenDark }}>{proposal.amountLabel}</Box> : null}</Box> : null}
      {deadlineLabel ? <Box sx={{ fontSize: typography.fontSizes.base, color: colors.warningDark, fontWeight: 600 }}>{deadlineLabel}</Box> : null}
      {escalatedLabel ? <Box role="status" sx={{ fontWeight: 700, fontSize: typography.fontSizes.base }}>{escalatedLabel}</Box> : null}
      {declinedLabel && !escalatedLabel ? <Box role="status" sx={{ fontWeight: 700, fontSize: typography.fontSizes.base }}>{declinedLabel}</Box> : null}
      {!escalatedLabel && canDecline && confirming && decline ? (
        <Box component="section" aria-labelledby={`${id}-d`} sx={{ display: 'grid', gap: `${spacing.base}px`, p: `${spacing.base}px`, borderRadius: `${radius.lg}px`, bgcolor: colors.surface }}>
          <Box id={`${id}-d`} component="h4" sx={{ m: 0, fontFamily: heading, fontWeight: 800, fontSize: typography.fontSizes.base }}>{decline.title}</Box>
          {declineReasons && declineReasons.length > 0 ? (
            <Box role="radiogroup" aria-label={decline.reasons} sx={{ display: 'flex', gap: `${spacing.md}px`, flexWrap: 'wrap' }}>
              {declineReasons.map((r) => <Box key={r.value} component="button" type="button" role="radio" aria-checked={reason === r.value} onClick={() => setReason(reason === r.value ? undefined : r.value)} sx={chip(reason === r.value)}>{r.label}</Box>)}
            </Box>
          ) : null}
          <Box>
            <Box component="label" htmlFor={`${id}-n`} sx={{ display: 'block', mb: `${spacing.xs}px`, fontWeight: 700, fontSize: typography.fontSizes.base }}>{decline.note}</Box>
            <Box component="textarea" id={`${id}-n`} rows={3} maxLength={500} value={note} onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setNote(e.target.value)} sx={{ ...field, py: `${spacing.base}px`, resize: 'vertical' }} />
          </Box>
          <Box sx={{ display: 'flex', gap: `${spacing.md}px`, flexWrap: 'wrap' }}>
            <Box component="button" type="button" disabled={busy || declining} aria-busy={declining || undefined} onClick={confirm} sx={pill(true)}>{decline.confirm}</Box>
            <Box component="button" type="button" disabled={declining} onClick={() => setConfirming(false)} sx={pill(false)}>{decline.keep}</Box>
          </Box>
        </Box>
      ) : null}
      {!escalatedLabel && !(canDecline && confirming) && (onAccept || onEscalate || canDecline) ? (
        <Box sx={{ display: 'flex', gap: `${spacing.md}px`, flexWrap: 'wrap' }}>
          {onAccept && proposal && !declinedLabel ? <Box component="button" type="button" disabled={busy} aria-busy={busy || undefined} onClick={onAccept} sx={pill(true)}>{labels.accept}</Box> : null}
          {canDecline && decline ? <Box component="button" type="button" disabled={busy} onClick={() => setConfirming(true)} sx={pill(false)}>{decline.button}</Box> : null}
          {onEscalate ? <Box component="button" type="button" disabled={busy} onClick={onEscalate} sx={pill(false)}>{labels.escalate}</Box> : null}
        </Box>
      ) : null}
    </Box>
  )
}
