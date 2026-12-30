import React, { useId, useRef } from 'react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import { MaterialSymbol } from '../../../internal/MaterialSymbol'
import type { ReturnRequestFormProps } from './ReturnRequestForm.types'

const { colors, radius, spacing, typography } = tokens
const { heading } = typography.fontFamilies
const ring = { outline: `2px solid ${colors.greenDark}`, outlineOffset: '2px' } as const

/** The return request on one page: choose pieces, a reason, a note and photos, then what happens next. Controlled; the shop's policy is passed in. */
export function ReturnRequestForm({ items, reasons, value, onChange, onSubmit, submitting, error, policy, windowClosed, nextSteps, maxPhotos = 5, labels }: ReturnRequestFormProps) {
  const id = useId()
  const input = useRef<HTMLInputElement>(null)
  if (windowClosed) return <Box role="status" sx={{ p: `${spacing.lg}px`, borderRadius: `${radius.lg}px`, bgcolor: colors.warningLight, fontFamily: typography.fontFamilies.body, color: colors.textPrimary }}>{policy}</Box>
  const toggle = (itemId: string) => onChange({ ...value, itemIds: value.itemIds.includes(itemId) ? value.itemIds.filter((x) => x !== itemId) : [...value.itemIds, itemId] })
  const ready = value.itemIds.length > 0 && Boolean(value.reason)
  return (
    <Box component="form" onSubmit={(e: React.FormEvent) => { e.preventDefault(); if (ready && !submitting) onSubmit() }} sx={{ display: 'grid', gap: `${spacing.xl}px`, fontFamily: typography.fontFamilies.body, color: colors.textPrimary }}>
      {policy ? <Box sx={{ p: `${spacing.base}px`, borderRadius: `${radius.lg}px`, bgcolor: colors.background, fontSize: typography.fontSizes.base }}>{policy}</Box> : null}
      <Box component="fieldset" sx={{ m: 0, p: 0, border: 0, minWidth: 0 }}>
        <Box component="legend" sx={{ p: 0, mb: `${spacing.md}px`, fontFamily: heading, fontWeight: 800, fontSize: typography.fontSizes.md }}>{labels.items}</Box>
        <Box sx={{ display: 'grid', gap: `${spacing.md}px` }}>
          {items.map((it) => {
            const on = value.itemIds.includes(it.id)
            return (
              <Box key={it.id} component="label" sx={{ display: 'flex', alignItems: 'center', gap: `${spacing.base}px`, p: `${spacing.base}px`, borderRadius: `${radius.lg}px`, border: `${on ? 2 : 1}px solid ${on ? colors.greenDark : colors.divider}`, bgcolor: on ? colors.greenLight : colors.surface, opacity: it.returnable ? 1 : 0.6, cursor: it.returnable ? 'pointer' : 'default', '&:focus-within': ring }}>
                <Box component="input" type="checkbox" checked={on} disabled={!it.returnable} onChange={() => toggle(it.id)} sx={{ width: 20, height: 20, m: 0, accentColor: colors.greenDark }} />
                {it.imageUrl ? <Box component="img" src={it.imageUrl} alt="" sx={{ width: 48, height: 48, borderRadius: `${radius.md}px`, objectFit: 'cover' }} /> : null}
                <Box sx={{ flex: 1, minWidth: 0 }}>
                  <Box sx={{ fontWeight: 700, fontSize: typography.fontSizes.base }}>{it.title}</Box>
                  {!it.returnable && it.notReturnableReason ? <Box sx={{ fontSize: typography.fontSizes.smPlus, color: colors.errorDark }}>{it.notReturnableReason}</Box> : null}
                </Box>
                <Box sx={{ fontWeight: 700 }}>{it.priceLabel}</Box>
              </Box>
            )
          })}
        </Box>
      </Box>
      <Box>
        <Box component="label" htmlFor={`${id}-r`} sx={{ display: 'block', mb: `${spacing.xs}px`, fontWeight: 700 }}>{labels.reason}</Box>
        <Box component="select" id={`${id}-r`} value={value.reason ?? ''} onChange={(e: React.ChangeEvent<HTMLSelectElement>) => onChange({ ...value, reason: e.target.value || undefined })} sx={{ boxSizing: 'border-box', width: '100%', minHeight: 48, px: `${spacing.base}px`, borderRadius: `${radius.lg}px`, border: `1px solid ${colors.border}`, bgcolor: colors.surface, font: 'inherit', '&:focus-visible': ring }}>
          <option value="" />
          {reasons.map((r) => <option key={r.value} value={r.value}>{r.label}</option>)}
        </Box>
      </Box>
      <Box>
        <Box component="label" htmlFor={`${id}-n`} sx={{ display: 'block', mb: `${spacing.xs}px`, fontWeight: 700 }}>{labels.note}</Box>
        <Box component="textarea" id={`${id}-n`} rows={3} value={value.note} onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => onChange({ ...value, note: e.target.value })} sx={{ boxSizing: 'border-box', width: '100%', p: `${spacing.base}px`, borderRadius: `${radius.lg}px`, border: `1px solid ${colors.border}`, font: 'inherit', resize: 'vertical', '&:focus-visible': ring }} />
      </Box>
      <Box>
        <Box sx={{ mb: `${spacing.xs}px`, fontWeight: 700 }}>{labels.photos} ({value.photos.length}/{maxPhotos})</Box>
        <Box component="ul" sx={{ m: 0, mb: `${spacing.md}px`, p: 0, listStyle: 'none', display: 'flex', flexWrap: 'wrap', gap: `${spacing.md}px` }}>
          {value.photos.map((f) => <Box component="li" key={`${f.name}-${f.size}-${f.lastModified}`} sx={{ display: 'inline-flex', alignItems: 'center', pl: `${spacing.base}px`, borderRadius: `${radius.full}px`, bgcolor: colors.background, fontSize: typography.fontSizes.base }}>{f.name}<Box component="button" type="button" aria-label={labels.removePhoto(f.name)} onClick={() => onChange({ ...value, photos: value.photos.filter((x) => x !== f) })} sx={{ width: 44, height: 44, display: 'grid', placeItems: 'center', p: 0, border: 0, bgcolor: 'transparent', cursor: 'pointer', '&:focus-visible': ring }}><MaterialSymbol name="close" size={16} /></Box></Box>)}
        </Box>
        <Box component="input" ref={input} type="file" accept="image/*" multiple hidden aria-label={labels.addPhotos} onChange={(e: React.ChangeEvent<HTMLInputElement>) => { onChange({ ...value, photos: [...value.photos, ...Array.from(e.target.files ?? [])].slice(0, maxPhotos) }); e.target.value = '' }} />
        <Box component="button" type="button" disabled={value.photos.length >= maxPhotos} onClick={() => input.current?.click()} sx={{ minHeight: 48, px: `${spacing.xl}px`, borderRadius: `${radius.full}px`, border: `1.5px solid ${colors.greenDark}`, bgcolor: colors.surface, color: colors.greenDark, cursor: 'pointer', fontFamily: heading, fontWeight: 700, '&:disabled': { opacity: 0.5 }, '&:focus-visible': ring }}>{labels.addPhotos}</Box>
      </Box>
      <Box component="section" aria-label={labels.nextTitle} sx={{ p: `${spacing.base}px`, borderRadius: `${radius.lg}px`, bgcolor: colors.greenLight }}>
        <Box component="h3" sx={{ m: 0, mb: `${spacing.md}px`, fontFamily: heading, fontWeight: 800, fontSize: typography.fontSizes.base }}>{labels.nextTitle}</Box>
        <Box component="ol" sx={{ m: 0, pl: `${spacing.xl}px`, display: 'grid', gap: `${spacing.xs}px`, fontSize: typography.fontSizes.base }}>{nextSteps.map((s) => <li key={s}>{s}</li>)}</Box>
      </Box>
      {error ? <Box role="alert" sx={{ p: `${spacing.base}px`, borderRadius: `${radius.lg}px`, bgcolor: colors.errorLight, color: colors.errorDark }}>{error}</Box> : null}
      <Box>
        <Box component="button" type="submit" disabled={!ready || submitting} aria-busy={submitting || undefined} aria-describedby={ready ? undefined : `${id}-hint`} sx={{ minHeight: 52, px: `${spacing.xxl}px`, border: 0, borderRadius: `${radius.full}px`, bgcolor: colors.greenDark, color: colors.surface, cursor: 'pointer', fontFamily: heading, fontWeight: 700, fontSize: typography.fontSizes.md, '&:disabled': { opacity: 0.5, cursor: 'not-allowed' }, '&:focus-visible': ring }}>{labels.submit}</Box>
        {ready ? null : <Box id={`${id}-hint`} sx={{ mt: `${spacing.xs}px`, fontSize: typography.fontSizes.smPlus, color: colors.textSecondary }}>{labels.chooseOne}</Box>}
      </Box>
    </Box>
  )
}
