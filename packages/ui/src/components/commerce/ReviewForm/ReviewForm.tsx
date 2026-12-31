import React, { useEffect, useId, useMemo, useRef, useState } from 'react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import { MaterialSymbol } from '../../../internal/MaterialSymbol'
import type { ReviewFormProps } from './ReviewForm.types'

const { colors, radius, typography } = tokens
const { heading, body } = typography.fontFamilies
const ring = { outline: `2px solid ${colors.greenDark}`, outlineOffset: '2px' } as const
const box = { bgcolor: colors.surface, border: `1px solid ${colors.divider}`, borderRadius: `${radius.xl}px`, boxSizing: 'border-box' } as const
const srOnly = { position: 'absolute', width: 1, height: 1, p: 0, m: '-1px', border: 0, overflow: 'hidden', clip: 'rect(0 0 0 0)', whiteSpace: 'nowrap' } as const
const linkBtn = { p: 0, border: 0, bgcolor: 'transparent', cursor: 'pointer', fontFamily: heading, fontWeight: 700, fontSize: typography.fontSizes.base, '&:focus-visible': ring } as const

function usePreviews(photos: File[], given?: string[]) {
  const made = useMemo(() => (given ? [] : photos.map((f) => (typeof URL !== 'undefined' && typeof URL.createObjectURL === 'function' ? URL.createObjectURL(f) : ''))), [photos, given])
  useEffect(() => () => { made.forEach((u) => { if (u && typeof URL.revokeObjectURL === 'function') URL.revokeObjectURL(u) }) }, [made])
  return given ?? made
}

