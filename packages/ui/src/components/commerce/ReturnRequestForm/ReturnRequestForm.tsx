import React, { useEffect, useId, useMemo, useRef } from 'react'
import Box from '@mui/material/Box'
import { tokens } from '@mitumba/tokens'
import { MaterialSymbol } from '../../../internal/MaterialSymbol'
import type { ReturnRequestFormProps } from './ReturnRequestForm.types'

const { colors, radius, typography } = tokens
const { heading, body } = typography.fontFamilies
const ring = { outline: `2px solid ${colors.greenDark}`, outlineOffset: '2px' } as const
const plainCard = { bgcolor: colors.surface, border: `1px solid ${colors.divider}`, borderRadius: `${radius.xl}px`, boxSizing: 'border-box' } as const

function Step({ n, title, children, legend }: { n: number; title: string; children: React.ReactNode; legend?: boolean }) {
  const head = (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
      <Box component="span" aria-hidden sx={{ width: 28, height: 28, flex: 'none', borderRadius: '50%', bgcolor: colors.greenDark, color: colors.surface, display: 'grid', placeItems: 'center', fontFamily: heading, fontWeight: 800, fontSize: typography.fontSizes.base }}>{n}</Box>
      <Box component="span" sx={{ fontFamily: heading, fontWeight: 800, fontSize: typography.fontSizes.md, letterSpacing: '-0.2px', lineHeight: 1.25 }}>{title}</Box>
    </Box>
  )
  return (
    <Box component={legend ? 'fieldset' : 'section'} aria-label={legend ? undefined : title} sx={{ m: 0, minWidth: 0, bgcolor: colors.surface, border: `2px solid ${colors.greenDark}`, borderRadius: `${radius.xl}px`, p: '16px 20px' }}>
      {legend ? <Box component="legend" sx={{ float: 'left', width: '100%', p: 0, mb: '12px' }}>{head}</Box> : <Box sx={{ mb: '12px' }}>{head}</Box>}
      <Box sx={{ clear: 'both' }}>{children}</Box>
    </Box>
  )
}

function Choice({ type, name, checked, disabled, onChange, title, detail, aside, image, tall }: { type: 'radio' | 'checkbox'; name: string; checked: boolean; disabled?: boolean; onChange: () => void; title: string; detail?: React.ReactNode; aside?: React.ReactNode; image?: string; tall?: boolean }) {
  return (
    <Box component="label" sx={{ position: 'relative', display: 'flex', alignItems: 'center', gap: '12px', minHeight: tall ? 56 : 48, p: tall ? '8px 12px' : '6px 12px', boxSizing: 'border-box', borderRadius: `${radius.lg}px`, border: checked ? `2px solid ${colors.greenDark}` : `1px solid ${colors.border}`, bgcolor: checked ? colors.greenLight : colors.surface, opacity: disabled ? 0.6 : 1, cursor: disabled ? 'default' : 'pointer', '&:focus-within': ring }}>
      <Box component="input" type={type} name={name} checked={checked} disabled={disabled} onChange={onChange} sx={{ position: 'absolute', left: 0, top: 0, opacity: 0, width: 1, height: 1, m: 0, pointerEvents: 'none' }} />
      <Box aria-hidden sx={{ width: 22, height: 22, flex: 'none', boxSizing: 'border-box', borderRadius: type === 'radio' ? '50%' : `${radius.xs}px`, border: `2px solid ${checked ? colors.greenDark : colors.border}`, display: 'grid', placeItems: 'center', bgcolor: type === 'checkbox' && checked ? colors.greenDark : 'transparent', color: colors.surface }}>
        {checked && type === 'radio' ? <Box sx={{ width: 10, height: 10, borderRadius: '50%', bgcolor: colors.greenDark }} /> : null}
        {checked && type === 'checkbox' ? <MaterialSymbol name="check" size={16} /> : null}
      </Box>
      {image ? <Box component="img" src={image} alt="" sx={{ width: 48, height: 48, flex: 'none', borderRadius: `${radius.thumb}px`, objectFit: 'cover' }} /> : null}
      <Box component="span" sx={{ flex: 1, minWidth: 0 }}>
        <Box component="span" sx={{ display: 'block', fontFamily: heading, fontWeight: 700, fontSize: typography.fontSizes.base }}>{title}</Box>
        {detail ? <Box component="span" sx={{ display: 'block', fontSize: typography.fontSizes.smPlus, color: colors.textSecondary }}>{detail}</Box> : null}
      </Box>
      {aside}
    </Box>
  )
}

function usePreviews(photos: File[], given?: string[]) {
  const made = useMemo(() => (given ? [] : photos.map((f) => (typeof URL !== 'undefined' && typeof URL.createObjectURL === 'function' ? URL.createObjectURL(f) : ''))), [photos, given])
  useEffect(() => () => { made.forEach((u) => { if (u && typeof URL.revokeObjectURL === 'function') URL.revokeObjectURL(u) }) }, [made])
  return given ?? made
}

