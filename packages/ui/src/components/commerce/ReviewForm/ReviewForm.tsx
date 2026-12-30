import React, { useId, useRef } from 'react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import { MaterialSymbol } from '../../../internal/MaterialSymbol'
import type { ReviewFormProps, ReviewFormValue } from './ReviewForm.types'

const { colors, radius, spacing, typography } = tokens
const { heading } = typography.fontFamilies
const ring = { outline: `2px solid ${colors.greenDark}`, outlineOffset: '2px' } as const

function Stars({ legend, value, onPick, star, valueLabel }: { legend: string; value: number; onPick: (n: number) => void; star: (n: number) => string; valueLabel: (n: number) => string }) {
  const name = useId()
  return (
    <Box component="fieldset" sx={{ m: 0, p: 0, border: 0 }}>
      <Box component="legend" sx={{ p: 0, mb: `${spacing.xs}px`, fontFamily: heading, fontWeight: 800, fontSize: typography.fontSizes.base }}>{legend}</Box>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: `${spacing.xs}px` }}>
        {[1, 2, 3, 4, 5].map((n) => (
          <Box key={n} component="label" sx={{ position: 'relative', width: 44, height: 44, display: 'grid', placeItems: 'center', cursor: 'pointer', color: n <= value ? colors.warning : colors.border, '&:focus-within': ring }}>
            <Box component="input" type="radio" name={name} value={n} checked={value === n} aria-label={star(n)} onChange={() => onPick(n)} sx={{ position: 'absolute', inset: 0, opacity: 0, m: 0, cursor: 'pointer' }} />
            <MaterialSymbol name="star" size={30} filled />
          </Box>
        ))}
        <Box component="span" aria-live="polite" sx={{ ml: `${spacing.md}px`, fontSize: typography.fontSizes.base, color: colors.textSecondary }}>{value > 0 ? valueLabel(value) : ''}</Box>
      </Box>
    </Box>
  )
}

function Choice<T extends string>({ legend, options, value, onPick }: { legend: string; options: Array<{ value: T; label: string }>; value?: T; onPick: (v: T) => void }) {
  const name = useId()
  return (
    <Box component="fieldset" sx={{ m: 0, p: 0, border: 0 }}>
      <Box component="legend" sx={{ p: 0, mb: `${spacing.xs}px`, fontWeight: 700, fontSize: typography.fontSizes.base }}>{legend}</Box>
      <Box sx={{ display: 'flex', gap: `${spacing.md}px`, flexWrap: 'wrap' }}>
        {options.map((o) => (
          <Box key={o.value} component="label" sx={{ display: 'inline-flex', alignItems: 'center', minHeight: 44, px: `${spacing.lg}px`, borderRadius: `${radius.full}px`, border: `1px solid ${value === o.value ? colors.greenDark : colors.border}`, bgcolor: value === o.value ? colors.greenLight : colors.surface, cursor: 'pointer', fontWeight: 600, fontSize: typography.fontSizes.base, '&:focus-within': ring }}>
            <Box component="input" type="radio" name={name} value={o.value} checked={value === o.value} onChange={() => onPick(o.value)} sx={{ position: 'absolute', opacity: 0, width: 1, height: 1, m: 0 }} />{o.label}
          </Box>
        ))}
      </Box>
    </Box>
  )
}

/**
 * The review form: the piece and the shop rated apart with stars, two short follow-up questions, a comment and photos, with the edit note.
 * Controlled; Submit stays disabled until both ratings are set. Upload progress is announced politely.
 */