/** The review ("Four questions" with "Photos in the form"): the piece card, yes or no questions with an overall star rating, and a link that opens a comment and a row of photos with upload progress and inline errors. Controlled; submit waits for the overall rating. */
export function ReviewForm({ piece, questions, value, onChange, onSubmit, submitting, error, uploads = [], photoPreviews, maxPhotos = 5, defaultExpanded = false, editNote, labels }: ReviewFormProps) {
  const id = useId()
  const input = useRef<HTMLInputElement>(null)
  const [open, setOpen] = useState(defaultExpanded)
  const expanded = open || value.comment.length > 0 || value.photos.length > 0 || uploads.length > 0
  const previews = usePreviews(value.photos, photoPreviews)
  const ready = value.overall > 0
  const sending = uploads.filter((u) => u.progress !== undefined && !u.error)
  const refused = uploads.filter((u) => u.error)
  const count = value.photos.length + sending.length
  return (
    <Box component="form" onSubmit={(e: React.FormEvent) => { e.preventDefault(); if (ready && !submitting) onSubmit() }} sx={{ position: 'relative', fontFamily: body, color: colors.textPrimary }}>
      <Box sx={{ ...box, p: '14px', display: 'flex', gap: '14px', alignItems: 'center' }}>
        {piece.imageUrl ? <Box component="img" src={piece.imageUrl} alt="" sx={{ width: 64, height: 64, flex: 'none', borderRadius: `${radius.lg}px`, objectFit: 'cover', bgcolor: colors.greenLight }} /> : null}
        <Box sx={{ flex: 1, minWidth: 0 }}>
          <Box component="b" sx={{ display: 'block', fontSize: typography.fontSizes.basePlus }}>{piece.title}</Box>
          {piece.subtitle ? <Box component="span" sx={{ display: 'block', fontSize: typography.fontSizes.smPlus, color: colors.textSecondary }}>{piece.subtitle}</Box> : null}
          {piece.meta ? <Box component="span" sx={{ display: 'block', fontSize: typography.fontSizes.sm, color: colors.textSecondary }}>{piece.meta}</Box> : null}
        </Box>
      </Box>
      <Box sx={{ ...box, mt: '12px', p: '8px 16px 14px' }}>
        {questions.map((q) => (
          <Box key={q.id} component="fieldset" sx={{ position: 'relative', m: 0, p: '8px 0', border: 0, borderTop: `1px solid ${colors.divider}`, minWidth: 0, display: 'flex', alignItems: 'center', gap: '12px', minHeight: 56, boxSizing: 'border-box' }}>
            <Box component="legend" sx={srOnly}>{q.label}</Box>
            <Box component="span" aria-hidden sx={{ flex: 1, minWidth: 0, fontFamily: heading, fontWeight: 700, fontSize: typography.fontSizes.basePlus }}>{q.label}</Box>
            <Box sx={{ display: 'flex', gap: '8px', flex: 'none' }}>
              {(['yes', 'no'] as const).map((a) => {
                const on = value.answers[q.id] === a
                return (
                  <Box component="label" key={a} sx={{ position: 'relative', display: 'inline-flex', alignItems: 'center', gap: '6px', height: 44, px: '14px', boxSizing: 'border-box', borderRadius: '22px', cursor: 'pointer', fontFamily: heading, fontWeight: 700, fontSize: typography.fontSizes.base, '&:focus-within': ring, ...(on ? { bgcolor: colors.greenDark, color: colors.surface, border: `1px solid ${colors.greenDark}` } : { bgcolor: colors.surface, color: colors.textPrimary, border: `1px solid ${colors.border}` }) }}>
                    <Box component="input" type="radio" name={`${id}-${q.id}`} checked={on} onChange={() => onChange({ ...value, answers: { ...value.answers, [q.id]: a } })} sx={{ position: 'absolute', left: 0, top: 0, opacity: 0, width: 1, height: 1, m: 0, pointerEvents: 'none' }} />
                    <MaterialSymbol name={a === 'yes' ? 'thumb_up' : 'thumb_down'} size={18} filled={on} />{a === 'yes' ? labels.yes : labels.no}
                  </Box>
                )
              })}
            </Box>
          </Box>
        ))}
        <Box component="fieldset" sx={{ position: 'relative', m: 0, p: '14px 0 0', border: 0, borderTop: `1px solid ${colors.divider}`, minWidth: 0, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px' }}>
          <Box component="legend" sx={srOnly}>{labels.overall}</Box>
          <Box component="span" aria-hidden sx={{ fontFamily: heading, fontWeight: 800, fontSize: typography.fontSizes.basePlus }}>{labels.overall}</Box>
          <Box sx={{ display: 'inline-flex', gap: '2px' }}>
            {[1, 2, 3, 4, 5].map((n) => (
              <Box component="label" key={n} sx={{ position: 'relative', display: 'inline-flex', cursor: 'pointer', color: n <= value.overall ? colors.warning : colors.border, borderRadius: '50%', '&:focus-within': ring }}>
                <Box component="input" type="radio" name={`${id}-overall`} value={n} checked={value.overall === n} onChange={() => onChange({ ...value, overall: n })} aria-label={labels.star(n)} sx={{ position: 'absolute', left: 0, top: 0, opacity: 0, width: 1, height: 1, m: 0, pointerEvents: 'none' }} />
                <MaterialSymbol name="star" size={30} filled />
              </Box>
            ))}
          </Box>
        </Box>
      </Box>
      {expanded ? (
        <Box sx={{ ...box, mt: '12px', p: '20px' }}>
          <Box component="label" htmlFor={`${id}-c`} sx={{ display: 'block', mb: '6px', fontFamily: heading, fontWeight: 700, fontSize: typography.fontSizes.base }}>{labels.comment}</Box>
          <Box component="textarea" id={`${id}-c`} rows={3} placeholder={labels.commentPlaceholder} value={value.comment} onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => onChange({ ...value, comment: e.target.value })} sx={{ display: 'block', boxSizing: 'border-box', width: '100%', p: '12px 14px', borderRadius: `${radius.lg}px`, border: `1px solid ${colors.border}`, fontFamily: body, fontSize: typography.fontSizes.basePlus, lineHeight: 1.5, color: colors.textPrimary, resize: 'vertical', '&::placeholder': { color: colors.textSecondary, opacity: 1 }, '&:focus-visible': ring }} />
          {labels.photosHint ? <Box sx={{ mt: '16px', mb: '10px', fontSize: typography.fontSizes.base, color: colors.textSecondary }}>{labels.photosHint}</Box> : <Box sx={{ height: 16 }} />}
          <Box component="ul" sx={{ m: 0, p: 0, listStyle: 'none', display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {value.photos.map((f, i) => (
              <Box component="li" key={`${f.name}-${f.size}-${f.lastModified}`} sx={{ position: 'relative', width: 72, height: 72 }}>
                <Box component="img" src={previews[i] || undefined} alt={f.name} sx={{ width: 72, height: 72, display: 'block', borderRadius: `${radius.thumb}px`, objectFit: 'cover', bgcolor: colors.greenLight }} />
                <Box component="button" type="button" aria-label={labels.removePhoto(f.name)} onClick={() => onChange({ ...value, photos: value.photos.filter((p) => p !== f) })} sx={{ position: 'absolute', top: -6, right: -6, width: 24, height: 24, p: 0, border: 0, borderRadius: '50%', bgcolor: colors.textPrimary, color: colors.surface, display: 'grid', placeItems: 'center', cursor: 'pointer', '&:focus-visible': ring }}><MaterialSymbol name="close" size={14} /></Box>
              </Box>
            ))}
            {sending.map((u) => (
              <Box component="li" key={`up-${u.name}`}><Box role="status" aria-label={labels.uploading(u.name, u.progress ?? 0)} sx={{ position: 'relative', width: 72, height: 72, borderRadius: `${radius.thumb}px`, bgcolor: colors.divider, display: 'grid', placeItems: 'center' }}>
                <Box component="span" aria-hidden sx={{ fontFamily: heading, fontWeight: 800, fontSize: typography.fontSizes.smPlus }}>{Math.round(u.progress ?? 0)}%</Box>
                <Box aria-hidden sx={{ position: 'absolute', left: 8, right: 8, bottom: 8, height: 4, borderRadius: '2px', bgcolor: colors.border }}><Box sx={{ width: `${u.progress ?? 0}%`, height: 4, borderRadius: '2px', bgcolor: colors.greenDark }} /></Box>
              </Box></Box>
            ))}
            {count < maxPhotos ? (
              <Box component="li">
                <Box component="button" type="button" aria-label={labels.addPhotos} onClick={() => input.current?.click()} sx={{ width: 72, height: 72, p: 0, boxSizing: 'border-box', borderRadius: `${radius.thumb}px`, border: `1.5px dashed ${colors.border}`, bgcolor: colors.surface, color: colors.textSecondary, display: 'grid', placeItems: 'center', cursor: 'pointer', '&:focus-visible': ring }}><MaterialSymbol name="add_a_photo" size={26} /></Box>
              </Box>
            ) : null}
          </Box>
          <Box component="input" ref={input} type="file" accept="image/*" multiple hidden aria-label={labels.addPhotos} onChange={(e: React.ChangeEvent<HTMLInputElement>) => { onChange({ ...value, photos: [...value.photos, ...Array.from(e.target.files ?? [])].slice(0, maxPhotos) }); e.target.value = '' }} />
          {refused.map((u) => (
            <Box key={`err-${u.name}`}>
              <Box role="alert" sx={{ mt: '14px', display: 'flex', gap: '10px', alignItems: 'flex-start', p: '12px 14px', borderRadius: `${radius.lg}px`, bgcolor: colors.errorLight, color: colors.errorDark, fontSize: typography.fontSizes.smPlus, lineHeight: 1.5 }}><MaterialSymbol name="error" size={20} /><Box component="span" sx={{ flex: 1, minWidth: 0 }}>{u.error}</Box></Box>
              {u.actions?.length ? <Box sx={{ display: 'flex', gap: '16px', mt: '10px' }}>{u.actions.map((a, i) => <Box key={a.label} component="button" type="button" onClick={a.onClick} sx={{ ...linkBtn, color: i === 0 ? colors.greenDark : colors.textSecondary }}>{a.label}</Box>)}</Box> : null}
            </Box>
          ))}
        </Box>
      ) : (
        <Box sx={{ mt: '12px' }}><Box component="button" type="button" aria-expanded={false} onClick={() => setOpen(true)} sx={{ ...linkBtn, color: colors.greenDark, textDecoration: 'underline', textUnderlineOffset: '3px' }}>{labels.more}</Box></Box>
      )}
      {error ? <Box role="alert" sx={{ mt: '12px', p: '12px 14px', borderRadius: `${radius.lg}px`, bgcolor: colors.errorLight, color: colors.errorDark, fontSize: typography.fontSizes.base }}>{error}</Box> : null}
      <Box sx={{ mt: '16px' }}>
        <Box component="button" type="submit" disabled={!ready || submitting} aria-busy={submitting || undefined} aria-describedby={ready ? undefined : `${id}-hint`} sx={{ width: { xs: '100%', sm: 'auto' }, height: 52, px: '40px', border: 0, borderRadius: '22px', bgcolor: colors.greenDark, color: colors.surface, cursor: 'pointer', fontFamily: heading, fontWeight: 700, fontSize: typography.fontSizes.md, '&:disabled': { opacity: 0.5, cursor: 'default' }, '&:focus-visible': ring }}>{labels.submit}</Box>
        {ready ? null : <Box id={`${id}-hint`} sx={{ mt: '6px', fontSize: typography.fontSizes.smPlus, color: colors.textSecondary }}>{labels.rateOverall}</Box>}
        {editNote ? <Box sx={{ mt: '8px', fontSize: typography.fontSizes.sm, color: colors.textSecondary }}>{editNote}</Box> : null}
      </Box>
    </Box>
  )
}
