/* eslint-disable react/jsx-props-no-spreading */
import React, { useId } from 'react'
import Box from '@mui/material/Box'
import Drawer from '@mui/material/Drawer'
import useMediaQuery from '@mui/material/useMediaQuery'
import { tokens } from '@mitumba/tokens'
import { MaterialSymbol } from '../../../internal/MaterialSymbol'
import type { ReceiptSheetProps } from './ReceiptSheet.types'

const { colors, radius, shadows, spacing, typography } = tokens
const { heading, body } = typography.fontFamilies
const ring = { outline: `2px solid ${colors.greenDark}`, outlineOffset: '2px' } as const
const rule = { borderTop: `1px solid ${colors.divider}` } as const

function Body({ title, docTitle, subtitle, paidLines, number, dateLabel, shops, rows, totalLabel, paidWith, note, actions, loading, labels, headingLevel, headingId }: ReceiptSheetProps & { headingLevel: 'h1' | 'h3'; headingId?: string }) {
  if (loading) return <Box role="status" aria-label={labels.loading}><Box aria-hidden data-testid="receipt-skeleton">{[0, 1, 2].map((i) => <Box key={i} sx={{ height: 20, mb: `${spacing.base}px`, width: `${90 - i * 20}%`, borderRadius: `${radius.sm}px`, bgcolor: colors.backgroundSunken }} />)}</Box></Box>
  const many = shops.length > 1
  return (
    <Box sx={{ fontFamily: body, color: colors.textPrimary }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '12px' }}>
        <Box>
          <Box component={headingLevel} id={headingId} sx={{ m: 0, fontFamily: heading, fontWeight: 800, fontSize: 24, letterSpacing: '-0.2px', lineHeight: 1.25 }}>{docTitle ?? title}</Box>
          <Box component="span" sx={{ display: 'block', mt: '2px', fontSize: typography.fontSizes.smPlus, color: colors.textSecondary }}>{subtitle ?? `${number} · ${dateLabel}`}</Box>
        </Box>
        {paidLines?.length ? <Box sx={{ textAlign: 'right', fontSize: typography.fontSizes.smPlus, color: colors.textSecondary }}>{paidLines.map((l) => <Box key={l}>{l}</Box>)}</Box> : null}
      </Box>
      {shops.map((s) => (
        <Box key={s.name} component="section" aria-label={s.name} sx={{ ...rule, mt: '16px', pt: '16px' }}>
          {many ? <Box component="h3" sx={{ m: 0, mb: '8px', fontFamily: heading, fontWeight: 800, fontSize: typography.fontSizes.md }}>{s.name}</Box> : null}
          <Box component="ul" sx={{ m: 0, p: 0, listStyle: 'none', display: 'grid', gap: '12px' }}>
            {s.items.map((i) => (
              <Box component="li" key={i.title} sx={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                {i.imageUrl ? <Box component="img" src={i.imageUrl} alt="" sx={{ width: 56, height: 56, flex: 'none', objectFit: 'cover', borderRadius: `${radius.thumb}px`, bgcolor: colors.greenLight }} /> : null}
                <Box sx={{ flex: 1, minWidth: 0 }}>
                  <Box component="b" sx={{ display: 'block', fontSize: typography.fontSizes.basePlus }}>{i.detail ? i.title : `${i.title} × ${i.quantity}`}</Box>
                  {i.detail ? <Box component="span" sx={{ fontSize: typography.fontSizes.smPlus, color: colors.textSecondary }}>{i.detail}</Box> : null}
                </Box>
                <Box component="b" sx={{ fontFamily: heading, whiteSpace: 'nowrap' }}>{i.priceLabel}</Box>
              </Box>
            ))}
          </Box>
          {s.deliveryLabel ? <Box sx={{ mt: '8px', fontSize: typography.fontSizes.smPlus, color: colors.textSecondary }}>{s.deliveryLabel}</Box> : null}
        </Box>
      ))}
      <Box component="dl" sx={{ ...rule, m: 0, mt: '16px', pt: '16px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {rows.map((r) => <Box key={r.label} sx={{ display: 'flex', justifyContent: 'space-between', gap: '12px', fontSize: typography.fontSizes.base }}><Box component="dt">{r.label}</Box><Box component="dd" sx={{ m: 0, fontFamily: heading, fontWeight: 700, whiteSpace: 'nowrap' }}>{r.value}</Box></Box>)}
        <Box sx={{ ...rule, mt: '4px', pt: '12px', display: 'flex', justifyContent: 'space-between', gap: '12px', fontFamily: heading, fontWeight: 800, fontSize: typography.fontSizes.lg }}><Box component="dt">{labels.total}</Box><Box component="dd" sx={{ m: 0, whiteSpace: 'nowrap' }}>{totalLabel}</Box></Box>
        {paidWith && !paidLines?.length ? <Box sx={{ display: 'flex', justifyContent: 'space-between', fontSize: typography.fontSizes.base }}><Box component="dt" sx={{ color: colors.textSecondary }}>{labels.paidWith}</Box><Box component="dd" sx={{ m: 0 }}>{paidWith}</Box></Box> : null}
      </Box>
      {note ? <Box sx={{ mt: '14px', fontSize: typography.fontSizes.sm, lineHeight: 1.5, color: colors.textSecondary }}>{note}</Box> : null}
    </Box>
  )
}

function Actions({ actions, loading }: Pick<ReceiptSheetProps, 'actions' | 'loading'>) {
  if (loading) return null
  return (
        <Box className="receipt-actions" sx={{ display: 'flex', gap: '10px', mt: '14px', '@media print': { display: 'none' } }}>
          {actions.map((a) => (
            <Box key={a.id} component="button" type="button" onClick={a.onClick} sx={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '8px', height: 48, px: '18px', boxSizing: 'border-box', borderRadius: '22px', cursor: 'pointer', fontFamily: heading, fontWeight: 700, fontSize: typography.fontSizes.basePlus, whiteSpace: 'nowrap', '&:focus-visible': ring, ...(a.primary ? { flex: 1, border: 0, bgcolor: colors.greenDark, color: colors.surface } : { flex: 'none', border: `1.5px solid ${colors.greenDark}`, bgcolor: colors.surface, color: colors.greenDark }) }}>
              <MaterialSymbol name={a.icon} size={20} />{a.label}
            </Box>
          ))}
        </Box>
  )
}

/** The receipt ("A sheet"): a 480 px side sheet over the order (a bottom sheet on a phone) with the heading and paid line, the pieces with photos, fees, the total paid, a note, and Share and Download. `printable` draws only the body. */
export function ReceiptSheet(props: ReceiptSheetProps) {
  const { open, onClose, title, printable, labels } = props
  const phone = useMediaQuery('(max-width:767.95px)')
  const id = useId()
  if (printable) return <Box component="article" aria-labelledby={id} sx={{ fontFamily: body, color: colors.textPrimary }}><Body {...props} headingLevel="h1" headingId={id} /></Box>
  return (
    <Drawer anchor={phone ? 'bottom' : 'right'} open={open} onClose={onClose} slotProps={{ backdrop: { sx: { bgcolor: phone ? 'rgba(18,18,16,0.5)' : 'rgba(18,18,16,0.4)' } }, paper: { role: 'dialog', 'aria-labelledby': id, sx: { '@media print': { boxShadow: 'none', width: '100%', maxHeight: 'none' }, ...(phone ? { maxHeight: '92%', borderRadius: `${radius.cardLg}px ${radius.cardLg}px 0 0`, boxShadow: shadows.bottomSheet } : { width: 480, maxWidth: '100vw', boxShadow: shadows.deep }) } } }}>
      <Box sx={{ boxSizing: 'border-box', display: 'flex', flexDirection: 'column', minHeight: 0, p: phone ? '10px 16px 28px' : '16px 0 20px', fontFamily: body, color: colors.textPrimary, overflowY: 'auto' }}>
        {phone ? <Box aria-hidden sx={{ width: 40, height: 4, borderRadius: '2px', bgcolor: colors.border, mx: 'auto', mb: '12px', flex: 'none' }} /> : null}
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', p: '4px 16px 12px' }}>
          <Box id={id} component="h2" sx={{ m: 0, fontFamily: heading, fontWeight: 800, fontSize: typography.fontSizes.lg, letterSpacing: '-0.2px' }}>{title}</Box>
          <Box component="button" type="button" aria-label={labels.close} onClick={onClose} sx={{ width: 44, height: 44, m: '-10px', display: 'grid', placeItems: 'center', p: 0, border: 0, borderRadius: '50%', bgcolor: 'transparent', color: colors.textPrimary, cursor: 'pointer', '@media print': { display: 'none' }, '&:focus-visible': ring }}><MaterialSymbol name="close" size={24} /></Box>
        </Box>
        <Box sx={{ px: '16px' }}><Box sx={{ p: phone ? 0 : '28px 32px' }}><Body {...props} headingLevel="h3" /></Box></Box>
        <Box sx={{ px: '16px' }}><Actions actions={props.actions} loading={props.loading} /></Box>
      </Box>
    </Drawer>
  )
}
