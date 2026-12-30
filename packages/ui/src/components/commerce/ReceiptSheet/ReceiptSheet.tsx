/* eslint-disable react/jsx-props-no-spreading */
import React, { useId } from 'react'
import Box from '@mui/material/Box'
import Drawer from '@mui/material/Drawer'
import useMediaQuery from '@mui/material/useMediaQuery'
import { tokens } from '@mitumba/tokens'
import { MaterialSymbol } from '../../../internal/MaterialSymbol'
import type { ReceiptSheetProps } from './ReceiptSheet.types'

const { colors, radius, shadows, spacing, typography } = tokens
const { heading } = typography.fontFamilies
const ring = { outline: `2px solid ${colors.greenDark}`, outlineOffset: '2px' } as const

function Body({ number, dateLabel, shops, rows, totalLabel, paidWith, actions, loading, printable, labels }: ReceiptSheetProps) {
  if (loading) return <Box role="status" aria-label={labels.loading}><Box aria-hidden data-testid="receipt-skeleton">{[0, 1, 2].map((i) => <Box key={i} sx={{ height: 20, mb: `${spacing.base}px`, width: `${90 - i * 20}%`, borderRadius: `${radius.sm}px`, bgcolor: colors.backgroundSunken }} />)}</Box></Box>
  return (
    <Box sx={{ display: 'grid', gap: `${spacing.lg}px` }}>
      <Box sx={{ fontSize: typography.fontSizes.base, color: colors.textSecondary }}>{number} · {dateLabel}</Box>
      {shops.map((s) => (
        <Box key={s.name} component="section" aria-label={s.name}>
          <Box component="h3" sx={{ m: 0, mb: `${spacing.md}px`, fontFamily: heading, fontWeight: 800, fontSize: typography.fontSizes.md }}>{s.name}</Box>
          <Box component="ul" sx={{ m: 0, p: 0, listStyle: 'none', display: 'grid', gap: `${spacing.md}px` }}>
            {s.items.map((i) => <Box component="li" key={i.title} sx={{ display: 'flex', justifyContent: 'space-between', gap: `${spacing.base}px`, fontSize: typography.fontSizes.base }}><span>{i.title} × {i.quantity}</span><span>{i.priceLabel}</span></Box>)}
          </Box>
          {s.deliveryLabel ? <Box sx={{ mt: `${spacing.md}px`, fontSize: typography.fontSizes.smPlus, color: colors.textSecondary }}>{s.deliveryLabel}</Box> : null}
        </Box>
      ))}
      <Box component="dl" sx={{ m: 0, display: 'grid', gap: `${spacing.md}px`, borderTop: `1px solid ${colors.divider}`, pt: `${spacing.base}px` }}>
        {rows.map((r) => <Box key={r.label} sx={{ display: 'flex', justifyContent: 'space-between', fontSize: typography.fontSizes.base }}><Box component="dt" sx={{ color: colors.textSecondary }}>{r.label}</Box><Box component="dd" sx={{ m: 0 }}>{r.value}</Box></Box>)}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', fontFamily: heading, fontWeight: 800, fontSize: typography.fontSizes.lg }}><Box component="dt">{labels.total}</Box><Box component="dd" sx={{ m: 0 }}>{totalLabel}</Box></Box>
        {paidWith ? <Box sx={{ display: 'flex', justifyContent: 'space-between', fontSize: typography.fontSizes.base }}><Box component="dt" sx={{ color: colors.textSecondary }}>{labels.paidWith}</Box><Box component="dd" sx={{ m: 0 }}>{paidWith}</Box></Box> : null}
      </Box>
      {printable ? null : (
        <Box className="receipt-actions" sx={{ display: 'flex', gap: `${spacing.md}px`, flexWrap: 'wrap', '@media print': { display: 'none' } }}>
          {actions.map((a) => (
            <Box key={a.id} component="button" type="button" onClick={a.onClick} sx={{ display: 'inline-flex', alignItems: 'center', gap: `${spacing.md}px`, minHeight: 44, px: `${spacing.lg}px`, borderRadius: `${radius.full}px`, border: `1.5px solid ${colors.greenDark}`, bgcolor: colors.surface, color: colors.greenDark, cursor: 'pointer', fontFamily: heading, fontWeight: 700, fontSize: typography.fontSizes.base, '&:focus-visible': ring }}>
              <MaterialSymbol name={a.icon} size={20} />{a.label}
            </Box>
          ))}
        </Box>
      )}
    </Box>
  )
}

/** The receipt: a side sheet over the order (a bottom sheet on a phone) with the items, delivery, fees, total and how it was paid, and Download and Share. `printable` draws only the body. */
export function ReceiptSheet(props: ReceiptSheetProps) {
  const { open, onClose, title, printable, labels } = props
  const phone = useMediaQuery('(max-width:767.95px)')
  const id = useId()
  if (printable) return <Box component="article" aria-labelledby={id} sx={{ fontFamily: typography.fontFamilies.body, color: colors.textPrimary }}><Box id={id} component="h1" sx={{ m: 0, mb: `${spacing.base}px`, fontFamily: heading, fontWeight: 800, fontSize: typography.fontSizes.xxl }}>{title}</Box><Body {...props} /></Box>
  return (
    <Drawer anchor={phone ? 'bottom' : 'right'} open={open} onClose={onClose} slotProps={{ paper: { role: 'dialog', 'aria-labelledby': id, sx: { '@media print': { boxShadow: 'none', width: '100%', maxHeight: 'none' }, ...(phone ? { maxHeight: '92%', borderRadius: `${radius.cardLg}px ${radius.cardLg}px 0 0`, boxShadow: shadows.bottomSheet } : { width: 480, maxWidth: '100vw', boxShadow: shadows.dialog }) } } }}>
      <Box sx={{ boxSizing: 'border-box', display: 'flex', flexDirection: 'column', minHeight: 0, p: `${spacing.xl}px`, fontFamily: typography.fontFamilies.body, color: colors.textPrimary, overflowY: 'auto' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', pb: `${spacing.base}px` }}>
          <Box id={id} component="h2" sx={{ m: 0, fontFamily: heading, fontWeight: 800, fontSize: typography.fontSizes.xl }}>{title}</Box>
          <Box component="button" type="button" aria-label={labels.close} onClick={onClose} sx={{ width: 44, height: 44, m: '-8px', display: 'grid', placeItems: 'center', p: 0, border: 0, borderRadius: '50%', bgcolor: 'transparent', cursor: 'pointer', '@media print': { display: 'none' }, '&:focus-visible': ring }}><MaterialSymbol name="close" size={24} /></Box>
        </Box>
        <Body {...props} />
      </Box>
    </Drawer>
  )
}