export function ReviewForm({ piece, shopName, value, onChange, onSubmit, submitting, error, uploads, maxPhotos = 5, editNote, labels }: ReviewFormProps) {
  const id = useId()
  const input = useRef<HTMLInputElement>(null)
  const set = (patch: Partial<ReviewFormValue>) => onChange({ ...value, ...patch })
  const ready = value.pieceRating > 0 && value.shopRating > 0
  return (
    <Box component="form" onSubmit={(e: React.FormEvent) => { e.preventDefault(); if (ready && !submitting) onSubmit() }} sx={{ display: 'grid', gap: `${spacing.xl}px`, fontFamily: typography.fontFamilies.body, color: colors.textPrimary }}>
      <Box sx={{ display: 'flex', gap: `${spacing.base}px`, alignItems: 'center' }}>
        {piece.imageUrl ? <Box component="img" src={piece.imageUrl} alt="" sx={{ width: 64, height: 64, borderRadius: `${radius.lg}px`, objectFit: 'cover' }} /> : null}
        <Box><Box sx={{ fontFamily: heading, fontWeight: 800 }}>{piece.title}</Box>{piece.subtitle ? <Box sx={{ fontSize: typography.fontSizes.base, color: colors.textSecondary }}>{piece.subtitle}</Box> : null}<Box sx={{ fontSize: typography.fontSizes.base, color: colors.textSecondary }}>{shopName}</Box></Box>
      </Box>
      <Stars legend={labels.piece} value={value.pieceRating} onPick={(n) => set({ pieceRating: n })} star={labels.star} valueLabel={labels.ratingValue} />
      <Stars legend={`${labels.shop} ${shopName}`} value={value.shopRating} onPick={(n) => set({ shopRating: n })} star={labels.star} valueLabel={labels.ratingValue} />
      <Choice legend={labels.matched} value={value.matchedPhotos} onPick={(v) => set({ matchedPhotos: v })} options={[{ value: 'yes', label: labels.matchedYes }, { value: 'mostly', label: labels.matchedMostly }, { value: 'no', label: labels.matchedNo }]} />
      <Choice legend={labels.onTime} value={value.onTime} onPick={(v) => set({ onTime: v })} options={[{ value: 'yes', label: labels.onTimeYes }, { value: 'late', label: labels.onTimeLate }]} />
      <Box>
        <Box component="label" htmlFor={`${id}-c`} sx={{ display: 'block', mb: `${spacing.xs}px`, fontWeight: 700, fontSize: typography.fontSizes.base }}>{labels.comment}</Box>
        <Box component="textarea" id={`${id}-c`} rows={4} value={value.comment} onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => set({ comment: e.target.value })} sx={{ boxSizing: 'border-box', width: '100%', p: `${spacing.base}px`, borderRadius: `${radius.lg}px`, border: `1px solid ${colors.border}`, font: 'inherit', resize: 'vertical', '&:focus-visible': ring }} />
      </Box>
      <Box>
        <Box sx={{ mb: `${spacing.xs}px`, fontWeight: 700, fontSize: typography.fontSizes.base }}>{labels.photos} ({value.photos.length}/{maxPhotos})</Box>
        <Box component="ul" sx={{ m: 0, mb: `${spacing.md}px`, p: 0, listStyle: 'none', display: 'grid', gap: `${spacing.md}px` }}>
          {value.photos.map((f) => {
            const up = uploads?.find((u) => u.name === f.name)
            return (
              <Box component="li" key={`${f.name}-${f.size}-${f.lastModified}`} sx={{ display: 'flex', alignItems: 'center', gap: `${spacing.md}px`, fontSize: typography.fontSizes.base }}>
                <Box component="span" sx={{ flex: 1, minWidth: 0 }}>
                  {f.name}
                  {up?.progress !== undefined && !up.error ? <Box role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={up.progress} aria-label={labels.uploading(f.name, up.progress)} sx={{ mt: `${spacing.xs}px`, height: 6, borderRadius: `${radius.full}px`, bgcolor: colors.divider, overflow: 'hidden' }}><Box sx={{ width: `${up.progress}%`, height: '100%', bgcolor: colors.greenDark }} /></Box> : null}
                  {up?.error ? <Box role="alert" sx={{ color: colors.error, fontSize: typography.fontSizes.smPlus }}>{up.error}</Box> : null}
                </Box>
                <Box component="button" type="button" aria-label={labels.removePhoto(f.name)} onClick={() => set({ photos: value.photos.filter((x) => x !== f) })} sx={{ width: 44, height: 44, display: 'grid', placeItems: 'center', p: 0, border: 0, bgcolor: 'transparent', cursor: 'pointer', '&:focus-visible': ring }}><MaterialSymbol name="close" size={18} /></Box>
              </Box>
            )
          })}
        </Box>
        <Box component="input" ref={input} type="file" accept="image/*" multiple hidden aria-label={labels.addPhotos} onChange={(e: React.ChangeEvent<HTMLInputElement>) => { set({ photos: [...value.photos, ...Array.from(e.target.files ?? [])].slice(0, maxPhotos) }); e.target.value = '' }} />
        <Box component="button" type="button" disabled={value.photos.length >= maxPhotos} onClick={() => input.current?.click()} sx={{ minHeight: 48, px: `${spacing.xl}px`, borderRadius: `${radius.full}px`, border: `1.5px solid ${colors.greenDark}`, bgcolor: colors.surface, color: colors.greenDark, cursor: 'pointer', fontFamily: heading, fontWeight: 700, '&:disabled': { opacity: 0.5 }, '&:focus-visible': ring }}>{labels.addPhotos}</Box>
      </Box>
      {editNote ? <Box sx={{ fontSize: typography.fontSizes.base, color: colors.textSecondary }}>{editNote}</Box> : null}
      {error ? <Box role="alert" sx={{ p: `${spacing.base}px`, borderRadius: `${radius.lg}px`, bgcolor: colors.errorLight, color: colors.errorDark }}>{error}</Box> : null}
      <Box>
        <Box component="button" type="submit" disabled={!ready || submitting} aria-busy={submitting || undefined} aria-describedby={ready ? undefined : `${id}-h`} sx={{ minHeight: 52, px: `${spacing.xxl}px`, border: 0, borderRadius: `${radius.full}px`, bgcolor: colors.greenDark, color: colors.surface, cursor: 'pointer', fontFamily: heading, fontWeight: 700, fontSize: typography.fontSizes.md, '&:disabled': { opacity: 0.5, cursor: 'not-allowed' }, '&:focus-visible': ring }}>{labels.submit}</Box>
        {ready ? null : <Box id={`${id}-h`} sx={{ mt: `${spacing.xs}px`, fontSize: typography.fontSizes.smPlus, color: colors.textSecondary }}>{labels.rateBoth}</Box>}
      </Box>
    </Box>
  )
}