/** The return request on one page ("One page"): the piece, numbered step cards (why, photos, how it gets back) with radio cards, and the refund card with the submit button. Controlled; the shop's policy is passed in. */
export function ReturnRequestForm({ items, reasons, methods, value, onChange, onSubmit, submitting, error, policy, windowClosed, refund, nextSteps, photoPreviews, maxPhotos = 5, labels }: ReturnRequestFormProps) {
  const id = useId()
  const input = useRef<HTMLInputElement>(null)
  const previews = usePreviews(value.photos, photoPreviews)
  if (windowClosed) return <Box role="status" sx={{ p: '16px', borderRadius: `${radius.lg}px`, bgcolor: colors.warningLight, fontFamily: body, color: colors.textPrimary }}>{policy}</Box>
  const single = items.length === 1 ? items[0] : undefined
  const singleChosen = single?.returnable ? [single.id] : []
  const chosen = single ? singleChosen : value.itemIds
  const toggle = (itemId: string) => onChange({ ...value, itemIds: value.itemIds.includes(itemId) ? value.itemIds.filter((x) => x !== itemId) : [...value.itemIds, itemId] })
  const ready = chosen.length > 0 && Boolean(value.reason) && (!methods?.length || Boolean(value.method))
  const first = single ? 0 : 1
  const steps = { items: 1, reason: first + 1, photos: first + 2, method: first + 3 }
  return (
    <Box component="form" onSubmit={(e: React.FormEvent) => { e.preventDefault(); if (ready && !submitting) onSubmit() }} sx={{ display: 'flex', flexDirection: 'column', gap: '12px', fontFamily: body, color: colors.textPrimary }}>
      {policy ? <Box sx={{ p: '12px 14px', borderRadius: `${radius.lg}px`, bgcolor: colors.background, fontSize: typography.fontSizes.smPlus, lineHeight: 1.5, color: colors.textSecondary }}>{policy}</Box> : null}
      {single ? (
        <Box sx={{ ...plainCard, p: '14px', display: 'flex', alignItems: 'center', gap: '12px' }}>
          {single.imageUrl ? <Box component="img" src={single.imageUrl} alt="" sx={{ width: 56, height: 56, flex: 'none', borderRadius: `${radius.thumb}px`, objectFit: 'cover', bgcolor: colors.greenLight }} /> : null}
          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Box component="b" sx={{ display: 'block', fontSize: typography.fontSizes.base }}>{single.title}</Box>
            {single.detail ? <Box component="span" sx={{ fontSize: typography.fontSizes.sm, color: colors.textSecondary }}>{single.detail}</Box> : null}
            {!single.returnable && single.notReturnableReason ? <Box sx={{ fontSize: typography.fontSizes.smPlus, color: colors.errorDark }}>{single.notReturnableReason}</Box> : null}
          </Box>
        </Box>
      ) : (
        <Step n={steps.items} title={labels.items} legend>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {items.map((it) => (
              <Choice key={it.id} type="checkbox" name={`${id}-items`} checked={value.itemIds.includes(it.id)} disabled={!it.returnable} onChange={() => toggle(it.id)} title={it.title} image={it.imageUrl} tall
                detail={!it.returnable && it.notReturnableReason ? <Box component="span" sx={{ color: colors.errorDark }}>{it.notReturnableReason}</Box> : it.detail}
                aside={<Box component="b" sx={{ fontFamily: heading, whiteSpace: 'nowrap' }}>{it.priceLabel}</Box>} />
            ))}
          </Box>
        </Step>
      )}
      <Step n={steps.reason} title={labels.reason} legend>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {reasons.map((r) => <Choice key={r.value} type="radio" name={`${id}-reason`} checked={value.reason === r.value} onChange={() => onChange({ ...value, reason: r.value })} title={r.label} />)}
        </Box>
      </Step>
      <Step n={steps.photos} title={labels.photos}>
        <Box component="ul" sx={{ m: 0, p: 0, listStyle: 'none', display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
          {value.photos.map((f, i) => (
            <Box component="li" key={`${f.name}-${f.size}-${f.lastModified}`} sx={{ position: 'relative', width: 64, height: 64 }}>
              <Box component="img" src={previews[i] || undefined} alt={f.name} sx={{ width: 64, height: 64, display: 'block', borderRadius: `${radius.thumb}px`, objectFit: 'cover', bgcolor: colors.greenLight }} />
              <Box component="button" type="button" aria-label={labels.removePhoto(f.name)} onClick={() => onChange({ ...value, photos: value.photos.filter((p) => p !== f) })} sx={{ position: 'absolute', top: -8, right: -8, '@media (hover: hover)': { opacity: 0, 'li:hover > &, &:focus-visible': { opacity: 1 } }, width: 24, height: 24, p: 0, border: 0, borderRadius: '50%', bgcolor: colors.textPrimary, color: colors.surface, display: 'grid', placeItems: 'center', cursor: 'pointer', '&:focus-visible': ring }}><MaterialSymbol name="close" size={16} /></Box>
            </Box>
          ))}
          {value.photos.length < maxPhotos ? (
            <Box component="li">
              <Box component="button" type="button" aria-label={labels.addPhotos} onClick={() => input.current?.click()} sx={{ width: 64, height: 64, p: 0, boxSizing: 'border-box', borderRadius: `${radius.thumb}px`, border: `1.5px dashed ${colors.border}`, bgcolor: colors.surface, color: colors.textSecondary, display: 'grid', placeItems: 'center', cursor: 'pointer', '&:focus-visible': ring }}><MaterialSymbol name="add_a_photo" size={24} /></Box>
            </Box>
          ) : null}
        </Box>
        <Box component="input" ref={input} type="file" accept="image/*" multiple hidden aria-label={labels.addPhotos} onChange={(e: React.ChangeEvent<HTMLInputElement>) => { onChange({ ...value, photos: [...value.photos, ...Array.from(e.target.files ?? [])].slice(0, maxPhotos) }); e.target.value = '' }} />
        {labels.note ? (
          <Box sx={{ mt: '12px' }}>
            <Box component="label" htmlFor={`${id}-n`} sx={{ display: 'block', mb: '4px', fontFamily: heading, fontWeight: 700, fontSize: typography.fontSizes.base }}>{labels.note}</Box>
            <Box component="textarea" id={`${id}-n`} rows={3} value={value.note} onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => onChange({ ...value, note: e.target.value })} sx={{ boxSizing: 'border-box', width: '100%', p: '12px', borderRadius: `${radius.lg}px`, border: `1px solid ${colors.border}`, font: 'inherit', fontSize: typography.fontSizes.base, resize: 'vertical', '&:focus-visible': ring }} />
          </Box>
        ) : null}
      </Step>
      {methods?.length ? (
        <Step n={steps.method} title={labels.method ?? ''} legend>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {methods.map((m) => <Choice key={m.value} type="radio" name={`${id}-method`} checked={value.method === m.value} onChange={() => onChange({ ...value, method: m.value })} title={m.label} detail={m.detail} tall />)}
          </Box>
        </Step>
      ) : null}
      <Box sx={{ ...plainCard, p: '16px' }}>
        {refund ? (
          <Box component="dl" sx={{ m: 0, mb: '14px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
            {refund.rows.map((r) => <Box key={r.label} sx={{ display: 'flex', justifyContent: 'space-between', gap: '12px', fontSize: typography.fontSizes.base, color: r.muted ? colors.textSecondary : undefined }}><Box component="dt">{r.label}</Box><Box component="dd" sx={{ m: 0, fontFamily: heading, fontWeight: 700, whiteSpace: 'nowrap' }}>{r.value}</Box></Box>)}
            <Box sx={{ mt: '4px', pt: '10px', borderTop: `1px solid ${colors.divider}`, display: 'flex', justifyContent: 'space-between', gap: '12px', fontFamily: heading, fontWeight: 800, fontSize: typography.fontSizes.md }}><Box component="dt">{refund.total.label}</Box><Box component="dd" sx={{ m: 0, whiteSpace: 'nowrap' }}>{refund.total.value}</Box></Box>
          </Box>
        ) : null}
        {nextSteps?.length ? (
          <Box component="section" aria-label={labels.nextTitle} sx={{ mb: '14px' }}>
            {labels.nextTitle ? <Box component="h3" sx={{ m: 0, mb: '6px', fontFamily: heading, fontWeight: 800, fontSize: typography.fontSizes.base }}>{labels.nextTitle}</Box> : null}
            <Box component="ol" sx={{ m: 0, pl: '20px', display: 'grid', gap: '4px', fontSize: typography.fontSizes.smPlus, color: colors.textSecondary }}>{nextSteps.map((s) => <li key={s}>{s}</li>)}</Box>
          </Box>
        ) : null}
        {error ? <Box role="alert" sx={{ mb: '14px', p: '12px 14px', borderRadius: `${radius.lg}px`, bgcolor: colors.errorLight, color: colors.errorDark, fontSize: typography.fontSizes.base }}>{error}</Box> : null}
        <Box component="button" type="submit" disabled={!ready || submitting} aria-busy={submitting || undefined} aria-describedby={ready ? undefined : `${id}-hint`} sx={{ width: '100%', height: 52, border: 0, borderRadius: '22px', bgcolor: colors.greenDark, color: colors.surface, cursor: 'pointer', fontFamily: heading, fontWeight: 700, fontSize: typography.fontSizes.md, '&:disabled': { opacity: 0.5, cursor: 'default' }, '&:focus-visible': ring }}>{labels.submit}</Box>
        {ready ? null : <Box id={`${id}-hint`} sx={{ mt: '6px', fontSize: typography.fontSizes.smPlus, color: colors.textSecondary, textAlign: 'center' }}>{labels.chooseOne}</Box>}
      </Box>
    </Box>
  )
}
